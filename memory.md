# Project Memory — jacquelineguimac.dev

## Goals (from Jacqueline)
- Portfolio website for software engineering projects.
- Domain: **jacquelineguimac.dev** (bought on Cloudflare).
- Built with **JavaScript**; assets stored in **Cloudflare R2**.
- If a database is ever needed, use **Supabase** (not needed for v1).
- Design: `SakuraDesignLanguage.md` (colors, type, art direction) + `DesignLanguage.md` (Lumina — UI/UX motion: masked reveals, staggered entrance, hover lift, scroll-triggered transitions, ambient movement) + modern UI/UX practice.

## Page structure (in scroll order)
1. Hero: `MAIN_JACKIE.png` photo with her name **behind** the cutout, SVG-generated sakura in the background.
2. About me paragraph — **DO NOT MODIFY THE TEXT. EVER.** It lives verbatim in `index.html` (`#about`).
3. Work history as a timeline.
4. Projects.
5. Footer with contact buttons: LinkedIn, GitHub, Email.

## Decisions
- Stack: Vite + vanilla JS + plain CSS. Hosted as Cloudflare Workers static assets (`wrangler.jsonc`).
- R2 bucket `jackie-assets`, public via `assets.jacquelineguimac.dev`. Asset base URL set in `src/data/site.js` (`ASSET_BASE`); empty string = use local `/public`.
- Content data lives in `src/data/` (`site.js`, `experience.js`, `projects.js`). Fields marked `TODO` need real info from Jacqueline.
- Fonts (max 3): Barlow Condensed (display), Inter (body), JetBrains Mono (labels/dates/tags).
- Sakura palette tokens used exactly (see `src/styles/tokens.css`).
- Sakura blossoms are generated procedurally in `src/sakura.js` (no image assets).

## Findings
- `MAIN_JACKIE.png` is 2560×2560 RGBA, already background-removed, 4.7MB → optimized to WebP/AVIF via `npm run images` (outputs to `public/images/`).
- Photo shows a purple graduation gown — cooler than the rose palette, so it sits on a Cherry Mist/Faded Petal block to harmonize.
- No git repo initialized yet. wrangler/supabase CLIs not globally installed (wrangler is a devDependency).

## Build notes (2026-11-05)
- v1 built: `index.html`, `src/main.js` (render + motion), `src/sakura.js` (SVG generator, seeded PRNG so layout is stable), `src/styles/{tokens,base,sections}.css`.
- Hero layering (z): sakura branches 0 → pink disc 1 → name h1 2 → photo 3 → hairline outline "echo" of name 4 (keeps hidden letters legible) → falling petals 5.
- Name is positioned relative to photo size via `--photo-w` (`bottom: calc(var(--photo-w) * .56)` desktop, `.76` mobile). Change both together if the photo changes.
- Lumina's orange primary (#FDBA74) intentionally NOT used — Sakura palette wins for color; Lumina used for motion + mono labels.
- Asset URLs use `%VITE_ASSET_BASE%` in index.html and `asset()` in JS; set in `.env.production` once R2 custom domain is live.
- Screenshot testing: headless Chrome CLI can't go below ~500px wide; use puppeteer-core with system Chrome for real mobile viewports.
- Deploy steps in README.md. Cloud resources (R2 bucket, domain) not yet created — needs Jacqueline's `wrangler login`.

## Hero v2 (2026-11-06) — per Jacqueline's request
- Photo is now `JACKIE_MAIN.png` (original, UNCOMPRESSED — she asked for no compression). Copied byte-identical to `public/images/JACKIE_MAIN.png`. The old `jackie-*.avif/webp` (from MAIN_JACKIE.png) are no longer used.
- Layered sakura border (`.wreath`, 3 rings from `wreathSVG()` in sakura.js) sits between subject and background, box = 110% of the photo (`inset: -5%`). Rotates slowly ONLY while the mouse is over the image (`.is-hovered`).
- Rule: NO sakura may cover her face. Border is behind the subject; falling petals moved to z-index 2 (behind subject) for the same reason.
- Name "JACQUELINE GUIMAC" is one line, independent of the photo layers, JS-fitted to 96% of screen width (`fitName` in main.js), always z-index 2 < photo z-index 3. Hairline outline "echo" in front of the photo was removed (name must stay behind the subject).
- Background: tree animations kept; added 3 HUGE single blossoms (`.huge-flower`): 2× the largest tree width (`--tree-w`), opacity .5, infinite slow spin (180–260s).
- Jacqueline asked for ONLY the requested changes, no extra improvisations — follow that strictly.

## Hero v3 (2026-11-06) — fixes per Jacqueline
- Sakura border is NOT a circle anymore. It follows the subject's actual edge, traced from the photo alpha by `scripts/silhouette.mjs` → `src/data/silhouette.js` (160 edge points + outward normals, 0–1000 box). Re-run `node scripts/silhouette.mjs` if the photo changes.
- 148 blossoms (double the old 74) in 3 layers (offsets 12/48/80 out from the edge ≈ 10% band). On hover each blossom SPINS IN PLACE (`.edge-spin`, fill-box origin) — they must not travel along the border.
- Name: two lines. "JACQUELINE" spans the screen left→right; "GUIMAC" on the next line, larger font, also left→right. Each line fitted separately in JS (iterative — text width isn't linear in font size, a single measurement overshot by ~8%). Always behind the subject.
- Huge background flowers now use `detailedBlossomSVG()` (notched petals with veins, sepals, ~30 curved stamens with gold anthers, pistil) so they read as sakura.
- Removed: bottom-left tree (`branch--bl`) and the "Portfolio / 2026" badge. Top-left and top-right trees kept.

## Hero v4 (2026-11-06)
- REMOVED the sakura border around the subject (hover-spin edge border) at Jacqueline's request. `scripts/silhouette.mjs` + `src/data/silhouette.js` are now unused.
- Hero z-order now: huge flowers 0 → disc 1 → name 2 / falling petals 2 → cherry trees 3 (ABOVE the name) → subject photo 4 → meta/scroll 6.
- Header fade (`.site-header::before`) made 50% taller: 96px → 144px (`inset: 0 0 -72px`).

## Photo cleanup (2026-11-06)
- `JACKIE_MAIN.png` (original, never modified) had white halo/haze around the hair from the online background remover.
- `scripts/clean-edges.mjs` makes `JACKIE_MAIN_clean.png`: per edge pixel, estimates the true hair colour from solid interior pixels, un-mixes the white (alpha × subject share), recolours, then tightens the alpha ramp (0.10–0.80) for a sharper edge. Interior pixels untouched. Lossless PNG, same 2560×2560.
- Site now uses `public/images/JACKIE_MAIN_clean.png` (byte-identical copy). Re-run: `node scripts/clean-edges.mjs JACKIE_MAIN.png JACKIE_MAIN_clean.png`.

## About photo (2026-11-06)
- Removed the generated sakura sprig from the About section; replaced with Jacqueline's photo.
- `Jackie_ABTME.HEIC` (original, untouched) → `Jackie_ABTME.png` (full-res 4284×5712 master, 30MB, via `sips`).
  Web copy `public/images/Jackie_ABTME.png` = PNG resized to 1200×1600 (~4MB) because 30MB is too heavy for the page; swap to full-res if she wants.
- Frame ("mounted botanical print"): paper mat + inner double hairline, offset Faded Petal backing, rose crop/registration marks at corners,
  two small blossoms tucked on top-right corner (away from the subject), mono caption "FIG. 01 Under the cherry blossoms".
  Motion: masked clip-path reveal + image settle on scroll; hover lifts mat and shifts backing.

## Hero v5 (2026-11-06)
- Removed BOTH hero cherry blossom trees (top-left, top-right) and their CSS/markup. `--tree-w` kept only because the huge flowers are sized from it (2×).
- Hero layers now: huge flowers 0 → disc 1 → name 2 / falling petals 2 → photo 4. Footer branch is a separate element and unchanged.

- 2026-11-06 18:36: Jacqueline supplied her own updated `JACKIE_MAIN_clean.png` (6.3MB). Copied byte-identical to `public/images/`.
  ⚠ Do NOT re-run `scripts/clean-edges.mjs` with the default output — it would overwrite her edited file.

## Experience (2026-11-06)
- `src/data/experience.js` filled from `Jacqueline_Guimac_Resume.pdf` (5 roles, bullets verbatim). Optional `team` field renders under the role (used for Collins: "Avionics, Core Systems & Libraries").
- Tags were derived from tools/skills named in each bullet or the resume's skills list.
- Resume also has: email jacqueline.guimac@gmail.com, linkedin.com/in/jacquelineguimac, github.com/jacquelin-hash, and projects VibeNet + UCommute — NOT yet applied to the site (not asked).

## Contact (2026-11-06)
- Footer links set in `src/data/site.js`: email jacquelineguimac@gmail.com (as she gave it; resume uses jacqueline.guimac@ — same Gmail inbox), LinkedIn https://www.linkedin.com/in/jacquelineguimac/, GitHub https://github.com/jacquelin-hash.

## Sakura style unification (2026-11-06)
- Every sakura from section 2 onward (About frame blossoms, timeline nodes, project covers, footer branch) now uses the hero's
  detailed style: `blossom()` in sakura.js draws notched veined petals, sepals, soft centre, 24 curved stamens w/ gold anthers, pistil.
  Variant 'b' uses new gradient `sk-big-petal-b` (deeper).
- Hero (section 1) huge flowers + falling petals must NOT change: `detailedBlossomSVG`/`hugeFlowersHTML`/`spawnPetals` untouched;
  verified byte-identical generated output before/after.

## Open TODOs (need from Jacqueline)
- Projects (name, description, tech, links, images).
