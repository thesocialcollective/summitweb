import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import { LOGO_URL } from '../../config/appConfig';

const icons = {
  dashboard: <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />,
  machines: <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.2 2.2M16.9 16.9l2.2 2.2M4.9 19.1l2.2-2.2M16.9 7.1l2.2-2.2M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />,
  history: <path d="M3 12a9 9 0 1 0 9-9M3 3v6h6M12 7v5l3 3" />,
  environmental: <path d="M12 22c-4-4-8-7.6-8-12a8 8 0 0 1 16 0c0 4.4-4 8-8 12zM12 22V10" />,
};

const navItems = [
  { label: 'Dashboard', path: '/client-portal/dashboard', icon: 'dashboard' },
  { label: 'Machines', path: '/client-portal/machines', icon: 'machines' },
  { label: 'Wash History', path: '/client-portal/wash-history', icon: 'history' },
  { label: 'Environmental', path: '/client-portal/environmental', icon: 'environmental' },
];

export default function Sidebar({ mobileOpen, onClose }) {
  const { user, logout } = useAuth();

  const content = (
    <div className="flex flex-col h-full w-[260px] bg-[#0a0a0a] border-r border-white/[0.06]">
      {/* Logo */}
      <Link to="/" className="flex items-center h-[72px] px-6 border-b border-white/[0.06]">
        <img
          src={LOGO_URL}
          alt="Summit BWT"
          width="74"
          height="24"
          className="h-[24px] w-auto brightness-0 invert opacity-90"
        />
      </Link>

      {/* Nav */}
      <nav role="navigation" aria-label="Portal navigation" className="flex-1 p-4">
        <p className="text-white/15 text-[10px] font-light uppercase tracking-[0.3em] px-4 pt-2 pb-4">Client Portal</p>
        <div className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-lg text-[13px] font-light transition-all duration-200 border ${
                  isActive
                    ? 'bg-white/[0.04] border-white/[0.08] text-white'
                    : 'border-transparent text-white/35 hover:text-white/70 hover:bg-white/[0.02]'
                }`
              }
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                {icons[item.icon]}
              </svg>
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* User + logout */}
      <div className="p-6 border-t border-white/[0.06]">
        <p className="text-white text-[13px] font-light mb-0.5">{user?.clientName}</p>
        <p className="text-white/30 text-[12px] font-extralight mb-4">{user?.email}</p>
        <button
          onClick={logout}
          className="text-[12px] font-light text-white/35 hover:text-white transition-colors"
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
              className="fixed inset-0 z-[900] bg-black/70 lg:hidden"
              onClick={onClose}
            />
            <motion.div
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-[1000] lg:hidden"
            >
              {content}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
