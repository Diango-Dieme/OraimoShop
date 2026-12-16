/* ============================================================
   BOOMPOP AIR — Motion
   - Reveal latéral (IntersectionObserver)
   - 3D tilt au survol (desktop uniquement)
   - Parallax horizontal du titre au scroll (Adidas signature)
   - Respect prefers-reduced-motion
   ============================================================ */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktopHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- 1. Reveal latéral ---------- */
  function initRevealSide() {
    const els = document.querySelectorAll('[data-reveal-side]');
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

  /* ---------- 2. 3D Tilt au survol ---------- */
  function initTilt() {
    if (reduceMotion || !isDesktopHover) return;

    const cards = document.querySelectorAll('[data-boompop-card]');
    if (!cards.length) return;

    const STRENGTH = 6; // degrés max

    cards.forEach(card => {
      let raf = null;

      function handleMove(e) {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;  // -0.5 à 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotX = -y * STRENGTH;
        const rotY = x * STRENGTH;

        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          card.style.transform =
            `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
        });
      }

      function handleEnter() {
        card.style.transition = 'transform 0.18s ease-out';
      }

      function handleLeave() {
        if (raf) cancelAnimationFrame(raf);
        card.style.transition = 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)';
        card.style.transform = '';
        setTimeout(() => { card.style.transition = ''; }, 700);
      }

      card.addEventListener('mouseenter', handleEnter);
      card.addEventListener('mousemove', handleMove);
      card.addEventListener('mouseleave', handleLeave);
    });
  }

  /* ---------- 3. Parallax horizontal du titre (Adidas) ---------- */
  function initTitleParallax() {
    if (reduceMotion) return;

    const section = document.querySelector('.boompop');
    const title = section?.querySelector('.boompop-title');
    if (!section || !title) return;

    let ticking = false;
    const update = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress : -0.5 quand la section est sous l'écran, 0.5 quand elle est au-dessus
      const center = rect.top + rect.height / 2;
      const progress = (vh / 2 - center) / vh;
      // drift entre -20px et +20px
      const x = Math.max(-1, Math.min(1, progress * 2)) * 20;
      title.style.transform = `translateX(${x}px)`;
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

  /* ---------- Init ---------- */
  function init() {
    initRevealSide();
    initTilt();
    initTitleParallax();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();