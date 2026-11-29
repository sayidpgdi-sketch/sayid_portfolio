(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const savedTheme = localStorage.getItem('sayid-theme');
  const preferredDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = savedTheme || (preferredDark ? 'dark' : 'light');
  toggle?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('sayid-theme', root.dataset.theme);
  });
  menuToggle?.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  mobileMenu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }));
  const viewer = document.getElementById('imageViewer');
  const viewerImage = document.getElementById('viewerImage');
  const viewerCounter = document.getElementById('viewerCounter');
  const viewerCaption = document.getElementById('viewerCaption');
  const shots = Array.from(document.querySelectorAll('[data-viewer-index]'));
  const screenshots = shots.map(button => ({
    src: button.querySelector('img').src,
    alt: button.querySelector('img').alt
  }));
  let activeShot = 0;
  let previousFocus = null;
  const showShot = (index) => {
    activeShot = (index + screenshots.length) % screenshots.length;
    const shot = screenshots[activeShot];
    viewerImage.src = shot.src;
    viewerImage.alt = shot.alt;
    viewerCounter.textContent = String(activeShot + 1).padStart(2, '0') + ' / ' + String(screenshots.length).padStart(2, '0');
    viewerCaption.textContent = shot.alt;
  };
  const openViewer = (index) => {
    if (!viewer || !screenshots.length) return;
    previousFocus = document.activeElement;
    showShot(index);
    viewer.classList.add('open');
    viewer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    viewer.querySelector('.viewer-close')?.focus();
  };
  const closeViewer = () => {
    if (!viewer) return;
    viewer.classList.remove('open');
    viewer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    viewerImage.removeAttribute('src');
    previousFocus?.focus?.();
  };
  shots.forEach(button => button.addEventListener('click', () => openViewer(Number(button.dataset.viewerIndex))));
  viewer?.querySelectorAll('[data-viewer-close]').forEach(button => button.addEventListener('click', closeViewer));
  viewer?.querySelector('.viewer-prev')?.addEventListener('click', () => showShot(activeShot - 1));
  viewer?.querySelector('.viewer-next')?.addEventListener('click', () => showShot(activeShot + 1));
  document.addEventListener('keydown', event => {
    if (!viewer?.classList.contains('open')) return;
    if (event.key === 'Escape') closeViewer();
    if (event.key === 'ArrowLeft') showShot(activeShot - 1);
    if (event.key === 'ArrowRight') showShot(activeShot + 1);
  });
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();