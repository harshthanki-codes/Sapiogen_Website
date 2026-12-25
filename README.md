# Sapiogen AI — Website

Static implementation of the **Sapiogen AI responsive homepage** Figma design, built with **Astro 7**
and plain, token-driven CSS. Twenty sections, three designed breakpoints (390 / 834 / 1366), fluid
from 320 px to 2560 px, and one ~6 KB client script. No backend, database, analytics or cookies.

---

## Quick start

```bash
nvm use            # Node ≥ 22.23.4, required by Astro 7 (see .nvmrc)
npm install
npm run dev        # http://localhost:4321
npm run build      # type-check (astro check) + static build → dist/
npm run preview    # serve the production build
```

## Deploy (Vercel, free Hobby plan)

Production: https://sapiogen-website.vercel.app — a push to `main` redeploys it if the Vercel project
is connected to this repository. Framework preset **Astro**, build command `npm run build`, output
`dist`. Security headers live in `vercel.json`.

Optional environment variables (neither is secret, see `.env.example`):

| Variable | Effect |
|---|---|
| `PUBLIC_CONTACT_URL` | Where every consultation button goes: booking page, form or `mailto:`. Without it they scroll to the office addresses. **Set this before promoting the site**: there is otherwise no way to contact the company from the page. |
| `SITE_URL` | Canonical origin. Only needed to override the production domain Vercel reports. |

The CSP allows same-origin resources only. Adding analytics, an embedded form or a video means adding
that host to `Content-Security-Policy` in `vercel.json`.

---

## Architecture

```
src/
├── pages/
│   ├── index.astro            # Homepage: composes the sections in design order + JSON-LD
│   ├── 404.astro              # Not-found page
│   └── robots.txt.ts          # Generated so the sitemap URL follows `site`
├── layouts/
│   └── BaseLayout.astro       # <head>, skip link, header, <main>, footer, client script
├── components/
│   ├── layout/                # Header (nav, mega menus, mobile panel), Footer, Logo
│   ├── sections/              # One component per Figma section (Hero, Services, Industries …)
│   └── ui/                    # Reusable primitives: Button, Media, BrandLogo, Icon, SectionHeading
├── data/
│   ├── site.ts                # Navigation, mega-menu content, offices, footer links, CONTACT_HREF
│   └── home.ts                # All homepage copy, typed; `draft: true` marks content not in Figma
├── scripts/                   # Client behaviour (vanilla TS), bundled into one file
│   ├── main.ts                # Entry: attaches the modules below to data-attributes
│   ├── tabs.ts                # WAI-ARIA tabs (roving tabindex, arrows/Home/End, #tab-id deep links)
│   ├── accordion.ts           # Disclosure accordion (single-open option)
│   ├── fan.ts                 # "Fan" carousel state machine (case studies, testimonials)
│   ├── scroller.ts            # Security cards: centred start, prev/next buttons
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
tests/                         # Playwright: interactions, accessibility, contrast, links, SEO, CSP
```

### Key decisions

- **Static first, islands of behaviour, no framework runtime.** Every section is server-rendered HTML.
  Interactivity is five small TypeScript modules behind one entry file. It is never inlined, so the
  CSP can use `script-src 'self'`. No React/Vue — none of the interactions needed component state on the client.
- **Content as data.** All copy lives in typed modules (`src/data`). Sections are pure presentation, so
  a CMS can replace the data layer later without touching markup.
- **Design tokens + client type guide.** The Figma typography guide defines 7 roles at 3 breakpoints.
  `tokens.css` turns each into a two-segment fluid value (390→834, 834→1366) through the guide's sizes;
  a test asserts this. Two values deviate on purpose: the desktop hero line-height (1.14, guide 1.43)
  and the desktop hero button label (18 px, guide 25.3 px).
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
extend edge-to-edge. A test checks 15 widths from 320 to 2560 px for horizontal overflow.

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

Fixed header, mega menus (click/hover, Esc, outside click, focus-out), mobile menu (focus trap, Esc, scroll lock,
auto-close on link/resize), service/industry/case-study/tech/why-us tabs (WAI-ARIA tabs), five-rules
accordion (one always open), tech groups + FAQ (native exclusive accordions), testimonial carousel
(prev/next + live region), security scroller (arrows, keyboard-focusable region). Visible focus rings
everywhere; `prefers-reduced-motion` disables transitions.

### Performance

Self-hosted, preloaded variable font (`font-display: swap`), AVIF/WebP with responsive `srcset`, lazy
loading below the fold, eager + high-priority hero image, zero third-party requests. Icons are inlined
without the ~8 KB of C2PA metadata each source SVG carries (this once put 1.2 MB in the page); a test
keeps the HTML under 250 KB.

---

## Assets

Figma access was **view-only** (no Inspect, no export). Real assets were captured from the file's
*Assets and components* page at 200–1300 % canvas zoom and cropped/cleaned with
a script (hero stitched from four tiles at 1599 × 1032); capture borders have since been cropped off.
The Loggas, HIPAA and Hilson files still show capture damage. They are faithful but not
original-resolution exports. **Replace them with Figma exports** when edit access is available —
filenames are stable (`src/assets/photos/hero.jpg`, `src/assets/brands/dell.png`, …) so no code changes.

## Design notes (defects found in the Figma file)

Built as designed except where noted. Full list in `docs/DESIGN_AUDIT.md`.

- **Nav ↔ mega-menu mismatch.** Nav labels are Outcome / Service / How we work / Industries / Blog; the
  menus are Services / Company / Industries / Technology Partners / Blogs. Mapping used: Service →
  Services, Industries → Industries, Blog → Blogs; Outcome and How we work link to their sections.
  Company and Technology Partners menus have no trigger in the design and are not wired.
- **Typography.** Desktop hero headline (58.3 px SemiBold) is smaller than section headings (66.7 px
  Bold); desktop values look scaled by ~0.833. Implemented as the guide says; recommend review.
- **Unreadable text.** Desktop Industries description is ~9–10 px in Figma; implemented at body size.
- **Copy fixed (unambiguous typos):** imapct, Counsulting, Entertainmen, packinga, costeffective,
  Austraila, Insustries, Artifical, worlwide, Suit 3810, Spaiogen, TellyPrime, "Use Ai speed up",
  Amazon Web Service, Open AI, Github. **Not changed (ambiguous):** "Sonny" in footer Portfolio,
  Noida postcode "20304", "Built It?" headline.
- **Duplicated subtitle** under the Security heading (repeats the heading) — omitted.
- **Placeholder testimonials** — same person ×3, "Recent graduate, Marketing at Sapiogen". Reproduced and
  flagged; replace with real client quotes.
- **No contact form, email or phone number exists in the design.** Every consultation CTA uses
  `CONTACT_HREF` (`src/data/site.ts`), set by `PUBLIC_CONTACT_URL`.
- **Links without a destination are not rendered.** The design lists pages that don't exist (Careers,
  Our Team, CSR, Awards, Whitepapers, Guides, News, Events, Privacy Policy, Terms) and social icons
  without profile URLs. They are kept in `src/data/site.ts` without an `href`; add one and the link
  appears. Same for "Read Article" in `src/data/home.ts`.
- **Button labels that promised missing pages** now say where they go: "View … Case Study" → "Ask About
  This Project", "Explore this Service" → "Discuss this Service", "Know more" → "Discuss Your Project",
  "See How SAPTAL Works" → "Ask About SAPTAL".
- **Content that exists only for one state** (other service tabs, 13 industries, rules 01–04, three
  case studies, tech groups, why-us 1/2/4, FAQ answers 2–10) is marked `draft: true` in
  `src/data/home.ts`. Drafts reuse statements made elsewhere on the page; no metrics were invented.
  Missing case studies show a holding card without figures. FAQ structured data includes only the
  approved answer.
- **Accessibility adjustments:** star-rating colour darkened (#c48a12 → #8f5f00), technology gradient
  deepened, scrims over the CTA band, promo cards and open rule card, unselected "Why us" numerals
  lightened. A test measures the painted pixels behind white text at all three frames.

## Quality checks

```bash
npm run build                       # astro check + static build
npx playwright install chromium     # once
npm test                            # runs against dist/
```

To reuse an installed Chromium instead, set `PW_EXECUTABLE` to its path. CI
(`.github/workflows/ci.yml`) runs the same steps on pull requests and pushes to `main`.

## Known limitations & next steps

- Assets are high-zoom captures, not original exports (see above). Avatar and a few logos are
  low-resolution in the source file itself.
- Exact spacing/colour values were measured visually (no Inspect access); vertical rhythm on desktop is
  ~10 % tighter than the Figma frame (17.8k vs 19.8k px page height).
- **Needs client confirmation before launch:** testimonials (one placeholder person ×3), the
  "4.6/5 Powered by Clutch" badge, the seven certification logos, partner claims, the Noida postcode and
  everything marked `draft: true`.
- A privacy policy and terms are missing.
- `npm audit` reports advisories in `css-select`/`css-what`/`domutils` via Astro's build-time `svgo`.
  They only process this repo's own files during the build; nothing from them ships to the browser. The
  suggested "fix" downgrades Astro by two major versions, so wait for an upstream release.
- Next: contact destination, legal pages, original assets, article and case-study pages, then a CMS for
  `src/data` if non-developers will edit it.
