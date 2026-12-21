/** All inline SVG sources, keyed "set/name". Inlined at build time (no runtime cost). */
const raw = import.meta.glob<string>('../icons/**/*.svg', { query: '?raw', import: 'default', eager: true });
export const ICONS: Record<string, string> = Object.fromEntries(
  Object.entries(raw).map(([path, svg]) => [path.replace('../icons/', '').replace('.svg', ''), svg]),
);
export const hasIcon = (set: string, name: string) => `${set}/${name}` in ICONS;
