
// Mobile nav
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.getElementById('siteNav');
if (navToggle && siteNav){
  navToggle.addEventListener('click',()=>{
    const open = siteNav.style.display === 'flex';
    siteNav.style.display = open ? 'none' : 'flex';
    navToggle.setAttribute('aria-expanded', String(!open));
  });
}

// Language switcher
const langBtns = document.querySelectorAll('.lang-switch button');
let currentLang = localStorage.getItem('lang') || 'fr';
function applyI18N(lang){
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const path = el.getAttribute('data-i18n').split('.');
    let ref = I18N[lang];
    path.forEach(k => ref = ref ? ref[k] : null);
    if (Array.isArray(ref)) return; // arrays used in lists above
    if (typeof ref === 'string'){ el.textContent = ref; }
  });
  langBtns.forEach(b=>b.classList.toggle('active', b.dataset.lang===lang));
  document.documentElement.lang = lang;
}
langBtns.forEach(btn=>btn.addEventListener('click',()=>applyI18N(btn.dataset.lang)));
applyI18N(currentLang);

// Activities and calendar removed; using Google Calendar iframe instead

// Donate buttons
const donOnce = document.getElementById('donOnce');
const donMonthly = document.getElementById('donMonthly');
if (donOnce){ donOnce.addEventListener('click', ()=>alert('Demo Stripe Checkout – one-time')); }
if (donMonthly){ donMonthly.addEventListener('click', ()=>alert('Demo Stripe Checkout – monthly')); }

// Volunteer form
const volForm = document.getElementById('volForm');
if (volForm){
  volForm.addEventListener('submit', e=>{
    e.preventDefault();
    alert(currentLang==='fr' ? 'Merci pour votre candidature !' : 'Thanks for applying!');
  });
}

// Contact form
const contactForm = document.getElementById('contactForm');
if (contactForm){
  contactForm.addEventListener('submit', e=>{
    e.preventDefault();
    alert(currentLang==='fr' ? 'Message envoyé. Merci !' : 'Message sent. Thank you!');
  });
}

// Blog removed

// Gallery: use local stable images
const gallery = document.getElementById('galleryGrid');
if (gallery){
  const imgs = [
  "assets/images/0e95de43-9be8-483b-a2d7-0a0a52ab6114.JPG",
  "assets/images/CanadianFootballTalents.jpg",
  "assets/images/logo.jpg"
];
  gallery.innerHTML = imgs.map(u=>`<img src="${u}" alt="JCA">`).join('');
}

// Calendar generation removed

// Accessibility: close dropdown on outside click (mobile)
document.addEventListener('click', (e)=>{
  const dd = document.querySelector('.nav-dropdown');
  if (!dd) return;
  if (!dd.contains(e.target)){
    const menu = dd.querySelector('.dropdown-menu');
    if (menu) menu.style.display = 'none';
  } else {
    const menu = dd.querySelector('.dropdown-menu');
    if (menu) menu.style.display = 'block';
  }
});
