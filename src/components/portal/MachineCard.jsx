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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay, duration: 0.4 }}
      className="bg-white/[0.02] border border-white/[0.05] rounded-lg overflow-hidden hover:bg-white/[0.03] hover:border-white/[0.08] transition-all duration-300"
    >
      {/* Map thumbnail */}
      <MiniMap lat={location?.lat} lng={location?.lng} height={120} />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-[14px] font-light text-white">{machine?.name || 'Machine'}</h3>
            <span className="inline-block text-[11px] font-light text-white/35 border border-white/[0.08] px-2 py-0.5 rounded mt-1.5">
              {typeBadge}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`w-1.5 h-1.5 rounded-full ${isOnline ? 'bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.7)] animate-pulse' : 'bg-white/15'}`} />
            <span className="text-[11px] font-extralight text-white/35">{isOnline ? 'Online' : 'Offline'}</span>
          </div>
        </div>

        {/* Battery + Stats */}
        <div className="flex items-center gap-4 mb-5">
          <BatteryRing percentage={battery} size={56} />
          <div className="flex-1 grid grid-cols-2 gap-2">
            <div>
              <p className="text-white/25 text-[11px] font-extralight uppercase tracking-wider">Runtime</p>
              <p className="text-[14px] font-light text-white mt-0.5">{parseFloat(machine?.blastingHours || 0).toFixed(1)}h</p>
            </div>
            <div>
              <p className="text-white/25 text-[11px] font-extralight uppercase tracking-wider">Water</p>
              <p className="text-[14px] font-light text-white mt-0.5">{Math.round(parseFloat(machine?.waterVolume || 0))}L</p>
            </div>
          </div>
        </div>

        <Link
          to={`/client-portal/machines/${machine?.id}`}
          className="block text-center text-[13px] font-light text-white/40 hover:text-white transition-colors py-3 border-t border-white/[0.05] -mx-5 -mb-5 mt-2 px-5"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
}
