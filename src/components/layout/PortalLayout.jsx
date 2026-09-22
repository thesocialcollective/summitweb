import { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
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
    <div className="min-h-screen bg-[#0a0a0a] flex">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar title={title} onMenuToggle={() => setMobileOpen(!mobileOpen)} />
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
