import { useEffect } from 'react';
import { SITE_URL } from '../../config/appConfig';

const SITE_NAME = 'Summit Building Wash Technologies';
const DEFAULT_TITLE = 'Summit BWT — Electric Building Wash Technology';
const DEFAULT_IMAGE = `${SITE_URL}/media/img/robot-facade-new.jpg`;

// Upsert a <meta> tag by name or property, so per-route values replace the
// defaults set in index.html rather than piling up duplicates.
function setMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (url === null) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

/**
 * Lightweight, dependency-free per-route SEO. Sets the document title and the
 * description / Open Graph / Twitter meta tags on mount, keeping every page's
 * metadata aligned with the approved website copy.
 *
 * `noindex` marks a route that should stay out of search results — the client
 * portal and the 404 page. Those routes also drop the canonical link entirely:
 * pointing a 404 or a private page at the homepage tells Google to treat it as
 * a duplicate of the homepage, which is worse than having no canonical at all.
 */
export default function Seo({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  noindex = false,
}) {
  const fullTitle = title ? `${title} | Summit BWT` : DEFAULT_TITLE;
  const url = `${SITE_URL}${path}`;

  useEffect(() => {
    document.title = fullTitle;

    setMeta('name', 'description', description);
    // Written on every route, not just the noindex ones, so the value cannot
    // leak from a private page into the next page the visitor navigates to.
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    setCanonical(noindex ? null : url);

    setMeta('property', 'og:title', title || DEFAULT_TITLE);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', image);
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:type', 'website');

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title || DEFAULT_TITLE);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', image);
  }, [fullTitle, description, url, image, title, noindex]);

  return null;
}
