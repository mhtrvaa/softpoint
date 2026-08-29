// Backend server manzili. Local ishga tushirishda o'zgartirish shart emas.
const _host = window.location.hostname;
const API_BASE = (_host === 'localhost' || _host === '127.0.0.1' || _host === '')
  ? 'http://localhost:4000'
  : ''; // production'da agar frontend va backend bir domenda bo'lsa, bo'sh qoldiring

function showMsg(el, text, ok) {
  el.textContent = text;
  el.className = 'form-msg ' + (ok ? 'ok' : 'err');
}

// ============ Newsletter (Send tugmasi) ============
const newsletterForm = document.getElementById('newsletterForm');
const newsletterMsg = document.getElementById('newsletterMsg');

newsletterForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = newsletterForm.email.value.trim();
  const btn = newsletterForm.querySelector('button');
  btn.disabled = true;
  try {
    const res = await fetch(`${API_BASE}/api/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const data = await res.json();
    if (res.ok) {
      showMsg(newsletterMsg, "Rahmat! Obuna bo'ldingiz.", true);
      newsletterForm.reset();
    } else {
      showMsg(newsletterMsg, data.error || 'Xatolik yuz berdi.', false);
    }
  } catch (err) {
    showMsg(newsletterMsg, 'Serverga ulanib bo\'lmadi. Backend ishga tushirilganmi?', false);
  } finally {
    btn.disabled = false;
  }
});

// ============ Signup ============
const signupFormEl = document.getElementById('signupForm');
const signupMsg = document.getElementById('signupMsg');

signupFormEl.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    name: signupFormEl.name.value.trim(),
    email: signupFormEl.email.value.trim(),
    password: signupFormEl.password.value
  };
  try {
    const res = await fetch(`${API_BASE}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (res.ok) {
      showMsg(signupMsg, 'Hisob yaratildi! Xush kelibsiz, ' + data.user.name, true);
      onAuthSuccess(data.user);
    } else {
      showMsg(signupMsg, data.error || 'Xatolik yuz berdi.', false);
    }
  } catch (err) {
    showMsg(signupMsg, 'Serverga ulanib bo\'lmadi.', false);
  }
});

// ============ Login ============
const loginFormEl = document.getElementById('loginForm');
const loginMsg = document.getElementById('loginMsg');

loginFormEl.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    email: loginFormEl.email.value.trim(),
    password: loginFormEl.password.value
  };
  try {
    const res = await fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (res.ok) {
      showMsg(loginMsg, 'Xush kelibsiz, ' + data.user.name, true);
      onAuthSuccess(data.user);
    } else {
      showMsg(loginMsg, data.error || 'Email yoki parol xato.', false);
    }
  } catch (err) {
    showMsg(loginMsg, 'Serverga ulanib bo\'lmadi.', false);
  }
});

function onAuthSuccess(user) {
  // Login tugmasi endi foydalanuvchi ismini ko'rsatadi va modalni ochmay qo'yadi.
  const oldLoginBtn = document.getElementById('openLogin');
  const newLoginBtn = oldLoginBtn.cloneNode(true);
  newLoginBtn.textContent = user.name;
  oldLoginBtn.parentNode.replaceChild(newLoginBtn, oldLoginBtn);

  // Eski "Sign up" tugmasi endi "Chiqish" bo'ladi. Uni klonlab almashtiramiz —
  // shunda main.js'dagi eski "modalni och" listeneri o'chib, faqat logout ishlaydi.
  const oldBtn = document.getElementById('openSignup');
  const newBtn = oldBtn.cloneNode(true);
  newBtn.textContent = 'Chiqish';
  oldBtn.parentNode.replaceChild(newBtn, oldBtn);
  newBtn.addEventListener('click', async () => {
    await fetch(`${API_BASE}/api/auth/logout`, { method: 'POST', credentials: 'include' });
    window.location.reload();
  });

  setTimeout(() => document.getElementById('authOverlay').classList.remove('open'), 900);
}

// Sahifa ochilganda joriy sessiyani tekshirish
(async function checkSession() {
  try {
    const res = await fetch(`${API_BASE}/api/auth/me`, { credentials: 'include' });
    if (res.ok) {
      const data = await res.json();
      onAuthSuccess(data.user);
    }
  } catch (err) { /* backend ishlamayotgan bo'lishi mumkin, jim o'tkazamiz */ }
})();

// ============ Buy Plan -> Stripe Checkout ============
window.startCheckout = async function (plan, price) {
  try {
    const res = await fetch(`${API_BASE}/api/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ plan, price })
    });
    const data = await res.json();
    if (res.ok && data.url) {
      window.location.href = data.url; // Stripe Checkout sahifasiga yo'naltirish
    } else {
      alert(data.error || "To'lovni boshlab bo'lmadi. Backend .env faylida STRIPE_SECRET_KEY sozlanganmi?");
    }
  } catch (err) {
    alert("Serverga ulanib bo'lmadi. Backend ishga tushirilganmi? (npm run dev)");
  }
};
