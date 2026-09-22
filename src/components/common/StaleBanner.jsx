import { motion } from 'framer-motion';

export default function StaleBanner({ show }) {
  if (!show) return null;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      className="bg-white/[0.03] border border-white/[0.08] text-white/50 px-4 py-3 rounded-lg text-[13px] font-light mb-4"
    >
      Unable to fetch live data. Showing last known values.
    </motion.div>
  );
}
