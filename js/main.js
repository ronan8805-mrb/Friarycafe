/**
 * The Friary Cafe — Main JavaScript
 * Handles mobile navigation, call modal, and booking form submission.
 * No external dependencies.
 */

(function () {
  'use strict';

  /* --- Mobile navigation toggle --- */
  var navToggle = document.querySelector('.nav-toggle');
  var mainNav = document.querySelector('.main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    /* Close nav when a link is tapped on mobile */
    mainNav.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth < 768) {
          mainNav.classList.remove('is-open');
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.setAttribute('aria-label', 'Open navigation menu');
        }
      });
    });

    /* Close nav on resize to desktop */
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 768) {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* --- Call Cafe modal --- */
  var callOverlay = document.getElementById('call-modal');
  var callTriggers = document.querySelectorAll('[data-call-modal]');
  var callCloseBtn = document.querySelector('[data-call-close]');

  function openCallModal() {
    if (!callOverlay) return;
    callOverlay.classList.add('is-visible');
    callOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCallModal() {
    if (!callOverlay) return;
    callOverlay.classList.remove('is-visible');
    callOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  callTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', openCallModal);
  });

  if (callCloseBtn) {
    callCloseBtn.addEventListener('click', closeCallModal);
  }

  if (callOverlay) {
    callOverlay.addEventListener('click', function (e) {
      if (e.target === callOverlay) {
        closeCallModal();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && callOverlay && callOverlay.classList.contains('is-visible')) {
      closeCallModal();
    }
  });

  /* --- Booking form handling --- */
  var bookingForm = document.getElementById('booking-form');
  var formSuccess = document.getElementById('form-success');

  if (bookingForm) {
    /* Set minimum booking date to today */
    var dateInput = bookingForm.querySelector('#booking-date');
    if (dateInput) {
      var today = new Date();
      var yyyy = today.getFullYear();
      var mm = String(today.getMonth() + 1).padStart(2, '0');
      var dd = String(today.getDate()).padStart(2, '0');
      dateInput.setAttribute('min', yyyy + '-' + mm + '-' + dd);
    }

    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!bookingForm.checkValidity()) {
        bookingForm.reportValidity();
        return;
      }

      /* Simulate successful submission — no backend configured */
      bookingForm.reset();

      if (formSuccess) {
        formSuccess.classList.add('is-visible');
        formSuccess.setAttribute('tabindex', '-1');
        formSuccess.focus();

        setTimeout(function () {
          formSuccess.classList.remove('is-visible');
        }, 6000);
      }
    });
  }
})();