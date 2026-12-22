import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../layout/Navbar';
import Footer from '../layout/Footer';
import PageTransition from '../layout/PageTransition';
import ScrollParticles from '../common/ScrollParticles';
import AnimatedSection from '../common/AnimatedSection';
import Seo from '../common/Seo';
import { EASE_SMOOTH } from '../../config/appConfig';
import Photo from '../common/Photo';

const iconProps = {
  width: 16,
  height: 16,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const icons = {
  shieldCheck: (<svg {...iconProps}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 11.5l2 2 4-4" /></svg>),
  droplet: (<svg {...iconProps}><path d="M12 2.5S5.5 9 5.5 14a6.5 6.5 0 0 0 13 0C18.5 9 12 2.5 12 2.5z" /></svg>),
  brush: (<svg {...iconProps}><path d="M9.5 14.5 3 21" /><path d="M14 4l6 6-7 7-6-6z" /><path d="M14 4l2-2 6 6-2 2" /></svg>),
  faster: (<svg {...iconProps}><polygon points="13 5 22 12 13 19 13 5" /><polygon points="3 5 12 12 3 19 3 5" /></svg>),
  bolt: (<svg {...iconProps}><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" /></svg>),
  leaf: (<svg {...iconProps}><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" /><path d="M2 21c0-3 1.85-5.36 5.08-6" /></svg>),
  phone: (<svg {...iconProps}><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></svg>),
  volume: (<svg {...iconProps}><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><line x1="22" y1="9" x2="16" y2="15" /><line x1="16" y1="9" x2="22" y2="15" /></svg>),
  signal: (<svg {...iconProps}><path d="M4 20V10M9 20V4M14 20v-8M19 20V8" /></svg>),
};

// Facts from the approved Summit BWT website documents and the Electric Water
// Blaster spec sheet (updated with Ben Zimmer's corrections, Dec 2026).
const machines = [
  {
    name: 'Robot Brush Machine',
    image: '/media/img/robot-facade-new.webp',
    objectPosition: 'center',
    status: 'Patented technology',
    features: [
      { label: 'No Rope Access or Abseiling', icon: icons.shieldCheck },
      { label: 'Up to 85% Less Water', icon: icons.droplet },
      { label: 'Car-Wash Style Brush', icon: icons.brush },
      { label: 'Work of 6–8 Abseilers', icon: icons.faster },
    ],
    specs: [
      ['Power', 'Battery-electric'],
      ['Deployment', 'Climbs standard abseiling ropes'],
      ['Capacity', 'The work of 6–8 abseilers in a day'],
    ],
    whatItDoes:
      "Scrubs the outside of the building with a large, car-wash style brush and filtered water. Instead of blasting the surface from a distance, the brush does the work in direct contact with the glass and frames. It's the same way you'd get a proper clean by hand, just at building scale.",
    keyFacts: [
      'Patented robotic technology',
      'Scrubs the surface with a large, car-wash style brush',
      'Uses filtered water for a controlled, quality clean',
      'Climbs standard abseiling ropes, so it works with the access gear your building already has',
      'Battery-electric',
      'Does the work of 6–8 abseilers in a day',
      'Nobody has to go over the side of the building, a big step forward for health and safety',
      'Cleans more thoroughly than scrubbing by hand, with the same pressure and technique on every pass',
      'Handles large and complex facades, including curved glass and heavily soiled exteriors',
    ],
    benefits: [
      { title: 'A deeper clean', body: "Scrubbing clears the grime that builds up on frames and sealants. Pressure washing and mop and blade often leave it behind, and that's what causes staining later on." },
      { title: 'Less water', body: 'It scrubs instead of sprays, so it uses a fraction of the water of a pressure wash.' },
      { title: 'Easy on your building', body: "There's no high-pressure water, so there's no risk of damaging surfaces or voiding warranties." },
      { title: 'Safer for everyone', body: "The machine climbs standard abseiling ropes using the access your building already has, so nobody needs to go over the side. That's one less risk for your team, your contractors and your insurer." },
      { title: 'More done in a day', body: 'One machine does the work of 6–8 abseilers on a single site, in a single day.' },
      { title: 'Battery-electric', body: 'Runs on battery power, with no fuel and no emissions on site.' },
    ],
    whyItMatters:
      "Mop and blade cleaning and pressure washing both have their problems. One leaves grime on frames and sealants that turns into staining down the track. The other can damage surfaces and void warranties. The Robot Brush Machine gives you a deeper clean without either risk, and without putting anyone at height. You also get the same result every time. Two people will always clean a little differently, but the machine doesn't, and that matters if you look after more than one building.",
    inShort: 'A cleaner building, done more safely, without the downsides of the old methods.',
  },
  {
    name: 'Battery Electric Pressure Washer',
    image: '/media/img/emini-tray.webp',
    objectPosition: 'center 72%',
    status: 'Zero on-site emissions',
    features: [
      { label: '100% Electric', icon: icons.bolt },
      { label: 'Zero Emissions', icon: icons.leaf },
      { label: 'App-Controlled', icon: icons.phone },
      { label: 'Low to No Noise', icon: icons.volume },
    ],
    specs: [
      ['Pressure', '2000–3000 PSI'],
      ['Water flow', '0–26 L/min'],
      ['Battery', '12 kWh · 44V'],
    ],
    whatItDoes:
      "Does the pressure washing on battery power instead of petrol or diesel. It works alongside the Robot Brush Machine and picks up the detail areas the brush can't reach.",
    keyFacts: [
      'Runs fully on battery, with no fuel at all',
      'Zero emissions on site',
      'Takes care of the finer detail work in every wash',
    ],
    benefits: [
      { title: 'Zero emissions on site', body: 'No fuel, no fumes and nothing burning on site.' },
      { title: 'Something real to report', body: 'If you report on sustainability, this is something you can point to. The equipment on your site produces no emissions while it works.' },
      { title: 'Controlled from a phone', body: 'The operator runs it from an app, with full control over power and energy use. That means much lower running costs than a fuel-powered machine.' },
      { title: 'Low to no noise', body: "No engine noise, which is better for the crew, the people in the building and anyone walking past." },
      { title: 'Does the job properly', body: "You get the performance you'd expect from a fuel-powered machine, without the fuel." },
    ],
    whyItMatters:
      "If your building has ESG or sustainability targets, this helps. The machine produces zero emissions on site, and that's a simple fact anyone can check. There's no petrol or diesel to bring on site, store or account for, and no combustion emissions to offset.",
    inShort: 'The finishing touches of a Summit clean, without the environmental cost.',
    specSheet: {
      comparison: 'Every hour of use saves up to 13.75 kg of CO₂, about the same as driving 70 km in a standard car.',
      specs: [
        ['Pressure', '2000–3000 PSI'],
        ['Water flow', '0–26 L/min'],
        ['Battery', '12 kWh'],
        ['Battery nominal voltage', '44V'],
        ['Run time', 'Expandable'],
        ['Blaster dimensions', '585 × 453 × 310 mm'],
        ['Battery dimensions', '900 × 585 × 165 mm'],
        ['Housing', 'Aluminium'],
      ],
      telemetry: ['Battery status and health', 'Power output', 'Charge input', 'Total blasting hours', 'Flow rate', 'Energy usage', 'Temperatures', 'Voltage and current', 'Location'],
      capabilities: ['Zero fuel', 'Over-the-air monitoring, control and updates', 'LED state-of-charge indicator', 'Returns unused water to the tank', 'Chemicals can be added after the high-pressure outlet', 'Charges from a hybrid or electric vehicle while it runs', 'Colour-coded EV/battery connectors', 'Multiple mounting configurations', 'Compact enough for two people to lift'],
    },
  },
];

function MachineCard({ machine, index }) {
  const [open, setOpen] = useState(false);

  return (
    <AnimatedSection delay={index * 0.08}>
      <div className="flex flex-col h-full bg-white/[0.02] border border-white/[0.05] rounded-xl overflow-hidden">
        <div className="relative h-[260px] md:h-[300px] overflow-hidden">
          <Photo
            src={machine.image}
            alt={machine.name}
            sizes="(min-width: 1024px) 560px, 100vw"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
            style={{ objectPosition: machine.objectPosition }}
          />
          <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm border border-white/[0.12] text-white/70 text-[10px] font-light uppercase tracking-[0.2em]">
            {machine.status}
          </span>
        </div>

        <div className="flex flex-col flex-1 p-6">
          <h2 className="text-lg font-light text-white tracking-tight mb-4">{machine.name}</h2>

          <div className="grid grid-cols-2 gap-2 mb-6">
            {machine.features.map((f) => (
              <div key={f.label} className="flex items-center gap-2.5 px-3 py-2.5 bg-white/[0.025] border border-white/[0.05] rounded-lg text-[12px] text-white/55 font-light">
                <span className="text-white/35 flex-shrink-0">{f.icon}</span>
                {f.label}
              </div>
            ))}
          </div>

          <dl className="border-t border-white/[0.06] mb-6">
            {machine.specs.map(([label, value]) => (
              <div key={label} className="flex items-center justify-between py-2.5 border-b border-white/[0.04]">
                <dt className="text-white/35 text-[12px] font-light">{label}</dt>
                <dd className="text-white/65 text-[12px] font-light text-right">{value}</dd>
              </div>
            ))}
          </dl>

          {/* Expand for full detail — matched in size to Request a demo */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="group inline-flex items-center justify-center gap-2.5 text-white/85 text-[13px] font-light px-6 py-3 rounded-lg border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.07] hover:text-white transition-colors mb-4"
          >
            {open ? 'Hide full details' : 'View full details'}
            <motion.svg
              width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
              animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3, ease: EASE_SMOOTH }}
            >
              <path d="M6 9l6 6 6-6" />
            </motion.svg>
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                key="detail"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE_SMOOTH }}
                className="overflow-hidden"
              >
                <div className="pt-5">
                  <p className="text-white/55 text-[13.5px] font-light leading-relaxed">{machine.whatItDoes}</p>

                  <p className="text-white/30 text-[10px] font-light uppercase tracking-[0.3em] mt-7 mb-4">Key facts</p>
                  <ul className="space-y-2.5">
                    {machine.keyFacts.map((fact) => (
                      <li key={fact} className="flex items-start gap-3 text-white/60 text-[13px] font-light leading-relaxed">
                        <span className="mt-[8px] w-3 h-px bg-white/30 flex-shrink-0" />{fact}
                      </li>
                    ))}
                  </ul>

                  <p className="text-white/30 text-[10px] font-light uppercase tracking-[0.3em] mt-7 mb-4">What it means for you</p>
                  <div className="space-y-4">
                    {machine.benefits.map((b) => (
                      <div key={b.title}>
                        <h3 className="text-white font-light text-[14px]">{b.title}</h3>
                        <p className="text-white/50 text-[12.5px] font-light leading-relaxed mt-1">{b.body}</p>
                      </div>
                    ))}
                  </div>

                  {machine.specSheet && (
                    <>
                      <p className="text-white/30 text-[10px] font-light uppercase tracking-[0.3em] mt-7 mb-4">Specifications</p>
                      <dl className="border-t border-white/[0.06]">
                        {machine.specSheet.specs.map(([label, value]) => (
                          <div key={label} className="flex items-center justify-between gap-4 py-2 border-b border-white/[0.04]">
                            <dt className="text-white/35 text-[12px] font-light">{label}</dt>
                            <dd className="text-white/65 text-[12px] font-light text-right">{value}</dd>
                          </div>
                        ))}
                      </dl>

                      <div className="mt-5 p-4 bg-white/[0.02] border border-white/[0.05] rounded-lg">
                        <p className="text-white/30 text-[10px] font-light uppercase tracking-[0.25em] mb-2">Emissions saved</p>
                        <p className="text-white/60 text-[12.5px] font-light leading-relaxed">{machine.specSheet.comparison}</p>
                      </div>

                      <p className="text-white/30 text-[10px] font-light uppercase tracking-[0.3em] mt-7 mb-3">
                        <span className="inline-flex items-center gap-2"><span className="text-white/35">{icons.signal}</span> Smart wireless control</span>
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
                        {machine.specSheet.telemetry.map((t) => (
                          <li key={t} className="flex items-start gap-2.5 text-white/55 text-[12.5px] font-light">
                            <span className="mt-[8px] w-2.5 h-px bg-white/25 flex-shrink-0" />{t}
                          </li>
                        ))}
                      </ul>

                      <p className="text-white/30 text-[10px] font-light uppercase tracking-[0.3em] mt-7 mb-3">Features</p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
                        {machine.specSheet.capabilities.map((c) => (
                          <li key={c} className="flex items-start gap-2.5 text-white/55 text-[12.5px] font-light">
                            <span className="mt-[8px] w-2.5 h-px bg-white/25 flex-shrink-0" />{c}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  <p className="text-white/30 text-[10px] font-light uppercase tracking-[0.3em] mt-7 mb-3">Why it matters</p>
                  <p className="text-white/55 text-[13px] font-light leading-relaxed">{machine.whyItMatters}</p>

                  <p className="text-white/70 text-[15px] font-light leading-snug mt-6">
                    <span className="text-white/35">In short: </span>{machine.inShort}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <Link
            to="/contact"
            className="mt-auto inline-flex items-center justify-center gap-2 text-white text-[13px] font-light px-6 py-3 rounded-lg border border-white/20 hover:bg-white/[0.06] transition-colors mt-6"
          >
            Request a demo
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </AnimatedSection>
  );
}

export default function MachinesPage2() {
  return (
    <PageTransition>
      <Seo
        title="The Machines | Robot Brush Machine and Battery Electric Pressure Washer"
        description="Two battery-electric machines that work together: a patented Robot Brush Machine that scrubs the outside of the building, and a Battery Electric Pressure Washer for the detail work. Up to 85% less water and zero emissions on site."
        path="/machines"
      />
      <ScrollParticles />
      <div className="relative z-[2] min-h-screen bg-[#0a0a0a]">
        <Navbar />

        <div className="px-6 md:px-10 pt-24 pb-24">
          <AnimatedSection>
            <p className="text-white/15 text-[10px] font-light uppercase tracking-[0.3em] mb-1.5">The Technology</p>
            <h1 className="text-lg md:text-xl font-extralight text-white tracking-[-0.02em]">Our machines</h1>
            <div className="h-px bg-white/20 mt-4 mb-10 max-w-[160px]" />
          </AnimatedSection>

          {/* Products, side by side — expand each for full detail */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
            {machines.map((machine, i) => (
              <MachineCard key={machine.name} machine={machine} index={i} />
            ))}
          </div>
        </div>

        <Footer />
      </div>
    </PageTransition>
  );
}
