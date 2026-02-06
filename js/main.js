/**
 * 株式会社ENISHI - Main JavaScript
 * "Turning Point In Life"
 */

(function () {
  'use strict';

  /* ============================================================
     1. LOADING ANIMATION
     ============================================================ */
  const loader = document.querySelector('.loader');

  function hideLoader() {
    if (!loader) return;
    loader.classList.add('hide');
    document.body.classList.remove('loading');
    setTimeout(() => {
      loader.style.display = 'none';
    }, 600);
  }

  window.addEventListener('load', function () {
    setTimeout(hideLoader, 2800);
  });

  // Fallback: force hide after 5 seconds
  setTimeout(hideLoader, 5000);

  /* ============================================================
     2. HEADER SCROLL EFFECT
     ============================================================ */
  const header = document.querySelector('.header');
  let lastScrollY = 0;

  function handleScroll() {
    const currentScrollY = window.scrollY;

    if (header) {
      if (currentScrollY > 60) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Page top button
    const pageTop = document.querySelector('.page-top');
    if (pageTop) {
      if (currentScrollY > 400) {
        pageTop.classList.add('visible');
      } else {
        pageTop.classList.remove('visible');
      }
    }

    lastScrollY = currentScrollY;
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ============================================================
     4. MOBILE NAVIGATION
     ============================================================ */
  const menuToggle = document.querySelector('.menu-toggle');
  const navOverlay = document.querySelector('.nav-mobile-overlay');

  if (menuToggle && navOverlay) {
    menuToggle.addEventListener('click', function () {
      menuToggle.classList.toggle('active');
      navOverlay.classList.toggle('active');
      document.body.style.overflow = navOverlay.classList.contains('active') ? 'hidden' : '';
    });

    // Close on nav link click
    navOverlay.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        menuToggle.classList.remove('active');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });

    // Close on ESC
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navOverlay.classList.contains('active')) {
        menuToggle.classList.remove('active');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });

    // Close on resize above tablet
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1024 && navOverlay.classList.contains('active')) {
        menuToggle.classList.remove('active');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  /* ============================================================
     5. SCROLL ANIMATIONS (Intersection Observer)
     ============================================================ */
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  const scrollObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        scrollObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .scale-in').forEach(function (el) {
    scrollObserver.observe(el);
  });

  /* ============================================================
     6. PAGE TOP BUTTON
     ============================================================ */
  const pageTopBtn = document.querySelector('.page-top');
  if (pageTopBtn) {
    pageTopBtn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ============================================================
     7. SMOOTH SCROLL FOR ANCHOR LINKS
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 0;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  /* ============================================================
     8. FAQ ACCORDION
     ============================================================ */
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = this.closest('.faq-item');
      const isActive = item.classList.contains('active');

      // Close all other FAQ items
      document.querySelectorAll('.faq-item.active').forEach(function (activeItem) {
        if (activeItem !== item) {
          activeItem.classList.remove('active');
        }
      });

      item.classList.toggle('active', !isActive);
    });
  });

  /* ============================================================
     9. JOB LISTING ACCORDION
     ============================================================ */
  document.querySelectorAll('.job-listing-header').forEach(function (header) {
    header.addEventListener('click', function () {
      const listing = this.closest('.job-listing');
      const isActive = listing.classList.contains('active');

      document.querySelectorAll('.job-listing.active').forEach(function (activeListing) {
        if (activeListing !== listing) {
          activeListing.classList.remove('active');
        }
      });

      listing.classList.toggle('active', !isActive);
    });
  });

  /* ============================================================
     10. FORM VALIDATION (Contact Page)
     ============================================================ */
  const contactForm = document.querySelector('.contact-form form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      let isValid = true;
      const requiredFields = contactForm.querySelectorAll('[required]');

      requiredFields.forEach(function (field) {
        if (!field.value.trim()) {
          isValid = false;
          field.style.borderColor = '#e74c3c';
          field.addEventListener('input', function handler() {
            if (field.value.trim()) {
              field.style.borderColor = '';
              field.removeEventListener('input', handler);
            }
          });
        }
      });

      // Email validation
      const emailField = contactForm.querySelector('input[type="email"]');
      if (emailField && emailField.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailField.value)) {
          isValid = false;
          emailField.style.borderColor = '#e74c3c';
        }
      }

      if (isValid) {
        // In production, this would submit to a server
        alert('お問い合わせありがとうございます。\n内容を確認の上、担当者よりご連絡いたします。');
        contactForm.reset();
      }
    });
  }

  /* ============================================================
     11. COPYRIGHT YEAR
     ============================================================ */
  const yearEl = document.querySelector('.current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ============================================================
     12. HERO PARALLAX & FADE
     ============================================================ */
  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    const heroBg = heroSection.querySelector('.hero-bg');
    const heroContent = heroSection.querySelector('.hero-content');
    const heroSides = heroSection.querySelectorAll('.hero-side');
    const heroCorners = heroSection.querySelectorAll('.hero-corner');
    const heroGeos = heroSection.querySelectorAll('.hero-geo');
    const vh = window.innerHeight;

    function heroParallax() {
      const scrolled = window.scrollY;
      if (scrolled > vh) return;

      var progress = scrolled / vh; // 0 → 1

      // Background parallax
      if (heroBg) {
        heroBg.style.transform = 'translateY(' + (scrolled * 0.35) + 'px)';
      }

      // Content fade & lift
      if (heroContent) {
        heroContent.style.opacity = 1 - progress * 1.4;
        heroContent.style.transform = 'translateY(' + (scrolled * -0.15) + 'px)';
      }

      // Side elements fade
      heroSides.forEach(function (el) {
        el.style.opacity = Math.max(0, 1 - progress * 2);
      });

      // Corner frames fade
      heroCorners.forEach(function (el) {
        el.style.opacity = Math.max(0, 1 - progress * 2.5);
      });

      // Geos fade
      heroGeos.forEach(function (el) {
        el.style.opacity = Math.max(0, 1 - progress * 2);
      });
    }

    window.addEventListener('scroll', heroParallax, { passive: true });
  }

})();
