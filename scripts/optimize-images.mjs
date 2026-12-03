// Converts MAIN_JACKIE.png into responsive AVIF/WebP files in public/images/.
// Upload the output to R2 with `npm run r2:upload`.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const SRC = 'MAIN_JACKIE.png';
const OUT = 'public/images';
const WIDTHS = [640, 1080, 1600];

await mkdir(OUT, { recursive: true });
for (const w of WIDTHS) {
  const base = sharp(SRC).resize({ width: w });
  await base.clone().avif({ quality: 55 }).toFile(`${OUT}/jackie-${w}.avif`);
  await base.clone().webp({ quality: 80 }).toFile(`${OUT}/jackie-${w}.webp`);
  console.log(`✓ jackie-${w}.{avif,webp}`);
}
