import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useBlynkData } from '../../hooks/useBlynkData';
import BatteryRing from './BatteryRing';
import MiniMap from './MiniMap';
import Skeleton from '../common/Skeleton';
import StaleBanner from '../common/StaleBanner';

function parseLocation(str) {
  if (!str || !str.includes(',')) return null;
  const [lat, lng] = str.split(',').map(Number);
  return isNaN(lat) || isNaN(lng) ? null : { lat, lng };
}

export default function MachineDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data, isLoading, isStale } = useBlynkData(user?.email, { machineId: id });

  if (!isLoading && !data) {
    navigate('/client-portal/machines', { replace: true });
    return null;
  }

  const location = parseLocation(data?.gps);
  const battery = parseFloat(data?.battery) || 0;

  const metrics = [
    { label: 'Runtime Hours', value: `${parseFloat(data?.blastingHours || 0).toFixed(1)}h` },
    { label: 'Water Used', value: `${Math.round(parseFloat(data?.waterVolume || 0))}L` },
    { label: 'CO₂ Saved', value: `${parseFloat(data?.co2Saved || 0).toFixed(1)}kg` },
    { label: 'Energy', value: `${parseFloat(data?.totalKwh || 0).toFixed(1)}kWh` },
  ];

  return (
    <div>
      <StaleBanner show={isStale} />

      <button
        onClick={() => navigate('/client-portal/machines')}
        className="text-[13px] font-light text-white/35 hover:text-white mb-8 flex items-center gap-2 transition-colors"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
        Back to Machines
      </button>

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-8 w-60 mb-4" />
          <Skeleton className="h-[300px] w-full" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-24" />)}
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-xl md:text-2xl font-extralight text-white tracking-[-0.02em]">{data?.name || `Machine ${id}`}</h2>
            <div className="flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full ${data?.isOnline ? 'bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.7)] animate-pulse' : 'bg-white/15'}`} />
              <span className="text-[11px] font-extralight text-white/35">{data?.isOnline ? 'Online' : 'Offline'}</span>
            </div>
          </div>

          {/* Map */}
          <div className="mb-6 rounded-lg overflow-hidden border border-white/[0.06]">
            <MiniMap lat={location?.lat} lng={location?.lng} height={300} interactive />
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4 mb-6">
            <div className="bg-white/[0.02] border border-white/[0.05] rounded-lg p-5 flex items-center gap-4">
              <BatteryRing percentage={battery} size={56} />
              <div>
                <p className="text-white/25 text-[11px] font-extralight uppercase tracking-wider">Battery</p>
                <p className="text-lg font-extralight text-white mt-0.5">{battery}%</p>
              </div>
            </div>
            {metrics.map((m) => (
              <div key={m.label} className="bg-white/[0.02] border border-white/[0.05] rounded-lg p-5 hover:bg-white/[0.03] transition-colors">
                <p className="text-white/25 text-[11px] font-extralight uppercase tracking-wider mb-2">{m.label}</p>
                <p className="text-lg font-extralight text-white">{m.value}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
