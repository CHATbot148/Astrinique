/* ═══════════════════════════════════════════════════════════════════
   Authentication & Account Workspace Routes
   - 6-digit OTP verification for manual signup & login
   - Google OAuth 2.0 (syncs avatar_url)
   - Profile updates (excluding email)
   - Verified 6-digit OTP password change & account deletion
   ═══════════════════════════════════════════════════════════════════ */

const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { v4: uuidv4 } = require('uuid');
const https = require('https');

const db = require('../db');
const config = require('../config');
const {
  sendVerificationCodeEmail,
  sendPasswordResetEmail,
  sendWelcomeEmail
} = require('../services/email');

function generateToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, name: user.name },
    config.JWT_SECRET,
    { expiresIn: config.JWT_EXPIRES_IN }
  );
}

function hashValue(val) {
  return crypto.createHash('sha256').update(String(val)).digest('hex');
}

function generateOtpCode() {
  return String(crypto.randomInt(100000, 999999));
}

async function issueOtp(userId, email, purpose) {
  const code = generateOtpCode();
  const id = uuidv4();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString(); // 10 minutes
  await db.transaction(async (tx) => {
    await tx.prepare('SELECT id FROM users WHERE id = ? FOR UPDATE').get(userId);
    await tx.prepare('UPDATE verification_codes SET used = 1 WHERE user_id = ? AND purpose = ? AND used = 0')
      .run(userId, purpose);
    await tx.prepare(
      'INSERT INTO verification_codes (id, user_id, email, purpose, code_hash, expires_at) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(id, userId, email.toLowerCase(), purpose, hashValue(code), expiresAt);
  });
  return code;
}

async function verifyOtp(userId, purpose, code) {
  const codeHash = hashValue(String(code).trim());
  return db.transaction(async (tx) => {
    const row = await tx.prepare(
      "SELECT * FROM verification_codes WHERE user_id = ? AND purpose = ? AND code_hash = ? AND used = 0 AND expires_at > CURRENT_TIMESTAMP FOR UPDATE"
    ).get(userId, purpose, codeHash);
    if (!row) return false;
    await tx.prepare('UPDATE verification_codes SET used = 1 WHERE id = ?').run(row.id);
    return true;
  });
}

async function createSession(user) {
  const token = generateToken(user);
  const sessionId = uuidv4();
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
  await db.prepare('INSERT INTO sessions (id, user_id, token_hash, expires_at) VALUES (?, ?, ?, ?)')
    .run(sessionId, user.id, hashValue(token), expiresAt);
  return token;
}

async function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Not authenticated.' });
  }

  const token = authHeader.split(' ')[1];
  let decoded;
  try {
    decoded = jwt.verify(token, config.JWT_SECRET);
  } catch {
    return res.status(401).json({ error: 'Invalid or expired session.' });
  }

  try {
    const user = await db.prepare('SELECT * FROM users WHERE id = ?').get(decoded.id);
    if (!user) return res.status(401).json({ error: 'User not found.' });
    req.user = user;
    req.token = token;
    next();
  } catch (err) {
    next(err);
  }
}

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    avatar_url: user.avatar_url || null,
    phone: user.phone || '',
    company: user.company || '',
    location: user.location || '',
    bio: user.bio || '',
    has_password: Boolean(user.password_hash),
    created_at: user.created_at
  };
}

/* ── POST /api/auth/signup ── */
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required.' });
    }
    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters.' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const existing = await db.prepare('SELECT * FROM users WHERE email = ?').get(cleanEmail);
    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(password, salt);

    let userId;
    if (existing) {
      if (existing.email_verified) {
        return res.status(409).json({ error: 'An account with this email already exists.' });
      }
      userId = existing.id;
      await db.prepare('UPDATE users SET name = ?, password_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
        .run(name.trim(), passwordHash, userId);
    } else {
      userId = uuidv4();
      await db.prepare('INSERT INTO users (id, name, email, password_hash, email_verified) VALUES (?, ?, ?, ?, 0)')
        .run(userId, name.trim(), cleanEmail, passwordHash);
    }

    const code = await issueOtp(userId, cleanEmail, 'signup');
    await sendVerificationCodeEmail(cleanEmail, name.trim(), code, 'signup');

    res.status(200).json({
      requiresVerification: true,
      purpose: 'signup',
      email: cleanEmail,
      message: `A 6-digit verification code has been sent to ${cleanEmail}.`
    });
  } catch (err) {
    console.error('[Signup Error]', err);
    res.status(500).json({ error: 'Could not send verification code. Please try again.' });
  }
});

/* ── POST /api/auth/login ── */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = await db.prepare('SELECT * FROM users WHERE email = ?').get(cleanEmail);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }
    if (!user.password_hash) {
      return res.status(401).json({ error: 'This account uses Google sign-in. Please use "Continue with Google".' });
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const code = await issueOtp(user.id, cleanEmail, 'login');
    await sendVerificationCodeEmail(cleanEmail, user.name, code, 'login');

    res.json({
      requiresVerification: true,
      purpose: 'login',
      email: cleanEmail,
      message: `A 6-digit sign-in code has been sent to ${cleanEmail}.`
    });
  } catch (err) {
    console.error('[Login Error]', err);
    res.status(500).json({ error: 'Could not send verification code. Please try again.' });
  }
});

/* ── POST /api/auth/verify-code ── */
router.post('/verify-code', async (req, res) => {
  try {
    const { email, code, purpose } = req.body;
    if (!email || !code || !purpose) {
      return res.status(400).json({ error: 'Email, verification code, and purpose are required.' });
    }
    if (!['signup', 'login'].includes(purpose)) {
      return res.status(400).json({ error: 'Invalid verification purpose.' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = await db.prepare('SELECT * FROM users WHERE email = ?').get(cleanEmail);
    if (!user) {
      return res.status(400).json({ error: 'Invalid verification code.' });
    }

    const ok = await verifyOtp(user.id, purpose, code);
    if (!ok) {
      return res.status(400).json({ error: 'Invalid or expired 6-digit code.' });
    }

    if (purpose === 'signup' && !user.email_verified) {
      await db.prepare('UPDATE users SET email_verified = 1, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(user.id);
      sendWelcomeEmail(user.email, user.name).catch(err => console.error('[Welcome Email Error]', err.message));
    }

    const freshUser = await db.prepare('SELECT * FROM users WHERE id = ?').get(user.id);
    const token = await createSession(freshUser);

    res.json({
      message: purpose === 'signup' ? 'Account verified and created.' : 'Signed in successfully.',
      token,
      user: sanitizeUser(freshUser)
    });
  } catch (err) {
    console.error('[Verify Code Error]', err);
    res.status(500).json({ error: 'Verification failed. Please try again.' });
  }
});

/* ── POST /api/auth/resend-code ── */
router.post('/resend-code', async (req, res) => {
  try {
    const { email, purpose } = req.body;
    if (!email || !['signup', 'login'].includes(purpose)) {
      return res.status(400).json({ error: 'Valid email and purpose are required.' });
    }
    const cleanEmail = email.trim().toLowerCase();
    const user = await db.prepare('SELECT * FROM users WHERE email = ?').get(cleanEmail);
    if (!user) {
      return res.json({ message: 'If an account exists, a new code has been sent.' });
    }
    const code = await issueOtp(user.id, cleanEmail, purpose);
    await sendVerificationCodeEmail(cleanEmail, user.name, code, purpose);
    res.json({ message: `A new 6-digit code has been sent to ${cleanEmail}.` });
  } catch (err) {
    console.error('[Resend Code Error]', err);
    res.status(500).json({ error: 'Could not resend code.' });
  }
});

/* ── POST /api/auth/forgot-password ── */
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email is required.' });

    const user = await db.prepare('SELECT * FROM users WHERE email = ?').get(email.trim().toLowerCase());
    if (!user) {
      return res.json({ message: 'If an account exists, a reset link has been sent.' });
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetId = uuidv4();
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();

    await db.transaction(async (tx) => {
      await tx.prepare('SELECT id FROM users WHERE id = ? FOR UPDATE').get(user.id);
      await tx.prepare('UPDATE password_resets SET used = 1 WHERE user_id = ? AND used = 0').run(user.id);
      await tx.prepare('INSERT INTO password_resets (id, user_id, token, expires_at) VALUES (?, ?, ?, ?)')
        .run(resetId, user.id, hashValue(resetToken), expiresAt);
    });

    await sendPasswordResetEmail(user.email, user.name, resetToken, config.getSiteUrl(req));
    res.json({ message: 'If an account exists, a reset link has been sent.' });
  } catch (err) {
    console.error('[Forgot Password Error]', err);
    res.status(500).json({ error: 'Could not process request. Please try again.' });
  }
});

/* ── POST /api/auth/reset-password ── */
router.post('/reset-password', async (req, res) => {
  try {
    const { token, password } = req.body;
    if (!token || !password) return res.status(400).json({ error: 'Token and new password are required.' });
    if (password.length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters.' });

    const reset = await db.prepare(
      'SELECT * FROM password_resets WHERE token = ? AND used = 0'
    ).get(hashValue(token));

    if (!reset || new Date(reset.expires_at).getTime() <= Date.now()) {
      return res.status(400).json({ error: 'Invalid or expired reset link. Please request a new one.' });
    }

    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(password, salt);

    await db.transaction(async (tx) => {
      const currentReset = await tx.prepare(
        'SELECT id FROM password_resets WHERE id = ? AND used = 0 AND expires_at > CURRENT_TIMESTAMP FOR UPDATE'
      ).get(reset.id);
      if (!currentReset) {
        const error = new Error('Reset link was already used or expired.');
        error.code = 'INVALID_RESET';
        throw error;
      }
      await tx.prepare('UPDATE users SET password_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
        .run(passwordHash, reset.user_id);
      await tx.prepare('UPDATE password_resets SET used = 1 WHERE id = ?').run(reset.id);
      await tx.prepare('DELETE FROM sessions WHERE user_id = ?').run(reset.user_id);
    });

    res.json({ message: 'Password updated successfully.' });
  } catch (err) {
    if (err.code === 'INVALID_RESET') {
      return res.status(400).json({ error: 'Invalid or expired reset link. Please request a new one.' });
    }
    console.error('[Reset Password Error]', err);
    res.status(500).json({ error: 'Could not reset password. Please try again.' });
  }
});

/* ── GET /api/auth/google ── */
router.get('/google', (req, res) => {
  const clientId = config.GOOGLE_CLIENT_ID;
  if (!clientId) {
    return res.status(503).json({ error: 'Google sign-in is not configured.' });
  }

  const redirectUri = config.getGoogleRedirectUri(req);
  const scope = encodeURIComponent('openid email profile');
  // Sign state with JWT so it never fails due to cross-port cookie issues
  const state = jwt.sign(
    { nonce: crypto.randomBytes(12).toString('hex'), purpose: 'google_oauth' },
    config.JWT_SECRET,
    { expiresIn: '15m' }
  );

  const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?` +
    `client_id=${encodeURIComponent(clientId)}` +
    `&redirect_uri=${encodeURIComponent(redirectUri)}` +
    `&response_type=code` +
    `&scope=${scope}` +
    `&state=${encodeURIComponent(state)}` +
    `&access_type=offline` +
    `&prompt=select_account`;

  res.redirect(authUrl);
});

/* ── GET /api/auth/google/callback ── */
router.get('/google/callback', async (req, res) => {
  const siteUrl = config.getSiteUrl(req);
  try {
    const { code, state } = req.query;
    if (!code || !state) {
      return res.redirect(`${siteUrl}/login.html?error=auth_failed`);
    }

    try {
      const decodedState = jwt.verify(String(state), config.JWT_SECRET);
      if (decodedState.purpose !== 'google_oauth') throw new Error('Invalid state');
    } catch {
      return res.redirect(`${siteUrl}/login.html?error=auth_failed`);
    }

    const redirectUri = config.getGoogleRedirectUri(req);
    const tokenData = await exchangeGoogleCode(code, redirectUri);
    if (!tokenData) {
      return res.redirect(`${siteUrl}/login.html?error=auth_failed`);
    }

    const googleUser = await getGoogleUserInfo(tokenData.access_token);
    if (!googleUser || !googleUser.email) {
      return res.redirect(`${siteUrl}/login.html?error=auth_failed`);
    }

    const cleanEmail = googleUser.email.toLowerCase();
    let user = await db.prepare('SELECT * FROM users WHERE google_id = ? OR email = ?')
      .get(googleUser.sub, cleanEmail);

    if (user) {
      await db.prepare(
        'UPDATE users SET google_id = ?, avatar_url = ?, email_verified = 1, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
      ).run(googleUser.sub, googleUser.picture || user.avatar_url, user.id);
      user = await db.prepare('SELECT * FROM users WHERE id = ?').get(user.id);
    } else {
      const userId = uuidv4();
      await db.prepare(
        'INSERT INTO users (id, name, email, google_id, avatar_url, email_verified) VALUES (?, ?, ?, ?, ?, 1)'
      ).run(userId, googleUser.name || cleanEmail.split('@')[0], cleanEmail, googleUser.sub, googleUser.picture || null);
      user = await db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
      sendWelcomeEmail(user.email, user.name).catch(err => console.error('[Welcome Email Error]', err.message));
    }

    const token = await createSession(user);
    res.redirect(`${siteUrl}/dashboard.html?token=${encodeURIComponent(token)}`);
  } catch (err) {
    console.error('[Google Auth Error]', err);
    res.redirect(`${siteUrl}/login.html?error=auth_failed`);
  }
});

function exchangeGoogleCode(code, redirectUri) {
  return new Promise((resolve) => {
    const postData = new URLSearchParams({
      code,
      client_id: config.GOOGLE_CLIENT_ID,
      client_secret: config.GOOGLE_CLIENT_SECRET,
      redirect_uri: redirectUri,
      grant_type: 'authorization_code'
    }).toString();

    const req = https.request({
      hostname: 'oauth2.googleapis.com',
      path: '/token',
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData)
      }
    }, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve(parsed.access_token ? parsed : null);
        } catch { resolve(null); }
      });
    });

    req.on('error', () => resolve(null));
    req.write(postData);
    req.end();
  });
}

function getGoogleUserInfo(accessToken) {
  return new Promise((resolve) => {
    const req = https.request({
      hostname: 'www.googleapis.com',
      path: '/oauth2/v3/userinfo',
      method: 'GET',
      headers: { Authorization: `Bearer ${accessToken}` }
    }, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve(parsed.sub ? parsed : null);
        } catch { resolve(null); }
      });
    });
    req.on('error', () => resolve(null));
    req.end();
  });
}

/* ── GET /api/auth/me ── */
router.get('/me', requireAuth, (req, res) => {
  res.json({ user: sanitizeUser(req.user) });
});

/* ── PUT /api/auth/profile — Edit non-confidential info (excluding email) ── */
router.put('/profile', requireAuth, async (req, res) => {
  try {
    const { name, phone, company, location, bio } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Name cannot be empty.' });
    }

    await db.prepare(`
      UPDATE users
      SET name = ?, phone = ?, company = ?, location = ?, bio = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(
      name.trim(),
      String(phone || '').trim(),
      String(company || '').trim(),
      String(location || '').trim(),
      String(bio || '').trim(),
      req.user.id
    );

    const updated = await db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
    res.json({ message: 'Profile updated successfully.', user: sanitizeUser(updated) });
  } catch (err) {
    console.error('[Profile Update Error]', err);
    res.status(500).json({ error: 'Could not update profile.' });
  }
});

/* ── POST /api/auth/change-password/request — Verify old password & send 6-digit OTP ── */
router.post('/change-password/request', requireAuth, async (req, res) => {
  try {
    const { currentPassword } = req.body;
    if (!req.user.password_hash) {
      return res.status(400).json({ error: 'Google-only accounts do not have a password set.' });
    }
    if (!currentPassword) {
      return res.status(400).json({ error: 'Please enter your current password.' });
    }

    const valid = await bcrypt.compare(currentPassword, req.user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Current password is incorrect.' });
    }

    const code = await issueOtp(req.user.id, req.user.email, 'change_password');
    await sendVerificationCodeEmail(req.user.email, req.user.name, code, 'change_password');

    res.json({ message: `Verification code sent to ${req.user.email}.` });
  } catch (err) {
    console.error('[Change Password Request Error]', err);
    res.status(500).json({ error: 'Could not send verification code.' });
  }
});

/* ── POST /api/auth/change-password/verify — Verify 6-digit OTP & issue short-lived change token ── */
router.post('/change-password/verify', requireAuth, async (req, res) => {
  try {
    const { code } = req.body;
    if (!code) return res.status(400).json({ error: 'Verification code is required.' });

    const ok = await verifyOtp(req.user.id, 'change_password', code);
    if (!ok) return res.status(400).json({ error: 'Invalid or expired 6-digit code.' });

    const changeToken = jwt.sign(
      { id: req.user.id, action: 'change_password' },
      config.JWT_SECRET,
      { expiresIn: '10m' }
    );
    res.json({ message: 'Code verified. You may now set a new password.', changeToken });
  } catch (err) {
    console.error('[Change Password Verify Error]', err);
    res.status(500).json({ error: 'Could not verify the code. Please try again.' });
  }
});

/* ── POST /api/auth/change-password/confirm — Save new password ── */
router.post('/change-password/confirm', requireAuth, async (req, res) => {
  try {
    const { changeToken, newPassword } = req.body;
    if (!changeToken || !newPassword) {
      return res.status(400).json({ error: 'Verification token and new password are required.' });
    }
    if (newPassword.length < 8) {
      return res.status(400).json({ error: 'New password must be at least 8 characters.' });
    }

    let decoded;
    try {
      decoded = jwt.verify(changeToken, config.JWT_SECRET);
    } catch {
      return res.status(400).json({ error: 'Authorization expired. Please verify again.' });
    }
    if (decoded.id !== req.user.id || decoded.action !== 'change_password') {
      return res.status(403).json({ error: 'Invalid password change authorization.' });
    }

    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(newPassword, salt);
    await db.prepare('UPDATE users SET password_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
      .run(passwordHash, req.user.id);

    res.json({ message: 'Your password has been updated.' });
  } catch (err) {
    console.error('[Change Password Confirm Error]', err);
    res.status(500).json({ error: 'Could not update your password. Please try again.' });
  }
});

/* ── POST /api/auth/delete-account/request — Send 6-digit OTP ── */
router.post('/delete-account/request', requireAuth, async (req, res) => {
  try {
    const code = await issueOtp(req.user.id, req.user.email, 'delete_account');
    await sendVerificationCodeEmail(req.user.email, req.user.name, code, 'delete_account');
    res.json({ message: `A 6-digit verification code has been sent to ${req.user.email}.` });
  } catch (err) {
    console.error('[Delete Account Request Error]', err);
    res.status(500).json({ error: 'Could not send verification code.' });
  }
});

/* ── POST /api/auth/delete-account/verify — Verify 6-digit OTP ── */
router.post('/delete-account/verify', requireAuth, async (req, res) => {
  try {
    const { code } = req.body;
    if (!code) return res.status(400).json({ error: 'Verification code is required.' });

    const ok = await verifyOtp(req.user.id, 'delete_account', code);
    if (!ok) return res.status(400).json({ error: 'Invalid or expired 6-digit code.' });

    const deleteToken = jwt.sign(
      { id: req.user.id, action: 'delete_account' },
      config.JWT_SECRET,
      { expiresIn: '10m' }
    );
    res.json({ message: 'Code verified.', deleteToken });
  } catch (err) {
    console.error('[Delete Account Verify Error]', err);
    res.status(500).json({ error: 'Could not verify the code. Please try again.' });
  }
});

/* ── DELETE /api/auth/delete-account — Permanently delete account ── */
router.delete('/delete-account', requireAuth, async (req, res) => {
  let decoded;
  try {
    const { deleteToken } = req.body;
    if (!deleteToken) {
      return res.status(400).json({ error: 'Deletion authorization token is required.' });
    }

    decoded = jwt.verify(deleteToken, config.JWT_SECRET);
  } catch {
    res.status(400).json({ error: 'Deletion authorization expired. Please try again.' });
    return;
  }

  if (decoded.id !== req.user.id || decoded.action !== 'delete_account') {
    return res.status(403).json({ error: 'Invalid deletion authorization.' });
  }

  try {
    await db.prepare('DELETE FROM users WHERE id = ?').run(req.user.id);
    res.json({ message: 'Your account has been permanently deleted.' });
  } catch (err) {
    console.error('[Delete Account Error]', err);
    res.status(500).json({ error: 'Could not delete your account. Please try again.' });
  }
});

/* ── POST /api/auth/logout ── */
router.post('/logout', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      await db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashValue(token));
    }
    res.json({ message: 'Signed out successfully.' });
  } catch (err) {
    console.error('[Logout Error]', err);
    res.status(500).json({ error: 'Could not sign out. Please try again.' });
  }
});

module.exports = router;
