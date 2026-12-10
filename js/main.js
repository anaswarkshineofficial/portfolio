(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById('themeToggle');
  const menuButton = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  const intro = document.getElementById('introScreen');
  const savedTheme = localStorage.getItem('azor-portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;
  const updateThemeIcon = () => { themeButton.querySelector('.theme-icon').textContent = root.dataset.theme === 'dark' ? '☼' : '☾'; };
  updateThemeIcon();
  themeButton.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('azor-portfolio-theme', root.dataset.theme);
    updateThemeIcon();
  });
  menuButton.addEventListener('click', () => {
    const opened = nav.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(opened));
    menuButton.setAttribute('aria-label', opened ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('is-open'); menuButton.setAttribute('aria-expanded', 'false');
  }));
  window.addEventListener('load', () => setTimeout(() => intro.classList.add('is-hidden'), 650));

  const output = document.getElementById('terminalOutput');
  const form = document.getElementById('terminalForm');
  const input = document.getElementById('terminalInput');
  const commands = {
    help: 'Available: whoami · about · skills · projects · contact · clear',
    whoami: 'Anaswar K Shine — Cybersecurity Professional focused on offensive and defensive security.',
    about: 'BCA graduate from Mahatma Gandhi University. Interested in VAPT, web security, threat detection and security engineering.',
    skills: 'VAPT | Web Security | Network Security | SOC | SIEM | Python | Linux | Security Automation',
    projects: 'AZOR Cyber Defence [completed] · AZOR WebSentinel [in progress] · AZOR OS [completed] · AZURE Bot [completed]',
    contact: 'Email: anaswarkshine07@gmail.com | LinkedIn: linkedin.com/in/anaswarkshine',
    pwd: '/home/anaswar/portfolio',
    ls: 'about/  expertise/  projects/  credentials/  journal/  contact/'
  };
  const appendLine = (text, cls = '') => {
    const p = document.createElement('p'); if (cls) p.className = cls; p.textContent = text; output.appendChild(p); output.scrollTop = output.scrollHeight;
  };
  form.addEventListener('submit', event => {
    event.preventDefault();
    const value = input.value.trim().toLowerCase(); if (!value) return;
    appendLine(`anaswar@portfolio ~ $ ${value}`, 'term-command');
    if (value === 'clear') output.innerHTML = '';
    else appendLine(commands[value] || `Command not found: ${value}. Type help to see available commands.`, 'term-response');
    input.value = '';
  });


  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name')}`);
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);
    window.location.href = `mailto:anaswarkshine07@gmail.com?subject=${subject}&body=${body}`;
  });

  const glow = document.querySelector('.cursor-glow');
  if (window.matchMedia('(pointer:fine)').matches) window.addEventListener('pointermove', e => {
    glow.style.left = `${e.clientX}px`; glow.style.top = `${e.clientY}px`;
  }, { passive: true });
})();
