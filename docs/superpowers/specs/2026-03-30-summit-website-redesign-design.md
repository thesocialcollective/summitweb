# Summit BWT Website Redesign — Design Spec

**Date:** 2026-03-30
**Status:** Reviewed
**Scope:** Full redesign of homepage + client portal

---

## 1. Goals

- Elevate Summit BWT's web presence to premium agency-tier quality (reference: snowball.agency)
- Establish brand credibility — impress property managers and building owners before they ever speak to Summit
- Modernize the tech stack to align with Summit App and Isbjorn projects
- Redesign the Client Portal UX for a premium product experience

## 2. Tech Stack

| Tool | Purpose |
|------|---------|
| Vite | Build tool (replacing CRA) |
| React 19 | UI framework (kept) |
| JavaScript | Language (no TypeScript migration) |
| Tailwind CSS v4 | Utility-first styling with design tokens |
| Framer Motion | Scroll animations, page transitions, parallax |
| React Router v7 | Client-side routing (kept) |
| Inter | Primary typeface via Google Fonts |

### Why this stack

- **Vite over CRA:** CRA is unmaintained. Vite is already used in Summit App and Isbjorn. Faster builds, better DX.
- **Tailwind over vanilla CSS:** Enforces design consistency, eliminates sprawling CSS files, scales well.
- **Framer Motion over GSAP:** React-native animation model, simpler API for scroll-triggered animations, sufficient for this scope. GSAP would be over-engineering.
- **No Next.js:** Only 2 routes and an IoT dashboard. SSR/SSG adds complexity without meaningful benefit.

## 3. Project Structure

```
src/
├── components/
│   ├── common/              # Reusable UI primitives
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── AnimatedSection.jsx   # Scroll-triggered fade/slide wrapper
│   │   ├── ParallaxLayer.jsx     # Depth-based scroll movement
│   │   ├── CountUp.jsx           # Animated number counter
│   │   ├── Marquee.jsx           # Auto-scrolling logo ribbon
│   │   └── SectionHeading.jsx
│   ├── homepage/
│   │   ├── Hero.jsx
│   │   ├── InnovationStory.jsx
│   │   ├── Technology.jsx
│   │   ├── Impact.jsx
│   │   ├── Clients.jsx
│   │   └── Contact.jsx
│   ├── portal/
│   │   ├── Login.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Dashboard.jsx
│   │   ├── MachineCard.jsx
│   │   ├── MachineDetail.jsx
│   │   ├── MachinesPage.jsx
│   │   ├── MetricsPanel.jsx
│   │   ├── WashHistory.jsx
│   │   ├── WashHistoryPage.jsx
│   │   ├── EnvironmentalImpact.jsx
│   │   └── EnvironmentalImpactPage.jsx
│   └── layout/
│       ├── Navbar.jsx
│       ├── Footer.jsx
│       ├── PortalLayout.jsx      # Sidebar + main content wrapper
│       └── PageTransition.jsx
├── hooks/
│   ├── useScrollAnimation.js
│   ├── useCountUp.js
│   ├── useBlynkData.js
│   └── useAuth.js
├── services/
│   ├── blynkService.js          # Migrated as-is
│   └── backgroundJobTracker.js  # Migrated as-is
├── config/
│   └── clientMachines.js        # Kept as-is
├── assets/
│   ├── videos/                  # Hero video, machine footage
│   ├── images/                  # Product photos, client logos
│   └── fonts/                   # Inter font files (fallback)
├── styles/
│   └── tailwind.css             # Tailwind base + custom utilities
└── App.jsx                      # Routes
```

### Key architectural decisions

- Each homepage section is its own component — isolated, independently animated.
- Common animation primitives (`AnimatedSection`, `ParallaxLayer`, `CountUp`) are reusable across homepage and portal.
- Services (`blynkService.js`, `backgroundJobTracker.js`) are migrated unchanged — only the import paths change.
- Custom hooks abstract scroll detection (`useScrollAnimation`), number animation (`useCountUp`), and Blynk data fetching (`useBlynkData`).
- Portal uses a layout wrapper (`PortalLayout`) with persistent sidebar and routed content area.

## 4. Routes

| Path | Component | Description |
|------|-----------|-------------|
| `/` | Homepage | Public landing page |
| `/client-portal` | Login | Portal login screen |
| `/client-portal/dashboard` | Dashboard | KPI overview |
| `/client-portal/machines` | MachinesPage | Machine grid |
| `/client-portal/machines/:id` | MachineDetail | Single machine detail |
| `/client-portal/wash-history` | WashHistoryPage | All wash jobs |
| `/client-portal/environmental` | EnvironmentalImpactPage | Impact dashboard |

Portal routes are wrapped in `PortalLayout` which provides the sidebar. Unauthenticated users are redirected to `/client-portal`.

## 5. Homepage Design

### Visual direction

Dark-to-light transition. The hero is cinematic and dark, sections gradually lighten as the user scrolls. The page ends light and clean.

### Navigation

- Fixed/sticky, transparent over the hero
- Transitions to solid white background with shadow on scroll (backdrop blur during transition)
- Summit logo left, links center (`How It Works`, `The Machines`, `Clients`, `Contact`), "Get In Touch" CTA button right
- Mobile: hamburger icon, full-screen overlay menu with staggered link animations

### Section 1: Hero (100vh, dark)

- Full-screen background video of the machine washing a building, with dark overlay (opacity ~0.5)
- Headline: **"Electric. Robotic. Building Wash."** — large Inter 800 weight, staggered word-by-word reveal. Let the machine speak for itself.
- Subtitle: **"Smarter. Safer. Cleaner."** — fades in 0.6s after headline completes
- CTA button: "See The Technology" — scrolls to How It Works section
- Scroll indicator: animated bouncing chevron at viewport bottom
- No stat counters in the hero — keep it clean, let the video do the work

### Section 2: How It Works (dark to mid transition)

- Technology-first section — explain the machine, not the company story
- Headline: **"How It Works"**
- Visual walkthrough of the technology:
  - Step 1: **Climbs** — The robot mounts and ascends the building autonomously
  - Step 2: **Washes** — Precision cleaning with smart water delivery
  - Step 3: **Adapts** — Real-time sensors adjust pressure, flow, and coverage
- Each step revealed on scroll with image/video + short description (alternating left/right layout)
- 4 tech feature cards below (slide in on scroll):
  - **100% Electric** — Battery-powered. No generators, no emissions.
  - **Smart Water System** — Uses only what's needed, dramatically less than traditional methods.
  - **Robotic Operation** — No rope access, no abseiling, no human risk.
  - **Low Noise** — Runs quietly in built-up urban areas.
- Background gradient: `--dark-900` → `--dark-700`

### Section 3: The Machines (mid tone)

- Tab/toggle switcher: Robotic Machine vs Water Blaster
- These are two product lines Summit offers. The `clientMachines.js` config uses `type: 'electric'` for all machines — the toggle here is for marketing presentation, not data-driven. Machine type display names are mapped in the UI layer: `electric` → "Robotic Machine" (default), future types may include `water_blaster`.
- Large product image/video on one side, technical spec cards on the other
- Spec cards slide in on scroll: power source, water system, coverage area, safety features, noise level
- Smooth crossfade (0.4s) when switching between machine types
- On mobile: stacks vertically, tabs become a segmented control
- Background: `--dark-700` → `--neutral-100` gradient

### Section 4: Impact (light, secondary role)

- Compact section — a single row of 3-4 stats, not a full hero-style counter section
- Small animated counters in a horizontal strip: CO2 reduced, water efficiency, safety record
- Understated design — supporting evidence, not the headline act
- Environmental comparisons kept brief (e.g. a single line: "Equivalent to X trees planted")
- Background: `--neutral-100`, minimal decoration

### Section 5: Clients (light)

- Auto-scrolling logo marquee: Auckland Airport, Wellington Airport, Sky Stadium, + others
- "As Seen In" press bar below: The Post, Rewiring Aotearoa logos
- Optional testimonial quote from a key client
- Background: `--white`

### Section 6: Contact/CTA (light with blue accent)

- Bold statement: **"Ready to clean smarter?"**
- "Get In Touch" button (primary blue CTA)
- Email and phone contact info
- Social media links
- Subtle parallax background element

### Footer (dark)

- Dark background to bookend the page
- Summit logo, nav links, social icons, copyright
- Minimal and clean

## 6. Client Portal Design

### Design philosophy

The portal should feel like a premium product dashboard — think Tesla app or Stripe dashboard. Light, clean, data-rich but not cluttered. Generous whitespace, clear hierarchy.

### Login

- Centered card over a blurred/darkened background image of a machine in action
- Summit logo above the card
- Email + password fields, prominent sign-in button
- Card fades up on page load
- No extra clutter

### Layout: Sidebar navigation

- **Left sidebar** (280px desktop, collapsible on mobile):
  - Summit logo at top
  - Nav items with icons: Dashboard, Machines, Wash History, Environmental Impact
  - Active state: blue accent background
  - Client name + logo at bottom
  - Logout button
- **Main content area:** full remaining width, scrollable, `--neutral-100` background
- **Top bar:** page title left, date range selector + notification bell right (bell is future-ready, disabled)
- Mobile: sidebar hidden by default, toggle via hamburger, slides in as overlay

### Dashboard Page

- **Welcome header:** "Good morning, [Client Name]" with current date
- **4 KPI cards** in a row (stack to 2x2 on mobile):
  - Machines Online — count with green status dot
  - Total Runtime Hours — with sparkline trend placeholder
  - Water Saved (litres) — with sparkline trend placeholder
  - CO2 Avoided (kg) — with sparkline trend placeholder
  - Each card: icon, large value (CountUp animation), label, subtle trend indicator
- **Environmental Impact panel:** 3 visual comparison cards (cars off road, trees equivalent, swimming pools of water saved) with animated counters
- **Recent Activity feed:** last 5 wash jobs, each showing machine name, location, duration, timestamp. Click to expand for details.

### Machines Page

- **Grid of machine cards** (3 columns desktop, 2 tablet, 1 mobile)
- Each card:
  - Machine name + type badge (derived from `type` field in config — `electric` displays as "Robotic Machine" with blue badge; future `water_blaster` type gets green badge)
  - Status: green pulsing dot = online, grey = offline
  - Battery: circular progress ring with percentage
  - Key stats: runtime hours, water used, CO2 saved
  - Small inline map thumbnail showing location
  - "View Details" button
- Cards stagger-in on page load

### Machine Detail View

- Accessed via `/client-portal/machines/:id`
- Full stats dashboard for one machine
- Larger map showing current/last-known location
- All metrics: battery, runtime, water, CO2, energy consumption
- Wash history table for this specific machine
- Back button to return to machines grid

### Wash History Page

- Table/list view of all wash jobs across all machines
- Filters: machine dropdown, date range picker, location
- Columns: date, machine name, duration, water used, CO2 saved, location
- Click row to expand: full job details with map embed
- Export button (future-ready, visually present but disabled with "Coming Soon" tooltip)

### Environmental Impact Page

- **Hero numbers:** total CO2 saved, total water saved (all-time, animated counters)
- **Visual comparisons** — animated infographic-style cards:
  - Cars taken off the road
  - Trees planted equivalent
  - Olympic swimming pools of water saved
  - Kilometres of driving avoided
- **Per-machine breakdown:** ranked list or horizontal bar chart showing each machine's contribution
- Uses the same environmental calculation formulas from `ENVIRONMENTAL_CALCULATIONS.md`

## 7. Design System

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `dark-900` | `#050505` | Hero background |
| `dark-800` | `#0a0a0f` | Dark sections |
| `dark-700` | `#1a1a2e` | Dark section accents |
| `neutral-100` | `#f8f9fa` | Light section backgrounds |
| `neutral-200` | `#e9ecef` | Card backgrounds (portal) |
| `white` | `#ffffff` | Text on dark, portal base |
| `blue-500` | `#2563eb` | Primary CTA, active states |
| `blue-600` | `#1d4ed8` | Hover states |
| `green-500` | `#10b981` | Environmental stats, success |
| `green-400` | `#34d399` | Online status pulse |
| `red-500` | `#ef4444` | Offline status, alerts |
| `text-primary` | `#111827` | Body text on light |
| `text-secondary` | `#6b7280` | Supporting text |

### Typography

- **Font family:** Inter (Google Fonts), fallback: system-ui, sans-serif
- **Scale:**

| Role | Size | Weight |
|------|------|--------|
| Hero headline | `clamp(3rem, 6vw, 5.5rem)` | 800 |
| Section headline | `clamp(2rem, 4vw, 3.5rem)` | 700 |
| Sub-headline | `1.5rem` | 600 |
| Body | `1rem`, line-height 1.7 | 400 |
| Small / labels | `0.875rem` | 500 |
| KPI values (portal) | `2.5rem` | 700 |
| Stat counters (homepage) | `clamp(2.5rem, 5vw, 4rem)` | 800 |

### Spacing

- Section vertical padding: `6rem` desktop, `3rem` mobile
- Container max-width: `1280px`, centered with `auto` margins
- Component gap: `1.5rem`
- Card padding: `1.5rem`
- Page content padding (portal): `2rem`

### Breakpoints

| Name | Width | Behavior |
|------|-------|----------|
| Mobile | `< 640px` | Single column, hamburger nav, sidebar hidden |
| Tablet | `640–1024px` | 2-column grids, condensed spacing |
| Desktop | `> 1024px` | Full layout, sidebar visible, 3-4 column grids |

### Border radius

- Cards: `12px`
- Buttons: `8px`
- Input fields: `8px`
- Badges/pills: `9999px` (full round)

### Shadows

- Card default: `0 1px 3px rgba(0,0,0,0.1)`
- Card hover: `0 4px 12px rgba(0,0,0,0.15)`
- Sidebar: `2px 0 8px rgba(0,0,0,0.05)`
- Modal overlay: `0 20px 60px rgba(0,0,0,0.3)`

## 8. Animation Specification

### Motion tokens

| Token | Value |
|-------|-------|
| Duration (default) | `0.4s` |
| Duration (section reveal) | `0.6s` |
| Duration (hero elements) | `1.2s` |
| Easing | `[0.25, 0.1, 0.25, 1]` (Framer Motion) |
| Stagger (children) | `0.1s` |
| Scroll trigger threshold | `0.2` (20% visible) |

### Animation inventory

| Element | Type | Details |
|---------|------|---------|
| Hero headline | Staggered reveal | Word-by-word, 0.1s stagger, fade + translateY |
| Hero subtitle | Fade in | 0.6s delay after headline completes |
| Impact stats | Count up | Subtle row of numbers, animate from 0 to value over 1.5s, triggered on scroll |
| Scroll indicator | Loop | Bouncing chevron, infinite, 1.5s cycle |
| Section entry | Fade + slide up | `AnimatedSection` wrapper, triggered at 20% viewport |
| Feature cards | Slide in | Alternate from left/right, 0.1s stagger |
| Machine toggle | Crossfade | 0.4s opacity + translateX swap |
| Impact counters | Count up | Triggered on scroll into view |
| Client logos | Marquee | Continuous horizontal scroll, pauses on hover |
| Nav background | Opacity | Transparent → solid on scroll, 0.3s transition |
| Portal page transitions | Fade + slide | Framer Motion `AnimatePresence`, 0.3s |
| KPI cards | Count up + stagger | Values animate, cards stagger in 0.1s apart |
| Machine cards | Stagger in | Grid items appear sequentially |
| Online status | Pulse | Green dot scales 1→1.4→1, 2s infinite loop |
| Battery ring | Fill | Circular progress animates from 0 to value |
| Sidebar (mobile) | Slide | Slides from left, 0.3s, with backdrop fade |
| Detail panel | Slide | Slides from right on machine detail open |

### Parallax

- Hero: video layer moves at 0.5x scroll speed
- CTA section: decorative background element at 0.3x scroll speed

## 9. Data Flow

### Homepage

Static content. The 3 hero stat counters use hardcoded values (updated manually or pulled from an aggregate API endpoint in the future).

### Client Portal

```
Login → validate against clientMachines.js config
     → store auth state in useAuth hook (React context)
     → redirect to /client-portal/dashboard

Dashboard load → useBlynkData hook
              → calls blynkService.getClientMachineData(email)
              → polls every 120s
              → feeds data to KPI cards, environmental panel, activity feed

Machines page → useBlynkData hook
             → calls blynkService.getIndividualMachineData(email)
             → feeds data to machine cards grid

Machine detail → useBlynkData hook (single machine)
              → calls blynkService.getComprehensiveMachineData(token, id)
              → wash history from backgroundJobTracker.getJobHistory(email)

Wash History page → backgroundJobTracker.getJobHistory(email)
                 → filtered and sorted client-side

Environmental page → aggregated from blynkService data
                   → calculations per ENVIRONMENTAL_CALCULATIONS.md
```

Services are migrated as-is. No backend changes needed.

## 10. Error, Loading & Empty States

Every portal page and data-dependent component must handle three states beyond the happy path:

### Loading states
- **Dashboard, Machines, Wash History, Environmental:** Show skeleton placeholders (pulsing grey rectangles matching the layout shape) while `useBlynkData` fetches. No spinners — skeletons feel more premium.
- **Login:** Button shows a loading spinner inside the button (disabled state) while validating.
- **Machine Detail:** Skeleton for the full detail view while individual machine data loads.

### Error states
- **Blynk API unreachable:** Show a subtle banner at the top of the content area: "Unable to fetch live data. Showing last known values." Display cached/stale data if available, or the empty state if not. Auto-retry after 30s.
- **Login failure:** Inline error message below the password field: "Invalid email or password." Input fields get a red border. No page-level error.
- **Invalid machine ID (`:id` route):** Redirect to `/client-portal/machines` with a toast notification: "Machine not found."
- **Polling failure mid-session:** Silent retry. If 3 consecutive polls fail, show the stale data banner.

### Empty states
- **No machines:** "No machines configured for your account. Contact Summit for setup."
- **No wash history:** "No wash jobs recorded yet. Data will appear here after your first machine run."
- **No environmental data:** Show zeroed counters (not broken layout).

### Hero video fallback
- Serve a poster image (compressed JPEG of a key video frame) as the `poster` attribute.
- If video fails to load or on slow connections, the poster image + dark overlay provides the same visual effect.
- On mobile: consider serving poster image only (no autoplay video) to save bandwidth.

## 11. Authentication

### Current behavior (preserved)
- Credentials validated against `CLIENT_CONFIGS` in `clientMachines.js` (plaintext email + password).
- No backend auth — purely client-side validation.

### Session persistence
- On successful login, store `{ email, clientName, loginTime }` in `sessionStorage`.
- `useAuth` hook reads from `sessionStorage` on mount — sessions survive page refresh but not tab close.
- Logout clears `sessionStorage` and redirects to `/client-portal`.

### Security acknowledgment
- Passwords and Blynk API tokens are in the client-side bundle. This is a known limitation.
- **Follow-up item (out of scope for this redesign):** Move to `.env` variables for tokens, add a lightweight backend auth proxy, hash passwords.
- The spec's `12. Out of Scope` section already notes no backend changes.

## 12. useBlynkData Hook Specification

```
useBlynkData(email, options?)

Arguments:
  email: string — client email for data lookup
  options?: {
    machineId?: string — fetch single machine (for detail view)
    pollInterval?: number — override default 120000ms
    enabled?: boolean — pause/resume polling (default true)
  }

Returns: {
  data: object | null — machine data (shape depends on call)
  isLoading: boolean — true during initial fetch
  isError: boolean — true if latest fetch failed
  isStale: boolean — true if showing cached data after a failed refresh
  lastUpdated: Date | null — timestamp of last successful fetch
  refetch: () => void — manual refresh trigger
}

Behavior:
  - Initial fetch on mount, then polls at pollInterval
  - Caches last successful response — returns stale data on failure
  - Deduplicates: if two components use the same email, only one fetch runs
  - Pauses polling when browser tab is hidden (Page Visibility API)
  - Resumes polling when tab becomes visible again
```

## 13. Video Asset Strategy

### File size budget
- Hero video: **maximum 5MB** for the compressed MP4
- Encode as H.264, 720p (not 1080p — scaled up by CSS, invisible quality difference on dark overlay)
- 10-15 second loop, no audio track (removes ~30% file size)

### Delivery
- Serve from `/assets/videos/hero.mp4` (local, no CDN dependency)
- `<video>` tag with: `autoplay`, `muted`, `loop`, `playsInline`, `poster="hero-poster.jpg"`
- Poster image: compressed JPEG, ~100KB, extracted from the best video frame

### Mobile
- On viewports < 640px: show poster image only (no video). Use `<picture>` or a media query to prevent video download.
- This avoids mobile autoplay issues and saves bandwidth.

## 14. Map Integration

### Library
- **Leaflet** (already a dependency in the current project) with OpenStreetMap tiles. No API key needed.

### Usage
- Machine card thumbnail: static map image via Leaflet's `L.staticMap` or a small 150x100 embedded map (no interaction)
- Machine detail: full interactive Leaflet map (300px height), centered on machine location
- Wash history job detail: small embedded map showing job location

### Location data
- Machine locations come from Blynk pin V22 as `"lat,lng"` strings
- Parse to `[lat, lng]` float array in the data layer
- If V22 is empty/null, hide the map element and show "Location unavailable"

### Styling
- Use a grayscale or muted tile layer to match the clean portal aesthetic
- Marker uses Summit blue (`#2563eb`) for the pin color

## 15. Accessibility

### Minimum requirements (implemented in this redesign)
- All interactive elements keyboard-navigable (sidebar nav, tabs, buttons, cards)
- Focus visible indicators on all interactive elements (Tailwind's `focus-visible:ring-2`)
- ARIA labels on icon-only buttons (hamburger, close, logout icon)
- `aria-live="polite"` on animated counters so screen readers announce final values
- Alt text on all images
- Color contrast: all text meets WCAG AA (4.5:1 body text, 3:1 large text)
  - Note: `text-secondary` (#6b7280) on dark backgrounds will be lightened to `#9ca3af` to meet contrast

### `prefers-reduced-motion`
- Framer Motion respects this natively via `useReducedMotion()`
- When enabled: all scroll animations are instant (no duration), counters show final value immediately, marquee is static, parallax is disabled, hero video still plays (it's content, not decoration)

### Deferred (follow-up)
- Full screen reader audit
- ARIA landmarks for all page regions
- Skip-to-content link

## 16. Additional Routes

| Path | Component | Description |
|------|-----------|-------------|
| `*` | NotFound | Catch-all — shows "Page not found" with link to homepage |

## 17. Configuration Constants

```
// src/config/appConfig.js
export const POLLING_INTERVAL = 120_000;  // 2 minutes
export const STALE_DATA_RETRY = 30_000;   // 30 seconds after error
export const MAX_CONSECUTIVE_FAILURES = 3;
export const HERO_VIDEO_MAX_SIZE_MB = 5;
export const ANIMATION_STAGGER = 0.1;     // seconds between children
export const SCROLL_TRIGGER_THRESHOLD = 0.2;
```

## 18. Migration Strategy

This is a rebuild, not a refactor. The approach:

1. **Scaffold:** Initialize Vite project, install Tailwind + Framer Motion, set up project structure
2. **Design system:** Configure Tailwind with custom tokens (colors, typography, spacing)
3. **Common components:** Build `AnimatedSection`, `CountUp`, `ParallaxLayer`, `Button`, `Card`, `Marquee`
4. **Homepage:** Build section by section (Hero → Innovation → Technology → Impact → Clients → Contact → Footer)
5. **Portal layout:** Build `PortalLayout` with sidebar, routing structure
6. **Portal pages:** Dashboard → Machines → Machine Detail → Wash History → Environmental Impact
7. **Login:** Build login page with auth flow
8. **Services:** Migrate `blynkService.js` and `backgroundJobTracker.js` unchanged
9. **Assets:** Move/add videos, images, fonts
10. **Polish:** Final animation tuning, responsive testing, performance optimization

The current CRA app continues to work during development. The new Vite app is built alongside it and replaces it when complete.

## 19. Content Requirements

These assets are needed from Summit/Mira:

| Asset | Status | Notes |
|-------|--------|-------|
| Hero video (machine washing building) | Needed | MP4, 720p, H.264, no audio, 10-15s loop, max 5MB. See Section 13. |
| Machine product photos (high-res) | Needed | Robotic Machine + Water Blaster |
| Client logos (SVG preferred) | Partially available | Auckland Airport, Wellington Airport, Sky Stadium |
| Press logos (The Post, Rewiring Aotearoa) | Needed | For "As Seen In" bar |
| Summit BWT logo (SVG) | Available | Currently loaded from external CDN — should be local |
| Client testimonial quote (optional) | Nice to have | For the Clients section |

## 20. Out of Scope

- TypeScript migration
- Backend/API changes
- Real-time WebSocket connections (polling stays)
- Email notifications
- PDF report exports
- Multi-language support
- SEO/meta tags optimization (can be a follow-up)
- Analytics integration (can be a follow-up)
- Automated testing (can be a follow-up)
- Backend auth / password hashing / token security (see Section 11 security acknowledgment)
- Full WCAG AA accessibility audit (baseline covered in Section 15)

## 21. Messaging Rules

- The brand is **Summit BWT** or **Summit Building Wash Technologies**. Never "JT Group" on the website.
- **Lead with the technology, not marketing claims.** No "world's first", no "game-changer", no superlatives. Let the machine and the tech speak for themselves.
- **Metrics are supporting, not leading.** Environmental stats appear as secondary evidence, not hero content. They're not impressive enough to headline — the technology is.
- No founder story on the homepage. Ray Tomlinson is not referenced.
- Tone: confident, technical, understated. Think engineering company, not marketing agency.
