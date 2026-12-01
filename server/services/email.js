/* ═══════════════════════════════════════════════════════════════════
   Brevo (Sendinblue) Email Service
   Handles transactional emails: OTP codes, contact forms, password resets
   ═══════════════════════════════════════════════════════════════════ */

const SibApiV3Sdk = require('sib-api-v3-sdk');
const config = require('../config');

const defaultClient = SibApiV3Sdk.ApiClient.instance;
const apiKey = defaultClient.authentications['api-key'];
apiKey.apiKey = config.BREVO_API_KEY;

const transactionalApi = new SibApiV3Sdk.TransactionalEmailsApi();

function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Send 6-digit verification code email (signup, login, change_password, delete_account)
 */
async function sendVerificationCodeEmail(email, name, code, purpose) {
  const purposeLabels = {
    signup: {
      subject: 'Verify your Astrinique account',
      heading: 'Confirm your email address',
      body: 'Use the 6-digit verification code below to complete your Astrinique registration.'
    },
    login: {
      subject: 'Your Astrinique sign-in code',
      heading: 'Sign-in verification',
      body: 'Use the 6-digit verification code below to complete signing in to your Astrinique account.'
    },
    change_password: {
      subject: 'Password change verification — Astrinique',
      heading: 'Verify password change',
      body: 'You requested to change your Astrinique password. Enter this 6-digit code to proceed.'
    },
    delete_account: {
      subject: 'Account deletion verification — Astrinique',
      heading: 'Verify account deletion',
      body: 'You requested to permanently delete your Astrinique account. Enter this 6-digit code to continue.'
    }
  };

  const copy = purposeLabels[purpose] || purposeLabels.login;
  const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();

  sendSmtpEmail.sender = {
    name: config.BREVO_SENDER_NAME,
    email: config.BREVO_SENDER_EMAIL
  };
  sendSmtpEmail.to = [{ email, name: name || email }];
  sendSmtpEmail.subject = copy.subject;
  sendSmtpEmail.htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1a1a24; background: #0a0a0f; margin: 0; padding: 0; }
        .container { max-width: 560px; margin: 0 auto; padding: 40px 24px; }
        .card { background: #14141d; border: 1px solid rgba(201, 168, 76, 0.25); padding: 36px; color: #e8e8f0; }
        .brand { font-size: 11px; letter-spacing: 0.25em; text-transform: uppercase; color: #c9a84c; margin-bottom: 16px; }
        h1 { font-size: 24px; font-weight: 400; color: #ffffff; margin: 0 0 12px; }
        .gold-line { height: 1px; background: linear-gradient(90deg, transparent, #c9a84c, transparent); margin: 24px 0; }
        p { font-size: 15px; line-height: 1.7; color: #c8c8d4; margin: 0 0 16px; }
        .code-box { margin: 28px 0; padding: 20px; background: #0a0a0f; border: 1px solid rgba(201, 168, 76, 0.4); text-align: center; letter-spacing: 0.4em; font-size: 32px; font-weight: 600; color: #c9a84c; font-family: 'Courier New', monospace; }
        .small { font-size: 12px; color: #8a8a9a; }
        .footer { text-align: center; margin-top: 28px; font-size: 12px; color: #8a8a9a; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="card">
          <div class="brand">ASTRINIQUE</div>
          <h1>${copy.heading}</h1>
          <div class="gold-line"></div>
          <p>Hello ${escapeHtml(name || 'there')},</p>
          <p>${copy.body}</p>
          <div class="code-box">${escapeHtml(code)}</div>
          <p class="small">This code expires in 10 minutes. If you did not initiate this request, you can safely ignore this email.</p>
        </div>
        <div class="footer">© ${new Date().getFullYear()} Astrinique · Technology with direction</div>
      </div>
    </body>
    </html>
  `;

  await transactionalApi.sendTransacEmail(sendSmtpEmail);
}

/**
 * Send contact form / investor enquiry notification
 */
async function sendContactNotification(contactData) {
  const isInvestor = (contactData.project || '').toLowerCase().includes('investor') ||
    (contactData.project || '').toLowerCase().includes('locovend');

  const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
  sendSmtpEmail.sender = {
    name: config.BREVO_SENDER_NAME,
    email: config.BREVO_SENDER_EMAIL
  };
  sendSmtpEmail.to = [{
    email: config.BUSINESS_EMAIL,
    name: 'Astrinique'
  }];
  sendSmtpEmail.subject = isInvestor
    ? `LocoVend Investor Enquiry from ${contactData.name}`
    : `New Project Enquiry from ${contactData.name}`;

  sendSmtpEmail.htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1a1a24; background: #f5f5fa; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 0 auto; padding: 40px 24px; }
        .card { background: #fff; border: 1px solid #e8e8f0; padding: 32px; }
        .header { text-align: center; margin-bottom: 32px; }
        .header h1 { font-size: 20px; color: #0a0a0f; margin: 0 0 4px; }
        .header p { font-size: 13px; color: #8a8a9a; margin: 0; letter-spacing: 0.1em; text-transform: uppercase; }
        .gold-line { height: 2px; background: linear-gradient(90deg, transparent, #c9a84c, transparent); margin: 24px 0; }
        .field { margin-bottom: 20px; }
        .field-label { font-size: 11px; font-weight: 600; color: #c9a84c; letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 6px; }
        .field-value { font-size: 15px; color: #1a1a24; line-height: 1.6; }
        .footer { text-align: center; margin-top: 32px; font-size: 12px; color: #8a8a9a; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="card">
          <div class="header">
            <h1>${isInvestor ? 'LocoVend Investment Enquiry' : 'New Project Enquiry'}</h1>
            <p>Astrinique Website</p>
          </div>
          <div class="gold-line"></div>
          <div class="field"><div class="field-label">Name</div><div class="field-value">${escapeHtml(contactData.name)}</div></div>
          <div class="field"><div class="field-label">Email</div><div class="field-value"><a href="mailto:${escapeHtml(contactData.email)}">${escapeHtml(contactData.email)}</a></div></div>
          ${contactData.phone ? `<div class="field"><div class="field-label">Phone / Organization</div><div class="field-value">${escapeHtml(contactData.phone)}</div></div>` : ''}
          ${contactData.project ? `<div class="field"><div class="field-label">Enquiry Type</div><div class="field-value">${escapeHtml(contactData.project)}</div></div>` : ''}
          ${contactData.budget ? `<div class="field"><div class="field-label">Budget / Allocation</div><div class="field-value">${escapeHtml(contactData.budget)}</div></div>` : ''}
          ${contactData.timeline ? `<div class="field"><div class="field-label">Timeline</div><div class="field-value">${escapeHtml(contactData.timeline)}</div></div>` : ''}
          <div class="field"><div class="field-label">Message</div><div class="field-value">${escapeHtml(contactData.description).replace(/\n/g, '<br>')}</div></div>
          <div class="gold-line"></div>
        </div>
        <div class="footer">Sent via Astrinique · ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
      </div>
    </body>
    </html>
  `;

  const confirmEmail = new SibApiV3Sdk.SendSmtpEmail();
  confirmEmail.sender = {
    name: config.BREVO_SENDER_NAME,
    email: config.BREVO_SENDER_EMAIL
  };
  confirmEmail.to = [{ email: contactData.email, name: contactData.name }];
  confirmEmail.subject = 'We received your message — Astrinique';
  confirmEmail.htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1a1a24; background: #f5f5fa; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 0 auto; padding: 40px 24px; }
        .card { background: #fff; border: 1px solid #e8e8f0; padding: 32px; }
        h1 { font-size: 22px; color: #0a0a0f; margin: 0 0 8px; }
        .gold-line { height: 2px; background: linear-gradient(90deg, transparent, #c9a84c, transparent); margin: 24px 0; }
        p { font-size: 15px; line-height: 1.7; color: #3a3a4a; margin: 0 0 16px; }
        .signature { margin-top: 24px; color: #8a8a9a; font-size: 14px; }
        .footer { text-align: center; margin-top: 32px; font-size: 12px; color: #8a8a9a; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="card">
          <h1>Thank you, ${escapeHtml(contactData.name)}.</h1>
          <div class="gold-line"></div>
          <p>We've received your message and appreciate you reaching out to Astrinique. Our team will review it and respond within 48 hours.</p>
          <div class="gold-line"></div>
          <div class="signature">Warm regards,<br><strong>The Astrinique Team</strong><br><a href="https://astrinique.com.ng" style="color: #c9a84c;">astrinique.com.ng</a></div>
        </div>
        <div class="footer">© ${new Date().getFullYear()} Astrinique · Technology with direction</div>
      </div>
    </body>
    </html>
  `;

  await Promise.all([
    transactionalApi.sendTransacEmail(sendSmtpEmail),
    transactionalApi.sendTransacEmail(confirmEmail)
  ]);
}

/**
 * Send password reset link email
 */
async function sendPasswordResetEmail(email, name, resetToken, siteUrl) {
  const baseUrl = siteUrl || config.getSiteUrl();
  const resetLink = `${baseUrl}/reset-password.html?token=${resetToken}`;

  const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
  sendSmtpEmail.sender = {
    name: config.BREVO_SENDER_NAME,
    email: config.BREVO_SENDER_EMAIL
  };
  sendSmtpEmail.to = [{ email, name }];
  sendSmtpEmail.subject = 'Reset your password — Astrinique';
  sendSmtpEmail.htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1a1a24; background: #f5f5fa; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 0 auto; padding: 40px 24px; }
        .card { background: #fff; border: 1px solid #e8e8f0; padding: 32px; }
        h1 { font-size: 22px; color: #0a0a0f; margin: 0 0 8px; }
        .gold-line { height: 2px; background: linear-gradient(90deg, transparent, #c9a84c, transparent); margin: 24px 0; }
        p { font-size: 15px; line-height: 1.7; color: #3a3a4a; margin: 0 0 16px; }
        .btn { display: inline-block; padding: 14px 36px; background: #c9a84c; color: #0a0a0f; font-weight: 600; font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; text-decoration: none; margin: 8px 0 24px; }
        .small { font-size: 13px; color: #8a8a9a; }
        .footer { text-align: center; margin-top: 32px; font-size: 12px; color: #8a8a9a; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="card">
          <h1>Reset your password</h1>
          <div class="gold-line"></div>
          <p>Hello ${escapeHtml(name)},</p>
          <p>We received a request to reset the password for your Astrinique account. Click below to choose a new password:</p>
          <a href="${resetLink}" class="btn">Reset Password</a>
          <p class="small">This link expires in 1 hour. If you didn't request this, you can safely ignore this email.</p>
        </div>
        <div class="footer">© ${new Date().getFullYear()} Astrinique · Technology with direction</div>
      </div>
    </body>
    </html>
  `;

  await transactionalApi.sendTransacEmail(sendSmtpEmail);
}

/**
 * Send welcome email after verification
 */
async function sendWelcomeEmail(email, name) {
  const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
  sendSmtpEmail.sender = {
    name: config.BREVO_SENDER_NAME,
    email: config.BREVO_SENDER_EMAIL
  };
  sendSmtpEmail.to = [{ email, name }];
  sendSmtpEmail.subject = 'Welcome to Astrinique';
  sendSmtpEmail.htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1a1a24; background: #f5f5fa; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 0 auto; padding: 40px 24px; }
        .card { background: #fff; border: 1px solid #e8e8f0; padding: 32px; }
        h1 { font-size: 24px; color: #0a0a0f; margin: 0; }
        .gold-line { height: 2px; background: linear-gradient(90deg, transparent, #c9a84c, transparent); margin: 24px 0; }
        p { font-size: 15px; line-height: 1.7; color: #3a3a4a; margin: 0 0 16px; }
        .signature { margin-top: 24px; color: #8a8a9a; font-size: 14px; }
        .footer { text-align: center; margin-top: 32px; font-size: 12px; color: #8a8a9a; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="card">
          <h1>Welcome, ${escapeHtml(name)}.</h1>
          <div class="gold-line"></div>
          <p>Your Astrinique account is verified and ready. You now have access to your client workspace and our product ecosystem.</p>
          <div class="gold-line"></div>
          <div class="signature">The Astrinique Team<br><a href="https://astrinique.com.ng" style="color: #c9a84c;">astrinique.com.ng</a></div>
        </div>
        <div class="footer">© ${new Date().getFullYear()} Astrinique · Technology with direction</div>
      </div>
    </body>
    </html>
  `;

  await transactionalApi.sendTransacEmail(sendSmtpEmail);
}

module.exports = {
  sendVerificationCodeEmail,
  sendContactNotification,
  sendPasswordResetEmail,
  sendWelcomeEmail
};
