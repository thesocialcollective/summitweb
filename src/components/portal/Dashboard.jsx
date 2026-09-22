import { useAuth } from '../../hooks/useAuth';
import { useBlynkData } from '../../hooks/useBlynkData';
import backgroundJobTracker from '../../services/backgroundJobTracker';
import KpiCard from './KpiCard';
import EnvironmentalPanel from './EnvironmentalPanel';
import ActivityFeed from './ActivityFeed';
import StaleBanner from '../common/StaleBanner';
import { ANIMATION_STAGGER } from '../../config/appConfig';

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function Dashboard() {
  const { user } = useAuth();
  const { data, isLoading, isStale } = useBlynkData(user?.email);

  // Get recent wash jobs from backgroundJobTracker
  const recentJobs = (backgroundJobTracker.getJobHistory(user?.email) || []).slice(0, 5);

  // Aggregate data from all machines
  const machines = data || [];
  const onlineCount = Array.isArray(machines) ? machines.filter((m) => m?.isOnline).length : 0;
  const totalRuntime = Array.isArray(machines) ? machines.reduce((sum, m) => sum + (parseFloat(m?.blastingHours) || 0), 0) : 0;
  const totalWater = Array.isArray(machines) ? machines.reduce((sum, m) => sum + (parseFloat(m?.waterVolume) || 0), 0) : 0;
  const totalCO2 = Array.isArray(machines) ? machines.reduce((sum, m) => sum + (parseFloat(m?.co2Saved) || 0), 0) : 0;

  return (
    <div>
      <StaleBanner show={isStale} />

      <h2 className="text-xl md:text-2xl font-extralight text-white tracking-[-0.02em] mb-1">
        {getGreeting()}, {user?.clientName}
      </h2>
      <p className="text-white/30 text-[13px] font-extralight mb-10">
        {new Date().toLocaleDateString('en-NZ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
      </p>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-10">
        <KpiCard label="Machines Online" value={onlineCount} loading={isLoading} delay={0} />
        <KpiCard label="Runtime Hours" value={Math.round(totalRuntime)} suffix="h" loading={isLoading} delay={ANIMATION_STAGGER} />
        <KpiCard label="Water Saved" value={Math.round(totalWater)} suffix="L" loading={isLoading} delay={ANIMATION_STAGGER * 2} />
        <KpiCard label="CO₂ Avoided" value={Math.round(totalCO2)} suffix="kg" loading={isLoading} delay={ANIMATION_STAGGER * 3} />
      </div>

      {/* Environmental */}
      <div className="mb-10">
        <EnvironmentalPanel co2Saved={totalCO2} loading={isLoading} />
      </div>

      {/* Recent Activity — wired to backgroundJobTracker */}
      <div>
        <p className="text-white/15 text-[10px] font-light uppercase tracking-[0.3em] mb-5">Recent Activity</p>
        <ActivityFeed jobs={recentJobs} loading={isLoading} />
      </div>
    </div>
  );
}
