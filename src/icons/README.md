# Icons

Inline SVGs, inlined at build time by `src/lib/icons.ts` (no icon library ships to the browser).

| Folder | Source | Licence |
|---|---|---|
| `ui/` | [Lucide](https://lucide.dev) (`lucide-static`), plus a hand-drawn LinkedIn glyph | ISC |
| `brand/` | [Simple Icons](https://simpleicons.org) (Instagram, X) | CC0 — brand marks remain trademarks of their owners |
| `flag/` | [flag-icons](https://github.com/lipis/flag-icons) | MIT |

Lucide glyphs stand in for the Figma service icons, which are low-resolution bitmaps in the source file
(same shapes: compass, brain, code, message, cog, plug, cloud, database).

The source files carry C2PA provenance metadata; `src/lib/icons.ts` leaves it out of the page markup.
