/*
Program name : script.js
Description  : Theme toggle, cookie toast, collapse handlers, and validation.
Author       : Exanes, Evan Prens
Date Compiled: 2026-11-11

History
Date          Description                       Programmer name
2026-11-11    Initial Implementation            EPPE
2026-11-11    Carousel count and tooltips       EPPE
2026-11-11    Consent-gated Google map          EPPE
2026-11-11    Header scroll state               EPPE
2026-12-07    Offcanvas mobile drawer           EPPE
*/

// Initialize interactive behaviors once DOM is fully parsed
document.addEventListener('DOMContentLoaded', function () {
  initThemeToggle();
  initCookieToast();
  initNavbarOffcanvas();
  initCertificateCollapse();
  initFormValidation();
  initTestimonials();
  initTooltips();
  initMaps();
  initHeaderScroll();
});

// Manage dark and light mode selection with persistence
function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggle');
  if (!toggleBtn) return;

  const updateToggleUI = function (currentTheme) {
    const isDark = currentTheme === 'dark';
    toggleBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    toggleBtn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    const icon = toggleBtn.querySelector('i');
    if (icon) {
      icon.className = isDark ? 'bi bi-sun-fill' : 'bi bi-moon';
    }
  };

  let activeTheme = document.documentElement.getAttribute('data-bs-theme') || 'light';
  updateToggleUI(activeTheme);

  toggleBtn.addEventListener('click', function () {
    const nextTheme = document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-bs-theme', nextTheme);
    try {
      localStorage.setItem('theme', nextTheme);
    } catch (e) {
      // Storage unavailable in private browsing mode
    }
    updateToggleUI(nextTheme);
  });
}

// Manage cookie banner toast display and consent persistence
function initCookieToast() {
  const toastEl = document.getElementById('cookieToast');
  if (!toastEl || typeof bootstrap === 'undefined') return;

  const toastInstance = bootstrap.Toast.getOrCreateInstance(toastEl, { autohide: false });
  let savedConsent = null;

  try {
    savedConsent = localStorage.getItem('cookieConsent');
  } catch (e) {
    // Storage unavailable
  }

  if (!savedConsent) {
    toastInstance.show();
  }

  const allowBtn = document.getElementById('cookieAllowBtn');
  if (allowBtn) {
    allowBtn.addEventListener('click', function () {
      try {
        localStorage.setItem('cookieConsent', 'allowed');
      } catch (e) {}
      mountMaps(true);
      toastInstance.hide();
    });
  }

  const declineBtn = document.getElementById('cookieDeclineBtn');
  if (declineBtn) {
    declineBtn.addEventListener('click', function () {
      try {
        localStorage.setItem('cookieConsent', 'declined');
      } catch (e) {}
      mountMaps(false);
      toastInstance.hide();
    });
  }

  const settingsBtns = document.querySelectorAll('#cookieSettingsBtn, [data-action="cookie-settings"]');
  settingsBtns.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      toastInstance.show();
    });
  });
}

// Sync navbar toggler icon with Offcanvas drawer and close drawer on in-page links
function initNavbarOffcanvas() {
  const navOffcanvas = document.getElementById('primaryNavOffcanvas');
  const togglerBtn = document.getElementById('navbarTogglerBtn');
  if (!navOffcanvas || !togglerBtn) return;

  const icon = togglerBtn.querySelector('i');

  navOffcanvas.addEventListener('show.bs.offcanvas', function () {
    if (icon) icon.className = 'bi bi-x-lg';
    togglerBtn.setAttribute('aria-expanded', 'true');
  });

  navOffcanvas.addEventListener('hide.bs.offcanvas', function () {
    if (icon) icon.className = 'bi bi-list';
    togglerBtn.setAttribute('aria-expanded', 'false');
  });

  if (typeof bootstrap !== 'undefined') {
    navOffcanvas.querySelectorAll('a.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        const instance = bootstrap.Offcanvas.getInstance(navOffcanvas);
        if (instance) instance.hide();
      });
    });
  }
}

// Manage certificate list collapse button text and icon state
function initCertificateCollapse() {
  const certCollapse = document.getElementById('certificatesCollapse');
  const toggleBtn = document.getElementById('toggleCertificatesBtn');
  if (!certCollapse || !toggleBtn) return;

  certCollapse.addEventListener('show.bs.collapse', function () {
    toggleBtn.innerHTML = '<i class="bi bi-dash-lg me-2" aria-hidden="true"></i>Hide the certificates';
    toggleBtn.setAttribute('aria-expanded', 'true');
  });

  certCollapse.addEventListener('hide.bs.collapse', function () {
    toggleBtn.innerHTML = '<i class="bi bi-plus-lg me-2" aria-hidden="true"></i>Show all 33 certificates';
    toggleBtn.setAttribute('aria-expanded', 'false');
  });
}

// Validate contact form inputs and trigger offline success feedback
function initFormValidation() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  const successAlert = document.getElementById('formSuccessAlert');

  contactForm.addEventListener('submit', function (event) {
    if (!contactForm.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
      contactForm.classList.add('was-validated');
      if (successAlert) {
        successAlert.classList.add('d-none');
      }
    } else {
      event.preventDefault();
      contactForm.classList.remove('was-validated');
      contactForm.reset();
      if (successAlert) {
        successAlert.classList.remove('d-none');
        successAlert.focus();
      }
    }
  });
}

// Show "n / 3" under the testimonial carousel and keep it in step with the slide
function initTestimonials() {
  const carousel = document.getElementById('testimonialCarousel');
  const count = document.getElementById('testimonialCount');
  if (!carousel || !count) return;
  const total = carousel.querySelectorAll('.carousel-item').length;
  carousel.addEventListener('slid.bs.carousel', function (event) {
    count.textContent = (event.to + 1) + ' / ' + total;
  });
}

// Switch on Bootstrap tooltips for the AEO and GEO abbreviations (they also open on keyboard focus)
function initTooltips() {
  if (typeof bootstrap === 'undefined') return;
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(function (el) {
    bootstrap.Tooltip.getOrCreateInstance(el);
  });
}

// Put the Google Map in place of its "switched off" notice (only after the visitor allows embeds or clicks Load the map)
function mountMap(card) {
  const frame = card.querySelector('.ratio');
  const gate = card.querySelector('.map-gate');
  if (!frame || !gate || frame.querySelector('iframe')) return;
  const iframe = document.createElement('iframe');
  iframe.src = card.getAttribute('data-map-src');
  iframe.title = card.getAttribute('data-map-title') || 'Map';
  iframe.className = 'border-0';
  iframe.loading = 'lazy';
  iframe.referrerPolicy = 'no-referrer-when-downgrade';
  frame.appendChild(iframe);
  gate.classList.add('d-none');
}

// Take the map out again and show the notice (the visitor declined embeds)
function unmountMap(card) {
  const iframe = card.querySelector('iframe');
  const gate = card.querySelector('.map-gate');
  if (iframe) iframe.remove();
  if (gate) gate.classList.remove('d-none');
}

// Mount every map when embeds are allowed, unmount them when declined
function mountMaps(allowed) {
  document.querySelectorAll('[data-map-src]').forEach(function (card) {
    if (allowed) { mountMap(card); } else { unmountMap(card); }
  });
}

// Wire the "Load the map" button and mount the map on load when embeds were allowed earlier
function initMaps() {
  document.querySelectorAll('[data-map-load]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      mountMap(btn.closest('[data-map-src]'));
    });
  });
  let consent = null;
  try { consent = localStorage.getItem('cookieConsent'); } catch (e) {}
  if (consent === 'allowed') mountMaps(true);
}

// Turn the floating header blue once the page has scrolled: a 24px sentinel at the very top is watched
// with an IntersectionObserver (no scroll listener), the same method as the live site
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header || !('IntersectionObserver' in window)) return;
  const sentinel = document.createElement('div');
  sentinel.setAttribute('aria-hidden', 'true');
  sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:24px;pointer-events:none;';
  document.body.insertBefore(sentinel, document.body.firstChild);
  new IntersectionObserver(function (entries) {
    header.classList.toggle('is-scrolled', !entries[entries.length - 1].isIntersecting);
  }).observe(sentinel);
}
