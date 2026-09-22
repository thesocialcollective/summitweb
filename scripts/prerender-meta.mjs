// Postbuild: write a static HTML file per route with correct <title>,
// description, canonical and Open Graph/Twitter tags, so crawlers and link
// unfurlers that don't run JS still get accurate per-page metadata. The SPA
// still hydrates and takes over client-side navigation as before.
//
// Keep the copy here in sync with the <Seo> props on each page.

import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
// Same constant the app uses, so the prerendered canonical can never drift
// from the one <Seo> writes at runtime.
import { SITE_URL } from '../src/config/appConfig.js';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const BASE = SITE_URL;
const IMG = `${BASE}/media/img/robot-facade-new.jpg`;

const DEFAULT_TITLE = 'Summit BWT — Electric Building Wash Technology';

const routes = [
  {
    path: '/',
    title: DEFAULT_TITLE,
    ogTitle: DEFAULT_TITLE,
    description:
      'Commercial building wash powered by battery-electric technology that physically scrubs the building rather than relying on water volume — up to 85% less water than conventional methods, zero on-site emissions, and no work at height. Backed by 40 years of JT Group experience.',
  },
  {
    path: '/machines',
    ogTitle: 'The Machines — Robot Brush Machine & Battery Electric Pressure Washer',
    description:
      'Two battery-electric machines work together to deliver the clean: a patented Robot Brush Machine that physically scrubs building exteriors, and a Battery Electric Pressure Washer for detail work — up to 85% less water and zero on-site emissions.',
  },
  {
    path: '/history',
    ogTitle: 'Our Story — Born from 40 Years in the Building Wash Industry',
    description:
      'Summit Building Wash Technologies was born from 40 years on the ground in the building wash industry. Backed by JT Group, we built battery-electric technology that physically scrubs the building rather than relying on water volume.',
  },
  {
    path: '/discover',
    ogTitle: 'Discover — Robotic Building Wash in Action',
    description:
      "See Summit BWT's battery-electric robotic building wash and Battery Electric Pressure Washer at work across New Zealand — plus coverage in the media. Precision over volume: we scrub, we don't just spray.",
  },
  {
    path: '/contact',
    ogTitle: 'Contact',
    description:
      "Talk to Summit BWT about commercial building wash powered by battery-electric technology. Tell us about your site or fleet and we'll show you what Summit can do — cleaner results, less water, less risk.",
  },
];

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

function applyMeta(html, route) {
  const title = route.title || `${route.ogTitle} | Summit BWT`;
  const url = `${BASE}${route.path}`;
  const desc = escapeAttr(route.description);
  const ogTitle = escapeAttr(route.ogTitle);

  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(title)}</title>`)
    .replace(/(<meta name="description" content=")[\s\S]*?("\s*\/?>)/, `$1${desc}$2`)
    .replace(/(<meta property="og:title" content=")[\s\S]*?("\s*\/?>)/, `$1${ogTitle}$2`)
    .replace(/(<meta property="og:description" content=")[\s\S]*?("\s*\/?>)/, `$1${desc}$2`)
    .replace(/(<meta property="og:url" content=")[\s\S]*?("\s*\/?>)/, `$1${url}$2`)
    .replace(/(<meta name="twitter:title" content=")[\s\S]*?("\s*\/?>)/, `$1${ogTitle}$2`)
    .replace(/(<meta name="twitter:description" content=")[\s\S]*?("\s*\/?>)/, `$1${desc}$2`)
    .replace(/(<link rel="canonical" href=")[\s\S]*?("\s*\/?>)/, `$1${url}$2`);
}

const template = readFileSync(join(DIST, 'index.html'), 'utf8');

for (const route of routes) {
  const html = applyMeta(template, route);
  if (route.path === '/') {
    writeFileSync(join(DIST, 'index.html'), html);
  } else {
    const dir = join(DIST, route.path.slice(1));
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), html);
  }
  console.log(`prerendered meta: ${route.path}`);
}
