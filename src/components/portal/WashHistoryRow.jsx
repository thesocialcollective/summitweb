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
    <div className="bg-white/[0.02] border border-white/[0.05] rounded-lg overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-6 text-[13px] font-light">
          <span className="text-white w-32">{job?.date || '—'}</span>
          <span className="text-white/40 w-36">{job?.machineName || '—'}</span>
          <span className="text-white/40 w-20">{job?.duration || '—'}</span>
        </div>
        <div className="flex items-center gap-6 text-[13px] font-light">
          <span className="text-white/40">{job?.waterUsed ? `${job.waterUsed}L` : '—'}</span>
          <span className="text-white/70">{job?.co2Saved ? `${job.co2Saved}kg CO₂` : '—'}</span>
          <svg
            className={`w-3.5 h-3.5 text-white/30 transition-transform ${expanded ? 'rotate-180' : ''}`}
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-white/[0.05]"
          >
            <div className="p-4">
              {job?.site && (
                <p className="text-[12px] font-light text-white/40 mb-3">{job.site}</p>
              )}
              <div className="rounded-lg overflow-hidden border border-white/[0.06]">
                <MiniMap lat={location?.lat} lng={location?.lng} height={200} interactive />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
