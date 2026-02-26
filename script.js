// === LANGUAGE SYSTEM ===
let currentLang = 'en';

function setLang(lang) {
  currentLang = lang;

  // Update all elements with data-en / data-pt
  document.querySelectorAll('[data-en]').forEach(el => {
    el.textContent = el.getAttribute(`data-${lang}`);
  });

  // Update html lang attribute
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

  // Update active button
  document.getElementById('btn-en')?.classList.toggle('active', lang === 'en');
  document.getElementById('btn-pt')?.classList.toggle('active', lang === 'pt');

  // Update select options
  document.querySelectorAll('select option[data-en]').forEach(opt => {
    opt.textContent = opt.getAttribute(`data-${lang}`);
  });

  // Update placeholders & labels with data attributes
  document.querySelectorAll('input[data-en], textarea[data-en]').forEach(el => {
    el.placeholder = el.getAttribute(`data-${lang}`) || ' ';
  });

  // Save preference
  localStorage.setItem('luxus_lang', lang);
}

// === NAVBAR SCROLL EFFECT ===
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (window.scrollY > 60) {
    nav.style.padding = '0.8rem 4rem';
  } else {
    nav.style.padding = '1.2rem 4rem';
  }
});

// === SMOOTH SCROLL FOR ANCHOR LINKS ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// === CONTACT FORM ===
function handleForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const original = btn.textContent;
  btn.textContent = currentLang === 'pt' ? 'Enviado! ✓' : 'Sent! ✓';
  btn.style.background = '#4CAF50';
  btn.style.borderColor = '#4CAF50';
  setTimeout(() => {
    btn.textContent = original;
    btn.style.background = '';
    btn.style.borderColor = '';
    e.target.reset();
  }, 3000);
}

// === SCROLL REVEAL ANIMATION ===
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Apply to sections
document.querySelectorAll('.service-item, .col-card, .about-stat').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// === INIT: Load saved language ===
document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('luxus_lang') || 'en';
  setLang(saved);
});
