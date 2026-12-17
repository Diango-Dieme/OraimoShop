/* ============================================================
   DIANGO TECH — UI JS FUSIONNÉ v5
   Fusion : dark mode + reveal + vidéos + parallax
          + magnetic + haptics + badge pulse + iOS mobile
   ============================================================ */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

  /* ═══════════════════════════════════════════════════════════
     1. DARK MODE
     ═══════════════════════════════════════════════════════════ */
  function initDarkMode() {
    const STORAGE_KEY = 'diango_theme';
    const root = document.documentElement;

    function updateIcon(theme) {
      const btn = document.getElementById('btn-theme');
      if (!btn) return;
      btn.innerHTML = theme === 'dark'
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }

    function applyTheme(theme) {
      if (theme === 'dark') root.setAttribute('data-theme', 'dark');
      else root.removeAttribute('data-theme');
      try { localStorage.setItem(STORAGE_KEY, theme); } catch {}
      updateIcon(theme);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', theme === 'dark' ? '#0A0A0A' : '#F5F4F0');
    }

    updateIcon(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

    const btn = document.getElementById('btn-theme');
    if (btn) {
      btn.addEventListener('click', () => {
        const isDark = root.getAttribute('data-theme') === 'dark';
        applyTheme(isDark ? 'light' : 'dark');
      });
    }
  }

  /* ═══════════════════════════════════════════════════════════
     2. REVEAL
     ═══════════════════════════════════════════════════════════ */
  function initReveals() {
    const els = document.querySelectorAll('[data-reveal], [data-reveal-word]');
    if (!els.length) return;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('revealed'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -8% 0px'
    });

    els.forEach(el => observer.observe(el));
  }

  /* ═══════════════════════════════════════════════════════════
     3. VIDÉOS — Lazy + autoplay intelligent
     ═══════════════════════════════════════════════════════════ */
  function initVideos() {
    const videos = document.querySelectorAll('video[data-video]');
    if (!videos.length) return;

    if ('IntersectionObserver' in window) {
      const lazyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const video = entry.target;
            if (!video.dataset.loaded) {
              video.preload = 'auto';
              video.load();
              video.dataset.loaded = '1';
            }
            lazyObserver.unobserve(video);
          }
        });
      }, { rootMargin: '300px' });
      videos.forEach(v => lazyObserver.observe(v));
    } else {
      videos.forEach(v => { v.preload = 'auto'; v.load(); v.dataset.loaded = '1'; });
    }

    if ('IntersectionObserver' in window && !reduceMotion) {
      const playObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          const video = entry.target;
          const isHero = video.classList.contains('video-hero-media');
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else if (!isHero) {
            video.pause();
          }
        });
      }, { threshold: 0.25 });
      videos.forEach(v => playObserver.observe(v));
    }
  }

  /* ═══════════════════════════════════════════════════════════
     4. HERO PARALLAX
     ═══════════════════════════════════════════════════════════ */
  function initHeroParallax() {
    const hero = document.querySelector('.video-hero');
    if (!hero || reduceMotion) return;

    const media = hero.querySelector('.video-hero-media');
    if (!media) return;

    let ticking = false;
    const update = () => {
      const rect = hero.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.max(0, Math.min(1, 1 - rect.top / vh));
      const scale = 1 + progress * 0.15;
      const translateY = progress * 30;
      media.style.transform = `scale(${scale}) translateY(${translateY}px)`;
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });

    update();
  }

  /* ═══════════════════════════════════════════════════════════
     5. SCROLL HINT
     ═══════════════════════════════════════════════════════════ */
  function initScrollHint() {
    const hint = document.querySelector('.video-hero-scroll-hint');
    if (!hint) return;

    let hidden = false;
    window.addEventListener('scroll', () => {
      const shouldHide = window.scrollY > 100;
      if (shouldHide !== hidden) {
        hidden = shouldHide;
        hint.classList.toggle('hidden', hidden);
      }
    }, { passive: true });
  }

  /* ═══════════════════════════════════════════════════════════
     6. MAGNETIC BUTTONS (desktop only)
     ═══════════════════════════════════════════════════════════ */
  function initMagnetic() {
    if (reduceMotion || !isFinePointer) return;

    const SELECTOR = [
      '.btn-primary', '.btn-campaign',
      '.video-hero-cta', '.bf-cta',
      '.boompop-cta', '.cta-btn',
      '#pd-add-to-cart', '#btn-checkout'
    ].join(',');

    const STRENGTH = 7;
    const buttons = document.querySelectorAll(SELECTOR);
    if (!buttons.length) return;

    buttons.forEach(btn => {
      let raf = null;
      function onMove(e) {
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / (rect.width / 2);
        const dy = (e.clientY - cy) / (rect.height / 2);
        const tx = Math.max(-1, Math.min(1, dx)) * STRENGTH;
        const ty = Math.max(-1, Math.min(1, dy)) * STRENGTH;
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          btn.style.translate = `${tx}px ${ty}px`;
        });
      }
      function onLeave() {
        if (raf) cancelAnimationFrame(raf);
        btn.style.translate = '';
      }
      btn.addEventListener('mousemove', onMove);
      btn.addEventListener('mouseleave', onLeave);
      btn.addEventListener('pointerdown', () => { btn.style.translate = ''; });
    });
  }

  /* ═══════════════════════════════════════════════════════════
     7. HAPTICS iOS-like
     ═══════════════════════════════════════════════════════════ */
  const HAPTIC_MAP = {
    light:  [10],
    medium: [18],
    heavy:  [25],
    success:[10, 40, 15],
    warning:[20, 60, 20]
  };

  function haptic(type = 'light') {
    if (!('vibrate' in navigator)) return;
    try { navigator.vibrate(HAPTIC_MAP[type] || HAPTIC_MAP.light); } catch {}
  }

  function initHaptics() {
    if (!('vibrate' in navigator)) return;

    const HAPTIC_SELECTORS = [
      { sel: '.btn-primary, .btn-whatsapp, .btn-campaign, #btn-checkout, #btn-go-to-checkout, #pd-add-to-cart', type: 'heavy' },
      { sel: '.cat-tile, .bf-cta, .cta-btn, .pay-card, .variant-btn, .glass-btn, .bf-card', type: 'medium' },
      { sel: '.btn-add, .cart-item-qty button, .g-dot, .c-dot', type: 'light' },
      { sel: '.whatsapp-float, .video-hero-cta', type: 'medium' }
    ];

    document.addEventListener('pointerdown', (e) => {
      for (const { sel, type } of HAPTIC_SELECTORS) {
        if (e.target.closest(sel)) {
          haptic(type);
          return;
        }
      }
    }, { passive: true });

    document.addEventListener('click', (e) => {
      const delBtn = e.target.closest('[data-act="delete"], .sbtn.del');
      if (delBtn) haptic('warning');
    }, { passive: true });
  }

  /* ═══════════════════════════════════════════════════════════
     8. CART BADGE PULSE
     ═══════════════════════════════════════════════════════════ */
  function initBadgePulse() {
    const badge = document.getElementById('cart-count');
    if (!badge) return;

    const observer = new MutationObserver(() => {
      badge.classList.remove('pulse');
      void badge.offsetWidth;
      badge.classList.add('pulse');
    });

    observer.observe(badge, {
      childList: true,
      characterData: true,
      subtree: true
    });
  }

  /* ═══════════════════════════════════════════════════════════
     9. SCROLL LOCK iOS-friendly
     ═══════════════════════════════════════════════════════════ */
  let scrollY = 0;
  let isLocked = false;

  function lockScroll() {
    if (isLocked) return;
    scrollY = window.scrollY || window.pageYOffset || 0;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.body.classList.add('no-scroll');
    isLocked = true;
  }

  function unlockScroll() {
    if (!isLocked) return;
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    document.body.classList.remove('no-scroll');
    window.scrollTo(0, scrollY);
    isLocked = false;
  }

  function initScrollLock() {
    if (!isMobile) return;

    const checkModals = () => {
      const anyOpen = document.querySelector('.cart.active, .sheet.active');
      if (anyOpen) lockScroll();
      else unlockScroll();
    };

    const observer = new MutationObserver(checkModals);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class']
    });
  }

  /* ═══════════════════════════════════════════════════════════
     10. SWIPE DOWN pour fermer les sheets (iOS-like)
     ═══════════════════════════════════════════════════════════ */
  function initSwipeToClose() {
    if (!isMobile) return;

    const sheets = document.querySelectorAll('.cart, .sheet');
    sheets.forEach(sheet => {
      let startY = 0;
      let currentY = 0;
      let dragging = false;

      const dragZones = [
        sheet.querySelector('.grab'),
        sheet.querySelector('.cart-top'),
        sheet.querySelector('.sh-head')
      ].filter(Boolean);

      if (!dragZones.length) return;

      function onStart(e) {
        if (!sheet.classList.contains('active')) return;
        dragging = true;
        startY = e.touches ? e.touches[0].clientY : e.clientY;
        currentY = startY;
        sheet.style.transition = 'none';
      }

      function onMove(e) {
        if (!dragging) return;
        currentY = e.touches ? e.touches[0].clientY : e.clientY;
        const delta = currentY - startY;
        if (delta > 0) {
          sheet.style.transform = `translateY(${delta}px)`;
        }
      }

      function onEnd() {
        if (!dragging) return;
        dragging = false;
        const delta = currentY - startY;
        sheet.style.transition = '';
        sheet.style.transform = '';
        if (delta > 120) {
          sheet.classList.remove('active');
          const overlay = sheet.id === 'cart-drawer'
            ? document.getElementById('cart-overlay')
            : sheet.previousElementSibling;
          if (overlay && overlay.classList.contains('overlay')) {
            overlay.classList.remove('active');
          }
          haptic('light');
        }
      }

      dragZones.forEach(zone => {
        zone.addEventListener('touchstart', onStart, { passive: true });
        zone.addEventListener('touchmove', onMove, { passive: true });
        zone.addEventListener('touchend', onEnd, { passive: true });
        zone.addEventListener('mousedown', onStart);
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onEnd);
      });
    });
  }

  /* ═══════════════════════════════════════════════════════════
     11. iOS SAFARI — Fix focus input zoom
     ═══════════════════════════════════════════════════════════ */
  function initInputZoomFix() {
    if (!isMobile) return;

    document.addEventListener('focusin', (e) => {
      const el = e.target;
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') {
        if (parseFloat(getComputedStyle(el).fontSize) < 16) {
          el.style.fontSize = '16px';
        }
      }
    });
  }

  /* ═══════════════════════════════════════════════════════════
     12. VIEWPORT HEIGHT — corrige barre Safari
     ═══════════════════════════════════════════════════════════ */
  function initVH() {
    if (!isMobile) return;

    const setVH = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    };
    setVH();
    window.addEventListener('resize', setVH);
    window.addEventListener('orientationchange', () => setTimeout(setVH, 100));
  }

  /* ═══════════════════════════════════════════════════════════
     INIT
     ═══════════════════════════════════════════════════════════ */
  function init() {
    initDarkMode();
    initReveals();
    initVideos();
    initHeroParallax();
    initScrollHint();
    initMagnetic();
    initHaptics();
    initBadgePulse();
    initScrollLock();
    initSwipeToClose();
    initInputZoomFix();
    initVH();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();