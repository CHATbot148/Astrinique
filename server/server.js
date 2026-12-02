/* ═══════════════════════════════════════════════════════════════════
   Astrinique Backend Server
   Express + PostgreSQL + Brevo (Sendinblue) + JWT Auth + Google OAuth
   ═══════════════════════════════════════════════════════════════════ */

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');

const db = require('./db');
const authRoutes = require('./routes/auth');
const contactRoutes = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 3000;
app.set('trust proxy', 1);

/* ── Security ── */
app.use(helmet({
  contentSecurityPolicy: false, // Let the static site handle CSP
  crossOriginEmbedderPolicy: false
}));

/* ── CORS ── */
const allowedOrigins = [
  'http://127.0.0.1:5500',
  'http://localhost:5500',
  'https://astrinique.com.ng',
  'https://www.astrinique.com.ng'
];

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (mobile apps, curl, etc.)
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

/* ── Parsing ── */
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

/* ── Rate limiting ── */
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: { error: 'Too many requests. Please try again later.' }
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 120,
  message: { error: 'Too many authentication attempts. Please try again later.' }
});

app.use('/api/', generalLimiter);
app.use('/api/auth/login', authLimiter);
app.use('/api/auth/signup', authLimiter);
app.use('/api/auth/forgot-password', authLimiter);

/* ── Routes ── */
app.use('/api/auth', authRoutes);
app.use('/api/contact', contactRoutes);

/* ── Health check ── */
app.get('/api/health', (req, res) => {
  db.query('SELECT 1')
    .then(() => res.json({ status: 'ok', timestamp: new Date().toISOString() }))
    .catch((err) => {
      console.error('[Health Check Error]', err.message);
      res.status(503).json({ status: 'unavailable' });
    });
});

/* ── Serve static files in production ── */
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '..')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'index.html'));
  });
}

/* ── Error handler ── */
app.use((err, req, res, next) => {
  console.error('[Error]', err.message);
  res.status(err.status || 500).json({
    error: process.env.NODE_ENV === 'production'
      ? 'An unexpected error occurred.'
      : err.message
  });
});

/* ── Start ── */
app.listen(PORT, () => {
  console.log(`\n  ✳ Astrinique server running on port ${PORT}`);
  console.log(`  ✳ Environment: ${process.env.NODE_ENV || 'development'}\n`);
});

module.exports = app;
