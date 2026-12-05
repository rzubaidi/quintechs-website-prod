/* Quintechs — site behaviour. No dependencies. */
(function () {
  'use strict';

  /* Sticky header shadow */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Mobile navigation */
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* Demo-request modal (Microsoft Form) — native <dialog> handles focus trapping and Esc */
  var modal = document.getElementById('demo-modal');
  if (modal && typeof modal.showModal === 'function') {
    var lastFocus = null;
    var openModal = function () {
      if (modal.open) return;
      lastFocus = document.activeElement;
      var frame = modal.querySelector('iframe');
      if (frame && !frame.getAttribute('src')) frame.setAttribute('src', frame.dataset.src);
      modal.showModal();
      document.body.classList.add('modal-open');
      var close = modal.querySelector('.modal__close');
      if (close) close.focus();
    };
    modal.addEventListener('close', function () {
      document.body.classList.remove('modal-open');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    });
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-open-demo]')) { e.preventDefault(); openModal(); }
      else if (e.target.closest('.modal__close') || e.target === modal) modal.close();
    });
  } else {
    /* Very old browsers: fall back to opening the form in a new tab */
    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-open-demo]');
      var frame = modal && modal.querySelector('iframe');
      if (trigger && frame) { e.preventDefault(); window.open(frame.dataset.src, '_blank', 'noopener'); }
    });
  }

  /* Keep the copyright year current */
  var year = String(new Date().getFullYear());
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = year; });

  /* Scroll reveal */
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if (!('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reveals.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }

  /* Highlight the section currently in view (homepage nav) */
  var sections = document.querySelectorAll('main section[id]');
  var navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  if (sections.length && navAnchors.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navAnchors.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }
})();
