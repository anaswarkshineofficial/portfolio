(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progressBar = document.getElementById('pageProgressBar');
  const hero = document.getElementById('home');
  const heroCopy = document.querySelector('[data-scroll-layer="copy"]');
  const heroVisual = document.querySelector('[data-scroll-layer="visual"]');
  const portrait = document.getElementById('portraitCard');
  const projects = document.getElementById('projects');
  const track = document.getElementById('projectsTrack');
  const viewport = document.getElementById('projectsViewport');
  const cards = track ? Array.from(track.querySelectorAll('.project-card')) : [];
  const counter = document.getElementById('projectCounter');
  const expertise = document.getElementById('expertise');
  const storySections = Array.from(document.querySelectorAll('.section-block'));
  const skillLines = expertise ? Array.from(expertise.querySelectorAll('.skill-line i')) : [];
  const credentials = document.querySelector('[data-scroll-timeline]');
  const credentialItems = credentials ? Array.from(credentials.querySelectorAll('article')) : [];
  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
  const smooth = value => { const t = clamp(value); return t * t * (3 - 2 * t); };
  let lastProjectIndex = -1;
  let ticking = false;

  function update() {
    ticking = false;
    const y = window.scrollY || window.pageYOffset;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) progressBar.style.transform = `scaleX(${clamp(y / maxScroll)})`;

    if (!reduceMotion && hero) {
      const rect = hero.getBoundingClientRect();
      const p = clamp(-rect.top / Math.max(1, rect.height));
      if (heroCopy) heroCopy.style.setProperty('--hero-copy-shift', `${p * -34}px`);
      if (heroVisual) heroVisual.style.setProperty('--hero-visual-shift', `${p * 48}px`);
      if (portrait) portrait.style.setProperty('--portrait-scroll-shift', `${p * 22}px`);
    }

    if (projects && track && viewport && cards.length && window.innerWidth > 767 && !reduceMotion) {
      const rect = projects.getBoundingClientRect();
      const range = Math.max(1, projects.offsetHeight - window.innerHeight);
      const p = clamp(-rect.top / range);
      const maxX = Math.max(0, track.scrollWidth - viewport.clientWidth);
      track.style.transform = `translate3d(${-maxX * smooth(p)}px,0,0)`;
      const center = viewport.getBoundingClientRect().left + viewport.clientWidth / 2;
      let nearest = 0, nearestDistance = Infinity;
      cards.forEach((card, index) => {
        const r = card.getBoundingClientRect();
        const distance = Math.abs((r.left + r.width / 2) - center);
        const focus = clamp(1 - distance / (viewport.clientWidth * .78));
        card.style.opacity = String(.34 + focus * .66);
        card.style.filter = `saturate(${.58 + focus * .42})`;
        card.style.transform = `scale(${.955 + focus * .045})`;
        card.classList.toggle('is-focused', focus > .72);
        if (distance < nearestDistance) { nearestDistance = distance; nearest = index; }
      });
      if (counter && nearest !== lastProjectIndex) {
        counter.textContent = String(nearest + 1).padStart(2, '0');
        lastProjectIndex = nearest;
      }
    }

    if (!reduceMotion) {
      storySections.forEach(section => {
        const r = section.getBoundingClientRect();
        const travel = clamp((window.innerHeight - r.top) / (window.innerHeight + r.height));
        const drift = (0.5 - travel) * 18;
        section.style.setProperty('--section-drift', `${drift.toFixed(1)}px`);
      });
    }

    if (expertise && skillLines.length && !reduceMotion) {
      const r = expertise.getBoundingClientRect();
      const p = clamp((window.innerHeight * .88 - r.top) / Math.max(1, r.height * .62));
      skillLines.forEach((line, index) => line.style.setProperty('--skill-progress', clamp((p - index * .12) / .62)));
    }

    if (credentials && !reduceMotion) {
      const r = credentials.getBoundingClientRect();
      const p = clamp((window.innerHeight * .82 - r.top) / Math.max(1, r.height * .78));
      credentials.style.setProperty('--credential-progress', p);
      credentialItems.forEach((item, index) => {
        const itemRect = item.getBoundingClientRect();
        item.classList.toggle('is-reached', itemRect.top < window.innerHeight * .72);
      });
    }
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  window.addEventListener('pageshow', requestUpdate, { passive: true });
  requestUpdate();
})();
