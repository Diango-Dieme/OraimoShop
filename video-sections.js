/* ============================================================
   VIDEO SECTIONS — Apple-style motion
   DIANGO TECH — v1
   ============================================================ */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Reveal au scroll ---------- */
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

  /* ---------- 2. Lazy load + autoplay intelligent ---------- */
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

    videos.forEach(video => {
      video.addEventListener('error', () => {
        const parent = video.parentElement;
        if (parent) parent.classList.add('video-failed');
      }, { once: true });
    });
  }

  /* ---------- 3. Hero parallax (zoom-out progressif) ---------- */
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

  /* ---------- 4. Scroll hint qui s'efface ---------- */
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

  /* ---------- Init ---------- */
  function init() {
    initReveals();
    initVideos();
    initHeroParallax();
    initScrollHint();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();