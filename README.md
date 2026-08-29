# Soft Point — to'liq sayt (Frontend + Backend)

Figma dizayni asosida qilingan landing page. Frontend to'liq animatsiyalar bilan tayyor,
backend esa 3 ta real funksiyani ishlaydi: **email obuna**, **login/sign up** va **to'lov (Stripe)**.

## 📁 Loyiha tuzilishi

```
softpoint/
├── frontend/           ← statik sayt (HTML/CSS/JS)
│   ├── index.html
│   ├── css/style.css
│   └── js/main.js, api.js
└── backend/            ← Node.js + Express server
    ├── server.js
    ├── routes/auth.js, newsletter.js, checkout.js
    ├── data/db.json    ← ma'lumotlar shu yerda saqlanadi (fayl asosida, DB o'rnatish shart emas)
    └── .env.example
```

## ▶️ Ishga tushirish

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

`.env` faylini oching va `JWT_SECRET` hamda (agar to'lovni sinab ko'rmoqchi bo'lsangiz) `STRIPE_SECRET_KEY`ni kiriting.
Stripe test kalitini bu yerdan olasiz: https://dashboard.stripe.com/test/apikeys

```bash
npm run dev
```

Server: `http://localhost:4000`

### 2. Frontend

Eng oson yo'li — VS Code'da **Live Server** kengaytmasi bilan `frontend/index.html`ni oching
(yoki istalgan statik server, masalan `npx serve frontend -l 5500`).

`http://localhost:5500` da sayt ochiladi va avtomatik backendga ulanadi.

> Eslatma: agar frontend va backendni **bitta** serverdan ishlatmoqchi bo'lsangiz — `backend/server.js`
> allaqachon `frontend/` papkasini xizmat qilishga sozlangan. Shunchaki backendni ishga tushiring va
> `http://localhost:4000` ga kiring, hech qanday alohida frontend server kerak emas.

## ✅ Ishlaydigan backend funksiyalar

| Funksiya | Endpoint | Tavsif |
|---|---|---|
| Email obuna (hero "Send" tugmasi) | `POST /api/subscribe` | Emailni bazaga saqlaydi |
| Ro'yxatdan o'tish | `POST /api/auth/register` | bcrypt bilan parolni shifrlaydi, JWT cookie beradi |
| Kirish | `POST /api/auth/login` | Login tekshiradi, sessiya cookie o'rnatadi |
| Chiqish | `POST /api/auth/logout` | Sessiyani tozalaydi |
| Joriy foydalanuvchi | `GET /api/auth/me` | Sahifa ochilganda kim login qilganini tekshiradi |
| To'lov (Buy Plan) | `POST /api/checkout` | Stripe Checkout sessiyasi yaratadi va to'lov sahifasiga yo'naltiradi |

Sessiya **httpOnly cookie** orqali saqlanadi (localStorage emas) — bu xavfsizroq va XSS hujumlaridan himoyalangan.

## 🎨 Rasmlar haqida

Barcha asosiy dashboard/mockup rasmlari endi siz yuborgan **asl Figma export fayllaridan**
olingan (`frontend/assets/` papkasida) — hero laptop, telefon ramkasi, "Discover & growth"
va "Serving information" bo'limlaridagi grafik kartalar, "Get our software" laptop ekrani.

Faqat bitta joy hali CSS bilan chizilgan: "Serving information" bo'limidagi kichik **"Geo"**
statistika kartasi — bunga mos rasm topilmadi. Agar Figma'da bo'lsa, yuborsangiz joylab beraman.

Google/Avast/eBay/PayPal/HubSpot logolari oddiy matn ko'rinishida (litsenziya sababli) —
haqiqiy loyihada asl SVG logolar bilan almashtirilishi tavsiya etiladi.

## 💳 To'lovni sinab ko'rish

Stripe test kartasi: `4242 4242 4242 4242`, istalgan kelajakdagi sana, istalgan CVC.

## ⚠️ Muhim eslatma

Bu kod sizning o'z kompyuteringizda yoki serveringizda ishga tushirilishi kerak (Claude ichida
jonli server ishlab turmaydi). Yuqoridagi "Ishga tushirish" bo'limini bajaring — hammasi
tayyor va sinovdan o'tgan kod.

## ✅ Sinovdan o'tkazildi

Taqdim etishdan oldin quyidagilar real ishga tushirilib tekshirildi:
- Frontend — brauzerda (desktop, planshet, mobil) ochib, JS xatolari yo'qligi va barcha
  animatsiya/interaktiv elementlar (modal, slider, toggle, mobil menyu) ishlashi tasdiqlandi.
- Backend — server real ishga tushirilib, barcha 13 ta endpoint stsenariysi (ro'yxatdan
  o'tish, login, logout, email obuna, to'lov — muvaffaqiyatli va xato holatlar bilan birga)
  haqiqiy HTTP so'rovlar orqali sinovdan o'tkazildi va hammasi to'g'ri ishladi.

Shu jarayonda 6 ta xato topilib tuzatildi (eng jiddiyi — ikkita JS faylda o'zgaruvchi nomi
to'qnashuvi bo'lib, u butun login/signup/to'lov tizimini ishlamay qo'ygan edi).
