# Sapiogen AI — Responsive Homepage: Design Audit

Source: Figma file `14AntFixlqp4lwXoszbFnl` (view-only public link), inspected 21 Dec 2026.
Method: prototype viewer screenshots of every frame, editor layer tree, size badges, typography guide text.
Not available: Dev Mode / Inspect (requires sign-in), asset export, exact hex values, spacing values, effects.
Confidence labels: **[C]** confirmed from the file · **[O]** observed visually, value not measured · **[?]** cannot be confirmed.

---

## 1. Frames and breakpoints

| Frame | Node | Size | Notes |
|---|---|---|---|
| Desktop / Homepage | 4-22 | **1366 × 19804** [C] | 20 sections |
| Tablet / Homepage | 4-23 | **834** wide [C] | |
| Mobile / Homepage | 4-24 | **390** wide [C] | |
| Tablet / Navigation open | 4-2348 | 834 × 549 [C] | |
| Mobile / Navigation open | 4-2375 | 390 × 549 [C] | |
| Navigation menus / Desktop (section) | 106-118 | 3987 × 1881 [C] | 5 mega-menu designs |
| Typography guidelines (section) | — | — | Client type guide |
| Assets and components (page) | 8-338 | — | ~75 assets, shared buttons/chips, "Navigation / Code icon" component |

Desktop content container: left/right inset ≈ 54 px at 1366 [O]. Prototype has **no interactions wired** [C] — all interactive behaviour must be inferred from static states.

---

## 2. Typography (client guide) [C]

Guide note: *"For new sections, start with the closest existing role and let the copy wrap to its container."*

| Role | Mobile (390) | Tablet (834) | Desktop (1366) |
|---|---|---|---|
| Hero headline | 38 / 43.3 Bold | 51 / 58.1 Bold | 58.3 / 83.3 **SemiBold** |
| Services section heading | 32 / 36.5 Bold | 43 / 49.0 Bold | 66.7 / 76.7 Bold |
| Selected service title | 26 / 37.7 Bold | 26 / 37.7 Bold | 38.4 / 47 Bold |
| Hero introduction | 16 / 23.2 Regular | 16 / 23.2 Regular | 20.8 / 29.2 Medium |
| Case-study paragraph | 15 / 21.8 Regular | 15 / 21.8 Regular | 15.8 / 20.5 Medium |
| Hero button label | 15 / 19.5 SemiBold | 15 / 19.5 SemiBold | 25.3 / 32.9 Bold |
| Capabilities eyebrow | 12 / 17.4 SemiBold | 12 / 17.4 SemiBold | 12 / 17.4 SemiBold |

- Font family **[?]** — visually a geometric grotesque consistent with *Plus Jakarta Sans*; must be confirmed in Inspect before shipping.
- Desktop values are consistently ≈ 0.833 × round numbers (70/100, 80/92, 25/35, 46/56) — the desktop frame was likely scaled. Mobile/tablet values are clean.
- Only 7 roles are specified; all other text (body, card text, nav, footer, labels) must be mapped to the nearest role per the guide note.

---

## 3. Section inventory (order is identical on all three breakpoints)

| # | Section (layer name) | Desktop 1366 | Tablet 834 | Mobile 390 |
|---|---|---|---|---|
| 1 | Hero and navigation | Full-bleed photo, nav row (logo · 5 links · "Get in touch ↗"), divider line, headline left, intro, pill CTA, "Official AI Partners" OpenAI + Anthropic bottom-right | Logo · "Get in touch" · hamburger (circle) | Logo · hamburger; partners below CTA |
| 2 | Trusted brands | Heading centred, 4 × 4 logo grid (16 logos) | 4 × 4 | 3-col grid, last row 1 logo centred |
| 3 | Services / interactive service explorer | Card: left vertical list of 8 services (icon, label, ↗; active = blue fill), right detail panel (icon tile, "01/08", title, tagline, "Our capabilities" eyebrow, 2-col capability rows with dividers, "Explore this Service ↗"); footnote paragraph below | Same 2-pane, capabilities 1-col | List stacked above detail panel |
| 4 | Industries | Black bg. Heading + intro; 3 columns: image card · list of 14 industries (active = white bold) · description + "Know more ↗" | 3 columns, description larger | Image → description → CTA → industries as **chips** |
| 5 | AI expert consultation | Rounded dark card, blue glass-ring artwork right; "Built It? Now Let's Make It Happen!", ✓ list ×4, white pill CTA | Same | Stacked, artwork as background |
| 6 | How we build / five rules | 4 tall cream cards with **vertical rotated titles** + numbered circle, 5th card expanded (green gradient, title, text, 05, ↗ circle) — horizontal accordion | Vertical accordion rows (01–04 with +), 05 expanded card | Same as tablet |
| 7 | Real AI / case studies | 6 company tabs (pill, active white); **fanned carousel** — centre card upright, side cards rotated & cropped | Cynix full-width card, Hilson + Jintech 2-col | Stacked cards |
| 8 | Growth consultation | Dark/blue card, chart artwork right, client names line, CTA | Same | Stacked |
| 9 | Security, governance and compliance | Radar artwork banner, heading, subtitle, **horizontal row of 3 image cards overflowing both edges** (scroller) | Stacked cards, text left / image right | Stacked, text above image |
| 10 | SAGA and SAPTAL | Two alternating 2-col rows (image ↔ text), each with logo, heading, paragraph, 3 bordered feature cards (icon, title, ✓ list), 2 buttons (white pill + outline pill) | Image above text, 3 cards in a row | Stacked, cards 1-col, buttons stacked |
| 11 | Technology stack | Light-blue gradient band. Heading, 5 category tabs (active black), left intro, right accordion "[1] Foundation Models –" with tags (Claude, Gemini), "[2] Agent Development Frameworks +", "[3] Agent Memory +" | Tabs wrap to 2 rows, 2-col | Tabs wrap, stacked |
| 12 | Technology partners | Heading over giant outlined "Partners" watermark, 5 dark logo cards (AWS, Vercel, GitHub, Anthropic, OpenAI) | 5 in a row | 2-col grid |
| 13 | From discovery to go-live | Eyebrow, heading, intro; isometric 5-layer stack illustration centre, 5 steps alternating left/right with coloured left rule | Same, narrower | Illustration on top, steps listed |
| 14 | Certification and governance | Heading, intro, 4 + 3 white logo tiles (ISO 42001, 27001, 9001, SOC 2 T2, HIPAA, GDPR, PCI DSS) on blue glow | 4 + 3 | 2-col grid |
| 15 | Client testimonials | Fanned 3-card carousel (side cards rotated), prev/next circular arrows | 3 flat cards + arrows | Stacked cards + arrows |
| 16 | Why businesses choose Sapiogen AI | Heading; 4 numbered columns with top rules, item 3 expanded (big "3", title, text), "4" in blue | Same | Numbers row, text below |
| 17 | Engineering insights | Blue gradient band, heading, 3 cream blog cards (category, icon mark, illustration, title, excerpt, black "Read Article →") | 3 cols | Stacked |
| 18 | Consultation call to action | Full-bleed blue "light curtain" image, centred heading, text, white pill CTA | Same | Same |
| 19 | Frequently asked questions | Heading, 10 rows; first open (× icon) with answer; others + | Same | Same |
| 20 | Footer / offices, navigation and legal | Logo, "Global Presence. Local Impact", Clutch 4.6/5 badge, 6 office cards (flag, country, address), 6 link columns, legal row, copyright, 3 social icons | Offices 3-col; links 3-col | Offices 2-col; links 2-col; legal stacked |

---

## 4. Colour, surfaces and effects [O — no hex values available]

- Page is predominantly **black** (#000-ish) with **white** sections for Brands + Services only.
- Primary accent: **royal blue** (active service tab, icon tiles, "4" numeral, Explore link).
- Blue gradient bands: Tech stack (light → mid blue), Insights and Footer (navy → blue).
- Card surfaces: near-black (#1a1a1a-ish) with 1px subtle border; cream (#fbf8ef-ish) for rule cards, blog cards, testimonial cards; case-study cards tinted cream / mint / cyan.
- Radii: pill buttons (fully rounded); cards ≈ 12–16 px [O]; image corners rounded.
- Effects: glows in artwork (baked into images), green grain gradient on rule 05 card (likely image), card shadows minimal [?].

---

## 5. Reusable components (from page + "Assets and components")

Buttons: white pill (dark text, "→"), black pill, outline/dark pill, text link with ↗ · Nav link · Hamburger circle button · Close (×) · Chip/tab (light & dark variants) · Section heading block (eyebrow? + h2 + intro) · Logo tile (light & dark) · Feature card (icon, title, ✓ list) · Image card · Case-study card · Testimonial card · Blog card · Accordion row (+/×, numbered variant) · Office card · Footer link column · Carousel arrows · Numbered step.

Assets page holds: logo + wordmarks, 16 client logos, partner logos, SAGA/SAPTAL marks, 8 service icons, hero & section photography, cert logos, flags ×6, social icons, avatar, blog illustrations.

---

## 6. Interactive elements and states

| Element | What the design shows | Unconfirmed |
|---|---|---|
| Desktop nav | 5 links: Outcome, Service, How we work, Industries, Blog + CTA | Which link opens which mega menu |
| Desktop mega menus | 5 panels: **Services** (8 columns of sub-links + "Have One Workflow in Mind?" banner), **Company**, **Industries** (8 items + image), **Technology Partners**, **Blogs** | Trigger mapping, hover vs click, positioning |
| Tablet/mobile menu | Dark panel 549 px tall: logo, ×, 5 links with ↗ and dividers, "Get in touch" pill | Overlay vs push, scroll-lock, animation |
| Service explorer | 8 tabs; detail shown only for "AI Strategy and Consulting" | Content for the other 7 services |
| Industries | 15 items; detail shown only for "Customer Service" | Other 14 descriptions/images |
| Five rules | 05 expanded; 01–04 collapsed | Expanded content for 01–04 |
| Case studies | 6 tabs; content only for Cynix, Hilson, Jintech | Wephix, Loggas, Avaaz content; tab ↔ carousel behaviour |
| Tech stack | 5 tabs × accordion; only "AI & Agents → Foundation Models" filled | All other groups and tabs |
| Security cards | 3 cards in an overflow row (desktop) | Scroll / drag / auto-play |
| Testimonials | Arrows; 3 identical placeholder cards | Real content, count |
| Why choose | 4 items; only #3 content | Items 1, 2, 4; whether it auto-advances |
| FAQ | 10 questions, #1 answered | Answers 2–10 |
| Office cards | "1/2" pager + arrows on US card only | Purpose |
| CTAs / links | ~20 CTAs and ~45 footer links | All destinations; **no contact form exists in the design** |
| Hover / focus / active | Not designed (except active tab styles) | All |

---

## 7. Design defects and inconsistencies to report (do not silently fix)

**Type and layout**
1. Desktop hero headline (58.3 SemiBold) is smaller and lighter than the Services heading (66.7 Bold); line-height 83.3 (≈1.43) is loose for display type.
2. Desktop Industries description text renders ≈ 9–10 px — unreadable; tablet uses a normal size.
3. Desktop partner-card row starts at x = 0 (bleeds past the 54 px container) while headings are inset.
4. Tablet: "Amazon Web Service" card is taller than its siblings (label wraps).
5. Mobile testimonials are stacked yet still show carousel arrows.
6. Footer US office card alone has "1/2" pager.

**Copy (typos and placeholders)**
"imapct", "Counsulting", "Media and Entertainmen", "packinga", "costeffective", "Austraila", "Insustries", "Artifical Intelligence", "worlwide", "Suit 3810", "Spaiogen", "Sonny", "TellyPrime" (vs TallyPrime), "Use Ai speed up", "consistent,high", "Amazon Web Service", "Open AI", "Github".
Security subtitle duplicates its heading verbatim. Testimonials: same person ×3, title "Recent graduate, Marketing at Spaiogen" (not a client). Footer "Technologies" lists "CSR"; footer "Services" don't match the 8 services; footer Portfolio lists KFC/Adidas/IKEA etc.

**Information architecture**
Nav labels (Outcome, Service, How we work, Industries, Blog) do not match the mega menus (Services, Company, Industries, Technology Partners, Blogs). Industries count differs between section (14), mega menu (8) and footer (6).

Recommended handling: build as designed, list each item in the README "Design notes", fix only unambiguous typos and say so.

---

## 8. Cannot be confirmed without Inspect / export access

> Update: assets were subsequently captured from the file's "Assets and components" page at
> 200–1300 % canvas zoom (see README → Assets). Font family is implemented as Plus Jakarta Sans.

Font family and fallback · every colour hex and gradient stop · spacing scale and section paddings · exact radii, borders, shadows · image crops/focal points and export formats · icon SVGs · hidden tab/accordion content (listed in §6) · link targets · hover/focus/motion specs · mega-menu trigger mapping.

**To unblock:** duplicate the file into the Figma account connected to Claude (harsh.h.thanki@gmail.com) — or share it with that account. Then exact tokens, layout values and all assets can be pulled directly instead of measured.

---

## 9. Implementation checklist

**Foundations**
- [ ] Confirm font family; self-host WOFF2 subsets with `font-display: swap`
- [ ] Tokens: colours, gradients, radii, spacing, container (max 1366, inset ≈ 54 / tablet ≈ 40 / mobile ≈ 16–20 [O])
- [ ] Fluid type `clamp()` for all 7 roles hitting guide values at 390 / 834 / 1366
- [ ] Export all assets (SVG for logos/icons/flags, AVIF/WebP for photos) at 1×/2×

**Components**
- [ ] Button (white / black / outline pill, text-link ↗), Chip/Tab, Accordion row, Card variants, Section header, Logo tile, Carousel controls, Office card, Footer column

**Sections (×20)** — each verified at 390 / 834 / 1366 and in-between widths
- [ ] 1 Hero + header (desktop nav, mega menus, mobile/tablet menu panel)
- [ ] 2 Brands · 3 Service explorer · 4 Industries · 5 Consult card · 6 Five rules
- [ ] 7 Case studies · 8 Growth card · 9 Security · 10 SAGA/SAPTAL · 11 Tech stack
- [ ] 12 Partners · 13 Process · 14 Certifications · 15 Testimonials · 16 Why us
- [ ] 17 Insights · 18 CTA band · 19 FAQ · 20 Footer

**Interactions** (ARIA patterns)
- [ ] Mega menus: disclosure buttons, Esc to close, focus return
- [ ] Mobile menu: dialog/disclosure, scroll-lock, Esc, focus trap
- [ ] Tabs (services, industries, case studies, tech stack, why-us): roving tabindex, arrow keys
- [ ] Accordions (rules, tech groups, FAQ): `<details>`/`<button aria-expanded>`
- [ ] Carousels (case studies, security, testimonials): buttons + scroll-snap, reduced-motion safe
- [ ] Visible focus styles (not in design — define), hover states (not in design — define minimally)

**Content gaps to resolve** — see §6; use clearly-marked placeholder only where the design has none, and document it.

**Defects** — record §7 items in README "Design notes".
