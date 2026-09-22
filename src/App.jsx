import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import Homepage from './components/homepage/Homepage';

// The homepage is the landing route, so it stays in the main bundle — lazily
// loading it would only add a request to the critical path. Everything else is
// split out, which keeps the portal (Leaflet, live device polling, charts) and
// the secondary marketing pages off the first paint for the average visitor.
const DiscoverPage = lazy(() => import('./components/pages/DiscoverPage'));
const MachinesPage2 = lazy(() => import('./components/pages/MachinesPage2'));
const HistoryPage = lazy(() => import('./components/pages/HistoryPage'));
const ContactPage = lazy(() => import('./components/pages/ContactPage'));
const Login = lazy(() => import('./components/portal/Login'));
const PortalLayout = lazy(() => import('./components/layout/PortalLayout'));
const Dashboard = lazy(() => import('./components/portal/Dashboard'));
const MachinesPage = lazy(() => import('./components/portal/MachinesPage'));
const MachineDetail = lazy(() => import('./components/portal/MachineDetail'));
const WashHistoryPage = lazy(() => import('./components/portal/WashHistoryPage'));
const EnvironmentalImpactPage = lazy(() => import('./components/portal/EnvironmentalImpactPage'));
const NotFound = lazy(() => import('./components/portal/NotFound'));

// A client-side route change leaves the window where the previous page was
// scrolled to, so following a footer link would drop you into the middle of the
// next page. Reset to the top on every navigation, except when the URL carries
// a hash (that anchor is the intended destination).
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  // Keep one stable key for all authenticated portal pages so navigating
  // between portal tabs swaps the Outlet content without tearing down and
  // re-animating the whole PortalLayout (sidebar, topbar, Leaflet map).
  const animationKey = location.pathname.startsWith('/client-portal/')
    ? 'portal'
    : location.pathname;

  return (
    <AnimatePresence mode="wait">
      {/* The page background, so a chunk still in flight shows the site's dark
          canvas rather than a white flash. */}
      <Suspense fallback={<div className="min-h-screen bg-[#0a0a0a]" />}>
        <Routes location={location} key={animationKey}>
          <Route path="/" element={<Homepage />} />
          <Route path="/discover" element={<DiscoverPage />} />
          <Route path="/machines" element={<MachinesPage2 />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/contact" element={<ContactPage />} />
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
      </Suspense>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AnimatedRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
