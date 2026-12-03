import { experience } from './data/experience.js';
import { projects } from './data/projects.js';
import { links, asset } from './data/site.js';
import { injectDefs, branchSVG, blossomSVG, spawnPetals, hugeFlowersHTML } from './sakura.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = matchMedia('(max-width: 767px)').matches;
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const ICONS = {
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zm1.78 13.02H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.82-.26.82-.57v-2.04c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22v3.29c0 .32.21.69.82.57A12 12 0 0 0 12 .3"/></svg>',
  email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6 9 7 9-7"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
};

/* ---------- Sakura layers ---------- */
function renderSakura() {
  injectDefs();
  $('[data-sakura-huge]').innerHTML = hugeFlowersHTML();

  $('[data-frame-blossom]').innerHTML = blossomSVG({ seed: 91, size: 46 }) + blossomSVG({ seed: 92, size: 40, variant: 'b' });
  $('[data-sakura-footer]').innerHTML = branchSVG({ seed: 63, viewBox: '0 0 620 480', x: 650, y: -10, angle: Math.PI - .7, len: 210, width: 13, maxDepth: 4, blossomSize: [20, 34] });

  if (!reduceMotion) spawnPetals($('[data-sakura-petals]'), isMobile ? 12 : 24);
}

/* ---------- Content ---------- */
function renderExperience() {
  $('[data-timeline]').innerHTML = experience.map((job, i) => `
    <li class="tl-item reveal">
      <span class="tl-node" aria-hidden="true">${blossomSVG({ seed: 100 + i, size: 88 })}</span>
      <div class="tl-date"><p class="label">${esc(job.start)} — ${esc(job.end)}</p></div>
      <article class="tl-card card">
        <h3 class="tl-role">${esc(job.role)}</h3>
        ${job.team ? `<p class="tl-team">${esc(job.team)}</p>` : ''}
        <p class="tl-company">${esc(job.company)}${job.location ? ` <span>· ${esc(job.location)}</span>` : ''}</p>
        ${job.highlights?.length ? `<ul class="tl-highlights">${job.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}
        ${job.tags?.length ? `<ul class="tags" aria-label="Technologies">${job.tags.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul>` : ''}
      </article>
    </li>`).join('');
}

function renderProjects() {
  const total = String(projects.length).padStart(2, '0');
  $('[data-projects]').innerHTML = projects.map((p, i) => {
    const num = String(i + 1).padStart(2, '0');
    const media = p.image
      ? `<img src="${esc(asset(p.image))}" alt="${esc(p.imageAlt || `Screenshot of ${p.title}`)}" loading="lazy" decoding="async" width="1200" height="900" />`
      : `<div class="cover" aria-hidden="true">
           <span class="cover-title">${esc(p.title)}</span>
           <span class="cover-blossom">${blossomSVG({ seed: 300 + i * 7, size: 92 })}</span>
           <span class="cover-num">${num}</span>
         </div>`;
    const btns = [
      p.links?.live && `<a class="btn btn-primary" href="${esc(p.links.live)}" target="_blank" rel="noopener">Live site ${ICONS.arrow}</a>`,
      p.links?.github && `<a class="btn btn-secondary" href="${esc(p.links.github)}" target="_blank" rel="noopener">${ICONS.github} Code</a>`,
    ].filter(Boolean).join('');
    return `
    <article class="project reveal" aria-labelledby="project-${i}">
      <div class="project-body">
        <p class="label project-index">${num} / ${total} <span aria-hidden="true">·</span> ${esc(p.year)}</p>
        <h3 class="project-title" id="project-${i}">${esc(p.title)}</h3>
        ${p.subtitle ? `<p class="project-subtitle">${esc(p.subtitle)}</p>` : ''}
        <hr class="project-rule" />
        <p class="project-desc">${esc(p.description)}</p>
        ${p.tags?.length ? `<ul class="tags" aria-label="Technologies">${p.tags.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul>` : ''}
        ${btns ? `<div class="project-links">${btns}</div>` : ''}
      </div>
      <div class="project-media"><div class="project-frame">${media}</div></div>
    </article>`;
  }).join('');
}

function renderContact() {
  $('[data-contact]').innerHTML = `
    <a class="btn btn-primary" href="mailto:${esc(links.email)}">${ICONS.email} Email me</a>
    <a class="btn btn-secondary" href="${esc(links.linkedin)}" target="_blank" rel="noopener">${ICONS.linkedin} LinkedIn</a>
    <a class="btn btn-secondary" href="${esc(links.github)}" target="_blank" rel="noopener">${ICONS.github} GitHub</a>`;
  $('[data-year]').textContent = new Date().getFullYear();
}

/* ---------- Motion ---------- */
function setupReveals() {
  // Stagger siblings inside the about copy and contact area
  $$('.about-copy .reveal').forEach((el, i) => el.style.setProperty('--i', i));

  const targets = $$('.reveal, main .section .mask, .site-footer .mask, [data-about-photo], [data-sakura-footer], .tl-item');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { threshold: .15, rootMargin: '0px 0px -8% 0px' });
  targets.forEach((el) => io.observe(el));
}

function setupHero() {
  const hero = $('.hero');
  const img = $('.hero-photo img');
  const go = () => document.body.classList.add('is-loaded');
  Promise.race([
    Promise.all([img.decode?.().catch(() => {}), document.fonts?.ready]),
    new Promise((r) => setTimeout(r, 1400)),
  ]).then(() => requestAnimationFrame(go));

  // Fit each line of the name (JACQUELINE / GUIMAC) to span the screen left to right
  const lines = $$('[data-fit-name] .mask');
  const fitName = () => {
    const target = document.documentElement.clientWidth * .96;
    lines.forEach((line) => {
      // Text width isn't perfectly linear with font size, so measure and correct a few times
      let size = 100;
      for (let i = 0; i < 4; i++) {
        line.style.fontSize = `${size}px`;
        const w = line.offsetWidth;
        if (!w || Math.abs(w - target) < 1) break;
        size *= target / w;
      }
      line.style.fontSize = `${size}px`;
    });
  };
  fitName();
  // Re-fit once the display font has actually loaded (its width differs from the fallback)
  document.fonts?.load('800 100px "Barlow Condensed"').then(fitName);
  document.fonts?.ready.then(fitName);
  document.fonts?.addEventListener?.('loadingdone', fitName);
  addEventListener('resize', fitName);

  // Pause ambient animation when the hero is off-screen
  new IntersectionObserver(([e]) => hero.classList.toggle('is-paused', !e.isIntersecting)).observe(hero);

  if (reduceMotion) return;
  let ticking = false;
  const update = () => {
    const y = Math.min(window.scrollY, hero.offsetHeight);
    hero.style.setProperty('--scroll', y.toFixed(1));
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
}

function setupTimelineProgress() {
  const wrap = $('.timeline-wrap');
  const fill = $('[data-timeline-fill]');
  if (reduceMotion) { fill.style.setProperty('--progress', 1); return; }
  let ticking = false;
  const update = () => {
    const r = wrap.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * .65 - r.top) / r.height));
    fill.style.setProperty('--progress', p.toFixed(3));
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

/* ---------- Navigation ---------- */
function setupNav() {
  const header = $('[data-header]');
  const btn = $('[data-menu-btn]');
  const nav = $('[data-nav]');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const setOpen = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    if (open) nav.querySelector('a')?.focus();
  };
  btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); btn.focus(); }
  });

  // Active section highlighting
  const navLinks = $$('a', nav);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navLinks.forEach((a) => {
        const active = a.getAttribute('href') === `#${e.target.id}`;
        a.classList.toggle('is-active', active);
        if (active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['about', 'work', 'projects', 'contact'].forEach((id) => io.observe(document.getElementById(id)));
}

renderSakura();
renderExperience();
renderProjects();
renderContact();
setupReveals();
setupHero();
setupTimelineProgress();
setupNav();
