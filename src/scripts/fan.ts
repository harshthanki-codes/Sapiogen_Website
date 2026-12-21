/**
 * "Fan" carousel used by case studies and testimonials: the active card sits in the
 * centre, neighbours are rotated to the sides (desktop), everything else is hidden.
 * Positions are written to `data-pos` (-1 | 0 | 1 | hidden); CSS does the layout,
 * so smaller breakpoints can restyle the same states (stack, single card, etc.).
 */
export function initFan(root: HTMLElement) {
  const PREVIEW = window.matchMedia(root.dataset.previewQuery ?? '(min-width: 1100px)');
  if (root.dataset.fanReady) return;
  root.dataset.fanReady = 'true';
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-fan-item]'));
  const status = root.querySelector<HTMLElement>('[data-fan-status]');
  const n = items.length;
  let active = Number(root.dataset.start ?? 0);

  const render = () => {
    items.forEach((el, i) => {
      let d = i - active;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      const pos = Math.abs(d) <= 1 ? String(d) : 'hidden';
      el.dataset.pos = pos;
      // Side cards are decorative on desktop (rotated previews). On smaller screens they are
      // laid out as normal readable cards, so only hide them from AT where they're previews.
      const preview = PREVIEW.matches && pos !== '0';
      el.toggleAttribute('inert', preview);
      if (preview) el.setAttribute('aria-hidden', 'true'); else el.removeAttribute('aria-hidden');
    });
    if (status) status.textContent = `${active + 1} of ${n}`;
  };

  const go = (i: number) => { active = (i + n) % n; render(); };
  root.querySelector('[data-fan-prev]')?.addEventListener('click', () => go(active - 1));
  root.querySelector('[data-fan-next]')?.addEventListener('click', () => go(active + 1));
  // Linked tabs (case studies): follow the selected tab.
  root.closest('[data-tabs]')?.addEventListener('tabs:change', (e) => {
    const tabIndex = (e as CustomEvent<{ index: number }>).detail.index;
    const i = items.findIndex((el) => Number(el.dataset.tabIndex) === tabIndex);
    if (i >= 0) go(i);
  });
  PREVIEW.addEventListener('change', render);
  render();
}

export function initAllFans() {
  document.querySelectorAll<HTMLElement>('[data-fan]').forEach(initFan);
}
