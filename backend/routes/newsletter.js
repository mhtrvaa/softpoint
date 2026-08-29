const express = require('express');
const { readDB, writeDB } = require('../db');

const router = express.Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post('/subscribe', (req, res) => {
  const { email } = req.body;
  if (!email || !EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Iltimos, to\'g\'ri email kiriting.' });
  }

  const db = readDB();
  const exists = db.subscribers.find(s => s.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return res.json({ message: 'Siz allaqachon obuna bo\'lgansiz.' });
  }

  db.subscribers.push({ email, subscribedAt: new Date().toISOString() });
  writeDB(db);
  res.status(201).json({ message: 'Obuna muvaffaqiyatli!' });
});

module.exports = router;
