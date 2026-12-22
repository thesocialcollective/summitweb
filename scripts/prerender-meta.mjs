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

const DEFAULT_TITLE = 'Summit BWT | Electric Building Wash Technology';

const routes = [
  {
    path: '/',
    title: DEFAULT_TITLE,
    ogTitle: DEFAULT_TITLE,
    description:
      'Commercial building washing with battery-electric machines that scrub the building instead of relying on water pressure. Up to 85% less water and zero emissions on site, with no need for rope access or abseiling. Backed by 40 years of JT Group experience.',
  },
  {
    path: '/machines',
    ogTitle: 'The Machines | Robot Brush Machine and Battery Electric Pressure Washer',
    description:
      'Two battery-electric machines that work together: a patented Robot Brush Machine that scrubs the outside of the building, and a Battery Electric Pressure Washer for the detail work. Up to 85% less water and zero emissions on site.',
  },
  {
    path: '/history',
    ogTitle: 'Our Story | 40 Years in the Building Wash Industry',
    description:
      'Summit Building Wash Technologies grew out of 40 years in the building wash industry. Backed by JT Group, we build battery-electric machines that scrub the building instead of relying on water pressure.',
  },
  {
    path: '/discover',
    ogTitle: 'Discover | Summit in Action',
    description:
      "See the Robot Brush Machine and Battery Electric Pressure Washer at work around New Zealand, plus what the media has said about Summit BWT.",
  },
  {
    path: '/contact',
    ogTitle: 'Contact',
    description:
      "Talk to Summit BWT about battery-electric commercial building washing. Tell us about your building or fleet and we'll show you what Summit can do.",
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
