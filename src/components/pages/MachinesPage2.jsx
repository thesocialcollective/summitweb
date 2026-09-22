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

// Copy taken verbatim from the approved Summit BWT website documents and the
// Electric Water Blaster technical spec sheet.
const machines = [
  {
    name: 'Robot Brush Machine',
    image: '/media/img/robot-facade-new.webp',
    objectPosition: 'center',
    status: 'Patented technology',
    features: [
      { label: 'No Work at Height', icon: icons.shieldCheck },
      { label: 'Up to 85% Less Water', icon: icons.droplet },
      { label: 'Car-Wash-Style Brush', icon: icons.brush },
      { label: 'Replaces 6–8 Abseilers', icon: icons.faster },
    ],
    specs: [
      ['Power', 'Battery-electric'],
      ['Deployment', 'Climbs standard abseiling ropes'],
      ['Capacity', 'Replaces 6–8 abseilers in a single day'],
    ],
    whatItDoes:
      'Physically scrubs building exteriors using a large, car-wash-style brush and filtered water, replacing water pressure with direct contact. Where conventional methods rely on force from a distance, the Robot Brush Machine makes contact with the surface itself, the same principle behind a genuinely thorough clean, applied at building scale.',
    keyFacts: [
      'Patented robotic technology',
      'Uses a large, car-wash-style brush for direct surface contact',
      'Applies filtered water for a controlled, high-quality clean',
      'Climbs standard abseiling ropes for deployment, working with existing building access infrastructure',
      'Battery-electric powered',
      'Replaces 6–8 abseilers in a single day',
      'Removes the need to position personnel over the side of a building: a significant Health & Safety advancement',
      'Delivers a more thorough result than manual hand scrubbing, with consistent pressure and technique on every pass',
      'Suited to complex and large-scale facades, including curved glass and heavily soiled commercial exteriors',
    ],
    benefits: [
      { title: 'A deeper clean', body: 'Physical scrubbing clears buildup on frames and sealants that pressure washing and mop-and-blade methods often miss, buildup that leads to staining down the track.' },
      { title: 'Significant water savings', body: 'Because it scrubs rather than sprays, the Robot Brush Machine uses a fraction of the water of conventional pressure washing methods.' },
      { title: 'No risk to your building', body: "Because it doesn't rely on high-pressure water, there's none of the surface damage or warranty risk that can come with aggressive pressure washing." },
      { title: 'A genuine safety upgrade', body: 'The Robot Brush Machine climbs standard abseiling ropes, working with the access infrastructure your building already has, and it removes the need to position personnel over the side of the building at all. One less risk for your team, your contractors, and your insurer to think about.' },
      { title: 'Real capacity', body: 'One machine replaces 6–8 abseilers working manually, on a single site, in a single day.' },
      { title: 'Battery-electric', body: 'Powered entirely by battery, with no fuel and no on-site emissions.' },
    ],
    whyItMatters:
      'Traditional methods, including mop and blade cleaning and pressure washing, either fail to clear buildup on frames and sealants (leading to future staining) or risk damaging surfaces and voiding warranties. The Robot Brush Machine delivers a deeper, more thorough clean without those risks, and without putting anyone at height. Results also vary less than they do with manual crews. Different technicians bring different pressure and different effort. A machine-delivered process applies the same standard every time, which matters for building owners managing multiple sites where consistency is a procurement requirement, not a nice-to-have.',
    inShort: 'A cleaner building, delivered more safely, without the drawbacks of conventional methods.',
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
      ['Battery', '24 kWh · 50V'],
      ['Net water use', '3 L/hr'],
    ],
    whatItDoes:
      "Handles pressure-washing tasks using battery power instead of petrol or diesel, working alongside the Robot Brush Machine to finish detail areas the brush doesn't reach.",
    keyFacts: [
      'Fully battery-powered, eliminating fuel entirely',
      'Zero on-site emissions',
      'Confirmed water use: 3 litres/hour, 18 litres/day, 360 litres/month',
      'Handles finer detail work as part of the overall wash process',
    ],
    benefits: [
      { title: 'Zero on-site emissions', body: 'No fuel, no fumes, no combustion. Just clean power doing the work.' },
      { title: 'A genuine ESG credential', body: 'For building owners and facilities managers with sustainability or environmental reporting requirements, this isn\'t a "greener" claim. It\'s a contractor whose equipment produces no on-site emissions at all.' },
      { title: 'App-controlled power', body: 'Operated via a phone app, the operator has full control over power and energy usage, meaning far cheaper running costs than fuel-powered alternatives.' },
      { title: 'Low to no noise', body: 'Quiet operation is a genuine win for both crew wellbeing and the public around the building. No engine noise disrupting the site or the street.' },
      { title: 'Consistent, reliable performance', body: "Battery power delivers the same performance you'd expect from fuel-powered equipment, without the environmental trade-off." },
    ],
    whyItMatters:
      'For building owners with ESG or sustainability reporting requirements, this is a material credential: a contractor whose equipment produces zero on-site emissions, not just a “greener” claim. Removing fuel from the process removes a variable entirely. There\'s no petrol or diesel to source, store, or account for on-site, and no combustion emissions to offset. For procurement teams weighing supplier credentials against sustainability frameworks, that\'s a straightforward, verifiable fact rather than a claim to take on trust.',
    inShort: 'The finishing detail of a Summit clean, with none of the environmental cost.',
    specSheet: {
      comparison: 'Every hour of operation saves a maximum of 13.75 kg of CO₂ — around 70 km of driving in a standard passenger vehicle.',
      specs: [
        ['Pressure', '2000–3000 PSI'],
        ['Water flow', '0–26 L/min'],
        ['Net water use', '3 L/hr · 18 L/day · 360 L/month'],
        ['Battery', '24 kWh — half-day standard, full day on outlet'],
        ['Battery voltage', '50V'],
        ['Run time', 'Expandable — add a battery to extend'],
        ['Blaster dimensions', '585 × 453 × 310 mm'],
        ['Battery dimensions', '900 × 585 × 165 mm'],
        ['Housing', 'Aluminium, waterproof'],
        ['Charge indicator', 'LED state-of-charge %'],
        ['Running cost', 'Zero fuel'],
        ['Software', 'Remote over-the-air updates'],
      ],
      telemetry: ['Battery status and health', 'Power output', 'Charge input', 'Total blasting hours', 'Flow rate', 'Energy usage', 'Temperatures', 'Voltage and current', 'Location'],
      capabilities: ['Returns unused water to the tank', 'Chemical usage available after the high-pressure outlet', 'Charges from hybrid or electric vehicles during operation', 'Colour-coded EV/battery connectors', 'Multiple mounting configurations', 'Compact — liftable by two people'],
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

                      <p className="text-white/30 text-[10px] font-light uppercase tracking-[0.3em] mt-7 mb-3">Capabilities</p>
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
                    <span className="text-white/35">In short — </span>{machine.inShort}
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
        title="The Machines — Robot Brush Machine & Battery Electric Pressure Washer"
        description="Two battery-electric machines work together to deliver the clean: a patented Robot Brush Machine that physically scrubs building exteriors, and a Battery Electric Pressure Washer for detail work — up to 85% less water and zero on-site emissions."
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
