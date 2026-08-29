const express = require('express');
const { readDB, writeDB } = require('../db');

const router = express.Router();

router.post('/checkout', async (req, res) => {
  const { plan, price } = req.body;
  if (!plan || price === undefined) {
    return res.status(400).json({ error: 'Plan va narx majburiy.' });
  }

  // Bepul (Basic, $0) reja uchun Stripe kerak emas — to'g'ridan-to'g'ri "buyurtma" sifatida saqlaymiz
  if (Number(price) <= 0) {
    const db = readDB();
    db.orders.push({ plan, price: 0, status: 'free', createdAt: new Date().toISOString() });
    writeDB(db);
    return res.json({ url: `${req.headers.origin || 'http://localhost:5500'}/?plan=${plan}&status=activated` });
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    return res.status(500).json({
      error: "Stripe sozlanmagan. backend/.env fayliga STRIPE_SECRET_KEY qo'shing (https://dashboard.stripe.com/test/apikeys)."
    });
  }

  try {
    const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: 'usd',
          product_data: { name: `Soft Point — ${plan} Plan` },
          unit_amount: Math.round(Number(price) * 100)
        },
        quantity: 1
      }],
      success_url: `${req.headers.origin || 'http://localhost:5500'}/?checkout=success&plan=${plan}`,
      cancel_url: `${req.headers.origin || 'http://localhost:5500'}/?checkout=cancelled`
    });

    const db = readDB();
    db.orders.push({ plan, price, stripeSessionId: session.id, status: 'pending', createdAt: new Date().toISOString() });
    writeDB(db);

    res.json({ url: session.url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'To\'lov sessiyasini yaratib bo\'lmadi: ' + err.message });
  }
});

module.exports = router;
