// Removes the white background fringe/halo around the subject in JACKIE_MAIN.png
// and sharpens the cut-out edge. Writes a NEW lossless PNG; the original is never modified.
//
//   node scripts/clean-edges.mjs [input] [output]
//
// Method (edge zone only — the interior of the subject is untouched):
//  1. Estimate the true foreground colour F at each edge pixel by spreading colour
//     inward-out from solid interior pixels (normalised blur).
//  2. Un-mix each edge pixel C as  C = t·F + (1−t)·White  → t = share that is really subject.
//     New alpha = alpha · t   (drops the white contribution), new RGB = F (decontaminated).
//  3. Tighten the alpha ramp so faint haze disappears and the edge is crisper.
import sharp from 'sharp';

const IN = process.argv[2] || 'JACKIE_MAIN.png';
const OUT = process.argv[3] || 'JACKIE_MAIN_clean.png';
if (IN === OUT) throw new Error('Refusing to overwrite the input image.');

const EDGE_RADIUS = 14;      // px from transparency that count as "edge zone"
const SOLID_ERODE = 6;       // interior pixels must be this far inside to be a colour source
const ALPHA_LO = .10, ALPHA_HI = .80; // alpha contrast window (sharpening)

const { data, info } = await sharp(IN).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const N = W * H;

// Separable box blur (3 passes ≈ gaussian) on a Float32Array
function blur(src, r, passes = 3) {
  let a = Float32Array.from(src), b = new Float32Array(N);
  const win = 2 * r + 1;
  for (let p = 0; p < passes; p++) {
    for (let y = 0; y < H; y++) {           // horizontal
      const row = y * W; let acc = 0;
      for (let x = -r; x <= r; x++) acc += a[row + Math.min(W - 1, Math.max(0, x))];
      for (let x = 0; x < W; x++) {
        b[row + x] = acc / win;
        acc += a[row + Math.min(W - 1, x + r + 1)] - a[row + Math.max(0, x - r)];
      }
    }
    for (let x = 0; x < W; x++) {           // vertical
      let acc = 0;
      for (let y = -r; y <= r; y++) acc += b[Math.min(H - 1, Math.max(0, y)) * W + x];
      for (let y = 0; y < H; y++) {
        a[y * W + x] = acc / win;
        acc += b[Math.min(H - 1, y + r + 1) * W + x] - b[Math.max(0, y - r) * W + x];
      }
    }
  }
  return a;
}

const alpha = new Float32Array(N);
for (let i = 0; i < N; i++) alpha[i] = data[i * 4 + 3] / 255;

// Edge zone: within EDGE_RADIUS of a mostly-transparent pixel
const transp = new Float32Array(N);
for (let i = 0; i < N; i++) transp[i] = alpha[i] < .5 ? 1 : 0;
const nearTransp = blur(transp, Math.ceil(EDGE_RADIUS / 2), 2);

// Solid interior colour sources: fully opaque and SOLID_ERODE px away from any transparency
const nearTranspSmall = blur(transp, SOLID_ERODE, 1);
const solid = new Float32Array(N);
for (let i = 0; i < N; i++) solid[i] = alpha[i] > .99 && nearTranspSmall[i] === 0 ? 1 : 0;

// Normalised blur → estimated foreground colour reaching out over the edge zone
const R = 24;
const wS = blur(solid, R);
const ch = [0, 1, 2].map((c) => {
  const s = new Float32Array(N);
  for (let i = 0; i < N; i++) s[i] = solid[i] * data[i * 4 + c];
  return blur(s, R);
});

const out = Buffer.from(data);
let changed = 0;
for (let i = 0; i < N; i++) {
  const a = alpha[i];
  if (a === 0) continue;
  const inEdge = nearTransp[i] > 0 || a < 1;
  if (!inEdge) continue;                     // interior untouched
  const w = wS[i];
  if (w < 1e-4) continue;                    // no colour source nearby
  const F = [ch[0][i] / w, ch[1][i] / w, ch[2][i] / w];
  const C = [data[i * 4], data[i * 4 + 1], data[i * 4 + 2]];
  // Un-mix against white
  const d = [255 - F[0], 255 - F[1], 255 - F[2]];
  const dd = d[0] * d[0] + d[1] * d[1] + d[2] * d[2];
  let t = 1;
  if (dd > 400) {
    t = ((255 - C[0]) * d[0] + (255 - C[1]) * d[1] + (255 - C[2]) * d[2]) / dd;
    t = Math.min(1, Math.max(0, t));
  }
  let na = a * t;
  // Sharpen the alpha ramp
  na = Math.min(1, Math.max(0, (na - ALPHA_LO) / (ALPHA_HI - ALPHA_LO)));
  // Decontaminate colour: blend toward F where the pixel was contaminated by white
  const k = 1 - t;
  for (let c = 0; c < 3; c++) out[i * 4 + c] = Math.round(C[c] * (1 - k) + F[c] * k);
  out[i * 4 + 3] = Math.round(na * 255);
  changed++;
}

await sharp(out, { raw: { width: W, height: H, channels: 4 } })
  .png({ compressionLevel: 6, adaptiveFiltering: true }) // PNG is lossless — no quality loss
  .toFile(OUT);
console.log(`wrote ${OUT} (${W}×${H}), edge pixels processed: ${changed}`);
