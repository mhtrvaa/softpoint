require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('path');

const authRoutes = require('./routes/auth');
const newsletterRoutes = require('./routes/newsletter');
const checkoutRoutes = require('./routes/checkout');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5500',
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

app.get('/api/health', (req, res) => res.json({ ok: true, time: new Date().toISOString() }));

app.use('/api/auth', authRoutes);
app.use('/api', newsletterRoutes);
app.use('/api', checkoutRoutes);

// Frontend fayllarini ham shu serverdan xizmat qilish (ixtiyoriy, production uchun qulay)
app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.listen(PORT, () => {
  console.log(`✅ Soft Point backend http://localhost:${PORT} portida ishga tushdi`);
});
