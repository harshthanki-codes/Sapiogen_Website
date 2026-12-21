/**
 * Accordion of disclosure buttons for `[data-accordion]` roots.
 * Each trigger: <button aria-expanded aria-controls>. `data-accordion="single"`
 * keeps exactly one item open (used by "Five rules", where one card is always expanded).
 */
export function initAccordion(root: HTMLElement) {
  if (root.dataset.accordionReady) return;
  root.dataset.accordionReady = 'true';
  const single = root.dataset.accordion === 'single';
  const triggers = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-accordion-trigger]'));

  const set = (btn: HTMLButtonElement, open: boolean) => {
    btn.setAttribute('aria-expanded', String(open));
    btn.closest('[data-accordion-item]')?.toggleAttribute('data-open', open);
    const panel = document.getElementById(btn.getAttribute('aria-controls') ?? '');
    if (panel) panel.hidden = !open;
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      if (single) {
        if (open) return; // one item always stays open
        triggers.forEach((t) => set(t, t === btn));
      } else {
        set(btn, !open);
      }
    });
  });
}

export function initAllAccordions() {
  document.querySelectorAll<HTMLElement>('[data-accordion]').forEach(initAccordion);
}
