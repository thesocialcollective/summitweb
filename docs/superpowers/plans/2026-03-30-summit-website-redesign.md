# Summit BWT Website Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild Summit BWT's website from CRA to Vite + Tailwind + Framer Motion with a premium homepage and fully redesigned client portal.

**Architecture:** New Vite project built alongside the existing CRA app. Each homepage section and portal page is an isolated React component. Common animation primitives are shared. Existing services (blynkService, backgroundJobTracker) are migrated unchanged. Auth uses sessionStorage via a useAuth context hook.

**Tech Stack:** Vite, React 19, JavaScript, Tailwind CSS v4, Framer Motion, React Router v7, Leaflet, Inter font

**Spec:** `docs/superpowers/specs/2026-03-30-summit-website-redesign-design.md`

---

## File Structure

> **Naming deviations from spec:** The spec lists `InnovationStory.jsx` and `Technology.jsx` — these are renamed to `HowItWorks.jsx` and `TheMachines.jsx` to match the updated section headings. The spec also lists `MetricsPanel.jsx` and `WashHistory.jsx` — these are decomposed into more granular components: `KpiCard.jsx`, `EnvironmentalPanel.jsx`, `WashHistoryPage.jsx`, `WashHistoryRow.jsx`.

```
src/
├── components/
│   ├── common/
│   │   ├── Button.jsx              — Reusable button (primary/secondary/ghost variants)
│   │   ├── Card.jsx                — Card container with shadow + hover
│   │   ├── AnimatedSection.jsx     — Scroll-triggered fade/slide wrapper (Framer Motion)
│   │   ├── ParallaxLayer.jsx       — Depth-based scroll movement wrapper
│   │   ├── CountUp.jsx             — Animated number counter
│   │   ├── Marquee.jsx             — Auto-scrolling horizontal ribbon
│   │   ├── SectionHeading.jsx      — Consistent h2 + subtitle pattern
│   │   ├── Skeleton.jsx            — Loading skeleton placeholder
│   │   ├── StaleBanner.jsx         — "Showing last known values" error banner
│   │   └── Toast.jsx               — Temporary notification popup
│   ├── homepage/
│   │   ├── Hero.jsx                — Full-screen video hero
│   │   ├── HowItWorks.jsx          — Technology walkthrough (3 steps + 4 cards)
│   │   ├── TheMachines.jsx         — Machine type toggle + specs
│   │   ├── Impact.jsx              — Compact stat row
│   │   ├── Clients.jsx             — Logo marquee + press bar
│   │   └── Contact.jsx             — CTA + contact info
│   ├── portal/
│   │   ├── Login.jsx               — Auth form
│   │   ├── Sidebar.jsx             — Nav sidebar (collapsible)
│   │   ├── TopBar.jsx              — Page title + date
│   │   ├── Dashboard.jsx           — KPI cards + env panel + activity
│   │   ├── KpiCard.jsx             — Single KPI metric card
│   │   ├── EnvironmentalPanel.jsx  — Comparison cards (cars, trees, pools)
│   │   ├── ActivityFeed.jsx        — Recent wash jobs list
│   │   ├── MachinesPage.jsx        — Machine card grid
│   │   ├── MachineCard.jsx         — Single machine summary card
│   │   ├── BatteryRing.jsx         — Circular progress for battery
│   │   ├── MachineDetail.jsx       — Full single-machine dashboard
│   │   ├── MiniMap.jsx             — Small Leaflet map embed
│   │   ├── WashHistoryPage.jsx     — Filterable job table
│   │   ├── WashHistoryRow.jsx      — Expandable job row
│   │   ├── EnvironmentalImpactPage.jsx — Full impact dashboard
│   │   └── NotFound.jsx            — 404 page
│   └── layout/
│       ├── Navbar.jsx              — Sticky homepage nav
│       ├── Footer.jsx              — Site footer
│       ├── PortalLayout.jsx        — Sidebar + TopBar + content wrapper
│       └── PageTransition.jsx      — AnimatePresence route wrapper
├── hooks/
│   ├── useScrollAnimation.js       — IntersectionObserver hook
│   ├── useCountUp.js               — Number animation hook
│   ├── useBlynkData.js             — Data fetching + polling + cache
│   └── useAuth.js                  — Auth context + sessionStorage
├── context/
│   └── AuthContext.jsx             — React context for auth state
├── services/
│   ├── blynkService.js             — Migrated unchanged from CRA
│   └── backgroundJobTracker.js     — Migrated unchanged from CRA
├── config/
│   ├── clientMachines.js           — Migrated unchanged from CRA
│   └── appConfig.js                — Polling intervals, animation tokens
├── assets/
│   ├── videos/                     — hero.mp4, hero-poster.jpg (placeholder)
│   └── images/                     — logos, product photos (placeholder)
├── styles/
│   └── tailwind.css                — @tailwind directives + custom utilities
├── App.jsx                         — Route definitions
└── main.jsx                        — Vite entry point
```

---

## Task 1: Scaffold Vite Project + Tailwind + Dependencies

**Files:**
- Create: `vite.config.js`
- Create: `index.html` (Vite root)
- Create: `src/main.jsx`
- Create: `src/App.jsx` (minimal)
- Create: `src/styles/tailwind.css`
- Create: `src/config/appConfig.js`

> **Note:** Tailwind CSS v4 with `@tailwindcss/vite` plugin does NOT use `tailwind.config.js` or `postcss.config.js`. All config is in `src/styles/tailwind.css` via `@theme {}`. Do NOT create those files.

**Context:** We're building a NEW Vite project inside the existing repo. The CRA `src/` and `public/` stay untouched — the new app goes in a `new-src/` temp directory initially, then replaces `src/` once complete. Actually, since we're in a worktree, we can safely replace `src/` directly.

- [ ] **Step 1: Remove CRA files and init Vite**

```bash
cd C:\Users\GGPC\Documents\GitHub\SummitWeb\.claude\worktrees\xenodochial-elgamal

# Backup existing src for reference
cp -r src src-old

# Remove CRA-specific files
rm -f src/index.js src/index.css src/App.js src/App.css src/App.test.js src/reportWebVitals.js src/setupTests.js src/logo.svg
```

- [ ] **Step 2: Update package.json for Vite**

Replace `package.json` contents:

```json
{
  "name": "summitbwt-website",
  "private": true,
  "version": "0.2.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.1.0",
    "react-dom": "^19.1.0",
    "react-router-dom": "^7.6.3",
    "framer-motion": "^12.0.0",
    "leaflet": "^1.9.4"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.4.0",
    "vite": "^6.0.0",
    "tailwindcss": "^4.0.0",
    "@tailwindcss/vite": "^4.0.0",
    "autoprefixer": "^10.4.0"  // NOTE: autoprefixer optional with Tailwind v4, can omit
  }
}
```

- [ ] **Step 3: Create Vite config**

Create `vite.config.js`:

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
    open: true,
  },
});
```

- [ ] **Step 4: Create root index.html for Vite**

Create `index.html` (in project root, NOT public/):

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Summit BWT — Electric Building Wash Technology</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="icon" href="/favicon.ico" />
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.jsx"></script>
</body>
</html>
```

- [ ] **Step 5: Create Tailwind CSS with design tokens**

Create `src/styles/tailwind.css`:

```css
@import "tailwindcss";

@theme {
  --color-dark-900: #050505;
  --color-dark-800: #0a0a0f;
  --color-dark-700: #1a1a2e;
  --color-neutral-100: #f8f9fa;
  --color-neutral-200: #e9ecef;
  --color-summit-blue: #2563eb;
  --color-summit-blue-dark: #1d4ed8;
  --color-summit-green: #10b981;
  --color-summit-green-light: #34d399;
  --color-summit-red: #ef4444;
  --color-text-primary: #111827;
  --color-text-secondary: #6b7280;
  --color-text-secondary-light: #9ca3af;

  --font-family-sans: 'Inter', system-ui, sans-serif;

  --shadow-card: 0 1px 3px rgba(0, 0, 0, 0.1);
  --shadow-card-hover: 0 4px 12px rgba(0, 0, 0, 0.15);
  --shadow-sidebar: 2px 0 8px rgba(0, 0, 0, 0.05);
  --shadow-modal: 0 20px 60px rgba(0, 0, 0, 0.3);
}
```

- [ ] **Step 6: Create app config constants**

Create `src/config/appConfig.js`:

```js
export const POLLING_INTERVAL = 120_000;
export const STALE_DATA_RETRY = 30_000;
export const MAX_CONSECUTIVE_FAILURES = 3;
export const ANIMATION_STAGGER = 0.1;
export const SCROLL_TRIGGER_THRESHOLD = 0.2;
export const EASE_SMOOTH = [0.25, 0.1, 0.25, 1];
```

- [ ] **Step 7: Create entry point and minimal App**

Create `src/main.jsx`:

```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/tailwind.css';
import 'leaflet/dist/leaflet.css'; // Global Leaflet CSS — imported once here, not per-component

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

Create `src/App.jsx`:

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<div className="text-white bg-dark-900 min-h-screen flex items-center justify-center font-sans text-4xl font-bold">Summit BWT</div>} />
      </Routes>
    </BrowserRouter>
  );
}
```

- [ ] **Step 8: Install dependencies and verify dev server starts**

```bash
cd C:\Users\GGPC\Documents\GitHub\SummitWeb\.claude\worktrees\xenodochial-elgamal
rm -rf node_modules package-lock.json
npm install
npm run dev
```

Expected: Vite dev server starts on port 3000, shows "Summit BWT" in white on dark background.

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "feat: scaffold Vite project with Tailwind v4 and design tokens

Replace CRA with Vite + React 19 + Tailwind CSS v4.
Configure custom color tokens, typography, and shadow tokens.
Add Framer Motion and Leaflet dependencies."
```

---

## Task 2: Common Components — AnimatedSection, CountUp, Button, Card, Skeleton

**Files:**
- Create: `src/components/common/AnimatedSection.jsx`
- Create: `src/components/common/CountUp.jsx`
- Create: `src/components/common/Button.jsx`
- Create: `src/components/common/Card.jsx`
- Create: `src/components/common/Skeleton.jsx`
- Create: `src/components/common/SectionHeading.jsx`
- Create: `src/hooks/useScrollAnimation.js`
- Create: `src/hooks/useCountUp.js`

- [ ] **Step 1: Create useScrollAnimation hook**

Create `src/hooks/useScrollAnimation.js`:

```js
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { SCROLL_TRIGGER_THRESHOLD } from '../config/appConfig';

export function useScrollAnimation(options = {}) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    amount: options.threshold ?? SCROLL_TRIGGER_THRESHOLD,
    ...options,
  });
  return { ref, isInView };
}
```

- [ ] **Step 2: Create AnimatedSection**

Create `src/components/common/AnimatedSection.jsx`:

```jsx
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { EASE_SMOOTH } from '../../config/appConfig';

export default function AnimatedSection({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  duration = 0.6,
}) {
  const { ref, isInView } = useScrollAnimation();

  const offsets = {
    up: { y: 40 },
    down: { y: -40 },
    left: { x: 40 },
    right: { x: -40 },
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, ...offsets[direction] }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration, delay, ease: EASE_SMOOTH }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 3: Create useCountUp hook**

Create `src/hooks/useCountUp.js`:

```js
import { useState, useEffect } from 'react';
import { useScrollAnimation } from './useScrollAnimation';

export function useCountUp(target, duration = 1.5) {
  const [value, setValue] = useState(0);
  const { ref, isInView } = useScrollAnimation();

  useEffect(() => {
    if (!isInView) return;

    const startTime = performance.now();
    const animate = (now) => {
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, target, duration]);

  return { ref, value };
}
```

- [ ] **Step 4: Create CountUp component**

Create `src/components/common/CountUp.jsx`:

```jsx
import { useCountUp } from '../../hooks/useCountUp';

export default function CountUp({
  target,
  duration = 1.5,
  suffix = '',
  prefix = '',
  className = '',
}) {
  const { ref, value } = useCountUp(target, duration);

  return (
    <span ref={ref} className={className} aria-live="polite">
      {prefix}{value.toLocaleString()}{suffix}
    </span>
  );
}
```

- [ ] **Step 5: Create Button component**

Create `src/components/common/Button.jsx`:

```jsx
const variants = {
  primary:
    'bg-summit-blue text-white hover:bg-summit-blue-dark focus-visible:ring-2 focus-visible:ring-summit-blue focus-visible:ring-offset-2',
  secondary:
    'border border-white/30 text-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white',
  ghost:
    'text-text-secondary hover:text-text-primary hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-summit-blue',
};

export default function Button({
  children,
  variant = 'primary',
  className = '',
  href,
  ...props
}) {
  const base = 'inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-300 cursor-pointer';
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return <a href={href} className={classes} {...props}>{children}</a>;
  }
  return <button className={classes} {...props}>{children}</button>;
}
```

- [ ] **Step 6: Create Card component**

Create `src/components/common/Card.jsx`:

```jsx
export default function Card({ children, className = '', hover = true, ...props }) {
  return (
    <div
      className={`bg-white rounded-xl p-6 shadow-card ${
        hover ? 'hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
```

- [ ] **Step 7: Create Skeleton component**

Create `src/components/common/Skeleton.jsx`:

```jsx
export default function Skeleton({ className = '', circle = false }) {
  return (
    <div
      className={`animate-pulse bg-neutral-200 ${
        circle ? 'rounded-full' : 'rounded-lg'
      } ${className}`}
    />
  );
}
```

- [ ] **Step 8: Create SectionHeading component**

Create `src/components/common/SectionHeading.jsx`:

```jsx
import AnimatedSection from './AnimatedSection';

export default function SectionHeading({ title, subtitle, light = false, className = '' }) {
  return (
    <AnimatedSection className={`text-center mb-16 ${className}`}>
      <h2
        className={`text-[clamp(2rem,4vw,3.5rem)] font-bold leading-tight ${
          light ? 'text-text-primary' : 'text-white'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg max-w-2xl mx-auto ${
            light ? 'text-text-secondary' : 'text-text-secondary-light'
          }`}
        >
          {subtitle}
        </p>
      )}
    </AnimatedSection>
  );
}
```

- [ ] **Step 9: Verify all components import cleanly**

Update `src/App.jsx` temporarily to render a test:

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AnimatedSection from './components/common/AnimatedSection';
import CountUp from './components/common/CountUp';
import Button from './components/common/Button';
import Card from './components/common/Card';
import Skeleton from './components/common/Skeleton';
import SectionHeading from './components/common/SectionHeading';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <div className="min-h-screen bg-dark-900 p-12 font-sans">
            <SectionHeading title="Common Components Test" subtitle="All primitives rendering" />
            <AnimatedSection className="mb-8">
              <Card><p className="text-text-primary">Card component</p></Card>
            </AnimatedSection>
            <div className="text-white text-4xl font-bold mb-8">
              <CountUp target={1234} suffix=" units" />
            </div>
            <div className="flex gap-4 mb-8">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
            <div className="flex gap-4">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-12 w-12" circle />
            </div>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}
```

Run: `npm run dev` — verify all components render, counter animates, card has shadow, skeleton pulses.

- [ ] **Step 10: Commit**

```bash
git add src/components/common/ src/hooks/useScrollAnimation.js src/hooks/useCountUp.js src/App.jsx
git commit -m "feat: add common UI primitives

AnimatedSection, CountUp, Button, Card, Skeleton, SectionHeading.
useScrollAnimation and useCountUp hooks for scroll-triggered effects."
```

---

## Task 3: Common Components — ParallaxLayer, Marquee, Toast, StaleBanner

**Files:**
- Create: `src/components/common/ParallaxLayer.jsx`
- Create: `src/components/common/Marquee.jsx`
- Create: `src/components/common/Toast.jsx`
- Create: `src/components/common/StaleBanner.jsx`

- [ ] **Step 1: Create ParallaxLayer**

Create `src/components/common/ParallaxLayer.jsx`:

```jsx
import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

export default function ParallaxLayer({ children, speed = 0.5, className = '' }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 100 * speed]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}
```

- [ ] **Step 2: Create Marquee**

Create `src/components/common/Marquee.jsx`:

```jsx
import { useReducedMotion } from 'framer-motion';

export default function Marquee({ children, speed = 30, className = '' }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div className={`flex flex-wrap justify-center gap-8 ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className="flex w-max gap-12 hover:[animation-play-state:paused]"
        style={{
          animation: `marquee ${speed}s linear infinite`,
        }}
      >
        {children}
        {/* Duplicate for seamless loop */}
        {children}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
```

- [ ] **Step 3: Create Toast**

Create `src/components/common/Toast.jsx`:

```jsx
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Toast({ message, show, onClose, duration = 4000 }) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [show, onClose, duration]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-6 right-6 z-50 bg-dark-800 text-white px-5 py-3 rounded-lg shadow-modal text-sm font-medium"
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

- [ ] **Step 4: Create StaleBanner**

Create `src/components/common/StaleBanner.jsx`:

```jsx
import { motion } from 'framer-motion';

export default function StaleBanner({ show }) {
  if (!show) return null;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-lg text-sm mb-4"
    >
      Unable to fetch live data. Showing last known values.
    </motion.div>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add src/components/common/ParallaxLayer.jsx src/components/common/Marquee.jsx src/components/common/Toast.jsx src/components/common/StaleBanner.jsx
git commit -m "feat: add ParallaxLayer, Marquee, Toast, StaleBanner components"
```

---

## Task 4: Layout Components — Navbar + Footer

**Files:**
- Create: `src/components/layout/Navbar.jsx`
- Create: `src/components/layout/Footer.jsx`

- [ ] **Step 1: Create Navbar**

Create `src/components/layout/Navbar.jsx`:

```jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../common/Button';
import { ANIMATION_STAGGER } from '../../config/appConfig';

const links = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'The Machines', href: '#the-machines' },
  { label: 'Clients', href: '#clients' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className={`text-xl font-bold tracking-tight transition-colors duration-300 ${
              scrolled ? 'text-text-primary' : 'text-white'
            }`}>
              Summit<span className="text-summit-blue">BWT</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className={`text-sm font-medium transition-colors duration-300 hover:text-summit-blue ${
                  scrolled ? 'text-text-secondary' : 'text-white/80'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Button variant={scrolled ? 'primary' : 'secondary'} href="#contact" onClick={(e) => scrollToSection(e, '#contact')}>
              Get In Touch
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            <span className={`block w-6 h-0.5 transition-all duration-300 ${
              mobileOpen ? 'rotate-45 translate-y-2' : ''
            } ${scrolled ? 'bg-text-primary' : 'bg-white'}`} />
            <span className={`block w-6 h-0.5 transition-all duration-300 ${
              mobileOpen ? 'opacity-0' : ''
            } ${scrolled ? 'bg-text-primary' : 'bg-white'}`} />
            <span className={`block w-6 h-0.5 transition-all duration-300 ${
              mobileOpen ? '-rotate-45 -translate-y-2' : ''
            } ${scrolled ? 'bg-text-primary' : 'bg-white'}`} />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-dark-900 flex flex-col items-center justify-center gap-8"
          >
            {links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * ANIMATION_STAGGER }}
                className="text-white text-2xl font-semibold"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: links.length * ANIMATION_STAGGER }}
            >
              <Button href="#contact" onClick={(e) => scrollToSection(e, '#contact')}>Get In Touch</Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
```

- [ ] **Step 2: Create Footer**

Create `src/components/layout/Footer.jsx`:

```jsx
import { Link } from 'react-router-dom';

const footerLinks = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'The Machines', href: '#the-machines' },
  { label: 'Clients', href: '#clients' },
  { label: 'Contact', href: '#contact' },
  { label: 'Client Portal', href: '/client-portal' },
];

export default function Footer() {
  return (
    <footer className="bg-dark-900 text-white/60 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Logo */}
          <span className="text-xl font-bold text-white tracking-tight">
            Summit<span className="text-summit-blue">BWT</span>
          </span>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            {footerLinks.map((link) =>
              link.href.startsWith('/') ? (
                <Link key={link.href} to={link.href} className="hover:text-white transition-colors">
                  {link.label}
                </Link>
              ) : (
                <a key={link.href} href={link.href} className="hover:text-white transition-colors">
                  {link.label}
                </a>
              )
            )}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center text-xs">
          &copy; {new Date().getFullYear()} Summit Building Wash Technologies. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/layout/
git commit -m "feat: add Navbar and Footer layout components

Sticky nav with transparent-to-solid scroll transition.
Mobile hamburger with full-screen animated overlay.
Minimal dark footer with nav links."
```

---

## Task 5: Homepage — Hero Section

**Files:**
- Create: `src/components/homepage/Hero.jsx`
- Create: `src/assets/videos/.gitkeep`
- Create: `src/assets/images/.gitkeep`

- [ ] **Step 1: Create placeholder asset directories**

```bash
mkdir -p src/assets/videos src/assets/images
touch src/assets/videos/.gitkeep src/assets/images/.gitkeep
```

- [ ] **Step 2: Create Hero component**

Create `src/components/homepage/Hero.jsx`:

```jsx
import { motion, useReducedMotion } from 'framer-motion';
import Button from '../common/Button';
import { EASE_SMOOTH, ANIMATION_STAGGER } from '../../config/appConfig';

const words = ['Electric.', 'Robotic.', 'Building Wash.'];

export default function Hero() {
  const prefersReduced = useReducedMotion();

  const scrollToSection = (e) => {
    e.preventDefault();
    document.querySelector('#how-it-works')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video background — desktop only */}
      <div className="absolute inset-0">
        {/* Poster fallback for mobile / no-video */}
        <div className="absolute inset-0 bg-dark-900" />
        <video
          className="absolute inset-0 w-full h-full object-cover hidden sm:block"
          autoPlay
          muted
          loop
          playsInline
          poster="/hero-poster.jpg"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <h1 className="text-[clamp(3rem,6vw,5.5rem)] font-extrabold leading-[1.05] text-white">
          {words.map((word, i) => (
            <motion.span
              key={word}
              className="inline-block mr-[0.3em] last:mr-0"
              initial={prefersReduced ? {} : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: i * (ANIMATION_STAGGER + 0.15),
                ease: EASE_SMOOTH,
              }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="mt-6 text-lg md:text-xl text-white/70 font-medium"
          initial={prefersReduced ? {} : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9, ease: EASE_SMOOTH }}
        >
          Smarter. Safer. Cleaner.
        </motion.p>

        <motion.div
          initial={prefersReduced ? {} : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2, ease: EASE_SMOOTH }}
          className="mt-10"
        >
          <Button variant="secondary" href="#how-it-works" onClick={scrollToSection}>
            See The Technology
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white/50">
          <path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
    </section>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/homepage/Hero.jsx src/assets/
git commit -m "feat: add Hero section with video background and staggered text reveal"
```

---

## Task 6: Homepage — HowItWorks Section

**Files:**
- Create: `src/components/homepage/HowItWorks.jsx`

- [ ] **Step 1: Create HowItWorks component**

Create `src/components/homepage/HowItWorks.jsx`:

```jsx
import AnimatedSection from '../common/AnimatedSection';
import SectionHeading from '../common/SectionHeading';
import { ANIMATION_STAGGER } from '../../config/appConfig';

const steps = [
  {
    title: 'Climbs',
    description: 'The robot mounts and ascends the building autonomously, navigating surfaces with precision.',
    icon: '↑',
  },
  {
    title: 'Washes',
    description: 'Precision cleaning with a smart water delivery system — targeted, efficient, thorough.',
    icon: '💧',
  },
  {
    title: 'Adapts',
    description: 'Real-time sensors adjust pressure, flow, and coverage as conditions change.',
    icon: '⚡',
  },
];

const features = [
  {
    title: '100% Electric',
    description: 'Battery-powered. No generators, no emissions.',
  },
  {
    title: 'Smart Water System',
    description: 'Uses only what\'s needed, dramatically less than traditional methods.',
  },
  {
    title: 'Robotic Operation',
    description: 'No rope access, no abseiling, no human risk.',
  },
  {
    title: 'Low Noise',
    description: 'Runs quietly in built-up urban areas.',
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative py-24 md:py-32"
      style={{
        background: 'linear-gradient(to bottom, #050505, #1a1a2e)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="How It Works" />

        {/* Steps */}
        <div className="space-y-16 md:space-y-24 mb-24">
          {steps.map((step, i) => (
            <AnimatedSection
              key={step.title}
              direction={i % 2 === 0 ? 'left' : 'right'}
              delay={i * ANIMATION_STAGGER}
              className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${
                i % 2 !== 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Image placeholder */}
              <div className="flex-1 w-full">
                <div className="aspect-video bg-dark-800 rounded-xl flex items-center justify-center text-6xl">
                  {step.icon}
                </div>
              </div>

              {/* Text */}
              <div className="flex-1">
                <span className="text-summit-blue text-sm font-semibold uppercase tracking-wider">
                  Step {i + 1}
                </span>
                <h3 className="text-3xl font-bold text-white mt-2 mb-4">
                  {step.title}
                </h3>
                <p className="text-text-secondary-light text-lg leading-relaxed">
                  {step.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <AnimatedSection
              key={feature.title}
              delay={i * ANIMATION_STAGGER}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors duration-300"
            >
              <h4 className="text-lg font-semibold text-white mb-2">
                {feature.title}
              </h4>
              <p className="text-text-secondary-light text-sm leading-relaxed">
                {feature.description}
              </p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/homepage/HowItWorks.jsx
git commit -m "feat: add HowItWorks section with 3-step walkthrough and feature cards"
```

---

## Task 7: Homepage — TheMachines, Impact, Clients, Contact

**Files:**
- Create: `src/components/homepage/TheMachines.jsx`
- Create: `src/components/homepage/Impact.jsx`
- Create: `src/components/homepage/Clients.jsx`
- Create: `src/components/homepage/Contact.jsx`

- [ ] **Step 1: Create TheMachines**

Create `src/components/homepage/TheMachines.jsx`:

```jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from '../common/AnimatedSection';
import SectionHeading from '../common/SectionHeading';
import { EASE_SMOOTH } from '../../config/appConfig';

const machines = {
  robotic: {
    name: 'Robotic Machine',
    description: 'Autonomous climbing robot for high-rise buildings. Fully electric, sensor-guided precision washing.',
    specs: [
      { label: 'Power', value: '100% Battery Electric' },
      { label: 'Water Usage', value: 'Up to 85% less' },
      { label: 'Operation', value: 'Fully Autonomous' },
      { label: 'Safety', value: 'Zero human height work' },
      { label: 'Noise', value: 'Low — urban suitable' },
    ],
  },
  blaster: {
    name: 'Water Blaster',
    description: 'Electric-powered water blaster for versatile commercial cleaning. Ground-level and low-rise applications.',
    specs: [
      { label: 'Power', value: 'Electric Motor' },
      { label: 'Water Usage', value: 'Smart delivery system' },
      { label: 'Operation', value: 'Operator controlled' },
      { label: 'Safety', value: 'Ground-level operation' },
      { label: 'Noise', value: 'Reduced vs traditional' },
    ],
  },
};

export default function TheMachines() {
  const [active, setActive] = useState('robotic');
  const machine = machines[active];

  return (
    <section
      id="the-machines"
      className="py-24 md:py-32"
      style={{
        background: 'linear-gradient(to bottom, #1a1a2e, #f8f9fa)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="The Machines" />

        {/* Toggle */}
        <AnimatedSection className="flex justify-center mb-16">
          <div className="inline-flex bg-white/10 rounded-full p-1">
            {Object.entries(machines).map(([key, m]) => (
              <button
                key={key}
                onClick={() => setActive(key)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  active === key
                    ? 'bg-summit-blue text-white shadow-lg'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {m.name}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: EASE_SMOOTH }}
            className="flex flex-col lg:flex-row items-center gap-12"
          >
            {/* Image placeholder */}
            <div className="flex-1 w-full">
              <div className="aspect-[4/3] bg-dark-800/50 rounded-2xl flex items-center justify-center text-white/20 text-lg">
                [Machine Image]
              </div>
            </div>

            {/* Specs */}
            <div className="flex-1 w-full">
              <h3 className="text-2xl font-bold text-white mb-3">{machine.name}</h3>
              <p className="text-text-secondary-light mb-8">{machine.description}</p>

              <div className="space-y-4">
                {machine.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex justify-between items-center py-3 border-b border-white/10"
                  >
                    <span className="text-text-secondary-light text-sm">{spec.label}</span>
                    <span className="text-white font-medium text-sm">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create Impact**

Create `src/components/homepage/Impact.jsx`:

```jsx
import AnimatedSection from '../common/AnimatedSection';
import CountUp from '../common/CountUp';

const stats = [
  { value: 85, suffix: '%', label: 'Less water usage' },
  { value: 0, suffix: '', label: 'Carbon emissions', prefix: '' , display: 'Zero' },
  { value: 0, suffix: '', label: 'Height work incidents', prefix: '', display: 'Zero' },
];

export default function Impact() {
  return (
    <section className="py-16 bg-neutral-100">
      <div className="max-w-5xl mx-auto px-6">
        <AnimatedSection>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-16">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-[clamp(2.5rem,5vw,4rem)] font-extrabold text-text-primary">
                  {stat.display ? (
                    stat.display
                  ) : (
                    <CountUp target={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                  )}
                </div>
                <p className="text-text-secondary text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Create Clients**

Create `src/components/homepage/Clients.jsx`:

```jsx
import AnimatedSection from '../common/AnimatedSection';
import Marquee from '../common/Marquee';

// Placeholder — replace with real SVG logos
const clients = [
  'Auckland Airport',
  'Wellington Airport',
  'Sky Stadium',
];

const press = [
  'The Post',
  'Rewiring Aotearoa',
];

export default function Clients() {
  return (
    <section id="clients" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-12">
          <p className="text-text-secondary text-sm font-semibold uppercase tracking-wider mb-8">
            Trusted by
          </p>
        </AnimatedSection>

        <Marquee className="mb-16">
          {clients.map((name) => (
            <div
              key={name}
              className="flex-shrink-0 h-12 px-8 flex items-center text-text-secondary/40 text-xl font-bold"
            >
              {/* Replace with <img> when logos available */}
              {name}
            </div>
          ))}
        </Marquee>

        {/* Press bar */}
        <AnimatedSection className="text-center">
          <p className="text-text-secondary text-xs font-semibold uppercase tracking-wider mb-6">
            As Seen In
          </p>
          <div className="flex justify-center items-center gap-10">
            {press.map((name) => (
              <span
                key={name}
                className="text-text-secondary/30 text-lg font-bold"
              >
                {/* Replace with <img> when logos available */}
                {name}
              </span>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Create Contact**

Create `src/components/homepage/Contact.jsx`:

```jsx
import AnimatedSection from '../common/AnimatedSection';
import ParallaxLayer from '../common/ParallaxLayer';
import Button from '../common/Button';

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32 bg-neutral-100 overflow-hidden">
      <ParallaxLayer speed={0.3} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-summit-blue/5 blur-3xl" />
      </ParallaxLayer>

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <AnimatedSection>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold text-text-primary mb-6">
            Ready to clean smarter?
          </h2>
          <p className="text-text-secondary text-lg mb-10 max-w-xl mx-auto">
            Get in touch to see how Summit's electric building wash technology can work for your property.
          </p>
          <Button href="mailto:info@summitbwt.io" className="text-base px-8 py-4">
            Get In Touch
          </Button>
        </AnimatedSection>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add src/components/homepage/
git commit -m "feat: add TheMachines, Impact, Clients, Contact homepage sections"
```

---

## Task 8: Assemble Homepage + Page Transition

**Files:**
- Create: `src/components/layout/PageTransition.jsx`
- Create: `src/components/homepage/Homepage.jsx`
- Modify: `src/App.jsx`

- [ ] **Step 1: Create PageTransition**

Create `src/components/layout/PageTransition.jsx`:

```jsx
import { motion } from 'framer-motion';
import { EASE_SMOOTH } from '../../config/appConfig';

export default function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE_SMOOTH }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 2: Create Homepage**

Create `src/components/homepage/Homepage.jsx`:

```jsx
import Navbar from '../layout/Navbar';
import Hero from './Hero';
import HowItWorks from './HowItWorks';
import TheMachines from './TheMachines';
import Impact from './Impact';
import Clients from './Clients';
import Contact from './Contact';
import Footer from '../layout/Footer';
import PageTransition from '../layout/PageTransition';

export default function Homepage() {
  return (
    <PageTransition>
      <Navbar />
      <Hero />
      <HowItWorks />
      <TheMachines />
      <Impact />
      <Clients />
      <Contact />
      <Footer />
    </PageTransition>
  );
}
```

- [ ] **Step 3: Update App.jsx with routes**

Create `src/components/portal/NotFound.jsx`:

```jsx
import { Link } from 'react-router-dom';
import Button from '../common/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-7xl font-extrabold text-white mb-4">404</h1>
        <p className="text-text-secondary-light text-lg mb-8">Page not found</p>
        <Link to="/"><Button>Back to Home</Button></Link>
      </div>
    </div>
  );
}
```

Update `src/App.jsx`:

```jsx
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Homepage from './components/homepage/Homepage';
import NotFound from './components/portal/NotFound';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Homepage />} />
        {/* Portal routes added in Task 10+ */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}
```

- [ ] **Step 4: Run dev server, verify full homepage renders**

```bash
npm run dev
```

Expected: Full homepage with all 6 sections, smooth scroll navigation, animations on scroll, marquee running, dark-to-light transition visible.

- [ ] **Step 5: Commit**

```bash
git add src/components/homepage/Homepage.jsx src/components/layout/PageTransition.jsx src/components/portal/NotFound.jsx src/App.jsx
git commit -m "feat: assemble full homepage with all sections and routing

Homepage renders Hero → HowItWorks → TheMachines → Impact → Clients → Contact → Footer.
Page transitions via Framer Motion AnimatePresence.
404 catch-all route added."
```

---

## Task 9: Auth System — useAuth hook + AuthContext

**Files:**
- Create: `src/context/AuthContext.jsx`
- Create: `src/hooks/useAuth.js`

- [ ] **Step 1: Create AuthContext**

Create `src/context/AuthContext.jsx`:

```jsx
import { createContext, useState, useEffect, useCallback } from 'react';
import { CLIENT_CONFIGS } from '../config/clientMachines';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Restore session from sessionStorage on mount
  useEffect(() => {
    const stored = sessionStorage.getItem('summit_auth');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        sessionStorage.removeItem('summit_auth');
      }
    }
  }, []);

  const login = useCallback((email, password) => {
    const config = CLIENT_CONFIGS[email];
    if (!config) return { success: false, error: 'Invalid email or password.' };
    if (config.validPassword !== password) return { success: false, error: 'Invalid email or password.' };

    const userData = {
      email,
      clientName: config.clientName,
      loginTime: new Date().toISOString(),
    };
    sessionStorage.setItem('summit_auth', JSON.stringify(userData));
    setUser(userData);
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem('summit_auth');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}
```

- [ ] **Step 2: Create useAuth hook**

Create `src/hooks/useAuth.js`:

```js
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
```

- [ ] **Step 3: Wrap App with AuthProvider**

Update `src/App.jsx`:

```jsx
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import Homepage from './components/homepage/Homepage';
import NotFound from './components/portal/NotFound';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Homepage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add src/context/ src/hooks/useAuth.js src/App.jsx
git commit -m "feat: add auth system with sessionStorage persistence

AuthContext + useAuth hook. Login validates against CLIENT_CONFIGS.
Sessions persist in sessionStorage (survive refresh, not tab close)."
```

---

## Task 10: Migrate Services + Config

**Files:**
- Copy: `src-old/services/blynkService.js` → `src/services/blynkService.js`
- Copy: `src-old/services/backgroundJobTracker.js` → `src/services/backgroundJobTracker.js`
- Copy: `src-old/config/clientMachines.js` → `src/config/clientMachines.js`

- [ ] **Step 1: Copy services and config unchanged**

```bash
cp src-old/services/blynkService.js src/services/blynkService.js
cp src-old/services/backgroundJobTracker.js src/services/backgroundJobTracker.js
cp src-old/config/clientMachines.js src/config/clientMachines.js
```

- [ ] **Step 2: Verify imports resolve**

Open `src/services/blynkService.js` and check the import path:
```js
import { CLIENT_MACHINES, BLYNK_PINS as PINS, PIN_CATEGORIES, hasClientAccess } from '../config/clientMachines';
```
This path should work with the new structure since the relative path is the same.

- [ ] **Step 3: Commit**

```bash
git add src/services/ src/config/clientMachines.js
git commit -m "feat: migrate blynkService, backgroundJobTracker, clientMachines unchanged"
```

---

## Task 11: useBlynkData Hook

**Files:**
- Create: `src/hooks/useBlynkData.js`

- [ ] **Step 1: Create useBlynkData hook**

Create `src/hooks/useBlynkData.js`:

```js
import { useState, useEffect, useRef, useCallback } from 'react';
import blynkService from '../services/blynkService';
import { POLLING_INTERVAL, STALE_DATA_RETRY, MAX_CONSECUTIVE_FAILURES } from '../config/appConfig';

const cache = new Map();

export function useBlynkData(email, options = {}) {
  const {
    machineId = null,
    pollInterval = POLLING_INTERVAL,
    enabled = true,
  } = options;

  const cacheKey = `${email}:${machineId || 'all'}`;
  const [data, setData] = useState(cache.get(cacheKey) || null);
  const [isLoading, setIsLoading] = useState(!cache.has(cacheKey));
  const [isError, setIsError] = useState(false);
  const [isStale, setIsStale] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const failureCount = useRef(0);
  const intervalRef = useRef(null);

  const fetchData = useCallback(async () => {
    if (!email) return;

    try {
      let result;
      if (machineId) {
        // Find machine config to get token
        const { CLIENT_MACHINES } = await import('../config/clientMachines');
        const machines = CLIENT_MACHINES[email] || [];
        const machine = machines.find((m) => m.id === machineId);
        if (!machine) {
          setIsError(true);
          return;
        }
        result = await blynkService.getComprehensiveMachineData(machine.token, machineId);
      } else {
        result = await blynkService.getIndividualMachineData(email);
      }

      if (result) {
        cache.set(cacheKey, result);
        setData(result);
        setIsError(false);
        setIsStale(false);
        setLastUpdated(new Date());
        failureCount.current = 0;
      } else {
        throw new Error('No data returned');
      }
    } catch (err) {
      console.error('useBlynkData fetch error:', err);
      failureCount.current += 1;
      setIsError(true);

      if (cache.has(cacheKey)) {
        setIsStale(true);
      }

      if (failureCount.current >= MAX_CONSECUTIVE_FAILURES) {
        setIsStale(true);
      }
    } finally {
      setIsLoading(false);
    }
  }, [email, machineId, cacheKey]);

  const refetch = useCallback(() => {
    setIsLoading(true);
    fetchData();
  }, [fetchData]);

  // Initial fetch + polling
  useEffect(() => {
    if (!enabled || !email) return;

    fetchData();

    const interval = isError ? STALE_DATA_RETRY : pollInterval;
    intervalRef.current = setInterval(fetchData, interval);

    return () => clearInterval(intervalRef.current);
  }, [enabled, email, fetchData, pollInterval, isError]);

  // Pause polling when tab hidden
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        clearInterval(intervalRef.current);
      } else if (enabled && email) {
        fetchData();
        intervalRef.current = setInterval(fetchData, pollInterval);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [enabled, email, fetchData, pollInterval]);

  return { data, isLoading, isError, isStale, lastUpdated, refetch };
}
```

- [ ] **Step 2: Commit**

```bash
git add src/hooks/useBlynkData.js
git commit -m "feat: add useBlynkData hook with polling, caching, and stale detection"
```

---

## Task 12: Portal Layout — Login, Sidebar, PortalLayout, TopBar

**Files:**
- Create: `src/components/portal/Login.jsx`
- Create: `src/components/portal/Sidebar.jsx`
- Create: `src/components/portal/TopBar.jsx`
- Create: `src/components/layout/PortalLayout.jsx`

- [ ] **Step 1: Create Login**

Create `src/components/portal/Login.jsx`:

```jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import Button from '../common/Button';
import { EASE_SMOOTH } from '../../config/appConfig';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate brief delay for feel
    await new Promise((r) => setTimeout(r, 300));

    const result = login(email, password);
    if (result.success) {
      navigate('/client-portal/dashboard');
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_SMOOTH }}
        className="w-full max-w-sm"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <span className="text-2xl font-bold text-white tracking-tight">
            Summit<span className="text-summit-blue">BWT</span>
          </span>
          <p className="text-text-secondary-light text-sm mt-2">Client Portal</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-dark-800 rounded-2xl p-8 border border-white/10">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary-light mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full px-4 py-3 bg-dark-700 border rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-summit-blue transition-all ${
                  error ? 'border-summit-red' : 'border-white/10'
                }`}
                placeholder="you@company.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary-light mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full px-4 py-3 bg-dark-700 border rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-summit-blue transition-all ${
                  error ? 'border-summit-red' : 'border-white/10'
                }`}
                placeholder="Enter password"
                required
              />
            </div>

            {error && (
              <p className="text-summit-red text-sm">{error}</p>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? (
                <span className="inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                'Sign In'
              )}
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
```

- [ ] **Step 2: Create Sidebar**

Create `src/components/portal/Sidebar.jsx`:

```jsx
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';

const navItems = [
  { label: 'Dashboard', path: '/client-portal/dashboard', icon: '📊' },
  { label: 'Machines', path: '/client-portal/machines', icon: '⚙️' },
  { label: 'Wash History', path: '/client-portal/wash-history', icon: '📋' },
  { label: 'Environmental', path: '/client-portal/environmental', icon: '🌱' },
];

export default function Sidebar({ mobileOpen, onClose }) {
  const { user, logout } = useAuth();

  const content = (
    <div className="flex flex-col h-full w-[280px] bg-white border-r border-neutral-200">
      {/* Logo */}
      <div className="p-6 border-b border-neutral-200">
        <span className="text-xl font-bold text-text-primary tracking-tight">
          Summit<span className="text-summit-blue">BWT</span>
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-summit-blue/10 text-summit-blue'
                  : 'text-text-secondary hover:bg-neutral-100 hover:text-text-primary'
              }`
            }
          >
            <span>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* User + logout */}
      <div className="p-4 border-t border-neutral-200">
        <p className="text-sm font-medium text-text-primary mb-1">{user?.clientName}</p>
        <p className="text-xs text-text-secondary mb-3">{user?.email}</p>
        <button
          onClick={logout}
          className="text-sm text-text-secondary hover:text-summit-red transition-colors"
        >
          Sign out
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden lg:block flex-shrink-0">{content}</div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
              onClick={onClose}
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-50 lg:hidden"
            >
              {content}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
```

- [ ] **Step 3: Create TopBar**

Create `src/components/portal/TopBar.jsx`:

```jsx
export default function TopBar({ title, onMenuToggle }) {
  const today = new Date().toLocaleDateString('en-NZ', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="h-16 bg-white border-b border-neutral-200 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 hover:bg-neutral-100 rounded-lg"
          aria-label="Toggle menu"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
        <h1 className="text-lg font-semibold text-text-primary">{title}</h1>
      </div>
      <span className="text-sm text-text-secondary hidden sm:block">{today}</span>
    </div>
  );
}
```

- [ ] **Step 4: Create PortalLayout**

Create `src/components/layout/PortalLayout.jsx`:

```jsx
import { useState, useEffect } from 'react';
import { Outlet, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Sidebar from '../portal/Sidebar';
import TopBar from '../portal/TopBar';

const PAGE_TITLES = {
  '/client-portal/dashboard': 'Dashboard',
  '/client-portal/machines': 'Machines',
  '/client-portal/wash-history': 'Wash History',
  '/client-portal/environmental': 'Environmental Impact',
};

export default function PortalLayout() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Redirect unauthenticated users via useEffect (avoids AnimatePresence conflicts)
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/client-portal', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  // Derive title from current path (supports /machines/:id too)
  const title = PAGE_TITLES[location.pathname]
    || (location.pathname.startsWith('/client-portal/machines/') ? 'Machine Detail' : 'Portal');

  return (
    <div className="min-h-screen bg-neutral-100 flex">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar title={title} onMenuToggle={() => setMobileOpen(!mobileOpen)} />
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add src/components/portal/Login.jsx src/components/portal/Sidebar.jsx src/components/portal/TopBar.jsx src/components/layout/PortalLayout.jsx
git commit -m "feat: add portal Login, Sidebar, TopBar, and PortalLayout

Login with error states and loading spinner.
Collapsible sidebar with mobile overlay.
PortalLayout wraps authenticated routes with redirect guard."
```

---

## Task 13: Portal — Dashboard Page

**Files:**
- Create: `src/components/portal/KpiCard.jsx`
- Create: `src/components/portal/EnvironmentalPanel.jsx`
- Create: `src/components/portal/ActivityFeed.jsx`
- Create: `src/components/portal/Dashboard.jsx`

- [ ] **Step 1: Create KpiCard**

Create `src/components/portal/KpiCard.jsx`:

```jsx
import { motion } from 'framer-motion';
import CountUp from '../common/CountUp';
import Skeleton from '../common/Skeleton';

export default function KpiCard({ icon, label, value, suffix = '', loading = false, delay = 0 }) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-card">
        <Skeleton className="h-4 w-20 mb-4" />
        <Skeleton className="h-10 w-32 mb-2" />
        <Skeleton className="h-3 w-24" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="bg-white rounded-xl p-6 shadow-card hover:shadow-card-hover transition-shadow duration-300"
    >
      <span className="text-2xl">{icon}</span>
      <div className="mt-3 text-[2.5rem] font-bold text-text-primary leading-none">
        <CountUp target={value} suffix={suffix} />
      </div>
      <p className="mt-2 text-sm text-text-secondary">{label}</p>
    </motion.div>
  );
}
```

- [ ] **Step 2: Create EnvironmentalPanel**

Create `src/components/portal/EnvironmentalPanel.jsx`:

```jsx
import AnimatedSection from '../common/AnimatedSection';
import CountUp from '../common/CountUp';
import Skeleton from '../common/Skeleton';

const comparisons = [
  { calc: (co2) => (co2 / 4600).toFixed(1), label: 'Cars off the road', icon: '🚗' },
  { calc: (co2) => Math.round(co2 / 21.77), label: 'Trees equivalent', icon: '🌳' },
  { calc: (co2) => (co2 / 0.249).toFixed(0), label: 'km of driving avoided', icon: '🛣️' },
];

export default function EnvironmentalPanel({ co2Saved = 0, loading = false }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-xl p-6 shadow-card">
            <Skeleton className="h-8 w-16 mb-2" />
            <Skeleton className="h-4 w-32" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <AnimatedSection>
      <h3 className="text-lg font-semibold text-text-primary mb-4">Environmental Impact</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {comparisons.map((comp) => {
          const value = parseFloat(comp.calc(co2Saved));
          return (
            <div key={comp.label} className="bg-white rounded-xl p-6 shadow-card">
              <span className="text-2xl">{comp.icon}</span>
              <div className="mt-2 text-2xl font-bold text-summit-green">
                <CountUp target={Math.round(value)} />
              </div>
              <p className="text-sm text-text-secondary mt-1">{comp.label}</p>
            </div>
          );
        })}
      </div>
    </AnimatedSection>
  );
}
```

- [ ] **Step 3: Create ActivityFeed**

Create `src/components/portal/ActivityFeed.jsx`:

```jsx
import Skeleton from '../common/Skeleton';

export default function ActivityFeed({ jobs = [], loading = false }) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-lg p-4 shadow-card flex gap-4">
            <Skeleton className="h-10 w-10" circle />
            <div className="flex-1">
              <Skeleton className="h-4 w-40 mb-2" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!jobs.length) {
    return (
      <div className="bg-white rounded-xl p-8 shadow-card text-center">
        <p className="text-text-secondary">No wash jobs recorded yet. Data will appear here after your first machine run.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {jobs.slice(0, 5).map((job, i) => (
        <div key={i} className="bg-white rounded-lg p-4 shadow-card flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-text-primary">{job.machineName || 'Machine'}</p>
            <p className="text-xs text-text-secondary">{job.location || 'Unknown location'}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-text-primary">{job.duration || '—'}</p>
            <p className="text-xs text-text-secondary">{job.timestamp ? new Date(job.timestamp).toLocaleDateString() : '—'}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
```

- [ ] **Step 4: Create Dashboard**

Create `src/components/portal/Dashboard.jsx`:

```jsx
import { useAuth } from '../../hooks/useAuth';
import { useBlynkData } from '../../hooks/useBlynkData';
import backgroundJobTracker from '../../services/backgroundJobTracker';
import KpiCard from './KpiCard';
import EnvironmentalPanel from './EnvironmentalPanel';
import ActivityFeed from './ActivityFeed';
import StaleBanner from '../common/StaleBanner';
import { ANIMATION_STAGGER } from '../../config/appConfig';

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function Dashboard() {
  const { user } = useAuth();
  const { data, isLoading, isStale } = useBlynkData(user?.email);

  // Get recent wash jobs from backgroundJobTracker
  const recentJobs = (backgroundJobTracker.getJobHistory(user?.email) || []).slice(0, 5);

  // Aggregate data from all machines
  const machines = data || [];
  const onlineCount = Array.isArray(machines) ? machines.filter((m) => m?.isOnline).length : 0;
  const totalRuntime = Array.isArray(machines) ? machines.reduce((sum, m) => sum + (parseFloat(m?.blastingHours) || 0), 0) : 0;
  const totalWater = Array.isArray(machines) ? machines.reduce((sum, m) => sum + (parseFloat(m?.waterVolume) || 0), 0) : 0;
  const totalCO2 = Array.isArray(machines) ? machines.reduce((sum, m) => sum + (parseFloat(m?.co2Saved) || 0), 0) : 0;

  return (
    <div>
      <StaleBanner show={isStale} />

      <h2 className="text-2xl font-bold text-text-primary mb-1">
        {getGreeting()}, {user?.clientName}
      </h2>
      <p className="text-text-secondary text-sm mb-8">
        {new Date().toLocaleDateString('en-NZ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
      </p>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KpiCard icon="🟢" label="Machines Online" value={onlineCount} loading={isLoading} delay={0} />
        <KpiCard icon="⏱️" label="Total Runtime Hours" value={Math.round(totalRuntime)} suffix="h" loading={isLoading} delay={ANIMATION_STAGGER} />
        <KpiCard icon="💧" label="Water Saved" value={Math.round(totalWater)} suffix="L" loading={isLoading} delay={ANIMATION_STAGGER * 2} />
        <KpiCard icon="🌍" label="CO₂ Avoided" value={Math.round(totalCO2)} suffix="kg" loading={isLoading} delay={ANIMATION_STAGGER * 3} />
      </div>

      {/* Environmental */}
      <div className="mb-8">
        <EnvironmentalPanel co2Saved={totalCO2} loading={isLoading} />
      </div>

      {/* Recent Activity — wired to backgroundJobTracker */}
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Activity</h3>
        <ActivityFeed jobs={recentJobs} loading={isLoading} />
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add src/components/portal/KpiCard.jsx src/components/portal/EnvironmentalPanel.jsx src/components/portal/ActivityFeed.jsx src/components/portal/Dashboard.jsx
git commit -m "feat: add Dashboard page with KPI cards, environmental panel, activity feed"
```

---

## Task 14: Portal — Machines Page + MachineCard + BatteryRing

**Files:**
- Create: `src/components/portal/BatteryRing.jsx`
- Create: `src/components/portal/MiniMap.jsx`
- Create: `src/components/portal/MachineCard.jsx`
- Create: `src/components/portal/MachinesPage.jsx`

- [ ] **Step 1: Create BatteryRing**

Create `src/components/portal/BatteryRing.jsx`:

```jsx
import { motion } from 'framer-motion';

export default function BatteryRing({ percentage = 0, size = 64 }) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  const color = percentage > 60 ? '#10b981' : percentage > 20 ? '#f59e0b' : '#ef4444';

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#e5e7eb" strokeWidth="4" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-text-primary">
        {percentage}%
      </span>
    </div>
  );
}
```

- [ ] **Step 2: Create MiniMap**

Create `src/components/portal/MiniMap.jsx` (uses Leaflet npm package, NOT CDN/window.L):

```jsx
import { useEffect, useRef } from 'react';
import L from 'leaflet';
// CSS imported globally in main.jsx

export default function MiniMap({ lat, lng, height = 150, interactive = false }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  useEffect(() => {
    if (!lat || !lng || !mapRef.current) return;

    if (mapInstance.current) {
      mapInstance.current.remove();
    }

    const map = L.map(mapRef.current, {
      center: [lat, lng],
      zoom: 13,
      zoomControl: interactive,
      dragging: interactive,
      scrollWheelZoom: false,
      attributionControl: false,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
    }).addTo(map);

    const icon = L.divIcon({
      className: '',
      html: '<div style="width:12px;height:12px;border-radius:50%;background:#2563eb;border:2px solid white;box-shadow:0 0 4px rgba(0,0,0,0.3)"></div>',
      iconSize: [12, 12],
    });

    L.marker([lat, lng], { icon }).addTo(map);
    mapInstance.current = map;

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, [lat, lng, interactive]);

  if (!lat || !lng) {
    return (
      <div className="bg-neutral-200 rounded-lg flex items-center justify-center text-text-secondary text-xs" style={{ height }}>
        Location unavailable
      </div>
    );
  }

  return <div ref={mapRef} className="rounded-lg overflow-hidden" style={{ height }} />;
}
```

- [ ] **Step 3: Create MachineCard**

Create `src/components/portal/MachineCard.jsx`:

```jsx
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import BatteryRing from './BatteryRing';
import MiniMap from './MiniMap';

function parseLocation(locationStr) {
  if (!locationStr || !locationStr.includes(',')) return null;
  const [lat, lng] = locationStr.split(',').map(Number);
  return isNaN(lat) || isNaN(lng) ? null : { lat, lng };
}

export default function MachineCard({ machine, delay = 0 }) {
  const isOnline = machine?.isOnline;
  const battery = parseFloat(machine?.battery) || 0;
  const location = parseLocation(machine?.gps);
  const typeBadge = machine?.type === 'water_blaster' ? 'Water Blaster' : 'Robotic Machine';
  const badgeColor = machine?.type === 'water_blaster' ? 'bg-summit-green/10 text-summit-green' : 'bg-summit-blue/10 text-summit-blue';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="bg-white rounded-xl shadow-card hover:shadow-card-hover transition-shadow duration-300 overflow-hidden"
    >
      {/* Map thumbnail */}
      <MiniMap lat={location?.lat} lng={location?.lng} height={120} />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-text-primary">{machine?.name || 'Machine'}</h3>
            <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full mt-1 ${badgeColor}`}>
              {typeBadge}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${isOnline ? 'bg-summit-green animate-pulse' : 'bg-gray-300'}`} />
            <span className="text-xs text-text-secondary">{isOnline ? 'Online' : 'Offline'}</span>
          </div>
        </div>

        {/* Battery + Stats */}
        <div className="flex items-center gap-4 mb-4">
          <BatteryRing percentage={battery} size={56} />
          <div className="flex-1 grid grid-cols-2 gap-2 text-sm">
            <div>
              <p className="text-text-secondary text-xs">Runtime</p>
              <p className="font-medium text-text-primary">{parseFloat(machine?.blastingHours || 0).toFixed(1)}h</p>
            </div>
            <div>
              <p className="text-text-secondary text-xs">Water</p>
              <p className="font-medium text-text-primary">{Math.round(parseFloat(machine?.waterVolume || 0))}L</p>
            </div>
          </div>
        </div>

        <Link
          to={`/client-portal/machines/${machine?.id}`}
          className="block text-center text-sm font-medium text-summit-blue hover:text-summit-blue-dark transition-colors py-2 border-t border-neutral-200 -mx-5 -mb-5 mt-2 px-5"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
}
```

- [ ] **Step 4: Create MachinesPage**

Create `src/components/portal/MachinesPage.jsx`:

```jsx
import { useAuth } from '../../hooks/useAuth';
import { useBlynkData } from '../../hooks/useBlynkData';
import MachineCard from './MachineCard';
import Skeleton from '../common/Skeleton';
import StaleBanner from '../common/StaleBanner';
import { ANIMATION_STAGGER } from '../../config/appConfig';

export default function MachinesPage() {
  const { user } = useAuth();
  const { data, isLoading, isStale } = useBlynkData(user?.email);

  const machines = Array.isArray(data) ? data : [];

  return (
    <div>
      <StaleBanner show={isStale} />

      <h2 className="text-2xl font-bold text-text-primary mb-6">Machines</h2>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-card p-5">
              <Skeleton className="h-[120px] w-full mb-4" />
              <Skeleton className="h-5 w-40 mb-2" />
              <Skeleton className="h-4 w-24 mb-4" />
              <Skeleton className="h-14 w-full" />
            </div>
          ))}
        </div>
      ) : machines.length === 0 ? (
        <div className="bg-white rounded-xl p-12 shadow-card text-center">
          <p className="text-text-secondary">No machines configured for your account. Contact Summit for setup.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {machines.map((machine, i) => (
            <MachineCard
              key={machine?.id || i}
              machine={machine}
              delay={i * ANIMATION_STAGGER}
            />
          ))}
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add src/components/portal/BatteryRing.jsx src/components/portal/MiniMap.jsx src/components/portal/MachineCard.jsx src/components/portal/MachinesPage.jsx
git commit -m "feat: add Machines page with card grid, battery rings, and mini maps"
```

---

## Task 15: Portal — MachineDetail, WashHistoryPage, EnvironmentalImpactPage

**Files:**
- Create: `src/components/portal/MachineDetail.jsx`
- Create: `src/components/portal/WashHistoryRow.jsx`
- Create: `src/components/portal/WashHistoryPage.jsx`
- Create: `src/components/portal/EnvironmentalImpactPage.jsx`

- [ ] **Step 1: Create MachineDetail**

Create `src/components/portal/MachineDetail.jsx`:

```jsx
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useBlynkData } from '../../hooks/useBlynkData';
import BatteryRing from './BatteryRing';
import MiniMap from './MiniMap';
import Skeleton from '../common/Skeleton';
import StaleBanner from '../common/StaleBanner';

function parseLocation(str) {
  if (!str || !str.includes(',')) return null;
  const [lat, lng] = str.split(',').map(Number);
  return isNaN(lat) || isNaN(lng) ? null : { lat, lng };
}

export default function MachineDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data, isLoading, isStale } = useBlynkData(user?.email, { machineId: id });

  if (!isLoading && !data) {
    navigate('/client-portal/machines', { replace: true });
    return null;
  }

  const location = parseLocation(data?.gps);
  const battery = parseFloat(data?.battery) || 0;

  const metrics = [
    { label: 'Runtime Hours', value: `${parseFloat(data?.blastingHours || 0).toFixed(1)}h` },
    { label: 'Water Used', value: `${Math.round(parseFloat(data?.waterVolume || 0))}L` },
    { label: 'CO₂ Saved', value: `${parseFloat(data?.co2Saved || 0).toFixed(1)}kg` },
    { label: 'Energy', value: `${parseFloat(data?.totalKwh || 0).toFixed(1)}kWh` },
  ];

  return (
    <div>
      <StaleBanner show={isStale} />

      <button
        onClick={() => navigate('/client-portal/machines')}
        className="text-sm text-text-secondary hover:text-text-primary mb-6 flex items-center gap-1 transition-colors"
      >
        ← Back to Machines
      </button>

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-8 w-60 mb-4" />
          <Skeleton className="h-[300px] w-full" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-24" />)}
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-4 mb-6">
            <h2 className="text-2xl font-bold text-text-primary">{data?.name || `Machine ${id}`}</h2>
            <span className={`w-3 h-3 rounded-full ${data?.isOnline ? 'bg-summit-green animate-pulse' : 'bg-gray-300'}`} />
          </div>

          {/* Map */}
          <div className="mb-6">
            <MiniMap lat={location?.lat} lng={location?.lng} height={300} interactive />
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
            <div className="bg-white rounded-xl p-5 shadow-card flex items-center gap-4">
              <BatteryRing percentage={battery} size={64} />
              <div>
                <p className="text-xs text-text-secondary">Battery</p>
                <p className="text-lg font-bold text-text-primary">{battery}%</p>
              </div>
            </div>
            {metrics.map((m) => (
              <div key={m.label} className="bg-white rounded-xl p-5 shadow-card">
                <p className="text-xs text-text-secondary mb-1">{m.label}</p>
                <p className="text-lg font-bold text-text-primary">{m.value}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Create WashHistoryRow**

Create `src/components/portal/WashHistoryRow.jsx`:

```jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MiniMap from './MiniMap';

function parseLocation(str) {
  if (!str || !str.includes(',')) return null;
  const [lat, lng] = str.split(',').map(Number);
  return isNaN(lat) || isNaN(lng) ? null : { lat, lng };
}

export default function WashHistoryRow({ job }) {
  const [expanded, setExpanded] = useState(false);
  const location = parseLocation(job?.location);

  return (
    <div className="bg-white rounded-lg shadow-card overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-neutral-100/50 transition-colors"
      >
        <div className="flex items-center gap-6 text-sm">
          <span className="text-text-primary font-medium w-32">{job?.date || '—'}</span>
          <span className="text-text-secondary w-36">{job?.machineName || '—'}</span>
          <span className="text-text-secondary w-20">{job?.duration || '—'}</span>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <span className="text-text-secondary">{job?.waterUsed ? `${job.waterUsed}L` : '—'}</span>
          <span className="text-summit-green font-medium">{job?.co2Saved ? `${job.co2Saved}kg CO₂` : '—'}</span>
          <svg
            className={`w-4 h-4 text-text-secondary transition-transform ${expanded ? 'rotate-180' : ''}`}
            viewBox="0 0 20 20" fill="currentColor"
          >
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-neutral-200"
          >
            <div className="p-4">
              <MiniMap lat={location?.lat} lng={location?.lng} height={200} interactive />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
```

- [ ] **Step 3: Create WashHistoryPage**

Create `src/components/portal/WashHistoryPage.jsx`:

```jsx
import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import backgroundJobTracker from '../../services/backgroundJobTracker';
import WashHistoryRow from './WashHistoryRow';
import Skeleton from '../common/Skeleton';

export default function WashHistoryPage() {
  const { user } = useAuth();
  const [machineFilter, setMachineFilter] = useState('all');

  const allJobs = backgroundJobTracker.getJobHistory(user?.email) || [];
  const jobs = machineFilter === 'all'
    ? allJobs
    : allJobs.filter((j) => j.machineId === machineFilter);

  const machineNames = [...new Set(allJobs.map((j) => j.machineId))];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-text-primary">Wash History</h2>
        <div className="flex items-center gap-3">
          <select
            value={machineFilter}
            onChange={(e) => setMachineFilter(e.target.value)}
            className="text-sm bg-white border border-neutral-200 rounded-lg px-3 py-2 text-text-primary"
          >
            <option value="all">All Machines</option>
            {machineNames.map((id) => (
              <option key={id} value={id}>{id}</option>
            ))}
          </select>
          <button
            disabled
            className="text-sm bg-neutral-200 text-text-secondary px-4 py-2 rounded-lg cursor-not-allowed"
            title="Coming Soon"
          >
            Export
          </button>
        </div>
      </div>

      {/* Column headers */}
      <div className="hidden sm:flex items-center gap-6 px-4 py-2 text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
        <span className="w-32">Date</span>
        <span className="w-36">Machine</span>
        <span className="w-20">Duration</span>
        <span className="flex-1" />
        <span>Water</span>
        <span className="ml-6">CO₂ Saved</span>
        <span className="w-4" />
      </div>

      {jobs.length === 0 ? (
        <div className="bg-white rounded-xl p-12 shadow-card text-center">
          <p className="text-text-secondary">No wash jobs recorded yet. Data will appear here after your first machine run.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {jobs.map((job, i) => (
            <WashHistoryRow key={i} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 4: Create EnvironmentalImpactPage**

Create `src/components/portal/EnvironmentalImpactPage.jsx`:

```jsx
import { useAuth } from '../../hooks/useAuth';
import { useBlynkData } from '../../hooks/useBlynkData';
import CountUp from '../common/CountUp';
import AnimatedSection from '../common/AnimatedSection';
import Skeleton from '../common/Skeleton';
import StaleBanner from '../common/StaleBanner';

// Note: swimming pools uses totalWater, not co2. Pass both values to calc.
const comparisons = [
  { calc: ({ co2 }) => (co2 / 4600).toFixed(1), label: 'Cars off the road', icon: '🚗' },
  { calc: ({ co2 }) => Math.round(co2 / 21.77), label: 'Trees planted equivalent', icon: '🌳' },
  { calc: ({ water }) => (water / 2_500_000).toFixed(2), label: 'Olympic pools of water saved', icon: '🏊' },
  { calc: ({ co2 }) => Math.round(co2 / 0.249), label: 'Km of driving avoided', icon: '🛣️' },
];

export default function EnvironmentalImpactPage() {
  const { user } = useAuth();
  const { data, isLoading, isStale } = useBlynkData(user?.email);

  const machines = Array.isArray(data) ? data : [];
  const totalCO2 = machines.reduce((sum, m) => sum + (parseFloat(m?.co2Saved) || 0), 0);
  const totalWater = machines.reduce((sum, m) => sum + (parseFloat(m?.waterVolume) || 0), 0);

  return (
    <div>
      <StaleBanner show={isStale} />
      <h2 className="text-2xl font-bold text-text-primary mb-8">Environmental Impact</h2>

      {/* Hero numbers */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
          <AnimatedSection className="bg-summit-green/10 rounded-2xl p-8 text-center">
            <div className="text-4xl font-extrabold text-summit-green">
              <CountUp target={Math.round(totalCO2)} suffix=" kg" />
            </div>
            <p className="text-text-secondary mt-2">Total CO₂ Avoided</p>
          </AnimatedSection>
          <AnimatedSection delay={0.1} className="bg-summit-blue/10 rounded-2xl p-8 text-center">
            <div className="text-4xl font-extrabold text-summit-blue">
              <CountUp target={Math.round(totalWater)} suffix=" L" />
            </div>
            <p className="text-text-secondary mt-2">Total Water Saved</p>
          </AnimatedSection>
        </div>
      )}

      {/* Comparison cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {comparisons.map((comp, i) => {
          const value = parseFloat(comp.calc({ co2: totalCO2, water: totalWater }));
          return (
            <AnimatedSection key={comp.label} delay={i * 0.1} className="bg-white rounded-xl p-6 shadow-card text-center">
              <span className="text-3xl">{comp.icon}</span>
              <div className="text-2xl font-bold text-text-primary mt-2">
                {isLoading ? <Skeleton className="h-8 w-16 mx-auto" /> : <CountUp target={Math.round(value)} />}
              </div>
              <p className="text-sm text-text-secondary mt-1">{comp.label}</p>
            </AnimatedSection>
          );
        })}
      </div>

      {/* Per-machine breakdown */}
      <h3 className="text-lg font-semibold text-text-primary mb-4">Per Machine Breakdown</h3>
      {isLoading ? (
        <Skeleton className="h-48" />
      ) : (
        <div className="space-y-3">
          {machines
            .sort((a, b) => (parseFloat(b?.co2Saved) || 0) - (parseFloat(a?.co2Saved) || 0))
            .map((machine) => {
              const co2 = parseFloat(machine?.co2Saved) || 0;
              const pct = totalCO2 > 0 ? (co2 / totalCO2) * 100 : 0;
              return (
                <div key={machine?.id} className="bg-white rounded-lg p-4 shadow-card">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-text-primary">{machine?.name}</span>
                    <span className="text-sm text-summit-green font-medium">{co2.toFixed(1)} kg</span>
                  </div>
                  <div className="h-2 bg-neutral-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-summit-green rounded-full transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add src/components/portal/MachineDetail.jsx src/components/portal/WashHistoryRow.jsx src/components/portal/WashHistoryPage.jsx src/components/portal/EnvironmentalImpactPage.jsx
git commit -m "feat: add MachineDetail, WashHistory, Environmental portal pages"
```

---

## Task 16: Wire Up All Portal Routes

**Files:**
- Modify: `src/App.jsx`

- [ ] **Step 1: Update App.jsx with all routes**

Update `src/App.jsx`:

```jsx
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import Homepage from './components/homepage/Homepage';
import Login from './components/portal/Login';
import PortalLayout from './components/layout/PortalLayout';
import Dashboard from './components/portal/Dashboard';
import MachinesPage from './components/portal/MachinesPage';
import MachineDetail from './components/portal/MachineDetail';
import WashHistoryPage from './components/portal/WashHistoryPage';
import EnvironmentalImpactPage from './components/portal/EnvironmentalImpactPage';
import NotFound from './components/portal/NotFound';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      {/* key={location.pathname} ensures AnimatePresence detects route changes */}
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Homepage />} />
        <Route path="/client-portal" element={<Login />} />
        <Route element={<PortalLayout />}>
          <Route path="/client-portal/dashboard" element={<Dashboard />} />
          <Route path="/client-portal/machines" element={<MachinesPage />} />
          <Route path="/client-portal/machines/:id" element={<MachineDetail />} />
          <Route path="/client-portal/wash-history" element={<WashHistoryPage />} />
          <Route path="/client-portal/environmental" element={<EnvironmentalImpactPage />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
```

- [ ] **Step 2: Verify all routes work**

```bash
npm run dev
```

Test navigation:
- `/` → Homepage with all sections
- `/client-portal` → Login page
- Login with valid credentials → redirects to `/client-portal/dashboard`
- Sidebar nav works between Dashboard, Machines, Wash History, Environmental
- `/client-portal/machines/:id` → Machine detail
- `/anything-else` → 404 page
- Refresh on portal page → stays logged in (sessionStorage)

- [ ] **Step 3: Commit**

```bash
git add src/App.jsx
git commit -m "feat: wire up all portal routes with auth guard

Routes: /, /client-portal, /client-portal/dashboard, /client-portal/machines,
/client-portal/machines/:id, /client-portal/wash-history, /client-portal/environmental.
Unauthenticated users redirected to login. 404 catch-all."
```

---

## Task 17: Cleanup + Polish

**Files:**
- Remove: `src-old/` (backup directory)
- Remove: `public/` (old CRA public dir — assets moved to root)
- Move: `public/favicon.ico` → root or `public/` (Vite serves from public/)

- [ ] **Step 1: Move needed public assets**

```bash
mkdir -p public
cp src-old/../public/favicon.ico public/
cp src-old/../public/summit-logo.svg public/
# Create placeholder video poster
touch public/hero-poster.jpg
touch public/hero.mp4
```

- [ ] **Step 2: Remove old source**

```bash
rm -rf src-old
```

- [ ] **Step 3: Run build to check for errors**

```bash
npm run build
```

Expected: Build succeeds with no errors. Fix any import issues found.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "chore: cleanup old CRA files and finalize project structure

Remove src-old backup. Move public assets for Vite.
Verify clean production build."
```

---

## Task 18: Responsive + Accessibility Pass

**Files:**
- Modify: Multiple components for responsive fixes and a11y

- [ ] **Step 1: Audit responsive behavior**

Check each page at 3 breakpoints (mobile 375px, tablet 768px, desktop 1280px):
- Homepage: hero text sizing, section stacking, nav hamburger
- Portal: sidebar collapse, card grid columns, table scrolling

Fix any overflow, text clipping, or layout break issues found.

- [ ] **Step 2: Add accessibility attributes**

Scan all components for:
- `aria-label` on icon-only buttons (hamburger, close, battery ring SVGs)
- `alt` text on all `<img>` tags
- `role="navigation"` on nav elements
- `aria-live="polite"` is already on CountUp
- `focus-visible:ring-2` on all interactive elements (Button already has this)

- [ ] **Step 3: Add reduced motion support**

Verify `useReducedMotion` is used in:
- `ParallaxLayer.jsx` — ✅ already done
- `Marquee.jsx` — ✅ already done
- `AnimatedSection.jsx` — add reduced motion check:

```jsx
import { motion, useReducedMotion } from 'framer-motion';
// ... in component:
const prefersReduced = useReducedMotion();
// Set duration to 0 if reduced motion preferred
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "fix: responsive layout fixes and accessibility improvements

Add aria labels, alt text, focus indicators.
Respect prefers-reduced-motion across all animated components."
```

---

## Summary

| Task | What | Estimated |
|------|------|-----------|
| 1 | Scaffold Vite + Tailwind + deps | 10 min |
| 2 | Common components (AnimatedSection, CountUp, Button, Card, Skeleton) | 10 min |
| 3 | Common components (Parallax, Marquee, Toast, StaleBanner) | 5 min |
| 4 | Layout (Navbar, Footer) | 10 min |
| 5 | Homepage Hero | 5 min |
| 6 | Homepage HowItWorks | 5 min |
| 7 | Homepage remaining sections | 10 min |
| 8 | Assemble Homepage + routing | 5 min |
| 9 | Auth system | 5 min |
| 10 | Migrate services | 3 min |
| 11 | useBlynkData hook | 5 min |
| 12 | Portal layout (Login, Sidebar, TopBar) | 10 min |
| 13 | Dashboard page | 10 min |
| 14 | Machines page | 10 min |
| 15 | MachineDetail, WashHistory, Environmental pages | 10 min |
| 16 | Wire all routes | 5 min |
| 17 | Cleanup | 5 min |
| 18 | Responsive + a11y pass | 10 min |
