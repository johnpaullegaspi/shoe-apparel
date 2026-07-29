/* ======================================================
   SHOE BRAND WEBSITE — MAIN JAVASCRIPT
   ======================================================
   This file handles: navigation, mobile menu, scroll
   animations, scroll-to-top, and shared utilities.
   ====================================================== */

(function() {
  'use strict';

  // ======================================================
  // DOM REFERENCES
  // ======================================================
  const nav         = document.getElementById('nav');
  const navToggle   = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const scrollTopBtn = document.getElementById('scrollTop');

  // ======================================================
  // MOBILE MENU
  // ======================================================
  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', function() {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      navToggle.classList.toggle('is-active');
      navToggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on backdrop click
    mobileDrawer.querySelector('.mobile-drawer-backdrop').addEventListener('click', function() {
      mobileDrawer.classList.remove('is-open');
      navToggle.classList.remove('is-active');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });

    // Close on link click
    mobileDrawer.querySelectorAll('.mobile-drawer-link').forEach(function(link) {
      link.addEventListener('click', function() {
        mobileDrawer.classList.remove('is-open');
        navToggle.classList.remove('is-active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // ======================================================
  // SCROLL HANDLERS
  // ======================================================
  function onScroll() {
    const y = window.scrollY;

    // Nav background
    if (nav) {
      nav.classList.toggle('is-scrolled', y > 20);
    }

    // Scroll-to-top button
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('is-visible', y > 600);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Scroll to top
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ======================================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ======================================================
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = nav ? nav.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  // ======================================================
  // INTERSECTION OBSERVER — SCROLL ANIMATIONS
  // ======================================================
  const animObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        animObserver.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.08
  });

  document.querySelectorAll('.animate-on-scroll').forEach(function(el) {
    animObserver.observe(el);
  });

  // ======================================================
  // ACTIVE NAV LINK HIGHLIGHTING
  // ======================================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function highlightNav() {
    const pos = window.scrollY + (nav ? nav.offsetHeight + 80 : 80);
    sections.forEach(function(section) {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute('id');
      if (pos >= top && pos < bottom) {
        navLinks.forEach(function(link) {
          link.classList.remove('is-active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('is-active');
          }
        });
      }
    });
  }
  if (sections.length > 0 && navLinks.length > 0) {
    window.addEventListener('scroll', highlightNav, { passive: true });
  }

  // ======================================================
  // TESTIMONIAL CAROUSEL (if present)
  // ======================================================
  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const testimonialDots   = document.querySelectorAll('.testimonial-dot');
  let currentSlide = 0;
  let testimonialInterval;

  function showSlide(index) {
    testimonialSlides.forEach(function(s, i) {
      s.classList.toggle('is-active', i === index);
    });
    testimonialDots.forEach(function(d, i) {
      d.classList.toggle('is-active', i === index);
    });
    currentSlide = index;
  }

  function nextSlide() {
    showSlide((currentSlide + 1) % testimonialSlides.length);
  }

  if (testimonialSlides.length > 0) {
    showSlide(0);
    testimonialInterval = setInterval(nextSlide, 5000);

    testimonialDots.forEach(function(dot, i) {
      dot.addEventListener('click', function() {
        clearInterval(testimonialInterval);
        showSlide(i);
        testimonialInterval = setInterval(nextSlide, 5000);
      });
    });
  }

  // ======================================================
  // PRODUCT GALLERY THUMB SWITCHER (if present)
  // ======================================================
  const mainImage = document.querySelector('.product-gallery-main img');
  const thumbs = document.querySelectorAll('.product-gallery-thumb');

  if (mainImage && thumbs.length > 0) {
    thumbs.forEach(function(thumb) {
      thumb.addEventListener('click', function() {
        const src = this.querySelector('img').getAttribute('src');
        mainImage.setAttribute('src', src);
        thumbs.forEach(function(t) { t.classList.remove('is-active'); });
        this.classList.add('is-active');
      });
    });
    thumbs[0].classList.add('is-active');
  }

  // ======================================================
  // FILTER BUTTONS (Collections page)
  // ======================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('[data-category]');

  filterBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      const filter = this.getAttribute('data-filter');

      filterBtns.forEach(function(b) { b.classList.remove('is-active'); });
      this.classList.add('is-active');

      productCards.forEach(function(card) {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = '';
          card.classList.add('animate-on-scroll', 'is-visible');
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ======================================================
  // NEWSLETTER FORM (placeholder — wire to your endpoint)
  // ======================================================
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const input = this.querySelector('input[type="email"]');
      if (input && input.value) {
        // ======================================================
        // UPDATE THIS: Replace with your form endpoint
        // Example: fetch('https://formspree.io/f/YOUR_FORM_ID', ...)
        // ======================================================
        alert('Thank you for subscribing! (Wire this to your email service)');
        input.value = '';
      }
    });
  }

  // ======================================================
  // CONTACT FORM (placeholder — wire to your endpoint)
  // ======================================================
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      // ======================================================
      // UPDATE THIS: Replace with your form endpoint
      // Options: Formspree, Netlify Forms, Getform, etc.
      // ======================================================
      alert('Message sent! (Wire this to your form backend)');
      this.reset();
    });
  }

})();
