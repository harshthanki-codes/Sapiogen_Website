const raw = import.meta.glob<string>('../icons/**/*.svg', { query: '?raw', import: 'default', eager: true });

/** The source files embed ~8 KB of C2PA provenance metadata each. It is kept in the
 *  repo but dropped from the inlined markup, where it added 1.2 MB to the page. */
const clean = (svg: string) =>
  svg
    .replace(/<metadata>[\s\S]*?<\/metadata>/g, '')
    .replace(/\sxmlns:c2pa="[^"]*"/g, '')
    .replace(/<title>[\s\S]*?<\/title>/g, '')
    .trim();

/** All inline SVG sources, keyed "set/name". Inlined at build time (no runtime cost). */
export const ICONS: Record<string, string> = Object.fromEntries(
  Object.entries(raw).map(([path, svg]) => [path.replace('../icons/', '').replace('.svg', ''), clean(svg)]),
);
export const hasIcon = (set: string, name: string) => `${set}/${name}` in ICONS;
