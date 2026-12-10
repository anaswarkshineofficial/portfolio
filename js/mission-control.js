(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(pointer:fine)').matches;
  const hero = document.querySelector('.hero');
  const visual = document.querySelector('.hero-visual');
  let ticking = false;

  // A restrained starfield: generated locally, no external assets or libraries.
  if (!reduced && hero) {
    const canvas = document.createElement('canvas');
    canvas.className = 'mission-stars';
    canvas.setAttribute('aria-hidden', 'true');
    hero.prepend(canvas);
    const ctx = canvas.getContext('2d');
    let stars = [];
    let width = 0, height = 0, dpr = 1;
    const resize = () => {
      const rect = hero.getBoundingClientRect();
      width = rect.width; height = Math.max(rect.height, window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
      stars = Array.from({length: Math.min(150, Math.round(width * height / 6500))}, (_, i) => ({
        x: ((i * 127.13) % 997) / 997 * width,
        y: ((i * 311.71) % 991) / 991 * height,
        r: .35 + ((i * 17) % 10) / 10,
        a: .18 + ((i * 23) % 70) / 100,
        phase: i * .7
      }));
      draw(0);
    };
    const draw = (time) => {
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        const twinkle = .72 + Math.sin(time * .0007 + s.phase) * .22;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(195,221,255,${s.a * twinkle})`; ctx.fill();
      }
    };
    let raf;
    const animate = (time) => { draw(time); raf = requestAnimationFrame(animate); };
    resize();
    if (fine) raf = requestAnimationFrame(animate);
    window.addEventListener('resize', resize, {passive:true});
    window.addEventListener('pagehide', () => cancelAnimationFrame(raf), {once:true});
  }

  // Gentle depth shift on the portrait and planet halo.
  if (visual && fine && !reduced) {
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const rect = visual.getBoundingClientRect();
        const delta = Math.max(-22, Math.min(22, (window.innerHeight * .48 - (rect.top + rect.height * .5)) * .035));
        visual.style.setProperty('--scroll-parallax', `${delta}px`);
        ticking = false;
      });
    }, {passive:true});
  }

  // Mission-style number labels are revealed as sections enter the viewport.
  if ('IntersectionObserver' in window && !reduced) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('mission-active');
        observer.unobserve(entry.target);
      }
    }), {threshold:.18});
    document.querySelectorAll('.section-block, .contact-section').forEach(el => observer.observe(el));
  }
})();
