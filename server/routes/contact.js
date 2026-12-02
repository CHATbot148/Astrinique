/* ═══════════════════════════════════════════════════════════════════
   Contact Form Route
   Receives form submissions, stores in DB, sends via Brevo
   ═══════════════════════════════════════════════════════════════════ */

const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

const db = require('../db');
const { sendContactNotification } = require('../services/email');

/* ══════════════════════════════════════════════════
   POST /api/contact
   ══════════════════════════════════════════════════ */
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, project, budget, timeline, description, website } = req.body;

    // Honeypot check
    if (website) {
      return res.status(200).json({ message: 'Thank you.' });
    }

    // Validation
    if (!name || !email || !description) {
      return res.status(400).json({ error: 'Name, email, and description are required.' });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    // Store in database
    const contactId = uuidv4();
    await db.prepare(
      'INSERT INTO contacts (id, name, email, phone, project, budget, timeline, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    ).run(contactId, name, email, phone || null, project || null, budget || null, timeline || null, description);

    // Send email notification via Brevo
    await sendContactNotification({
      name,
      email,
      phone: phone || '',
      project: project || '',
      budget: budget || '',
      timeline: timeline || '',
      description
    });

    res.json({ message: 'Your enquiry has been sent successfully.' });
  } catch (err) {
    console.error('[Contact Error]', err);
    res.status(500).json({ error: 'Could not send your enquiry. Please try again or email us directly at hello@astrinique.com.ng.' });
  }
});

module.exports = router;
