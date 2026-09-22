import AnimatedSection from '../common/AnimatedSection';
import { ANIMATION_STAGGER } from '../../config/appConfig';

const iconProps = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const features = [
  {
    title: '85% Water Reduction',
    description: 'A fraction of the water required by traditional methods.',
    icon: (
      <svg {...iconProps}>
        <path d="M12 2.5S5.5 9 5.5 14a6.5 6.5 0 0 0 13 0C18.5 9 12 2.5 12 2.5z" />
      </svg>
    ),
  },
  {
    title: 'Zero On-Site Emissions',
    description: 'No diesel, no petrol, no combustion — just clean battery power.',
    icon: (
      <svg {...iconProps}>
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6" />
      </svg>
    ),
  },
  {
    title: 'No Work at Height',
    description: 'No need to position personnel over the side of the building.',
    icon: (
      <svg {...iconProps}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 11.5l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Real-time Monitoring',
    description: 'IoT dashboards for full visibility and control.',
    icon: (
      <svg {...iconProps}>
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
];

export default function OverviewSection() {
  return (
    <section className="relative bg-[#050505]">
      <div className="px-6 md:px-10">

        <div className="py-16 md:py-20 border-b border-white/[0.05]">
          <AnimatedSection>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-16 lg:gap-24">
              <div>
                <h2 className="text-[clamp(1.7rem,3vw,2.5rem)] font-extralight text-white tracking-[-0.02em] leading-[1.15]">
                  New Zealand's first fully electric robotic building wash system
                </h2>
                <p className="text-white/45 text-[14px] font-light leading-relaxed mt-6 max-w-[40ch]">
                  Backed by 40 years of JT Group's hands-on building maintenance experience.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((f, i) => (
                  <AnimatedSection key={f.title} delay={i * ANIMATION_STAGGER}>
                    <div className="p-6 bg-white/[0.02] border border-white/[0.05] rounded-xl h-full">
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="text-white/35 flex-shrink-0">{f.icon}</span>
                        <h3 className="text-white font-light text-[15px]">{f.title}</h3>
                      </div>
                      <p className="text-white/45 text-[13px] font-light leading-relaxed">{f.description}</p>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>

      </div>
    </section>
  );
}
