// Ottawa St Medical Centre — shared scripts
(function () {
  // Year stamp
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  // Mobile drawer
  const openBtn = document.querySelector('.nav-toggle');
  const drawer = document.querySelector('.drawer');
  const closeBtn = document.querySelector('.drawer-close');
  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  openBtn?.addEventListener('click', () => setDrawer(true));
  closeBtn?.addEventListener('click', () => setDrawer(false));
  drawer?.addEventListener('click', e => { if (e.target === drawer) setDrawer(false); });

  // Services dropdown (click + hover)
  document.querySelectorAll('.nav-dropdown').forEach(dd => {
    const btn = dd.querySelector(':scope > button');
    btn?.addEventListener('click', e => {
      e.stopPropagation();
      const wasOpen = dd.hasAttribute('open');
      document.querySelectorAll('.nav-dropdown').forEach(d => d.removeAttribute('open'));
      if (!wasOpen) dd.setAttribute('open', '');
    });
    dd.addEventListener('mouseenter', () => dd.setAttribute('open', ''));
    dd.addEventListener('mouseleave', () => dd.removeAttribute('open'));
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.nav-dropdown').forEach(d => d.removeAttribute('open'));
  });

  // Form submission (Web3Forms)
  document.querySelectorAll('form[data-w3f]').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const key = form.dataset.w3fKey;
      const msg = form.querySelector('.form-msg');
      const btn = form.querySelector('button[type="submit"]');
      const success = form.parentElement.querySelector('.form-success');

      // Preview mode if no key
      if (!key) {
        if (msg) { msg.textContent = 'Preview mode — form not wired yet.'; msg.className = 'form-msg'; }
        form.style.display = 'none';
        success?.classList.add('show');
        return;
      }

      const data = new FormData(form);
      data.append('access_key', key);
      data.append('subject', form.dataset.w3fSubject || 'Ottawa St Medical — New Inquiry');
      data.append('from_name', 'Ottawa St Medical Website');

      if (btn) { btn.disabled = true; btn.dataset.txt = btn.textContent; btn.textContent = 'Sending…'; }
      if (msg) { msg.textContent = ''; msg.className = 'form-msg'; }

      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: data
        });
        const json = await res.json();
        if (json.success) {
          form.style.display = 'none';
          success?.classList.add('show');
          form.reset();
        } else {
          throw new Error(json.message || 'Submission failed');
        }
      } catch (err) {
        if (msg) { msg.textContent = 'Something went wrong. Please call us or try again.'; msg.className = 'form-msg error'; }
        if (btn) { btn.disabled = false; btn.textContent = btn.dataset.txt || 'Submit'; }
      }
    });
  });
})();
