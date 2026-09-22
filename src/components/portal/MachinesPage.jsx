import { useAuth } from '../../hooks/useAuth';
import { useBlynkData } from '../../hooks/useBlynkData';
import MachineCard from './MachineCard';
import Skeleton from '../common/Skeleton';
import StaleBanner from '../common/StaleBanner';
import { ANIMATION_STAGGER } from '../../config/appConfig';

export default function MachinesPage() {
  const { user } = useAuth();
  const { data, isLoading, isStale } = useBlynkData(user?.email);

  const machines = Array.isArray(data) ? data : [];

  return (
    <div>
      <StaleBanner show={isStale} />

      <p className="text-white/15 text-[10px] font-light uppercase tracking-[0.3em] mb-1.5">Fleet</p>
      <h2 className="text-xl md:text-2xl font-extralight text-white tracking-[-0.02em] mb-8">Machines</h2>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white/[0.02] border border-white/[0.05] rounded-lg p-5">
              <Skeleton className="h-[120px] w-full mb-4" />
              <Skeleton className="h-5 w-40 mb-2" />
              <Skeleton className="h-4 w-24 mb-4" />
              <Skeleton className="h-14 w-full" />
            </div>
          ))}
        </div>
      ) : machines.length === 0 ? (
        <div className="bg-white/[0.015] border border-white/[0.05] rounded-lg p-12 text-center">
          <p className="text-white/30 text-[13px] font-light">No machines configured for your account. Contact Summit for setup.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-4">
          {machines.map((machine, i) => (
            <MachineCard
              key={machine?.id || i}
              machine={machine}
              delay={i * ANIMATION_STAGGER}
            />
          ))}
        </div>
      )}
    </div>
  );
}
