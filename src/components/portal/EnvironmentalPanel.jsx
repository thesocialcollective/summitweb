import AnimatedSection from '../common/AnimatedSection';
import CountUp from '../common/CountUp';
import Skeleton from '../common/Skeleton';

const comparisons = [
  { calc: (co2) => (co2 / 4600).toFixed(1), label: 'Cars off the road' },
  { calc: (co2) => Math.round(co2 / 21.77), label: 'Trees equivalent' },
  { calc: (co2) => (co2 / 0.249).toFixed(0), label: 'km of driving avoided' },
];

export default function EnvironmentalPanel({ co2Saved = 0, loading = false }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white/[0.02] border border-white/[0.05] rounded-lg p-6">
            <Skeleton className="h-8 w-16 mb-3" />
            <Skeleton className="h-3 w-32" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <AnimatedSection>
      <p className="text-white/15 text-[10px] font-light uppercase tracking-[0.3em] mb-5">Environmental Impact</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
        {comparisons.map((comp) => {
          const value = parseFloat(comp.calc(co2Saved));
          return (
            <div key={comp.label} className="bg-white/[0.02] border border-white/[0.05] rounded-lg p-6 hover:bg-white/[0.03] transition-colors duration-300">
              <div className="text-2xl font-extralight text-white tracking-[-0.02em]">
                <CountUp target={Math.round(value)} />
              </div>
              <p className="text-[13px] font-light text-white/35 mt-2">{comp.label}</p>
            </div>
          );
        })}
      </div>
    </AnimatedSection>
  );
}
