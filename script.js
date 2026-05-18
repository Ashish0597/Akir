// CURSOR
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  (function animCursor() {
    cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
    rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(animCursor);
  })();
  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(2.5)';
      cursor.style.background = 'var(--orange)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    });
  });

  // PARALLAX HERO FLOATS
  const floats = [
    { el: document.getElementById('f1'), sx: -0.04, sy: -0.03 },
    { el: document.getElementById('f2'), sx: -0.05, sy: 0.04 },
    { el: document.getElementById('f3'), sx: -0.03, sy: -0.05 },
    { el: document.getElementById('f4'), sx: 0.05, sy: -0.04 },
    { el: document.getElementById('f5'), sx: 0.04, sy: 0.03 },
    { el: document.getElementById('f6'), sx: 0.03, sy: -0.05 },
  ];
  const hero = document.getElementById('hero');
  let hovered = false;
  hero.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx, dy = e.clientY - cy;
    floats.forEach(f => {
      const tx = dx * f.sx * 0.4, ty = dy * f.sy * 0.4;
      f.el.style.transform = `translate(${tx}px, ${ty}px)`;
    });
  });
  hero.addEventListener('mouseleave', () => {
    floats.forEach(f => { f.el.style.transform = 'translate(0,0)'; });
  });

  // NAV
  const btn = document.getElementById('hamburger');
  const overlay = document.getElementById('navOverlay');
  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    overlay.classList.toggle('open');
  });
  overlay.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('open');
      overlay.classList.remove('open');
    });
  });

  // INTERSECTION OBSERVER
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.fert-card, .stat-item, .test-card, .section-title, #aboutImg, #aboutContent, #testFeature, #testTitle, #fertTitle').forEach(el => io.observe(el));

  // COUNTER ANIMATION
  const counters = document.querySelectorAll('.stat-number[data-target]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = +el.dataset.target;
        let start = 0;
        const duration = 1800;
        const startTime = performance.now();
        function tick(now) {
          const t = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = Math.round(eased * target);
          if (t < 1) requestAnimationFrame(tick);
          else el.textContent = target;
        }
        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));










gsap.to(".hero-bag",{
  y: -20,
  duration: 2.5,
  ease: "power1.inOut",
  yoyo: true,
  repeat: -1
})