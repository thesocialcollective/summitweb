import Skeleton from '../common/Skeleton';

export default function ActivityFeed({ jobs = [], loading = false }) {
  if (loading) {
    return (
      <div className="space-y-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white/[0.02] border border-white/[0.05] rounded-lg p-4 flex gap-4">
            <Skeleton className="h-10 w-10" circle />
            <div className="flex-1">
              <Skeleton className="h-4 w-40 mb-2" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!jobs.length) {
    return (
      <div className="bg-white/[0.015] border border-white/[0.05] rounded-lg p-10 text-center">
        <p className="text-white/30 text-[13px] font-light">No wash jobs recorded yet. Data will appear here after your first machine run.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {jobs.slice(0, 5).map((job, i) => (
        <div key={i} className="bg-white/[0.02] border border-white/[0.05] rounded-lg p-4 flex items-center justify-between hover:bg-white/[0.03] transition-colors">
          <div>
            <p className="text-[13px] font-light text-white">{job.machineName || 'Machine'}</p>
            <p className="text-[12px] font-extralight text-white/30">{job.site || job.location || 'Unknown location'}</p>
          </div>
          <div className="text-right">
            <p className="text-[13px] font-light text-white/60">{job.duration || '—'}</p>
            <p className="text-[12px] font-extralight text-white/30">{job.timestamp ? new Date(job.timestamp).toLocaleDateString() : '—'}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
