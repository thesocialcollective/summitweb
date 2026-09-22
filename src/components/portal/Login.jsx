import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import { EASE_SMOOTH, LOGO_URL, SITE_DOMAIN } from '../../config/appConfig';
import Seo from '../common/Seo';
import Photo from '../common/Photo';

const reveal = {
  hidden: { opacity: 0, y: 14 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 + i * 0.08, duration: 0.5, ease: EASE_SMOOTH },
  }),
};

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

    const result = await login(email, password);
    if (result.success) {
      navigate('/client-portal/dashboard');
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] grid grid-cols-1 lg:grid-cols-[1fr_1.2fr]">
      {/* The portal is already disallowed in robots.txt; this keeps the tab
          title and the crawler directive right for anyone who reaches it
          directly, instead of showing the homepage's title and canonical. */}
      <Seo
        title="Client Portal"
        description="Sign in to the Summit BWT client portal."
        noindex
      />
      {/* Left — sign in */}
      <div className="relative flex flex-col justify-between min-h-screen px-8 md:px-14 py-10">
        {/* Logo */}
        <motion.div variants={reveal} initial="hidden" animate="show" custom={0}>
          <Link to="/" className="inline-block">
            <img
              src={LOGO_URL}
              alt="Summit BWT"
              width="80"
              height="26"
              className="h-[26px] w-auto brightness-0 invert opacity-90"
            />
          </Link>
        </motion.div>

        {/* Form — no box, editorial */}
        <div className="w-full max-w-[400px]">
          <motion.div variants={reveal} initial="hidden" animate="show" custom={1}>
            <h1 className="text-[clamp(1.8rem,3vw,2.6rem)] font-extralight text-white tracking-[-0.03em] leading-tight mb-14">
              Welcome back
            </h1>
          </motion.div>

          <form onSubmit={handleSubmit}>
            <motion.div variants={reveal} initial="hidden" animate="show" custom={2} className="mb-10">
              <label className="block text-white/50 text-[10px] font-light uppercase tracking-[0.25em] mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-white/[0.25] py-3 text-white text-[15px] font-light placeholder-white/30 focus:outline-none focus:border-white/70 transition-colors duration-300 rounded-none"
                placeholder="you@company.com"
                required
              />
            </motion.div>

            <motion.div variants={reveal} initial="hidden" animate="show" custom={3} className="mb-12">
              <label className="block text-white/50 text-[10px] font-light uppercase tracking-[0.25em] mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-white/[0.25] py-3 text-white text-[15px] font-light placeholder-white/30 focus:outline-none focus:border-white/70 transition-colors duration-300 rounded-none"
                placeholder="Enter password"
                required
              />
            </motion.div>

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-white/80 text-[13px] font-light -mt-6 mb-8"
              >
                {error}
              </motion.p>
            )}

            <motion.div variants={reveal} initial="hidden" animate="show" custom={4} className="flex items-center gap-6">
              <button
                type="submit"
                disabled={loading}
                className="group inline-flex items-center gap-3 bg-white text-black font-normal pl-7 pr-6 py-3 rounded-lg text-[14px] hover:bg-white/90 transition-colors disabled:opacity-60"
              >
                {loading ? (
                  <span className="inline-block w-5 h-5 border border-black/20 border-t-black rounded-full animate-spin" />
                ) : (
                  <>
                    Sign In
                    <svg
                      width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </>
                )}
              </button>
              <a
                href="mailto:ray@summitbwt.com"
                className="text-white/45 text-[12px] font-light hover:text-white transition-colors"
              >
                Need access?
              </a>
            </motion.div>
          </form>
        </div>

        {/* Bottom */}
        <motion.div variants={reveal} initial="hidden" animate="show" custom={5}>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white/45 text-[12px] font-light hover:text-white transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
              <path d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
            {SITE_DOMAIN}
          </Link>
        </motion.div>
      </div>

      {/* Right — full-bleed photo */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: EASE_SMOOTH }}
        className="relative hidden lg:block"
      >
        <Photo
          src="/media/img/robot-facade-1.webp"
          alt="Summit robotic wash system in operation"
          sizes="(min-width: 1024px) 55vw, 100vw"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Blend into the dark panel */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent" />

        {/* Caption */}
        <div className="absolute bottom-10 right-10 text-right">
          <p className="text-white text-sm font-light">Robotic Wash System</p>
          <p className="text-white/60 text-xs font-extralight mt-0.5">Wellington Airport</p>
        </div>
      </motion.div>
    </div>
  );
}
