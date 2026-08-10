/* FINE GROUP — shared behaviour: intro, contact pop-up, mobile nav, reveals */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Mobile nav toggle */
  var btn = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
  }

  /* Contact pop-up (mailto). Any .contact-open opens it. */
  var modal = document.getElementById('contact-modal');
  function openContact(e) { if (e) e.preventDefault(); if (modal) modal.hidden = false; }
  function closeContact() { if (modal) modal.hidden = true; }
  document.querySelectorAll('.contact-open').forEach(function (el) {
    el.addEventListener('click', openContact);
  });
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-close')) closeContact();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeContact();
    });
  }

  /* One-time intro: centre logo → settles into the header. Once per session. */
  var intro = document.querySelector('.intro');
  if (intro) {
    var seen = false;
    try { seen = sessionStorage.getItem('fineIntro') === '1'; } catch (e) {}
    if (reduce || seen) {
      intro.style.display = 'none';
    } else {
      intro.classList.add('intro--play');
      intro.addEventListener('animationend', function () {
        intro.classList.remove('intro--play');
        intro.style.display = 'none';
      }, { once: true });
      try { sessionStorage.setItem('fineIntro', '1'); } catch (e) {}
    }
  }

  if (reduce) return;

  /* Sections fade + rise on scroll */
  var els = document.querySelectorAll('.rise');
  if (!els.length || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  els.forEach(function (el) { io.observe(el); });
})();
