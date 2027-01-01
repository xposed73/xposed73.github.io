(() => {
  const themeBtn = document.getElementById('theme-toggle');
  themeBtn?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('xposed73-theme', next);
    } catch {}
  });

  const mobileBtn = document.getElementById('mobile-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  mobileBtn?.addEventListener('click', () => {
    const open = mobileNav?.classList.toggle('is-open');
    mobileBtn.setAttribute('aria-expanded', String(Boolean(open)));
  });

  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('is-open');
      mobileBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  const filterButtons = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('#project-grid [data-category]');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter;
      filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      cards.forEach((card) => {
        const show = target === 'all' || card.dataset.category === target;
        card.hidden = !show;
      });
    });
  });

  const copyBtn = document.getElementById('copy-email');
  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.dataset.email || '';
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'Copied';
      setTimeout(() => {
        copyBtn.textContent = 'Copy';
      }, 1400);
    } catch {
      copyBtn.textContent = 'Unavailable';
    }
  });
})();
