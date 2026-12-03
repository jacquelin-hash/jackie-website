// Uploads everything in public/images/ to the R2 bucket via wrangler.
// Requires `npx wrangler login` first.
import { readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

const BUCKET = 'jackie-assets';
const DIR = 'public/images';
const types = { avif: 'image/avif', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', svg: 'image/svg+xml' };

for (const file of await readdir(DIR)) {
  const ext = file.split('.').pop();
  if (!types[ext]) continue;
  execFileSync('npx', ['wrangler', 'r2', 'object', 'put', `${BUCKET}/images/${file}`,
    '--file', `${DIR}/${file}`, '--content-type', types[ext],
    '--cache-control', 'public, max-age=31536000, immutable', '--remote'], { stdio: 'inherit' });
}
