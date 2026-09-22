export const POLLING_INTERVAL = 120_000;
export const STALE_DATA_RETRY = 30_000;
export const MAX_CONSECUTIVE_FAILURES = 3;
export const ANIMATION_STAGGER = 0.1;
export const SCROLL_TRIGGER_THRESHOLD = 0.2;
export const EASE_SMOOTH = [0.25, 0.1, 0.25, 1];

// The Summit wordmark, served from our own origin. Previously each of the
// navbar, the portal login and the portal sidebar hotlinked its own copy from
// the Squarespace CDN — a third-party dependency for the one asset on every
// page, repeated three times.
export const LOGO_URL = '/media/logos/summit-wordmark.png';

// Canonical public domain. Kept in one place so metadata, structured data and
// any on-page reference to the site's address cannot drift apart.
export const SITE_DOMAIN = 'summitbwt.com';
export const SITE_URL = `https://${SITE_DOMAIN}`;
