/**
 * Header navigation.
 * - Desktop mega menus: disclosure buttons (aria-expanded), open on click or hover
 *   (fine pointers only), close on Escape, outside click, or focus leaving the header.
 * - Mobile/tablet panel: toggle button, focus moves into the panel, Tab is trapped,
 *   Escape / link click / resize to desktop closes it, page scroll is locked and the
 *   rest of the page is inert.
 * - The header is fixed; `data-stuck` gives it a solid background once the page scrolls.
 */
const DESKTOP = window.matchMedia('(min-width: 1100px)');
const HOVER = window.matchMedia('(hover: hover) and (pointer: fine)');

export function initMenu(header: HTMLElement) {
  if (header.dataset.menuReady) return;
  header.dataset.menuReady = 'true';

  const onScroll = () => header.toggleAttribute('data-stuck', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mega menus ---------- */
  const triggers = Array.from(header.querySelectorAll<HTMLButtonElement>('[data-mega-trigger]'));
  let closeTimer: number | undefined;

  const closeAll = (except?: HTMLButtonElement) => {
    triggers.forEach((t) => {
      if (t === except) return;
      t.setAttribute('aria-expanded', 'false');
      const panel = document.getElementById(t.getAttribute('aria-controls') ?? '');
      if (panel) panel.hidden = true;
    });
  };
  const open = (t: HTMLButtonElement) => {
    closeAll(t);
    t.setAttribute('aria-expanded', 'true');
    const panel = document.getElementById(t.getAttribute('aria-controls') ?? '');
    if (panel) panel.hidden = false;
  };

  // A menu opened by hover is "pinned" by a click rather than toggled shut, so a mouse
  // user who hovers then clicks doesn't see it flash closed. Keyboard Enter/Space toggles.
  let hoverOpened: HTMLButtonElement | null = null;
  triggers.forEach((t) => {
    t.addEventListener('click', () => {
      const isOpen = t.getAttribute('aria-expanded') === 'true';
      if (isOpen && hoverOpened === t) { hoverOpened = null; return; }
      hoverOpened = null;
      isOpen ? closeAll() : open(t);
    });
    const item = t.closest('[data-mega-item]') as HTMLElement | null;
    // The panel is a child of the item, so moving from trigger to panel keeps it open;
    // the delay only has to bridge the gap between them.
    item?.addEventListener('pointerenter', () => {
      if (!HOVER.matches) return;
      clearTimeout(closeTimer);
      if (t.getAttribute('aria-expanded') !== 'true') { open(t); hoverOpened = t; }
    });
    item?.addEventListener('pointerleave', () => { if (HOVER.matches) closeTimer = window.setTimeout(() => closeAll(), 300); });
  });
  header.querySelectorAll('[data-mega-panel] a').forEach((a) => a.addEventListener('click', () => closeAll()));
  document.addEventListener('click', (e) => { if (!header.contains(e.target as Node)) closeAll(); });
  header.addEventListener('focusout', (e) => { if (e.relatedTarget && !header.contains(e.relatedTarget as Node)) closeAll(); });
  header.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openTrigger = triggers.find((t) => t.getAttribute('aria-expanded') === 'true');
    if (openTrigger) { closeAll(); openTrigger.focus(); }
  });

  /* ---------- Mobile / tablet panel ---------- */
  const toggle = header.querySelector<HTMLButtonElement>('[data-mobile-toggle]');
  const panel = header.querySelector<HTMLElement>('[data-mobile-panel]');
  if (!toggle || !panel) return;
  const closeBtn = panel.querySelector<HTMLButtonElement>('[data-mobile-close]');

  const focusables = () =>
    Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')).filter((el) => el.offsetParent !== null);

  const setOpen = (on: boolean, restoreFocus = true) => {
    toggle.setAttribute('aria-expanded', String(on));
    panel.hidden = !on;
    document.body.classList.toggle('is-locked', on);
    document.querySelectorAll<HTMLElement>('main, footer').forEach((el) => { el.inert = on; });
    if (on) focusables()[0]?.focus();
    else if (restoreFocus) toggle.focus();
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  closeBtn?.addEventListener('click', () => setOpen(false));
  panel.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false, false)));
  panel.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { setOpen(false); return; }
    if (e.key !== 'Tab') return;
    const f = focusables();
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  DESKTOP.addEventListener('change', (e) => { if (e.matches && !panel.hidden) setOpen(false, false); });
}
