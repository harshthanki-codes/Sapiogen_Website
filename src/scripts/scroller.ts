/**
 * Horizontal card scroller for `[data-scroller]` roots (security cards, desktop only).
 * Starts centred so the outer cards bleed off both edges, as in the Figma frame.
 * Prev/next buttons make the clipped cards reachable with a plain mouse.
 */
export function initScroller(root: HTMLElement) {
  const track = root.querySelector<HTMLElement>('[data-scroller-track]');
  const prev = root.querySelector<HTMLButtonElement>('[data-scroller-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-scroller-next]');
  if (!track || !prev || !next) return;
  const max = () => track.scrollWidth - track.clientWidth;

  const update = () => {
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max() - 2;
  };
  const step = (dir: 1 | -1) => {
    const card = track.querySelector<HTMLElement>('li');
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({ left: dir * (card?.offsetWidth ?? track.clientWidth / 2), behavior: smooth ? 'smooth' : 'auto' });
  };

  if (max() > 0) track.scrollLeft = max() / 2;
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}

export function initAllScrollers() {
  document.querySelectorAll<HTMLElement>('[data-scroller]').forEach(initScroller);
}
