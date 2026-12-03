# jacquelineguimac.dev

Sakura-themed portfolio. Vite + vanilla JS, deployed to Cloudflare Workers (static assets), images on Cloudflare R2.

## Develop
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/
```

## Edit content
- Work history: `src/data/experience.js`
- Projects: `src/data/projects.js` (put screenshots in `public/images/`, set `image: 'images/foo.webp'`)
- Contact links: `src/data/site.js`
- About text lives in `index.html` — **do not modify**.

## Images → R2
```bash
npm run images                                  # MAIN_JACKIE.png → public/images/*.avif|webp
npx wrangler login
npx wrangler r2 bucket create jackie-assets
npm run r2:upload                               # uploads public/images/* to the bucket
```
Then in the Cloudflare dashboard: **R2 → jackie-assets → Settings → Custom Domains → add `assets.jacquelineguimac.dev`**.
Once it serves, set `VITE_ASSET_BASE=https://assets.jacquelineguimac.dev` in `.env.production`.

## Deploy
```bash
npm run deploy     # builds and runs wrangler deploy; attaches jacquelineguimac.dev + www via custom_domain routes
```
