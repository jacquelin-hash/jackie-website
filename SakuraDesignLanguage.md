# SAKURA — Portfolio Website Design Language

**Version:** 1.0  
**Purpose:** Implementation-ready visual and interaction system for a personal portfolio website  
**Reference direction:** Image 1 provides the palette; Image 2 provides the editorial, floral, vintage-print aesthetic.

---

## 1. Creative direction

### Design thesis

**Sakura** is a contemporary portfolio built with the visual grammar of a vintage Japanese-inspired botanical print: oversized condensed type, layered flower imagery, faded rose ink, off-white paper, and deliberate editorial asymmetry. It should feel like a collectible art publication that happens to be an exceptionally usable website.

**Keywords:** botanical editorial, retro print, dusty pink, paper grain, large typography, restrained nostalgia, art direction, tactile layering, contemporary precision.

**Avoid:** generic kawaii interfaces, excessive cherry-blossom emojis, full-screen pink gradients, indiscriminate glassmorphism, neon cyberpunk, fake Japanese copy, unreadable decorative typography, and flowers behind every paragraph.

### Core visual tension

- **Bold / delicate:** huge display words paired with fine petals and understated captions.
- **Analog / digital:** textured paper and print registration cues paired with sharp, accessible web UI.
- **Structured / organic:** rigorous columns interrupted by intentional botanical overlaps.
- **Warm / cool:** rose inks against a pale blue-gray accent.

### Mood and brand voice

Confident, thoughtful, artistic, quietly playful. Copy should be direct and human. Let the visual identity carry the romance; avoid overwrought poetic copy unless it fits the creator's actual voice.

---

## 2. Color palette — exact reference values

The palette is transcribed from Image 1. Treat these values as canonical, not approximations.

| Token | Reference name | Hex | Role |
|---|---|---|---|
| `--sakura-kiss` | Sakura Kiss | `#9E4A69` | Strong rose ink, prominent type, buttons |
| `--blossom-blush` | Blossom Blush | `#C67C96` | Supporting pink fields, illustration tints |
| `--faded-petal` | Faded Petal | `#D6A1B5` | Large quiet blocks, muted accents |
| `--cherry-mist` | Cherry Mist | `#E8C8D9` | Light pink panels and hover fills |
| `--morning-dew` | Morning Dew | `#CBD8EC` | Cool accent and visual breathing room |

### Supporting neutrals (added for functional UI)

The reference image is an inspiration palette, not a complete accessible interface palette. These additional neutrals support readable body copy, layering, and backgrounds:

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#F8F5F1` | Primary warm paper background |
| `--paper-deep` | `#EEE7E4` | Secondary paper surfaces |
| `--ink` | `#30252C` | Primary text |
| `--ink-muted` | `#66545F` | Secondary text |
| `--rose-deep` | `#71334D` | Accessible darker rose for text and controls |
| `--line` | `#D8C9CE` | Hairlines and separators |
| `--white` | `#FFFFFF` | High-contrast text on sufficiently dark surfaces |

### Usage ratios

- 55–65% warm paper and near-white neutral.
- 20–25% dusty rose fields (`#D6A1B5`, `#E8C8D9`, `#C67C96`).
- 10–15% darker rose typography and UI (`#9E4A69`, `#71334D`).
- 5% or less Morning Dew as a deliberate cool accent.

These are visual targets, not a literal requirement for every viewport.

### Semantic application

- **Page background:** `--paper`.
- **Primary text:** `--ink`.
- **Secondary text:** `--ink-muted`.
- **Headings:** `--sakura-kiss` for oversized display; `--ink` for long headlines.
- **Primary button:** `--rose-deep` with white text; hover may use `--sakura-kiss` only if contrast remains sufficient.
- **Secondary button:** transparent paper surface with `--rose-deep` outline/text.
- **Cards:** `--paper-deep`, `--cherry-mist`, or image-led with a paper caption panel.
- **Decorative shapes:** `--blossom-blush` and `--faded-petal`.
- **Rare cool sections:** `--morning-dew`.

### Color accessibility

Do **not** automatically use white text on every pink. Pale pinks are best used with dark ink. Use `--ink` or `--rose-deep` for small text, verify WCAG contrast against the actual composited background, and target **4.5:1 for normal text**, **3:1 for large text and essential UI boundaries**. Do not convey meaning by color alone.

### CSS tokens

```css
:root {
  --sakura-kiss: #9E4A69;
  --blossom-blush: #C67C96;
  --faded-petal: #D6A1B5;
  --cherry-mist: #E8C8D9;
  --morning-dew: #CBD8EC;

  --paper: #F8F5F1;
  --paper-deep: #EEE7E4;
  --ink: #30252C;
  --ink-muted: #66545F;
  --rose-deep: #71334D;
  --line: #D8C9CE;
  --white: #FFFFFF;

  --color-bg: var(--paper);
  --color-text: var(--ink);
  --color-accent: var(--rose-deep);
  --color-border: var(--line);
  --color-focus: var(--rose-deep);
}
```

---

## 3. Typography

The reference uses tall, compressed, poster-like display lettering. Recreate the *relationship* between condensed lettering and delicate editorial copy, not the exact lettering of the reference artwork.

### Recommended font stack

1. **Display / posters:** **Barlow Condensed** (700–800) or **Oswald** (600–700). Both are readily available from Google Fonts. Use uppercase selectively.
2. **Interface / body:** **DM Sans** (400–600) or **Inter**. Keep navigation, descriptions, and controls highly legible.
3. **Editorial accent:** **Cormorant Garamond** (italic 500–600), used sparingly for quotes, project subtitles, or delicate contrast.
4. **Japanese text, only when genuine and appropriate:** **Noto Sans JP**. Japanese characters should never be inserted as meaningless decoration.

### Type scale

| Style | Desktop | Mobile | Treatment |
|---|---|---|---|
| Hero display | `clamp(4.5rem, 12vw, 11rem)` | Fluid via clamp | Condensed, 0.82–0.95 line-height |
| Section display | `clamp(3.25rem, 7vw, 7rem)` | Fluid | Condensed, bold |
| Project title | `clamp(2.25rem, 4vw, 4.5rem)` | Fluid | Strong, short lines |
| H3 | `1.5–2rem` | `1.25–1.6rem` | Sans or condensed |
| Lead | `1.25–1.5rem` | `1.1–1.25rem` | Sans, relaxed |
| Body | `1rem–1.125rem` | `1rem` | 1.55–1.75 line-height |
| Caption | `0.75–0.875rem` | `0.75rem` | Letterspaced sparingly |
| Micro-label | `0.6875–0.75rem` | `0.6875rem` | Uppercase, high contrast |

**Rules:** No more than three families. Keep body lines around 55–75 characters. Avoid extreme tracking on paragraphs. Ensure huge titles wrap gracefully and never clip on 320px-wide screens.

---

## 4. Graphic language and art direction

### Botanical imagery

- Use **large, realistically illustrated or carefully photographed lilies, cherry blossoms, and petals** as editorial cutouts. The second reference prominently features a large lily; lilies can be the dominant motif even though the palette is called Sakura.
- Prefer a single hero flower with intentional negative space over scattered decorative blossoms.
- Layer cutout flowers in front of oversized type or color rectangles, but **never obstruct important words or controls**.
- Small botanical repeats may appear in corners, metadata areas, and footer details.
- Use authentic, licensed, or original assets. Do not reuse the reference poster or artwork as if it were owned content.

### Print / vintage texture

- Fine paper grain, subtle fiber, faded ink edges, restrained halftone, and slight imperfect-registration effects.
- Texture must be low opacity (typically 2–6%) and must not reduce legibility.
- Prefer a single reusable noise overlay or pre-rendered texture asset over heavy animated filters.
- Avoid aggressive grunge, torn-paper overload, or textures on every card.

### Typography as imagery

- Giant cropped display words may form section backdrops: `WORK`, `ABOUT`, `ARCHIVE`, `HELLO`.
- Keep background display text `aria-hidden="true"` when it duplicates a readable semantic heading.
- Use a restrained range of orientations; a few vertical labels or rotated captions are acceptable, never the main reading order.

### Vinyl / circular motif

The top half of Image 2 includes a pink vinyl record. Treat this as an **optional supporting motif**: concentric fine circles, radial frames, or a small rotating disc illustration. It should not turn the entire portfolio into a music website unless music is actually part of the creator's work.

### Image processing

- Palette-aware grading: warm whites, dusty rose midtones, slightly muted contrast.
- Avoid applying a universal pink filter to project screenshots; preserve the actual colors of the work.
- Project imagery should be crisp and identifiable, with editorial floral styling applied to the surrounding frame rather than hiding the project itself.

---

## 5. Layout system

### Grid and spacing

- Desktop: 12-column grid; maximum content width **1280–1440px**.
- Tablet: 8-column grid.
- Mobile: 4-column grid with 20–24px side padding.
- Outer desktop gutters: `clamp(24px, 5vw, 88px)`.
- Section spacing: desktop `112–176px`, mobile `72–104px`.
- Use an 8px-based spacing rhythm with occasional 4px refinements.
- Align body text to stable grid columns even when display imagery overlaps.

### Editorial composition

- Combine oversized left-aligned headlines with off-center botanical artwork.
- Alternate full-bleed rose panels and quiet paper sections.
- Use occasional boxed captions, numbered project indexes, thin rules, and vertical micro-labels.
- Maintain at least one strong focal point per viewport.
- Overlaps should feel intentional and remain inside safe layout boundaries.

### Responsive behavior

- Desktop: layered two-column hero; staggered project cards; generous negative space.
- Tablet: reduce overlaps and keep text widths stable.
- Mobile: prioritize one-column reading order; simplify flower positioning; remove nonessential rotations; stack project images before descriptions.
- Never rely on hover for essential content or navigation.

### Suggested breakpoints

```css
/* Mobile-first; adapt breakpoints to content rather than devices. */
@media (min-width: 640px) { /* larger mobile / small tablet */ }
@media (min-width: 768px) { /* tablet */ }
@media (min-width: 1024px) { /* desktop */ }
@media (min-width: 1440px) { /* wide desktop */ }
```

---

## 6. Component specifications

### Navigation

- Slim editorial header on warm paper, wordmark at left, navigation at right.
- Wordmark: condensed uppercase or a carefully designed custom monogram.
- Text links with understated underline/ink transitions; active link visibly marked.
- Optional thin bottom rule. Sticky header only if it does not obscure content.
- Mobile: accessible menu button, clear focus state, close control, and proper keyboard behavior.

### Buttons

- Primary: dark rose fill, white label, 2–4px corner radius or squared-off editorial corners.
- Secondary: 1px dark rose border, transparent fill, dark rose label.
- Tertiary: text link with a fine underline and small arrow.
- Height: 44–52px minimum; interactive hit target at least 44×44px.
- Hover: modest color shift, underline sweep, or 2px translation; never excessive bounce.
- Disabled state: clearly distinguishable, not only lower opacity.

### Project cards

- Image-led, not dashboard-style bento by default.
- Large project artwork or screenshot, overlaid or adjacent project index (`01 / 04`).
- Project title in condensed display type; small role/year/technology metadata.
- One short outcome-oriented description and a clearly labeled case-study link.
- Optional dusty pink backing rectangle offset behind the image.
- Alternating staggered layouts on desktop; clean stacked layouts on mobile.
- Preserve project image aspect ratio; avoid cropping critical UI details.

### Chips and tags

- Small outlined or paper-colored tags; use `--rose-deep` for text.
- Use tags for actual categories (e.g., Frontend, UI Design), not decorative noise.
- Corners: 2–6px; avoid overly rounded pill overload.

### Dividers and metadata

- 1px warm-gray or faded-rose rules.
- Numeric section indices and letterspaced captions.
- Tiny flower symbols may accompany dividers but must not replace meaningful labels.

### Contact / form elements

- Simple visible labels, strong input contrast, clear errors and confirmation states.
- Paper-colored fields with thin dark-rose outlines and obvious focus rings.
- Contact CTA should be readable and usable without decorative effects.

---

## 7. Page architecture

### 01 — Hero / introduction

**Composition:** oversized name or statement in deep rose; a large botanical cutout intersecting a dusty pink rectangle; concise introduction and two CTAs. Optional micro-label such as `PORTFOLIO / 2026` and an editorial issue number.

**Suggested copy structure:**

- Eyebrow: `DESIGNER & DEVELOPER` (replace with actual role).
- H1: creator's name or a clear value statement.
- Supporting sentence: what they build and for whom.
- CTAs: `View selected work` and `Get in touch`.

The hero must communicate identity and purpose within seconds, even if the decorative flower never loads.

### 02 — Selected work

A curated series of 3–6 projects. Use alternating editorial layouts, large previews, project numbers, and concise outcome-oriented summaries. Do not use a uniform wall of tiny cards as the primary presentation.

### 03 — About / philosophy

A split layout with portrait or meaningful personal visual, short biography, skills/approach, and a small pull quote in italic serif. Add a floral edge detail only if it does not compete with the portrait.

### 04 — Experience / capabilities

A simple numbered timeline or grouped capabilities. Keep typography and alignment precise. Use restrained pink panels for highlighted milestones.

### 05 — Process / selected notes (optional)

Short process cards or a small editorial journal section. Useful if the portfolio benefits from showing how work is made, not just outcomes.

### 06 — Contact / closing

A bold typographic closing statement, a clear email/contact action, social links, and minimal footer. Optionally return to the large flower motif as a visual bookend.

---

## 8. Motion and interaction

### Motion personality

Soft, intentional, print-like: elements should feel as if pages are being revealed and botanical cutouts are gently settling into place.

| Interaction | Suggested duration | Behavior |
|---|---|---|
| Button hover | 140–220ms | Color and subtle translate |
| Link underline | 180–260ms | Line reveal |
| Card hover | 220–360ms | 2–4px lift or image scale ≤1.025 |
| Section entrance | 400–650ms | Fade + 12–24px rise |
| Flower entrance | 600–900ms | Slight translate/rotate with opacity |
| Page transition | 250–450ms | Subtle fade, no mandatory wait |

- Use ease-out curves; avoid excessive spring oscillation.
- Scroll-triggered entrances should happen once, not repeatedly flash.
- Decorative petals or parallax must be optional, lightweight, and nonblocking.
- Avoid scroll hijacking, cursor trails, autoplay audio, and continuous heavy animation.
- Respect `prefers-reduced-motion: reduce` and disable nonessential animation/parallax.

```css
:root {
  --ease-editorial: cubic-bezier(.22, 1, .36, 1);
  --duration-fast: 180ms;
  --duration-base: 280ms;
  --duration-reveal: 550ms;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 9. Shape, borders, shadows, and texture

- **Corners:** mostly 0–6px for editorial rectangles; 8–12px only where needed for utility surfaces. The palette swatches are rounded, but the poster's design language is more squared and print-oriented.
- **Borders:** 1px warm neutral or muted rose.
- **Shadows:** subtle, warm, diffused. Prefer layering and offset backing shapes over floating dashboard shadows.
- **Textures:** one low-contrast paper grain across large backgrounds, never noisy body-text regions.
- **Decorative frames:** thin boxes, large solid color blocks, and sparse registration marks.

---

## 10. Accessibility and performance requirements

### Accessibility

- Use semantic HTML: `header`, `nav`, `main`, `section`, `article`, `footer`.
- Exactly one logical H1; headings follow document structure.
- Keyboard-accessible menus, buttons, cards, and contact forms.
- Visible focus indicators with adequate contrast.
- Meaningful alt text for content imagery; empty alt for purely decorative flowers.
- Never place essential copy inside raster artwork alone.
- Avoid motion that may trigger vestibular discomfort.
- Test at 200% zoom, narrow viewports, keyboard-only, and screen readers.
- Maintain text contrast on textured and translucent surfaces.

### Performance

- Use responsive AVIF/WebP images where supported; supply fallbacks as needed.
- Preload only genuinely critical hero assets and fonts.
- Lazy-load below-the-fold project media.
- Limit font weights and families; use `font-display: swap`.
- Prefer CSS transitions to expensive JavaScript animation.
- Keep texture assets compressed and small.
- Reserve media dimensions to prevent layout shifts.

---

## 11. Implementation starter

### Recommended CSS foundation

```css
@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Cormorant+Garamond:ital,wght@1,500;1,600&family=DM+Sans:wght@400;500;600;700&display=swap');

:root {
  --sakura-kiss: #9E4A69;
  --blossom-blush: #C67C96;
  --faded-petal: #D6A1B5;
  --cherry-mist: #E8C8D9;
  --morning-dew: #CBD8EC;
  --paper: #F8F5F1;
  --paper-deep: #EEE7E4;
  --ink: #30252C;
  --ink-muted: #66545F;
  --rose-deep: #71334D;
  --line: #D8C9CE;
  --white: #FFFFFF;
  --font-display: 'Barlow Condensed', 'Arial Narrow', sans-serif;
  --font-body: 'DM Sans', Arial, sans-serif;
  --font-editorial: 'Cormorant Garamond', Georgia, serif;
  --container: 1360px;
  --gutter: clamp(20px, 5vw, 88px);
  --section-gap: clamp(72px, 10vw, 160px);
}

*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font: 400 1rem/1.65 var(--font-body);
}
.container {
  width: min(calc(100% - 2 * var(--gutter)), var(--container));
  margin-inline: auto;
}
.section { padding-block: var(--section-gap); }
.display {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(4.5rem, 12vw, 11rem);
  line-height: .88;
  letter-spacing: -.025em;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
.editorial-accent { font-family: var(--font-editorial); font-style: italic; }
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: .75rem 1.25rem;
  border: 1px solid var(--rose-deep);
  border-radius: 3px;
  font: 600 .9rem/1.2 var(--font-body);
  text-decoration: none;
  transition: background-color 180ms ease, color 180ms ease, transform 180ms ease;
}
.btn-primary { background: var(--rose-deep); color: var(--white); }
.btn-primary:hover { background: var(--sakura-kiss); }
.btn-secondary { background: transparent; color: var(--rose-deep); }
.btn-secondary:hover { background: var(--cherry-mist); }
:focus-visible { outline: 3px solid var(--rose-deep); outline-offset: 3px; }
@media (max-width: 767px) {
  .display { font-size: clamp(3.5rem, 16vw, 6rem); }
  .decorative-overlap { transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}
```

> For production, self-host fonts or load them via your framework's font optimization system rather than relying on CSS `@import` if performance and privacy are priorities.

### Component naming suggestions

`SiteHeader`, `EditorialHero`, `BotanicalCutout`, `SectionIndex`, `ProjectFeature`, `ProjectMeta`, `PaperPanel`, `RoseButton`, `EditorialQuote`, `ExperienceTimeline`, `ContactOutro`, `SiteFooter`.

### Suggested asset directory

```text
public/
  images/
    botanicals/
      hero-lily.webp
      blossom-detail.webp
      petal-cutout.webp
    projects/
      project-01-cover.webp
      project-02-cover.webp
  textures/
    paper-grain.webp
  icons/
    arrow-up-right.svg
```

These are **proposed filenames**, not included assets. Supply original or properly licensed images before implementation.

---

## 12. Page-by-page art direction examples

### Hero

Paper background. An enormous `HELLO` or creator name in Sakura Kiss. A rose rectangle behind a large flower cutout at right, overlapping the headline by a controlled amount. Small caption and navigation along a stable grid. A concise intro below the main display type. On mobile, the flower shifts below the heading and no longer covers it.

### Work

Each project reads like a magazine spread: large project visual, a small index, huge condensed project title, thin rule, and metadata. Alternate image/text alignment but preserve the same reading order in HTML. Use Cherry Mist panels as occasional framing, not as the default background of every item.

### About

Warm paper and quiet margins. One portrait or meaningful photograph with a narrow rose border or offset pink block. Text in dark ink; a small italic pull quote in Cormorant Garamond. One subtle botanical detail, not a full floral collage.

### Contact

A large dusty pink field with `LET'S MAKE SOMETHING` or similar genuine call-to-action. Clear email link in deep rose, social links underneath, optional small lily at the edge. Maintain readable contrast and a straightforward footer.

---

## 13. Design decisions and non-goals

### Fixed decisions

1. The **five exact palette colors** from Image 1 are the identity colors.
2. The primary aesthetic comes from Image 2: **vintage floral editorial poster**, not conventional minimalist SaaS.
3. The portfolio remains a **modern accessible website** with responsive layouts and legible content.
4. **Lily imagery, dusty rose blocks, condensed lettering, and subtle paper texture** are signature elements.
5. Paper neutrals and deep ink are permitted to make the palette practical.

### Flexible decisions

- Exact floral artwork and whether lilies or cherry blossoms dominate.
- Whether to include vinyl/radial motifs.
- Whether a personal portrait is used.
- Exact copy, number of projects, and project metadata.
- Framework, hosting, and animation library.

### Non-goals

- Do not reproduce the reference poster pixel-for-pixel.
- Do not build a music-themed site solely because the reference contains a record.
- Do not replace real projects with aesthetic filler.
- Do not prioritize visual effects over navigation, accessibility, or performance.

---

## 14. Final quality checklist

- [ ] Five reference colors match the supplied palette exactly.
- [ ] Visual identity reads as vintage botanical editorial, not generic pink UI.
- [ ] Main headings are bold and condensed; body copy remains easy to read.
- [ ] Flowers overlap only decorative or intentionally safe areas.
- [ ] Project imagery remains recognizable and not over-filtered.
- [ ] Paper grain is subtle and does not compromise contrast.
- [ ] Mobile layout has no horizontal overflow or obstructed text.
- [ ] All interactive elements are keyboard accessible.
- [ ] Focus, hover, active, loading, and error states are defined where needed.
- [ ] Reduced-motion preferences are respected.
- [ ] Images are licensed/original and optimized.
- [ ] Portfolio content communicates actual work and outcomes.

---

**North-star statement:** *A modern portfolio that feels like a beautifully printed botanical art magazine: confident rose typography, delicate flowers, tactile paper, and precise digital craftsmanship.*
