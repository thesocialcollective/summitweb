import { motion } from 'framer-motion';
import CountUp from '../common/CountUp';
import Skeleton from '../common/Skeleton';

export default function KpiCard({ label, value, suffix = '', loading = false, delay = 0 }) {
  if (loading) {
    return (
      <div className="bg-white/[0.02] border border-white/[0.05] rounded-lg p-6">
        <Skeleton className="h-3 w-20 mb-5" />
        <Skeleton className="h-9 w-32 mb-2" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="bg-white/[0.02] border border-white/[0.05] rounded-lg p-6 hover:bg-white/[0.03] transition-colors duration-300"
    >
      <p className="text-white/15 text-[10px] font-light uppercase tracking-[0.3em] mb-4">{label}</p>
      <div className="text-[2.2rem] font-extralight text-white leading-none tracking-[-0.02em]">
        <CountUp target={value} suffix={suffix} />
      </div>
    </motion.div>
  );
}
