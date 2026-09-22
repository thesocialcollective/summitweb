import { motion } from 'framer-motion';

export default function BatteryRing({ percentage = 0, size = 64 }) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  // Monochrome — dim the ring as charge drops
  const opacity = percentage > 60 ? 0.9 : percentage > 20 ? 0.6 : 0.35;

  return (
    <div className="relative" role="img" aria-label={`Battery at ${percentage} percent`} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`rgba(255,255,255,${opacity})`}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[11px] font-light text-white">
        {percentage}%
      </span>
    </div>
  );
}
