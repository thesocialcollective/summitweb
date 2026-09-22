import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE_SMOOTH, LOGO_URL } from '../../config/appConfig';

const menuLinks = [
  { to: '/discover', label: 'Discover' },
  { to: '/machines', label: 'Machines' },
  { to: '/history', label: 'Our Story' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock body scroll when menu open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <nav
        role="navigation"
        aria-label="Main navigation"
        className="absolute top-0 left-0 right-0 z-50 bg-[#0a0a0a]"
      >
        <div className="px-6 md:px-10 h-[72px] flex items-center justify-between">
          {/* Left — Logo */}
          <Link to="/" className="flex items-center">
            <img
              src={LOGO_URL}
              alt="Summit BWT"
              width="86"
              height="28"
              className="h-[28px] w-auto brightness-0 invert opacity-90"
            />
          </Link>

          {/* Center — Menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`absolute left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 text-[12px] font-light tracking-wide transition-all duration-200 ${
              menuOpen ? 'text-white' : 'text-white/50 hover:text-white'
            }`}
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            <div className="relative w-3.5 h-2.5 flex flex-col justify-between">
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
                className="block w-full h-px bg-current origin-center"
              />
              <motion.span
                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.15 }}
                className="block w-full h-px bg-current"
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
                className="block w-full h-px bg-current origin-center"
              />
            </div>
          </button>

          {/* Right */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com/company/summitbwt"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex text-white/40 p-2 rounded-lg hover:text-white/70 transition-all"
              aria-label="LinkedIn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <Link
              to="/client-portal"
              className="text-white/50 text-[12px] font-light px-4 py-1.5 rounded-lg border border-white/10 hover:bg-white/[0.04] hover:text-white/70 transition-all"
            >
              Client Portal
            </Link>
          </div>
        </div>
      </nav>

      {/* Full-screen slide-across menu panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: EASE_SMOOTH }}
            className="fixed inset-0 z-40 bg-[#050505] overflow-y-auto overflow-x-hidden"
          >
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-[30%] right-[10%] w-[400px] h-[400px] rounded-full bg-white/[0.015] blur-[150px]" />
            </div>

            <div className="relative min-h-full flex flex-col justify-center px-10 md:px-20 pt-[88px] pb-10">
              <nav className="space-y-2">
                {menuLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.06, ease: EASE_SMOOTH }}
                  >
                    <Link
                      to={link.to}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center justify-between py-5 border-b border-white/[0.06]"
                    >
                      <span className="text-[clamp(2rem,5vw,4rem)] font-extralight text-white/80 group-hover:text-white tracking-[-0.03em] transition-colors">
                        {link.label}
                      </span>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-white/20 group-hover:text-white/60 group-hover:translate-x-1 transition-all">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
