import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import backgroundJobTracker from '../../services/backgroundJobTracker';
import WashHistoryRow from './WashHistoryRow';

export default function WashHistoryPage() {
  const { user } = useAuth();
  const [machineFilter, setMachineFilter] = useState('all');
  const allJobs = backgroundJobTracker.getJobHistory(user?.email) || [];
  const jobs = machineFilter === 'all' ? allJobs : allJobs.filter((j) => j.machineId === machineFilter);
  // Unique machines (id + name) present in the history, for the filter dropdown
  const machineOptions = [...new Map(allJobs.map((j) => [j.machineId, j.machineName])).entries()];

  return (
    <div>
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-white/15 text-[10px] font-light uppercase tracking-[0.3em] mb-1.5">Records</p>
          <h2 className="text-xl md:text-2xl font-extralight text-white tracking-[-0.02em]">Wash History</h2>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={machineFilter}
            onChange={(e) => setMachineFilter(e.target.value)}
            className="text-[13px] font-light bg-white/[0.02] border border-white/[0.08] rounded-lg px-3 py-2 text-white/60 focus:outline-none focus:border-white/20 transition-colors [&>option]:bg-[#0a0a0a]"
          >
            <option value="all">All Machines</option>
            {machineOptions.map(([id, name]) => <option key={id} value={id}>{name || id}</option>)}
          </select>
          <button
            disabled
            className="text-[13px] font-light bg-transparent border border-white/[0.06] text-white/20 px-4 py-2 rounded-lg cursor-not-allowed"
            title="Coming Soon"
          >
            Export
          </button>
        </div>
      </div>

      <div className="hidden sm:flex items-center gap-6 px-4 py-2 text-[10px] font-light text-white/20 uppercase tracking-[0.2em] mb-2">
        <span className="w-32">Date</span>
        <span className="w-36">Machine</span>
        <span className="w-20">Duration</span>
        <span className="flex-1" />
        <span>Water</span>
        <span className="ml-6">CO₂ Saved</span>
        <span className="w-4" />
      </div>

      {jobs.length === 0 ? (
        <div className="bg-white/[0.015] border border-white/[0.05] rounded-lg p-12 text-center">
          <p className="text-white/30 text-[13px] font-light">No wash jobs recorded yet. Data will appear here after your first machine run.</p>
        </div>
      ) : (
        <div className="space-y-2">{jobs.map((job, i) => <WashHistoryRow key={i} job={job} />)}</div>
      )}
    </div>
  );
}
