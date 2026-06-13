# AMZExpand — Landing Page Recreation

Recreation of the AMZExpand landing page from the provided Figma design, built on top of
the supplied starter HTML.

**Stack:** Semantic HTML · vanilla CSS (custom properties, mobile-first) · vanilla JS (no libraries).

---

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page markup (header, 9 sections, footer) |
| `styles.css` | All styling — design tokens, section styles, responsive rules |
| `script.js` | All interactions — no dependencies |
| `assets/logos/` | Brand logo images used in the Section 2 logo strip (from the Figma) |
| `starter.html` | Original provided starter, kept untouched for reference |

Open `index.html` directly in a browser, or serve the folder with any static server.

---

## Approach

The provided starter established the design system (color tokens, type scale, the 9-section
funnel structure and copy). I kept that foundation and **matched it to the Figma section by
section** — rebuilding the visuals the starter left as placeholders or had styled as a
different creative variant — then split the single file into `index.html` + `styles.css` +
`script.js` for cleaner structure.

### Section-by-section work

| Section | Change |
|---------|--------|
| **S1 — Hero** | Replaced the dark video placeholder with the orange "IN 90 DAYS" growth-chart (SVG ascending line + arrowhead + area fill) and a floating play button. Headline set in **title-case bold DM Sans** to match the Figma (not Bebas), with a handwritten **"See It In Action"** cue (Caveat font) and a purple-accented KPI chip. |
| **S2 — Proof** | Added the **brand logo strip** below the animated `$50,000+` counter, using the **actual logo images** from the Figma (`assets/logos/`). |
| **S3 — Timeline** | Replaced the three dashed "Image" boxes with **custom inline SVG data-viz**: a PPC / Listing / Catalog **system diagram** around a "90 Days" hub, an **ACoS / CVR / BSR pie** with a "One System" center, and a **lead funnel**. Orange accent on "What It Says". |
| **S4 — Founder** | Rebuilt the narrow centered quote into a **two-column layout** — sticky founder portrait left, headline + body right — with caption pills, an inline orange highlight, and a graceful fallback if the photo fails to load. |
| **S5 — Results** | Rebuilt as the Figma's **chat-testimonial carousel**: gray cards with a white incoming bubble + navy "AMZ Expand Team" reply and a customer avatar/name, shown **3-up on desktop, 2 on tablet, 1 on mobile**, paged by a lightweight slider (arrows, dots, keyboard, touch-swipe). |
| **S6 — Guarantee** | Added the **Book Free Audit** button to the numeral column. |
| **S7 — FAQ** | Restyled the divider list into separate **white cards** with inline numbering and a `+` to `×` toggle, plus a CTA button below. |
| **S8 — Metrics** | Restyled the joined table into three separate **white metric cards with icons**, plus a CTA button below. |
| **Header / Footer** | Wordmark set as **"AMZ" (orange Z) + "Expand"** to match the Figma lockup. |
| **S9 — Final CTA** | Already matched the design; left as-is. |

All data-graphics (hero chart, S3 diagrams) are **pure SVG/CSS**, so they stay crisp and have no broken-image dependencies.

### Interactions (`script.js`)
- Sticky header that gains a background/shadow on scroll
- `IntersectionObserver`-driven count-up for the `$50,000+` proof stat
- FAQ accordion (one open at a time, ARIA `aria-expanded`)
- Expandable "what the audit covers" panel in the final CTA
- **Testimonial carousel** — responsive cards-per-view (3/2/1), prev/next, clickable dots, `ArrowLeft`/`ArrowRight` keys, touch swipe, and a debounced resize handler that keeps pages in sync
- Play-button keyboard support (Enter / Space)

---

## Responsiveness

Verified to have **no horizontal overflow** (`scrollWidth === clientWidth`). Breakpoints:

- **Mobile (320–767px)** — single column; nav collapses to the CTA; hero KPI chip hidden; founder photo becomes a circular avatar row; testimonials show 1 card per view; logo strip wraps.
- **Tablet (768–1024px)** — roomier spacing; testimonials show 2 cards per view.
- **Desktop (1440px+)** — full multi-column layouts; S3 three-up; founder two-column; testimonials three-up.

> Note: the testimonial cards-per-view breakpoints in `styles.css` and the `perView()` function in `script.js` are intentionally kept in sync.

Also includes `prefers-reduced-motion` handling and visible keyboard focus rings.

---

## Assumptions
- Per the brief, **exact content is not required** — copy, stats, and testimonial text are representative placeholders. The brand logos in S2 use the images exported from the Figma; the founder portrait and testimonial avatars use public photos (Unsplash / randomuser.me) with graceful fallbacks.
- Fonts (Bebas Neue display headers, DM Sans body/hero, Caveat for the handwritten cue) load from Google Fonts.
- The Figma board showed alternate variants for the hero and testimonials; I implemented the **primary** frame for each (light/orange hero, 3-up chat-testimonial carousel).

---

## Deploying the live preview

The site is fully static — pick any of:

- **Netlify (drag & drop):** go to <https://app.netlify.com/drop> and drag this folder in. Instant URL.
- **Vercel:** `npx vercel` from this folder (or import the repo).
- **GitHub Pages:** push the folder to a repo → Settings → Pages → deploy from the branch root.

No build step is needed. (The logo images load from `assets/logos/`, so keep that folder alongside `index.html` when deploying.)
