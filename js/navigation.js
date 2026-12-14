export function bindNavigation(root, options) {
  const { preserveCampaignParams, trackEvent, pageInfo } = options;
  const toggle = root.querySelector('.mobile-menu-toggle');
  const mobile = root.querySelector('.mobile-panel');
  toggle?.addEventListener('click', () => {
    const opened = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!opened));
    toggle.querySelector('.sr-only').textContent = opened ? 'Ouvrir le menu' : 'Fermer le menu';
    mobile.hidden = opened;
    if (!opened) {
      mobile.innerHTML = options.navigation.map(item => `<details><summary>${item.label}</summary><div class="mobile-menu-group"><p>${item.description}</p>${item.groups.flatMap(group => group.links.map(([text,href]) => `<a href="${href}">${text}</a>`)).join('')}</div></details>`).join('');
    }
  });
  root.querySelectorAll('.nav-trigger').forEach(button => button.addEventListener('click', () => {
    const current = button.getAttribute('aria-expanded') === 'true';
    root.querySelectorAll('.nav-trigger').forEach(other => {
      other.setAttribute('aria-expanded','false');
      const box = root.querySelector(`#${other.getAttribute('aria-controls')}`);
      if (box) box.hidden = true;
    });
    if (!current) {
      button.setAttribute('aria-expanded','true');
      const box = root.querySelector(`#${button.getAttribute('aria-controls')}`);
      if (box) box.hidden = false;
    }
  }));
  root.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const open = root.querySelector('.nav-trigger[aria-expanded="true"]');
    if (open) {
      open.setAttribute('aria-expanded','false');
      const box = root.querySelector(`#${open.getAttribute('aria-controls')}`);
      if (box) box.hidden = true;
      open.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.header-inner') && !event.target.closest('.mega-menu')) {
      root.querySelectorAll('.nav-trigger').forEach(button => {
        button.setAttribute('aria-expanded','false');
        const box = root.querySelector(`#${button.getAttribute('aria-controls')}`);
        if (box) box.hidden = true;
      });
    }
  });
  root.querySelectorAll('a[href]').forEach(anchor => {
    const href = anchor.getAttribute('href') || '';
    if (href && !href.startsWith('#') && !href.startsWith('mailto:') && !href.startsWith('tel:')) anchor.setAttribute('href',preserveCampaignParams(href));
  });
  root.addEventListener('click', event => {
    const anchor = event.target.closest('a[href]');
    if (!anchor || !root.contains(anchor)) return;
    const href = anchor.getAttribute('href') || '';
    if (!href.startsWith('#') && !href.startsWith('mailto:') && !href.startsWith('tel:')) anchor.setAttribute('href',preserveCampaignParams(href));
    if (anchor.hasAttribute('data-cta')) trackEvent('cta_click',{cta_name:anchor.dataset.cta,page_path:pageInfo.path,page_type:pageInfo.type,page_priority:pageInfo.priority});
  });
}
