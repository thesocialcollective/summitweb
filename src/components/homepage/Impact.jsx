import { motion } from 'framer-motion';
import AnimatedSection from '../common/AnimatedSection';
import CountUp from '../common/CountUp';
import { ANIMATION_STAGGER, EASE_SMOOTH } from '../../config/appConfig';

// The strongest figures from across the site — approved copy + spec sheets.
const stats = [
  { value: 40, suffix: '', label: 'Years of JT Group\nbuilding maintenance experience' },
  { display: '6–8', label: 'Abseilers replaced by one\nmachine in a single day' },
  { display: 'Zero', label: 'On-site emissions from\nthe pressure washer' },
  { value: 3000, suffix: '', label: 'PSI maximum\nwater pressure' },
  { display: '24kWh', label: 'Battery — up to\na full day of run time' },
  { display: '13.75kg', label: 'Max CO₂ saved per hour —\nabout 70 km of driving' },
];

const compareRows = [
  { label: 'Conventional building wash', pct: 100, tone: 'bg-white/20' },
  { label: 'Summit — up to 85% less', pct: 15, tone: 'bg-white' },
];

export default function Impact() {
  return (
    <section
      className="relative"
      style={{ background: 'linear-gradient(180deg, #050505, #0a0a0a)' }}
    >
      <div className="px-6 md:px-10 pt-12 md:pt-14 pb-24 md:pb-28 border-b border-white/[0.05]">
        <div className="max-w-[1200px] mx-auto">
          {/* Featured water-savings comparison — data viz */}
          <AnimatedSection>
            <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-10 lg:gap-20 items-center p-7 md:p-10 bg-white/[0.02] border border-white/[0.05] rounded-xl">
              <div>
                <div className="text-[clamp(3.4rem,8vw,6rem)] font-extralight text-white tracking-[-0.05em] leading-none">
                  <CountUp target={85} suffix="%" />
                </div>
                <p className="text-white/50 text-[13px] font-light mt-3 whitespace-pre-line">
                  {'less water than conventional\nbuilding wash methods'}
                </p>
              </div>
              <div className="w-full max-w-[620px] space-y-6">
                {compareRows.map((r) => (
                  <div key={r.label}>
                    <span className="text-white/60 text-[13px] font-light block mb-2">{r.label}</span>
                    <div className="h-3 rounded-full bg-white/[0.06] overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${r.tone}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${r.pct}%` }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 1.1, ease: EASE_SMOOTH }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Supporting data grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8 mt-16">
            {stats.map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * ANIMATION_STAGGER * 0.6}>
                <div className="text-[clamp(2.2rem,4.5vw,3.6rem)] font-extralight text-white tracking-[-0.04em] leading-none">
                  {stat.display ? (
                    stat.display
                  ) : (
                    <CountUp target={stat.value} suffix={stat.suffix} />
                  )}
                </div>
                <p className="text-white/45 text-[13px] font-light leading-relaxed mt-4 whitespace-pre-line">
                  {stat.label}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
