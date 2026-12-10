(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer:fine)').matches;
  const revealItems = [...document.querySelectorAll('.reveal')];

  // Add subtle stagger timing to repeated cards and tool chips.
  ['.expertise-grid', '.project-grid', '.journal-grid', '.tool-tags'].forEach(selector => {
    document.querySelectorAll(selector).forEach(group => {
      [...group.children].forEach((item, index) => {
        if (item.classList.contains('reveal')) item.style.setProperty('--reveal-delay', `${Math.min(index * 110, 330)}ms`);
        else { item.classList.add('reveal'); item.style.setProperty('--reveal-delay', `${Math.min(index * 35, 280)}ms`); }
      });
    });
  });

  // Give different content types slightly different entrance directions.
  document.querySelectorAll('.project-card, .journal-card').forEach(item => item.classList.add('reveal-scale'));
  document.querySelectorAll('.about-layout > .section-title, .credentials-grid > div:first-child').forEach(item => item.classList.add('reveal-left'));
  document.querySelectorAll('.about-copy, .cert-list').forEach(item => item.classList.add('reveal-right'));

  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.13, rootMargin: '0px 0px -55px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  // Scroll progress and compact floating navigation.
  const progress = document.querySelector('#scrollProgress span');
  const header = document.querySelector('.site-header');
  let ticking = false;
  const updateScrollUI = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const amount = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    if (progress) progress.style.transform = `scaleX(${Math.min(1, Math.max(0, amount))})`;
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 35);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { window.requestAnimationFrame(updateScrollUI); ticking = true; }
  }, { passive: true });
  updateScrollUI();

  // Gentle hero-image parallax, disabled on touch devices and reduced-motion settings.
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual && finePointer && !reduceMotion) {
    let parallaxTicking = false;
    window.addEventListener('scroll', () => {
      if (parallaxTicking) return;
      parallaxTicking = true;
      window.requestAnimationFrame(() => {
        const rect = heroVisual.getBoundingClientRect();
        const offset = Math.max(-18, Math.min(18, (window.innerHeight * .5 - (rect.top + rect.height * .5)) * .035));
        heroVisual.style.setProperty('--scroll-parallax', `${offset}px`);
        heroVisual.style.transform = `translate3d(0, ${offset}px, 0)`;
        parallaxTicking = false;
      });
    }, { passive: true });
  }

  // Interactive portrait tilt for pointer devices.
  const card = document.getElementById('portraitCard');
  if (card && finePointer && !reduceMotion) {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      card.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 9}deg) rotate(1deg) translateY(-3px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = 'rotate(3deg)'; });
  }
})();
