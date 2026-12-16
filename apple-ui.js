/* ============================================================
   APPLE UI — Micro-interactions
   - Magnetic buttons (cursor-follow subtle)
   - Haptic feedback (mobile vibration)
   - Cart badge pulse on count change
   - Respect prefers-reduced-motion
   ============================================================ */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- 1. Magnetic buttons ---------- */
  function initMagnetic() {
    if (reduceMotion || !hasHover) return;

    const SELECTOR = [
      '.btn-primary',
      '.btn-campaign',
      '.video-hero-cta',
      '.video-feature-cta',
      '.boompop-cta',
      '#pd-add-to-cart',
      '#btn-checkout'
    ].join(',');

    const STRENGTH = 7; // px max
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
          // On utilise `translate` (propriété indépendante) pour ne pas
          // écraser le `transform` d'animations existantes (scale au press, etc.)
          btn.style.translate = `${tx}px ${ty}px`;
        });
      }

      function onLeave() {
        if (raf) cancelAnimationFrame(raf);
        btn.style.translate = '';
      }

      btn.addEventListener('mousemove', onMove);
      btn.addEventListener('mouseleave', onLeave);
      // Reset immédiat au clic (press scale en CSS)
      btn.addEventListener('pointerdown', () => { btn.style.translate = ''; });
    });
  }

  /* ---------- 2. Haptic feedback ---------- */
  function initHaptics() {
    if (!('vibrate' in navigator)) return;

    // Cible : boutons interactifs fréquents
    const SELECTOR = [
      '.btn-primary',
      '.btn-whatsapp',
      '.btn-campaign',
      '.video-hero-cta',
      '.video-feature-cta',
      '.boompop-cta',
      '.cat-btn',
      '.glass-btn',
      '#pd-add-to-cart',
      '#btn-checkout',
      '.cart-item-qty button',
      '.whatsapp-float'
    ].join(',');

    document.addEventListener('pointerdown', (e) => {
      const target = e.target.closest(SELECTOR);
      if (!target) return;
      try {
        navigator.vibrate(8);
      } catch {}
    }, { passive: true });
  }

  /* ---------- 3. Cart badge pulse ---------- */
  function initBadgePulse() {
    const badge = document.getElementById('cart-count');
    if (!badge) return;

    const observer = new MutationObserver(() => {
      badge.classList.remove('pulse');
      // Force reflow pour relancer l'animation
      void badge.offsetWidth;
      badge.classList.add('pulse');
    });

    observer.observe(badge, {
      childList: true,
      characterData: true,
      subtree: true
    });
  }

  /* ---------- 4. Scroll reveal générique (data-reveal-all) ---------- */
  function initRevealAll() {
    // Étend le système existant aux futurs éléments marqués
    const els = document.querySelectorAll('[data-reveal-all]');
    if (!els.length) return;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('in-view'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    els.forEach(el => observer.observe(el));
  }

  /* ---------- Init ---------- */
  function init() {
    initMagnetic();
    initHaptics();
    initBadgePulse();
    initRevealAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();