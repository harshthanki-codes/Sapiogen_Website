/**
 * WAI-ARIA Tabs pattern for any `[data-tabs]` root.
 * Markup contract: one [role=tablist] containing [role=tab][aria-controls],
 * and matching [role=tabpanel] elements. Automatic activation, roving tabindex,
 * Arrow/Home/End keys. Any link or URL hash pointing at a tab's id selects it
 * (menus and footer deep-link this way). Emits `tabs:change` with { index } for linked widgets.
 */
export function initTabs(root: HTMLElement) {
  if (root.dataset.tabsReady) return;
  root.dataset.tabsReady = 'true';
  const tablist = root.querySelector<HTMLElement>('[role="tablist"]');
  if (!tablist) return;
  const tabs = Array.from(tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const vertical = tablist.getAttribute('aria-orientation') === 'vertical';

  const select = (index: number, focus = false) => {
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      // `data-tabs-shared` = all tabs control one shared region (e.g. a carousel) that stays visible.
      if (root.hasAttribute('data-tabs-shared')) return;
      const panel = document.getElementById(tab.getAttribute('aria-controls') ?? '');
      if (panel) panel.hidden = !on;
    });
    if (focus) tabs[index].focus();
    root.dispatchEvent(new CustomEvent('tabs:change', { detail: { index } }));
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', (e) => {
      const next = vertical ? ['ArrowDown', 'ArrowRight'] : ['ArrowRight', 'ArrowDown'];
      const prev = vertical ? ['ArrowUp', 'ArrowLeft'] : ['ArrowLeft', 'ArrowUp'];
      let to = -1;
      if (next.includes(e.key)) to = (i + 1) % tabs.length;
      else if (prev.includes(e.key)) to = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') to = 0;
      else if (e.key === 'End') to = tabs.length - 1;
      if (to >= 0) { e.preventDefault(); select(to, true); }
    });
  });

  const selectHash = (hash: string) => {
    const i = tabs.findIndex((t) => `#${t.id}` === hash);
    if (i >= 0) select(i);
  };
  // Clicks are handled as well as hashchange: re-clicking the current hash fires no hashchange.
  document.addEventListener('click', (e) => {
    const link = (e.target as Element).closest?.<HTMLAnchorElement>('a[href*="#"]');
    if (link && link.pathname === location.pathname) selectHash(link.hash);
  });
  window.addEventListener('hashchange', () => selectHash(location.hash));
  selectHash(location.hash);
}

export function initAllTabs() {
  document.querySelectorAll<HTMLElement>('[data-tabs]').forEach(initTabs);
}
