import { Link } from 'react-router-dom';
import AnimatedSection from '../common/AnimatedSection';
import { ANIMATION_STAGGER } from '../../config/appConfig';
import Photo from '../common/Photo';

const machines = [
  {
    name: 'Robot Brush Machine',
    image: '/media/img/robot-front.webp',
    points: ['Patented robotic technology', 'Does the work of 6–8 abseilers a day', 'No rope access or abseiling'],
  },
  {
    name: 'Battery Electric Pressure Washer',
    image: '/media/img/emini-tray.webp',
    points: ['Fully battery-powered', 'Zero on-site emissions', 'App-controlled power'],
  },
];

export default function MachinesSummary() {
  return (
    <section className="relative bg-[#050505] border-b border-white/[0.05]">
      {/* Tighter bottom padding — the Impact section that follows opens with
          its own generous top space, and the two together left a gap. */}
      <div className="px-6 md:px-10 pt-24 md:pt-28 pb-12 md:pb-14">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {machines.map((m, i) => (
              <AnimatedSection key={m.name} delay={i * ANIMATION_STAGGER}>
                <Link
                  to="/machines"
                  className="group block h-full bg-white/[0.02] border border-white/[0.05] rounded-xl overflow-hidden hover:bg-white/[0.035] hover:border-white/[0.1] transition-colors"
                >
                  <div className="h-[200px] md:h-[220px] overflow-hidden">
                    <Photo
                      src={m.image}
                      alt={m.name}
                      sizes="(min-width: 768px) 590px, 100vw"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-white font-light text-[19px] tracking-[-0.01em]">{m.name}</h3>
                    <ul className="flex flex-wrap gap-2 mt-5">
                      {m.points.map((p) => (
                        <li key={p} className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.06] text-white/55 text-[12px] font-light">
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
