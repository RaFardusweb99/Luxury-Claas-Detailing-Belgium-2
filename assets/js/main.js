/* ==========================================================================
   Luxury Claas Detailing — interactions
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header / progress / back to top ---------- */
  var header = document.getElementById('siteHeader');
  var bar = document.getElementById('scrollBar');
  var toTop = document.getElementById('toTop');
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    header.classList.toggle('is-scrolled', y > 24);
    toTop.classList.toggle('is-visible', y > 700);

    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var pct = max > 0 ? (y / max) * 100 : 0;
    bar.style.width = pct.toFixed(2) + '%';
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById('burger');
  var mobileMenu = document.getElementById('mobileMenu');

  function setMenu(open) {
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);
  }

  burger.addEventListener('click', function () {
    setMenu(!mobileMenu.classList.contains('is-open'));
  });

  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () { setMenu(false); });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) setMenu(false);
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 980 && mobileMenu.classList.contains('is-open')) setMenu(false);
  });

  /* ---------- Scroll spy ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var sections = navLinks.map(function (a) {
    return document.querySelector(a.getAttribute('href'));
  }).filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        navLinks.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- FAQ accordion ---------- */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  faqItems.forEach(function (item) {
    var btn = item.querySelector('.faq-item__q');
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');
      faqItems.forEach(function (other) {
        other.classList.remove('is-open');
        other.querySelector('.faq-item__q').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- Gallery lightbox ---------- */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxCap = document.getElementById('lightboxCap');
  var lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery__item').forEach(function (item) {
    item.addEventListener('click', function () {
      var full = item.getAttribute('data-full');
      var caption = item.getAttribute('data-caption') || '';
      var img = item.querySelector('img');
      lightboxImg.src = full;
      lightboxImg.alt = img ? img.alt : caption;
      lightboxCap.textContent = caption;
      if (typeof lightbox.showModal === 'function') {
        lightbox.showModal();
      } else {
        window.open(full, '_blank', 'noopener');
      }
    });
  });

  function closeLightbox() {
    if (lightbox.open) lightbox.close();
  }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  /* ---------- Pricing shortcuts ---------- */
  var serviceSelect = document.getElementById('service');
  document.querySelectorAll('[data-service]').forEach(function (link) {
    link.addEventListener('click', function () {
      var value = link.getAttribute('data-service');
      if (serviceSelect && value) {
        serviceSelect.value = value;
        serviceSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }
      window.setTimeout(function () {
        var name = document.getElementById('name');
        if (name) name.focus({ preventScroll: true });
      }, 650);
    });
  });

  /* ---------- Date min = today ---------- */
  var dateInput = document.getElementById('date');
  if (dateInput) {
    var today = new Date();
    var iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    dateInput.min = iso;
  }

  /* ---------- Booking form → WhatsApp ---------- */
  var form = document.getElementById('bookingForm');
  var status = document.getElementById('formStatus');
  var whatsappNumber = '32492806486';

  function setStatus(text, type) {
    status.textContent = text;
    status.className = 'form-status' + (type ? ' is-' + type : '');
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var required = ['name', 'phone', 'service'];
      var invalid = null;
      required.forEach(function (id) {
        var field = document.getElementById(id);
        var value = (field.value || '').trim();
        if (!value) {
          field.setAttribute('aria-invalid', 'true');
          if (!invalid) invalid = field;
        } else {
          field.removeAttribute('aria-invalid');
        }
      });

      var consent = document.getElementById('consent');
      var phoneDigits = (document.getElementById('phone').value || '').replace(/\D/g, '');

      if (invalid) {
        setStatus('Merci de compléter les champs obligatoires.', 'error');
        invalid.focus();
        return;
      }
      if (phoneDigits.length < 8) {
        var phone = document.getElementById('phone');
        phone.setAttribute('aria-invalid', 'true');
        setStatus('Merci de vérifier votre numéro de téléphone.', 'error');
        phone.focus();
        return;
      }
      if (!consent.checked) {
        setStatus('Merci d\'accepter l\'utilisation de vos données pour envoyer la demande.', 'error');
        consent.focus();
        return;
      }

      var data = {
        name: document.getElementById('name').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        vehicle: document.getElementById('vehicle').value.trim(),
        service: document.getElementById('service').value,
        date: document.getElementById('date').value,
        message: document.getElementById('message').value.trim()
      };

      var lines = [
        'Bonjour, je souhaite réserver un rendez-vous.',
        '',
        'Nom : ' + data.name,
        'Téléphone : ' + data.phone
      ];
      if (data.vehicle) lines.push('Véhicule : ' + data.vehicle);
      lines.push('Prestation : ' + data.service);
      if (data.date) lines.push('Date souhaitée : ' + data.date);
      if (data.message) lines.push('', 'Message : ' + data.message);

      var url = 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(lines.join('\n'));

      var opened = window.open(url, '_blank');
      if (opened) opened.opener = null;

      status.innerHTML = 'WhatsApp s\'ouvre avec votre demande pré-remplie. Il ne reste plus qu\'à l\'envoyer. <a href="' + url +
        '" target="_blank" rel="noopener">Rouvrir WhatsApp</a>.';
      status.className = 'form-status is-ok';
    });

    form.addEventListener('input', function (e) {
      if (e.target.matches('input, select, textarea')) {
        e.target.removeAttribute('aria-invalid');
        if (status.classList.contains('is-error')) setStatus('', '');
      }
    });
  }

  /* ---------- Year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Smooth close for menu on anchor jump ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (document.body.classList.contains('menu-open')) setMenu(false);
    });
  });
})();
