import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useBlynkData } from '../../hooks/useBlynkData';
import CountUp from '../common/CountUp';
import AnimatedSection from '../common/AnimatedSection';
import Skeleton from '../common/Skeleton';
import StaleBanner from '../common/StaleBanner';

const comparisons = [
  { calc: ({ co2 }) => (co2 / 4600).toFixed(1), label: 'Cars off the road' },
  { calc: ({ co2 }) => Math.round(co2 / 21.77), label: 'Trees planted equivalent' },
  { calc: ({ water }) => (water / 2_500_000).toFixed(2), label: 'Olympic pools of water saved' },
  { calc: ({ co2 }) => Math.round(co2 / 0.249), label: 'Km of driving avoided' },
];

export default function EnvironmentalImpactPage() {
  const { user } = useAuth();
  const { data, isLoading, isStale } = useBlynkData(user?.email);
  const machines = Array.isArray(data) ? data : [];
  const totalCO2 = machines.reduce((sum, m) => sum + (parseFloat(m?.co2Saved) || 0), 0);
  const totalWater = machines.reduce((sum, m) => sum + (parseFloat(m?.waterVolume) || 0), 0);

  const [shareState, setShareState] = useState('idle'); // idle | shared | copied | error

  const handleShare = async () => {
    const report = [
      'Summit BWT — Environmental Impact Report',
      user?.clientName ? `Prepared for ${user.clientName}` : null,
      '',
      `Total CO₂ avoided: ${Math.round(totalCO2).toLocaleString()} kg`,
      `Total water saved: ${Math.round(totalWater).toLocaleString()} L`,
      '',
      'Equivalent to:',
      ...comparisons.map((c) => `• ${Math.round(parseFloat(c.calc({ co2: totalCO2, water: totalWater })))} ${c.label.toLowerCase()}`),
      '',
      `Generated ${new Date().toLocaleDateString('en-NZ', { day: 'numeric', month: 'long', year: 'numeric' })}`,
    ].filter((l) => l !== null).join('\n');

    try {
      if (navigator.share) {
        await navigator.share({ title: 'Summit BWT — Environmental Impact', text: report });
        setShareState('shared');
      } else {
        await navigator.clipboard.writeText(report);
        setShareState('copied');
      }
    } catch (err) {
      if (err?.name === 'AbortError') return; // user dismissed the share sheet
      setShareState('error');
    }
    setTimeout(() => setShareState('idle'), 2500);
  };

  const shareLabel = {
    idle: 'Share Report',
    shared: 'Shared',
    copied: 'Copied to clipboard',
    error: "Couldn't share",
  }[shareState];

  return (
    <div>
      <StaleBanner show={isStale} />

      <div className="flex items-start justify-between gap-4 mb-10">
        <div>
          <p className="text-white/15 text-[10px] font-light uppercase tracking-[0.3em] mb-1.5">Sustainability</p>
          <h2 className="text-xl md:text-2xl font-extralight text-white tracking-[-0.02em]">Environmental Impact</h2>
        </div>
        <button
          onClick={handleShare}
          disabled={isLoading}
          className="shrink-0 flex items-center gap-2 text-[13px] font-light bg-white/[0.02] border border-white/[0.08] text-white/60 px-4 py-2 rounded-lg hover:border-white/20 hover:text-white/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          title="Share an environmental impact summary"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
          </svg>
          {shareLabel}
        </button>
      </div>

      {/* Headline totals */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-12">
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-12">
          <AnimatedSection className="bg-white/[0.02] border border-white/[0.05] rounded-lg p-8">
            <p className="text-white/15 text-[10px] font-light uppercase tracking-[0.3em] mb-4">Total CO₂ Avoided</p>
            <div className="text-[2.6rem] font-extralight text-white leading-none tracking-[-0.02em]">
              <CountUp target={Math.round(totalCO2)} suffix=" kg" />
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1} className="bg-white/[0.02] border border-white/[0.05] rounded-lg p-8">
            <p className="text-white/15 text-[10px] font-light uppercase tracking-[0.3em] mb-4">Total Water Saved</p>
            <div className="text-[2.6rem] font-extralight text-white leading-none tracking-[-0.02em]">
              <CountUp target={Math.round(totalWater)} suffix=" L" />
            </div>
          </AnimatedSection>
        </div>
      )}

      {/* Comparisons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-12">
        {comparisons.map((comp, i) => {
          const value = parseFloat(comp.calc({ co2: totalCO2, water: totalWater }));
          return (
            <AnimatedSection key={comp.label} delay={i * 0.08} className="bg-white/[0.02] border border-white/[0.05] rounded-lg p-6 hover:bg-white/[0.03] transition-colors">
              <div className="text-2xl font-extralight text-white tracking-[-0.02em]">
                {isLoading ? <Skeleton className="h-8 w-16" /> : <CountUp target={Math.round(value)} />}
              </div>
              <p className="text-[13px] font-light text-white/35 mt-2">{comp.label}</p>
            </AnimatedSection>
          );
        })}
      </div>

      {/* Per machine breakdown */}
      <p className="text-white/15 text-[10px] font-light uppercase tracking-[0.3em] mb-5">Per Machine Breakdown</p>
      {isLoading ? (
        <Skeleton className="h-48" />
      ) : (
        <div className="space-y-2">
          {machines.sort((a, b) => (parseFloat(b?.co2Saved) || 0) - (parseFloat(a?.co2Saved) || 0)).map((machine) => {
            const co2 = parseFloat(machine?.co2Saved) || 0;
            const pct = totalCO2 > 0 ? (co2 / totalCO2) * 100 : 0;
            return (
              <div key={machine?.id} className="bg-white/[0.02] border border-white/[0.05] rounded-lg p-4">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[13px] font-light text-white">{machine?.name}</span>
                  <span className="text-[13px] font-light text-white/50">{co2.toFixed(1)} kg</span>
                </div>
                <div className="h-px bg-white/[0.06] rounded-full overflow-hidden">
                  <div className="h-full bg-white/60 rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
