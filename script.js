/* =============================================
   IDR — Institute of Digital Risk
   script.js
============================================= */

// --- Navbar scroll shadow ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// --- Hamburger menu ---
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close menu when a nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', false);
  });
});

// --- Smooth scroll ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 72; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// --- Scroll Reveal (Intersection Observer) ---
const revealEls = document.querySelectorAll('.reveal, .reveal-delay');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach(el => revealObserver.observe(el));

// --- Staggered card reveals ---
const staggerGroups = [
  '.services-grid .service-card',
  '.pipeline-steps .pipeline-step',
  '.about-pillars .pillar-item',
];

staggerGroups.forEach(selector => {
  const els = document.querySelectorAll(selector);
  els.forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.1}s`;
  });
});

// --- Contact Form Validation ---
const form        = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

function showError(fieldId, errorId, message) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  field.classList.add('error');
  error.textContent = message;
}

function clearError(fieldId, errorId) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  field.classList.remove('error');
  error.textContent = '';
}

function validateForm() {
  let valid = true;

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Name
  if (!name) {
    showError('name', 'nameError', 'Please enter your name.');
    valid = false;
  } else {
    clearError('name', 'nameError');
  }

  // Email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    showError('email', 'emailError', 'Please enter your email address.');
    valid = false;
  } else if (!emailPattern.test(email)) {
    showError('email', 'emailError', 'Please enter a valid email address.');
    valid = false;
  } else {
    clearError('email', 'emailError');
  }

  // Message
  if (!message) {
    showError('message', 'messageError', 'Please enter a message.');
    valid = false;
  } else {
    clearError('message', 'messageError');
  }

  return valid;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  if (!validateForm()) return;

  // Log to console (no backend)
  console.log('IDR Form Submission:', {
    name:    document.getElementById('name').value.trim(),
    email:   document.getElementById('email').value.trim(),
    message: document.getElementById('message').value.trim(),
  });

  // Show success
  form.reset();
  formSuccess.classList.add('show');
  setTimeout(() => formSuccess.classList.remove('show'), 5000);
});

// Live clear errors on input
['name', 'email', 'message'].forEach(id => {
  document.getElementById(id).addEventListener('input', () => {
    clearError(id, id + 'Error');
  });
});