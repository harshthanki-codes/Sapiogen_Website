# Sapiogen AI — Responsive Homepage

A production-ready, static implementation of the **Sapiogen AI responsive homepage** Figma design,
built with **Astro 7** and plain, token-driven CSS. Twenty sections, three designed breakpoints
(390 / 834 / 1366), fluid behaviour from 320 px to 2560 px, and ~5 KB of client JavaScript in total (minified).

| | |
|---|---|
| **Stack** | Astro 7 (static output), TypeScript, scoped CSS + design tokens, vanilla TS for interactivity |
| **Runtime deps** | `astro`, `@astrojs/sitemap`, `@fontsource-variable/plus-jakarta-sans` |
| **Lighthouse** (lab, local preview) | Mobile 99 / 100 / 100 / 100 · Desktop 100 / 100 / 100 / 100 |
| **Accessibility** | 0 axe-core violations (WCAG 2.1 A/AA + best practice) at 390, 834, 1366 |
| **Interaction tests** | 35 / 35 Playwright checks passing (mouse, keyboard, touch) |

---

## Quick start

```bash
nvm use            # Node ≥ 20.3 (see .nvmrc)
npm install
npm run dev        # http://localhost:4321
npm run build      # type-check (astro check) + static build → dist/
npm run preview    # serve the production build
```

## Deploy (Vercel, free Hobby plan)

The project is a static Astro site; Vercel detects it with zero configuration.

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project → Import** the repository.
3. Framework preset: **Astro** (auto). Build command `npm run build`, output directory `dist`.
4. Deploy. Update `site` in `astro.config.mjs` (and the `Sitemap:` line in `public/robots.txt`) to the final URL.

CLI alternative: `npx vercel` then `npx vercel --prod`.

---

## Architecture

```
src/
├── pages/
│   ├── index.astro            # Homepage: composes the 20 sections in design order + JSON-LD
│   └── 404.astro              # Friendly page for routes outside this assignment's scope
├── layouts/
│   └── BaseLayout.astro       # <html>/<head>: meta, OG, canonical, font + global CSS, skip link
├── components/
│   ├── layout/                # Header (nav, mega menus, mobile panel), Footer, Logo
│   ├── sections/              # One component per Figma section (Hero, Services, Industries …)
│   └── ui/                    # Reusable primitives: Button, Media, BrandLogo, Icon, SectionHeading
├── data/
│   ├── site.ts                # Navigation, mega-menu content, offices, footer links, CONTACT_HREF
│   └── home.ts                # All homepage copy, typed; `draft: true` marks content not in Figma
├── scripts/                   # Client behaviour (vanilla TS, bundled per page by Astro)
│   ├── tabs.ts                # WAI-ARIA tabs (roving tabindex, arrows/Home/End)
│   ├── accordion.ts           # Disclosure accordion (single-open option)
│   ├── fan.ts                 # "Fan" carousel state machine (case studies, testimonials)
│   └── menu.ts                # Mega menus + mobile panel (focus trap, Esc, scroll lock)
├── lib/
│   ├── icons.ts               # Build-time SVG registry (inlined; no icon library shipped)
│   └── fan.ts                 # Server-side initial carousel positions (no layout jump on load)
├── styles/
│   ├── tokens.css             # Colours, gradients, radii, spacing, fluid type roles
│   └── global.css             # Reset, focus styles, utilities, type-role classes
├── icons/                     # Lucide / Simple Icons / flag-icons SVGs (see icons/README.md)
└── assets/                    # Images processed by astro:assets (AVIF + WebP, responsive srcset)
    ├── photos/  brands/  certs/
docs/DESIGN_AUDIT.md           # Section-by-section analysis of the Figma file + defects found
qa/                            # Visual, interaction, accessibility and overflow test scripts
```

### Key decisions

- **Static first, islands of behaviour, no framework runtime.** Every section is server-rendered HTML.
  Interactivity is four small TypeScript modules attached with `<script>` tags; Astro bundles and
  de-duplicates them. No React/Vue — none of the interactions needed component state on the client.
- **Content as data.** All copy lives in typed modules (`src/data`). Sections are pure presentation, so
  a CMS can replace the data layer later without touching markup.
- **Design tokens + client type guide.** The Figma typography guide defines 7 roles at 3 breakpoints.
  `tokens.css` turns each into two-segment `clamp()` values (390→834, 834→1366) that land exactly on
  the guide's numbers at each frame and interpolate between them.
- **One `Media` component for every image.** It resolves `src/assets/photos/<name>` and renders an
  optimised `<picture>` (AVIF + WebP, width-capped srcset, lazy by default, `fetchpriority=high` for the
  hero LCP image). If an asset is missing it renders a same-sized tonal placeholder — layout and CLS are
  identical either way.
- **No layout shift from JavaScript.** Carousel positions are computed on the server (`lib/fan.ts`), so
  the first paint is already correct; JS only takes over on interaction.
- **Native where possible.** FAQ and tech-stack groups use exclusive `<details name>` accordions (no JS).

### Responsive approach

Mobile-first CSS, with layout changes taken from the three Figma frames rather than arbitrary
breakpoints: `600px` (logo grid, card rows), `834px` (tablet frame), `1100px` (full desktop nav and
desktop-only patterns such as the horizontal rules accordion and fan carousels). Containers cap at
1366 px with a fluid gutter (`clamp(16px, 4.5vw, 62px)`); full-bleed sections (hero, CTA band, gradients)
extend edge-to-edge. Verified with no horizontal overflow at 16 widths from 320 to 2560 px.

| Section | Desktop (≥1100) | Tablet (834) | Mobile (390) |
|---|---|---|---|
| Header | Inline nav + mega menus | CTA + menu panel | Menu panel |
| Service explorer | Vertical tabs + 2-col capabilities | Vertical tabs + 1-col | List above detail |
| Industries | Image · list · detail | Same | Image · detail · chips |
| Five rules | Horizontal accordion (vertical titles) | Vertical accordion | Vertical accordion |
| Case studies | Fan carousel with rotated previews | Featured + 2-up | Stacked |
| Security | Bleeding horizontal scroller | Text ∣ image rows | Stacked |
| Testimonials | Fan carousel | 3-up | Single card + arrows |

### Interactions (all keyboard- and touch-operable)

Mega menus (click/hover, Esc, outside click, focus-out), mobile menu (focus trap, Esc, scroll lock,
auto-close on link/resize), service/industry/case-study/tech/why-us tabs (WAI-ARIA tabs), five-rules
accordion (one always open), tech groups + FAQ (native exclusive accordions), testimonial carousel
(prev/next + live region), security scroller (keyboard-focusable region). Visible focus rings
everywhere; `prefers-reduced-motion` disables transitions.

### Performance

Measured with Lighthouse (headless Chrome, local `astro preview`, no CDN/compression — real hosting
will be equal or faster):

| | Perf | A11y | BP | SEO | LCP | CLS | TBT | Initial weight |
|---|---|---|---|---|---|---|---|---|
| Mobile | 99 | 100 | 100 | 100 | 1.7 s | 0 | 80 ms | 177 KB |
| Desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | 0 ms | 189 KB |

Self-hosted variable font (`font-display: swap`), AVIF/WebP with responsive `srcset`, lazy loading
below the fold, eager + high priority hero image, inlined small CSS, zero third-party requests.

---

## Assets

Figma access was **view-only** (no Inspect, no export). Real assets were captured from the file's
*Assets and components* page at 200–1300 % canvas zoom and cropped/cleaned with
`qa/capture/process.py` (hero stitched from four tiles at 1599 × 1032). They are faithful but not
original-resolution exports. **Replace them with Figma exports** when edit access is available —
filenames are stable (`src/assets/photos/hero.jpg`, `src/assets/brands/dell.png`, …) so no code changes.

## Design notes (defects found in the Figma file)

Built as designed except where noted. Full list in `docs/DESIGN_AUDIT.md`.

- **Nav ↔ mega-menu mismatch.** Nav labels are Outcome / Service / How we work / Industries / Blog; the
  menus are Services / Company / Industries / Technology Partners / Blogs. Mapping used: Service →
  Services, Industries → Industries, Blog → Blogs; Outcome and How we work link to their sections.
  Company and Technology Partners menus have no trigger in the design and are not wired.
- **Typography.** Desktop hero headline (58.3 px SemiBold) is smaller than section headings (66.7 px
  Bold); desktop values look scaled by ~0.833. Implemented exactly as the guide; recommend review.
- **Unreadable text.** Desktop Industries description is ~9–10 px in Figma; implemented at body size.
- **Copy fixed (unambiguous typos):** imapct, Counsulting, Entertainmen, packinga, costeffective,
  Austraila, Insustries, Artifical, worlwide, Suit 3810, Spaiogen, TellyPrime, "Use Ai speed up",
  Amazon Web Service, Open AI, Github. **Not changed (ambiguous):** "Sonny" in footer Portfolio,
  Noida postcode "20304", "Built It?" headline.
- **Duplicated subtitle** under the Security heading (repeats the heading) — omitted.
- **Placeholder testimonials** — same person ×3, "Recent graduate, Marketing at Sapiogen". Reproduced and
  flagged; replace with real client quotes.
- **No contact form exists in the design.** Every consultation CTA points to one constant
  (`CONTACT_HREF` in `src/data/site.ts`, currently the offices/contact block). Swap for a form or
  booking URL in one place.
- **Content that exists only for one state** (other service tabs, 13 industries, rules 01–04, three
  case studies, tech groups, why-us 1/2/4, FAQ answers 2–10) is marked `draft: true` in
  `src/data/home.ts`. Drafts reuse statements made elsewhere on the page; no metrics were invented.
  Missing case studies show a holding card without figures. FAQ structured data includes only the
  approved answer.
- **Accessibility adjustments:** star-rating colour darkened (#c48a12 → #8f5f00) for 4.5:1 contrast;
  overlay added to the CTA band so white copy stays readable over the brightest columns.

## Quality checks

```bash
npm run check                                   # astro check: 0 errors, 0 warnings
npm run build && npm run preview &              # then, with Python + Playwright:
python3 qa/interactions.py                      # 35 interaction assertions
python3 qa/a11y.py                              # axe-core at 390/834/1366
python3 qa/overflow.py http://localhost:4321/ 320,390,834,1366,1920,2560
python3 qa/shoot.py                             # full-page screenshots → qa/screens/
npx lighthouse http://localhost:4321/ --preset=desktop
```

## Known limitations & next steps

- Assets are high-zoom captures, not original exports (see above). Avatar and a few logos are
  low-resolution in the source file itself.
- Exact spacing/colour values were measured visually (no Inspect access); vertical rhythm on desktop is
  ~10 % tighter than the Figma frame (17.8k vs 19.8k px page height).
- Footer/legal routes other than in-page anchors are planned pages (404 until built). Social URLs are
  placeholders.
- `npm audit` reports a moderate advisory in `css-what` via Astro's build-time `svgo`; nothing from it
  ships to the browser.
- Next: CMS for `src/data`, contact form/booking integration, analytics with consent, original assets,
  visual-regression tests in CI.
