/** Server-side initial position for fan carousels (mirrors src/scripts/fan.ts), so the
 *  first paint is already correct and nothing animates on load. */
export function fanPos(i: number, active: number, n: number): string {
  let d = i - active;
  if (d > n / 2) d -= n;
  if (d < -n / 2) d += n;
  return Math.abs(d) <= 1 ? String(d) : 'hidden';
}
