// Procedural sakura (cherry blossom) SVG generator.
// Everything is drawn with code: branches, 5-petal notched blossoms, buds, falling petals.

const C = {
  kiss: '#9E4A69', blush: '#C67C96', petal: '#D6A1B5', mist: '#E8C8D9',
  deep: '#71334D', branch: '#5B3A47',
};

// Notched cherry-blossom petal pointing up from the flower centre (length ≈ 44).
const PETAL = 'M0 0 C-13 -6 -19 -26 -9 -40 Q-4 -44 0 -37 Q4 -44 9 -40 C19 -26 13 -6 0 0Z';

// Deterministic PRNG so layouts are stable between visits.
export function rng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const range = (r, a, b) => a + r() * (b - a);
const f = (n) => Math.round(n * 10) / 10;

// Shared gradients, injected once into the document.
export function injectDefs() {
  if (document.getElementById('sakura-defs')) return;
  const svg = `
  <svg id="sakura-defs" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="sk-petal-a" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="44">
        <stop offset="0" stop-color="${C.kiss}"/>
        <stop offset=".2" stop-color="${C.blush}"/>
        <stop offset=".5" stop-color="${C.mist}"/>
        <stop offset="1" stop-color="#FBF1F5"/>
      </radialGradient>
      <radialGradient id="sk-petal-b" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="44">
        <stop offset="0" stop-color="${C.deep}"/>
        <stop offset=".22" stop-color="${C.kiss}"/>
        <stop offset=".55" stop-color="${C.petal}"/>
        <stop offset="1" stop-color="#F3DDE7"/>
      </radialGradient>
      <radialGradient id="sk-big-petal" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="95">
        <stop offset="0" stop-color="${C.kiss}"/>
        <stop offset=".14" stop-color="${C.blush}"/>
        <stop offset=".34" stop-color="${C.petal}"/>
        <stop offset=".6" stop-color="${C.mist}"/>
        <stop offset="1" stop-color="#FFF6F9"/>
      </radialGradient>
      <radialGradient id="sk-big-petal-b" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="95">
        <stop offset="0" stop-color="${C.deep}"/>
        <stop offset=".16" stop-color="${C.kiss}"/>
        <stop offset=".4" stop-color="${C.blush}"/>
        <stop offset=".7" stop-color="${C.mist}"/>
        <stop offset="1" stop-color="#F9ECF2"/>
      </radialGradient>
      <radialGradient id="sk-big-centre">
        <stop offset="0" stop-color="${C.deep}" stop-opacity=".75"/>
        <stop offset="1" stop-color="${C.kiss}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="sk-loose" x1="0" y1="0" x2="0" y2="-44" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="${C.blush}"/>
        <stop offset="1" stop-color="#F6E4EC"/>
      </linearGradient>
    </defs>
  </svg>`;
  document.body.insertAdjacentHTML('afterbegin', svg);
}

// One blossom (sections 2+), centred on 0,0 inside a .bloom group so CSS can animate it in.
// Drawn in the same detailed style as the hero's huge flowers: notched petals with veins,
// sepals, a soft centre, curved stamens with gold anthers and a pistil.
// `size` = petal length in the caller's units (detailed art is drawn at petal length ≈ 95).
function blossom(r, { x = 0, y = 0, size = 40, delay = 0, variant } = {}) {
  const scale = size / 95;
  const rot = range(r, 0, 72);
  const grad = variant ?? (r() > .35 ? 'a' : 'b');
  const fill = grad === 'b' ? 'url(#sk-big-petal-b)' : 'url(#sk-big-petal)';
  let sepals = '', petals = '', stamens = '';
  for (let i = 0; i < 5; i++) {
    sepals += `<path d="M-7 -10 Q0 -42 7 -10Z" fill="${C.deep}" opacity=".55" transform="rotate(${i * 72 + 36})"/>`;
    const s = f(range(r, .93, 1.04)), wob = f(range(r, -4, 4));
    petals += `<g transform="rotate(${f(i * 72 + wob)}) scale(${s})">
      <path d="${BIG_PETAL}" fill="${fill}" stroke="${C.blush}" stroke-opacity=".7" stroke-width="1.6"/>
      <path d="${BIG_VEINS}" fill="none" stroke="${C.kiss}" stroke-opacity=".3" stroke-width="1" stroke-linecap="round"/></g>`;
  }
  const n = 24;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + range(r, -.08, .08);
    const L = range(r, 26, 44), bend = range(r, -6, 6);
    const ex = Math.cos(a) * L, ey = Math.sin(a) * L;
    const qx = Math.cos(a) * L * .5 - Math.sin(a) * bend, qy = Math.sin(a) * L * .5 + Math.cos(a) * bend;
    stamens += `<path d="M0 0 Q${f(qx)} ${f(qy)} ${f(ex)} ${f(ey)}" fill="none" stroke="${C.blush}" stroke-width="1.6" stroke-linecap="round"/>
      <ellipse cx="${f(ex)}" cy="${f(ey)}" rx="2.6" ry="1.8" transform="rotate(${f(a * 180 / Math.PI)} ${f(ex)} ${f(ey)})" fill="#D9A441" stroke="${C.deep}" stroke-width=".6"/>`;
  }
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(scale * 1000) / 1000})">
    <g class="bloom" style="--d:${Math.round(delay)}">${sepals}${petals}
    <circle r="26" fill="url(#sk-big-centre)"/>${stamens}
    <path d="M0 0 L2 -24" stroke="${C.mist}" stroke-width="2" stroke-linecap="round"/><circle cx="2" cy="-25" r="3" fill="${C.mist}"/></g></g>`;
}

function bud(r, x, y, angle, delay) {
  const deg = f((angle * 180) / Math.PI + 90);
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${deg})"><g class="bloom" style="--d:${Math.round(delay)}">
    <path d="M0 0 L0 -6" stroke="${C.branch}" stroke-width="1.4" stroke-linecap="round"/>
    <ellipse cx="0" cy="-11" rx="4.2" ry="6.5" fill="${C.blush}"/>
    <path d="M-4 -7 Q0 -2 4 -7 Q0 -4 -4 -7Z" fill="${C.branch}" opacity=".8"/></g></g>`;
}

// Recursive branch. Returns an SVG string of branches (behind) + blossoms (front).
function growBranch(r, opts) {
  const strokes = [];
  const flowers = [];
  const { blossomSize = [18, 32], maxDepth } = opts;

  const grow = (x, y, angle, len, width, depth) => {
    const ex = x + Math.cos(angle) * len;
    const ey = y + Math.sin(angle) * len;
    const bend = range(r, -.22, .22) * len;
    const cx = (x + ex) / 2 - Math.sin(angle) * bend;
    const cy = (y + ey) / 2 + Math.cos(angle) * bend;
    strokes.push({ d: `M${f(x)} ${f(y)} Q${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}`, w: width });

    const order = maxDepth - depth;
    const pt = (t) => [
      (1 - t) ** 2 * x + 2 * (1 - t) * t * cx + t * t * ex,
      (1 - t) ** 2 * y + 2 * (1 - t) * t * cy + t * t * ey,
    ];

    // Side blossoms / buds along the stem
    if (order >= 1) {
      const extras = Math.floor(range(r, 0, 2.6));
      for (let i = 0; i < extras; i++) {
        const [px, py] = pt(range(r, .35, .85));
        const side = r() > .5 ? 1 : -1;
        const off = range(r, 6, 14);
        const bx = px - Math.sin(angle) * off * side;
        const by = py + Math.cos(angle) * off * side;
        const d = order * 160 + r() * 260;
        if (r() > .3) flowers.push(blossom(r, { x: bx, y: by, size: range(r, ...blossomSize) * .8, delay: d }));
        else flowers.push(bud(r, px, py, angle + side * 1.1, d));
      }
    }

    if (depth <= 0) {
      const cluster = 2 + Math.floor(r() * 3);
      for (let i = 0; i < cluster; i++) {
        const a = range(r, 0, Math.PI * 2);
        const dist = range(r, 4, 22);
        flowers.push(blossom(r, {
          x: ex + Math.cos(a) * dist, y: ey + Math.sin(a) * dist,
          size: range(r, ...blossomSize), delay: order * 160 + r() * 300,
        }));
      }
      if (r() > .4) flowers.push(bud(r, ex, ey, angle + range(r, -.6, .6), order * 160 + 200));
      return;
    }

    const kids = r() > .65 ? 3 : 2;
    for (let i = 0; i < kids; i++) {
      const spread = (i - (kids - 1) / 2) * range(r, .45, .8) + range(r, -.15, .15);
      grow(ex, ey, angle + spread, len * range(r, .58, .78), Math.max(width * .62, 1.2), depth - 1);
    }
  };

  grow(opts.x, opts.y, opts.angle, opts.len, opts.width, maxDepth);

  const branchSvg = strokes
    .map((s) => `<path d="${s.d}" stroke="${C.branch}" stroke-width="${f(s.w)}" stroke-linecap="round" fill="none"/>`)
    .join('');
  return `<g opacity=".92">${branchSvg}</g>${flowers.join('')}`;
}

export function branchSVG({ seed, viewBox, className = '', ...opts }) {
  const r = rng(seed);
  return `<svg class="${className}" viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${growBranch(r, opts)}</svg>`;
}

export function blossomSVG({ seed = 7, size = 80, variant } = {}) {
  const r = rng(seed);
  return `<svg viewBox="-50 -50 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${blossom(r, { size, variant })}</svg>`;
}

// Loose falling petals (skipped when the visitor prefers reduced motion).
export function spawnPetals(container, count, seed = 42) {
  const r = rng(seed);
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'petal';
    const dur = range(r, 12, 24);
    el.style.cssText = [
      `--x:${f(range(r, -5, 100))}vw`,
      `--drift:${f(range(r, 8, 26) * (r() > .3 ? 1 : -1))}vw`,
      `--dur:${f(dur)}s`,
      `--delay:${f(-r() * dur)}s`,
      `--size:${Math.round(range(r, 12, 26))}px`,
      `--rot:${Math.round(range(r, 180, 720))}deg`,
      `--flutter:${f(range(r, 1.8, 3.6))}s`,
      `opacity:${f(range(r, .55, .95))}`,
    ].join(';');
    el.innerHTML = `<svg viewBox="-22 -46 44 50" aria-hidden="true" focusable="false"><path d="${PETAL}" fill="url(#sk-loose)" stroke="rgba(158,74,105,.25)" stroke-width=".8"/></svg>`;
    frag.appendChild(el);
  }
  container.appendChild(frag);
}

// Detailed sakura blossom for the huge background flowers (viewBox -100..100):
// notched obovate petals with veins, sepals, a soft centre, ~30 curved stamens and a pistil.
const BIG_PETAL = 'M0 -8 C-22 -14 -47 -40 -41 -68 C-37 -87 -19 -97 -7 -91 L0 -79 L7 -91 C19 -97 37 -87 41 -68 C47 -40 22 -14 0 -8Z';
const BIG_VEINS = 'M0 -10 Q-3 -45 -3 -78 M0 -10 Q-12 -40 -22 -76 M0 -10 Q-22 -34 -33 -66 M0 -10 Q12 -40 22 -76 M0 -10 Q22 -34 33 -66 M-12 -40 Q-20 -52 -14 -70 M12 -40 Q20 -52 14 -70';
export function detailedBlossomSVG(seed = 1) {
  const r = rng(seed);
  let sepals = '', petals = '', stamens = '';
  for (let i = 0; i < 5; i++) {
    sepals += `<path d="M-7 -10 Q0 -42 7 -10Z" fill="${C.deep}" opacity=".55" transform="rotate(${i * 72 + 36})"/>`;
    const s = f(range(r, .93, 1.04)), wob = f(range(r, -4, 4));
    petals += `<g transform="rotate(${f(i * 72 + wob)}) scale(${s})">
      <path d="${BIG_PETAL}" fill="url(#sk-big-petal)" stroke="${C.blush}" stroke-opacity=".7" stroke-width="1.1"/>
      <path d="${BIG_VEINS}" fill="none" stroke="${C.kiss}" stroke-opacity=".28" stroke-width=".7" stroke-linecap="round"/></g>`;
  }
  const n = 30;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + range(r, -.08, .08);
    const L = range(r, 26, 44), bend = range(r, -6, 6);
    const ex = Math.cos(a) * L, ey = Math.sin(a) * L;
    const qx = Math.cos(a) * L * .5 - Math.sin(a) * bend, qy = Math.sin(a) * L * .5 + Math.cos(a) * bend;
    stamens += `<path d="M0 0 Q${f(qx)} ${f(qy)} ${f(ex)} ${f(ey)}" fill="none" stroke="${C.blush}" stroke-width="1.1" stroke-linecap="round"/>
      <ellipse cx="${f(ex)}" cy="${f(ey)}" rx="1.9" ry="1.3" transform="rotate(${f(a * 180 / Math.PI)} ${f(ex)} ${f(ey)})" fill="#D9A441" stroke="${C.deep}" stroke-width=".5"/>`;
  }
  return `<svg viewBox="-100 -100 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <g transform="rotate(${f(range(r, 0, 72))})">${sepals}${petals}
    <circle r="26" fill="url(#sk-big-centre)"/>${stamens}
    <path d="M0 0 L2 -24" stroke="${C.mist}" stroke-width="1.6" stroke-linecap="round"/><circle cx="2" cy="-25" r="2.4" fill="${C.mist}"/></g></svg>`;
}

// Huge single blossoms for the hero background (just the flowers).
export function hugeFlowersHTML() {
  return [1, 2, 3].map((n) =>
    `<div class="huge-flower huge-flower--${n}">${detailedBlossomSVG(700 + n * 13)}</div>`).join('');
}
