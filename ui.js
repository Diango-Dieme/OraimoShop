/* ============================================================
   DIANGO TECH — UI JS FUSIONNÉ v3
   - Dark mode toggle
   - Reveal + vidéos + hero parallax
   - Magnetic + haptics + badge pulse
   - CURSEUR CUSTOM SUPPRIMÉ (souris système restaurée)
   ============================================================ */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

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
     7. HAPTICS
     ═══════════════════════════════════════════════════════════ */
  function initHaptics() {
    if (!('vibrate' in navigator)) return;

    const SELECTOR = [
      '.btn-primary', '.btn-whatsapp', '.btn-campaign',
      '.video-hero-cta', '.bf-cta', '.boompop-cta', '.cta-btn',
      '.cat-tile', '.glass-btn',
      '#pd-add-to-cart', '#btn-checkout',
      '.cart-item-qty button',
      '.whatsapp-float'
    ].join(',');

    document.addEventListener('pointerdown', (e) => {
      const target = e.target.closest(SELECTOR);
      if (!target) return;
      try { navigator.vibrate(8); } catch {}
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
    // Curseur custom SUPPRIMÉ → curseur système actif
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();