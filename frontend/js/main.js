// ============ Header scroll shadow ============
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
});

// ============ Mobile nav ============
const burger = document.getElementById('burger');
const mainNav = document.getElementById('mainNav');
burger.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});
mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mainNav.classList.remove('open')));

// ============ Scroll reveal animations ============
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0, rootMargin: '0px 0px -5% 0px' });
revealEls.forEach(el => io.observe(el));
// Hero is visible on load — reveal immediately
document.querySelector('.hero-copy').classList.add('in-view');
document.querySelector('.hero-visual').classList.add('in-view');

// Xavfsizlik: agar biror sababga ko'ra biror blok skroll qilinmasdan
// "ko'rinmas" holatda tiqilib qolsa (juda kam uchraydigan holat), bir necha
// soniyadan keyin baribir ko'rsatib qo'yamiz — bu shunchaki oxirgi chora.
setTimeout(() => {
  document.querySelectorAll('.reveal:not(.in-view)').forEach(el => el.classList.add('in-view'));
}, 6000);

// ============ Price slider ============
const slider = document.getElementById('priceSlider');
const sliderPrice = document.getElementById('sliderPrice');
function paintSlider() {
  const pct = (slider.value - slider.min) / (slider.max - slider.min) * 100;
  slider.style.background = `linear-gradient(to right, #3ECF8E 0%, #3ECF8E ${pct}%, #E7EAF0 ${pct}%, #E7EAF0 100%)`;
  sliderPrice.textContent = slider.value;
}
slider.addEventListener('input', paintSlider);
paintSlider();

// ============ Monthly / Quarterly toggle ============
const billingToggle = document.getElementById('billingToggle');
const labelMonthly = document.getElementById('labelMonthly');
const labelQuarterly = document.getElementById('labelQuarterly');
let quarterly = false;
const DISCOUNT = 0.6; // "save up to 40%"

function updatePlanPrices() {
  document.querySelectorAll('.plan-price span[data-base]').forEach(span => {
    const base = Number(span.dataset.base);
    const shown = quarterly ? Math.round(base * DISCOUNT) : base;
    span.textContent = shown;
  });
}

billingToggle.addEventListener('click', () => {
  quarterly = !quarterly;
  billingToggle.setAttribute('aria-checked', String(quarterly));
  labelMonthly.classList.toggle('active', !quarterly);
  labelQuarterly.classList.toggle('active', quarterly);
  updatePlanPrices();
});

// ============ Auth modal ============
const authOverlay = document.getElementById('authOverlay');
const openLogin = document.getElementById('openLogin');
const openSignup = document.getElementById('openSignup');
const modalClose = document.getElementById('modalClose');
const tabBtns = document.querySelectorAll('.tab-btn');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

function openModal(tab) {
  authOverlay.classList.add('open');
  setTab(tab);
}
function closeModal() { authOverlay.classList.remove('open'); }
function setTab(tab) {
  tabBtns.forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  loginForm.classList.toggle('hidden', tab !== 'login');
  signupForm.classList.toggle('hidden', tab !== 'signup');
}
openLogin.addEventListener('click', () => openModal('login'));
openSignup.addEventListener('click', () => openModal('signup'));
modalClose.addEventListener('click', closeModal);
authOverlay.addEventListener('click', (e) => { if (e.target === authOverlay) closeModal(); });
tabBtns.forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));

// ============ Buy plan buttons -> checkout (wired in api.js) ============
document.querySelectorAll('.buy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const plan = btn.dataset.plan;
    const priceSpan = btn.closest('.price-card').querySelector('[data-base]');
    const price = Number(priceSpan.textContent);
    window.startCheckout(plan, price);
  });
});

document.getElementById('downloadBtn').addEventListener('click', () => {
  document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
});
