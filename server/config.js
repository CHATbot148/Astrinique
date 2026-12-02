/* ═══════════════════════════════════════════════════════════════════
   Configuration
   ═══════════════════════════════════════════════════════════════════ */

const requiredEnv = (name) => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

if (process.env.NODE_ENV === 'production' && !process.env.API_BASE_URL) {
  throw new Error('Missing required environment variable: API_BASE_URL');
}

module.exports = {
  // JWT
  JWT_SECRET: requiredEnv('JWT_SECRET'),
  JWT_EXPIRES_IN: '7d',

  // Brevo (Sendinblue) API
  BREVO_API_KEY: requiredEnv('BREVO_API_KEY'),
  BREVO_SENDER_EMAIL: process.env.BREVO_SENDER_EMAIL || 'hello@astrinique.com.ng',
  BREVO_SENDER_NAME: process.env.BREVO_SENDER_NAME || 'Astrinique',

  // Google OAuth 2.0
  GOOGLE_CLIENT_ID: requiredEnv('GOOGLE_CLIENT_ID'),
  GOOGLE_CLIENT_SECRET: requiredEnv('GOOGLE_CLIENT_SECRET'),
  API_BASE_URL: process.env.API_BASE_URL || 'http://127.0.0.1:3000',

  // Redirect URLs
  getGoogleRedirectUri: (req) => {
    if (process.env.NODE_ENV === 'production') {
      return `${module.exports.API_BASE_URL.replace(/\/+$/, '')}/api/auth/google/callback`;
    }
    const host = req?.get?.('host') || '127.0.0.1:3000';
    if (host.includes('astrinique.com.ng')) {
      return `${module.exports.API_BASE_URL.replace(/\/+$/, '')}/api/auth/google/callback`;
    }
    return 'http://127.0.0.1:3000/api/auth/google/callback';
  },

  // Site URLs
  getSiteUrl: (req) => {
    if (process.env.NODE_ENV === 'production') {
      return 'https://astrinique.com.ng';
    }
    const referer = req?.get?.('referer') || '';
    if (referer.includes('astrinique.com.ng')) return 'https://astrinique.com.ng';
    return 'http://127.0.0.1:5500';
  },

  // Business email
  BUSINESS_EMAIL: 'hello@astrinique.com.ng'
};
