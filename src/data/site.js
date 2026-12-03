// Asset host comes from VITE_ASSET_BASE in .env / .env.production.
// '' = local /public; 'https://assets.jacquelineguimac.dev' once R2 is live.
export const ASSET_BASE = (import.meta.env.VITE_ASSET_BASE || '').replace(/\/$/, '');
export const asset = (path) => `${ASSET_BASE}/${path.replace(/^\//, '')}`;

export const links = {
  linkedin: 'https://www.linkedin.com/in/jacquelineguimac/',
  github: 'https://github.com/jacquelin-hash',
  email: 'jacquelineguimac@gmail.com',
};
