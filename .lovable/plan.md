

# D-Mannose Powder Landing Page

## Overview
Build a complete, single-page product landing page for "D-Mannose Powder" — a natural urinary tract health supplement. The design follows an "organic luxury" aesthetic with botanical apothecary meets modern wellness styling.

## Brand & Design System
- **Fonts**: Cormorant Garamond (display/headings) + DM Sans (body/UI) via Google Fonts
- **Palette**: Cream, Rose, Sage, Plum, Terracotta — all as CSS custom properties
- **Style**: 0.5px borders, 10-12px card radii, 3px button radii, subtle grain texture overlay, botanical dividers (✦)

## Sections to Build (in order)

1. **Fixed Nav** — Logo left, nav links center, "Shop Now" CTA right. Blur backdrop on scroll with opacity transition.

2. **Hero** — Two-column: left has badge, stars, H1 ("Pure Relief, Naturally Sourced."), subtitle, dual CTAs, guarantee line. Right has tall image placeholder with floating "24-48hrs" stats card.

3. **Press Bar** — Full-width plum strip with "As Featured In" + styled text logos (Mindbodygreen, Healthline, etc.)

4. **Benefits** — "Why D-Mannose?" header, 4-card grid (bladder flush, gut-friendly, fast-acting, lab-tested), Before/After split panel, video/GIF strip.

5. **Testimonials** — "Real women. Real relief." 3-column review cards with photo placeholders, star ratings, quotes, verified badges.

6. **Features/Ingredients** — 4×2 feature tile grid, lifestyle image row, centered pricing + CTA.

7. **Comparison Table** — Table with ✓/✕ indicators left, "Why women switch" copy + trust badges right.

8. **Offer Card** — Dark plum section, product image grid left, full offer details + pricing + subscribe CTA right, trust strip + payment icons.

9. **Reviews + FAQ** — Review cards grid + accordion FAQ with 5 questions and smooth expand/collapse.

10. **Final CTA** — Radial rose glow, "Ready to feel like yourself again?" with buttons and footnote.

11. **Footer** — Plum background, logo + nav links + copyright.

## Interactions & Animation
- Intersection Observer scroll-reveal with staggered fade-up (70ms stagger, 0.1 threshold)
- Hero elements staggered on load
- FAQ smooth max-height accordion
- Card hover lift (3px), button hover darken, feature tile rose tint
- Nav scroll detection: blur backdrop + border appears

## Image Placeholders
All images rendered as styled placeholder divs with descriptive labels and correct aspect ratios so layout won't shift when real images are added.

## Technical Notes
- Single-page with smooth scroll between sections via anchor links
- Mobile-first responsive using sm/md/lg breakpoints
- Custom CSS variables for the full color palette
- Google Fonts loaded via `@import` in CSS
- Reusable components: Reveal (scroll animation wrapper), BotanicalDivider, Button variants

