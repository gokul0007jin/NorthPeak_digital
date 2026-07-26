/**
 * NorthPeak Digital — main.js (Imperial Edition)
 * Handles: Nav scroll, mobile menu, scroll reveals,
 *          counter animation, form validation, parallax cursor
 * Zero external dependencies. Vanilla JS only.
 */

'use strict';

/* ================================================
   UTILITIES
   ================================================ */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function debounce(fn, ms) {
  let t;
  return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}

/* ================================================
   1. HEADER — SCROLL STATE
   ================================================ */
(function initNav() {
  const header = $('#site-header');
  if (!header) return;

  const update = () => header.classList.toggle('scrolled', window.scrollY > 30);
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

/* ================================================
   2. MOBILE MENU
   ================================================ */
(function initMobileMenu() {
  const toggle = $('.nav__toggle');
  const menu   = $('.nav__menu');
  if (!toggle || !menu) return;

  function open() {
    menu.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  toggle.addEventListener('click', () =>
    toggle.getAttribute('aria-expanded') === 'true' ? close() : open()
  );

  $$('.nav__link, .nav__cta', menu).forEach(l => l.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { close(); toggle.focus(); } });
  document.addEventListener('click', e => {
    if (menu.classList.contains('is-open') && !menu.contains(e.target) && !toggle.contains(e.target)) close();
  });
})();

/* ================================================
   3. SMOOTH SCROLL (polyfill for anchor links)
   ================================================ */
(function initSmooth() {
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href').slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();

/* ================================================
   4. SCROLL REVEAL (IntersectionObserver)
   ================================================ */
(function initReveal() {
  /* Selectors to receive .reveal class */
  const singleReveal = [
    '.section__header',
    '.hero__content',
    '.hero__terminal-wrap',
    '.contact__info',
    '.contact__form-wrap',
    '.pricing__note',
  ];

  /* Selectors whose direct children stagger */
  const staggerParents = [
    '.services__bento',
    '.metrics-imperial',
    '.testimonials-imperial',
    '.cases-strip',
    '.pricing__grid',
  ];

  singleReveal.forEach(sel => {
    $$(sel).forEach(el => {
      if (!el.classList.contains('reveal') && !el.classList.contains('reveal-stagger'))
        el.classList.add('reveal');
    });
  });

  staggerParents.forEach(sel => {
    $$(sel).forEach(parent => {
      /* Remove individual reveal from children, then add stagger to parent */
      $$(':scope > *', parent).forEach(child => child.classList.remove('reveal'));
      parent.classList.add('reveal-stagger');
    });
  });

  if (!('IntersectionObserver' in window)) {
    $$('.reveal, .reveal-stagger').forEach(el => el.classList.add('in-view'));
    return;
  }

  const obs = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in-view'); obs.unobserve(e.target); }
    }),
    { threshold: 0.10, rootMargin: '0px 0px -40px 0px' }
  );

  $$('.reveal, .reveal-stagger').forEach(el => obs.observe(el));
})();

/* ================================================
   5. ACTIVE NAV LINK ON SCROLL
   ================================================ */
(function initActiveNav() {
  const sections = $$('section[id]');
  const links    = $$('.nav__link');
  if (!sections.length || !links.length) return;

  const obs = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.getAttribute('id');
        links.forEach(l => l.classList.toggle('nav__link--active', l.getAttribute('href') === `#${id}`));
      }
    }),
    { threshold: 0.35 }
  );

  sections.forEach(s => obs.observe(s));
})();

/* ================================================
   6. NUMBER COUNTER ANIMATION
   Animates metric values up from 0 to target.
   ================================================ */
(function initCounters() {
  const targets = $$('[data-count]');
  if (!targets.length) return;

  /**
   * Eases a value using a cubic ease-out curve.
   */
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

  /**
   * Animate one counter element.
   * @param {HTMLElement} el
   */
  function animateCounter(el) {
    const target   = parseFloat(el.getAttribute('data-count'));
    const suffix   = el.getAttribute('data-suffix') || '';
    const isFloat  = el.getAttribute('data-float') !== null;
    const duration = 1800; // ms
    const start    = performance.now();

    function tick(now) {
      const elapsed  = Math.min(now - start, duration);
      const progress = easeOut(elapsed / duration);
      const value    = target * progress;

      if (Number.isInteger(target) && !isFloat) {
        el.textContent = Math.round(value).toLocaleString() + suffix;
      } else {
        el.textContent = value.toFixed(1) + suffix;
      }

      if (elapsed < duration) requestAnimationFrame(tick);
      else el.textContent = (Number.isInteger(target) && !isFloat)
        ? target.toLocaleString() + suffix
        : target.toFixed(1) + suffix;
    }

    requestAnimationFrame(tick);
  }

  if (!('IntersectionObserver' in window)) {
    targets.forEach(el => animateCounter(el));
    return;
  }

  const obs = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        obs.unobserve(e.target);
      }
    }),
    { threshold: 0.5 }
  );

  targets.forEach(el => obs.observe(el));
})();

/* ================================================
   7. HERO ATMOSPHERE — CURSOR PARALLAX
   Subtle parallax on the atmospheric glow orbs.
   ================================================ */
(function initParallax() {
  const glows = $$('.atm-glow');
  if (!glows.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let mouseX = 0, mouseY = 0;
  let curX = 0, curY = 0;
  let rafId = null;

  document.addEventListener('mousemove', e => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;   // -1 to 1
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  function animate() {
    // Smooth interpolation (lerp)
    curX += (mouseX - curX) * 0.04;
    curY += (mouseY - curY) * 0.04;

    glows.forEach((glow, i) => {
      const factor = i === 0 ? 1 : -0.8;
      glow.style.transform = `translate(${curX * 28 * factor}px, ${curY * 18 * factor}px)`;
    });

    rafId = requestAnimationFrame(animate);
  }

  animate();

  // Cleanup on visibility change
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(rafId);
    else rafId = requestAnimationFrame(animate);
  });
})();

/* ================================================
   8. CONTACT FORM — VALIDATION & SUBMISSION
   ================================================ */
(function initForm() {
  const form       = $('#contact-form');
  if (!form) return;

  const submitBtn  = $('#form-submit');
  const successEl  = $('#form-success');

  const fields = {
    name:    { input: $('#field-name'),    error: $('#err-name'),    rules: ['required', 'minLength:2'] },
    email:   { input: $('#field-email'),   error: $('#err-email'),   rules: ['required', 'email'] },
    message: { input: $('#field-message'), error: $('#err-message'), rules: ['required', 'minLength:20'] },
  };

  /* Validators */
  const validators = {
    required:  v => v.trim().length > 0                      || 'This field is required',
    email:     v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Enter a valid email address',
    minLength: (v, n) => v.trim().length >= Number(n)        || `Minimum ${n} characters required`,
  };

  function validateField({ input, error, rules }) {
    const val = input.value;
    let msg = '';
    for (const rule of rules) {
      const [name, ...args] = rule.split(':');
      const result = validators[name]?.(val, ...args);
      if (result !== true) { msg = result || 'Invalid'; break; }
    }
    if (msg) {
      input.classList.add('is-invalid');
      input.classList.remove('is-valid');
      error.textContent = msg;
      input.setAttribute('aria-invalid', 'true');
      return false;
    }
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    error.textContent = '';
    input.setAttribute('aria-invalid', 'false');
    return true;
  }

  function validateAll() {
    return Object.values(fields).reduce((acc, f) => validateField(f) && acc, true);
  }

  /* Attach live validation */
  Object.values(fields).forEach(f => {
    f.input.addEventListener('blur', () => { if (f.input.value.trim()) validateField(f); });
    f.input.addEventListener('input', debounce(() => {
      if (f.input.classList.contains('is-invalid') || f.input.classList.contains('is-valid')) validateField(f);
    }, 250));
  });

  /* Submit */
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!validateAll()) {
      form.querySelector('.is-invalid')?.focus();
      return;
    }

    submitBtn.classList.add('btn--loading');
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn__label').textContent = 'Sending…';

    /* Simulate async request */
    await new Promise(r => setTimeout(r, 1400));

    form.style.display = 'none';
    successEl.removeAttribute('aria-hidden');
    successEl.focus();
  });
})();
