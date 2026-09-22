import { useEffect, useRef, useState } from 'react';
import Navbar from '../layout/Navbar';
import Footer from '../layout/Footer';
import PageTransition from '../layout/PageTransition';
import ScrollParticles from '../common/ScrollParticles';
import AnimatedSection from '../common/AnimatedSection';
import Seo from '../common/Seo';
import Photo from '../common/Photo';

const values = [
  { title: 'Precision over volume.', body: "We scrub — we don't just spray. It's a fundamentally different approach, and it shows in the result." },
  { title: 'Evidence, not assertion.', body: 'Every claim we make about our technology is backed by real data and real results on real buildings.' },
  { title: 'Built on experience.', body: "Our technology exists because of decades of hands-on industry knowledge, not despite it. We're not a startup guessing at what buildings need. We already know." },
  { title: 'Safety by design.', body: "Reducing the need to position people at height isn't a side benefit of our technology. It's core to how we've designed it." },
  { title: 'Environmental responsibility.', body: "Battery-electric power and significantly reduced water use aren't marketing angles for us. They're a genuine part of how we operate and a real credential for the building owners we work with." },
];

// Two consistent type sizes carry the whole story: one body size for every
// paragraph, one larger size for the punctuating statements.
const bodyText = 'text-white/65 text-[16px] font-light leading-[1.85]';
const statementText = 'text-white text-[clamp(1.4rem,2.4vw,1.9rem)] font-extralight tracking-[-0.02em] leading-[1.4]';

// Small side label used to introduce each movement of the story without
// boxing the content off — keeps the page reading as one continuous piece.
function Label({ children }) {
  return (
    <p className="text-white/25 text-[10px] font-light uppercase tracking-[0.3em] mb-6">{children}</p>
  );
}

/**
 * Video header for the story.
 *
 * The source is a portrait phone clip, so it fills a phone screen at its own
 * proportions and is cropped to a band on wider screens — `object-position`
 * keeps the machine in frame rather than centring on empty sky.
 *
 * It autoplays muted and looped, which browsers only permit while muted, and
 * it carries a pause control: content that moves for more than five seconds
 * has to be stoppable (WCAG 2.2.2). Visitors who ask for reduced motion get
 * the poster frame and a paused video instead.
 */
function StoryVideo() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause();
      setPlaying(false);
    }
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <section className="relative h-[86svh] min-h-[520px] flex items-end overflow-hidden">
      <video
        ref={videoRef}
        poster="/media/video/our-story-poster.webp"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="A Summit robotic wash machine working its way down a building facade"
        className="absolute inset-0 w-full h-full object-cover object-[center_30%]"
      >
        {/* WebM first for browsers that decode VP9; H.264 covers Safari and
            anything else. */}
        <source src="/media/video/our-story.webm" type="video/webm" />
        <source src="/media/video/our-story.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/25 to-black/40" />

      <div className="relative px-6 md:px-10 pb-16 md:pb-24 w-full">
        <div className="max-w-[860px] mx-auto flex items-end justify-between gap-6">
          <AnimatedSection>
            <h1 className="text-[clamp(2.2rem,5.5vw,4.5rem)] font-extralight text-white tracking-[-0.04em] leading-[1.02]">
              Our Story
            </h1>
            <p className="text-white/45 text-[13px] font-light mt-5">Scroll to read</p>
          </AnimatedSection>

          <button
            onClick={toggle}
            aria-label={playing ? 'Pause video' : 'Play video'}
            className="flex-shrink-0 w-11 h-11 rounded-full border border-white/20 bg-black/30 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:border-white/50 transition-colors"
          >
            {playing ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5l11 7-11 7z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

export default function HistoryPage() {
  return (
    <PageTransition>
      <Seo
        title="Our Story — Born from 40 Years in the Building Wash Industry"
        description="Summit Building Wash Technologies was born from 40 years on the ground in the building wash industry. Backed by JT Group, we built battery-electric technology that physically scrubs the building rather than relying on water volume."
        path="/history"
      />
      <ScrollParticles />
      <div className="relative z-[2] bg-[#0a0a0a] min-h-screen">
        <Navbar />

        {/* Hero */}
        <StoryVideo />

        {/* One continuous narrative column */}
        <div className="px-6 md:px-10">
          <article className="max-w-[720px] mx-auto pt-20 md:pt-28">

            {/* Who we are */}
            <AnimatedSection>
              <Label>Who we are</Label>
              <p className={bodyText}>
                Summit Building Wash Technologies was born from 40 years on the ground in the building wash industry.
                That's four decades of knowing exactly what buildings need and, just as importantly, where conventional
                methods fall short.
              </p>
              <p className={`${bodyText} mt-6`}>
                Those decades belong to JT Group, the commercial cleaning and building services business behind us,
                whose client relationships and operational expertise underpin everything we build. Summit BWT was
                created to solve a problem the industry has lived with for too long: water pressure alone isn't enough
                to properly clean a building.
              </p>
              <p className={`${statementText} mt-10`}>
                So we built something better.
              </p>
            </AnimatedSection>
          </article>

          {/* Full-bleed cinematic band — connective tissue, not a card */}
          <AnimatedSection className="max-w-[1100px] mx-auto my-20 md:my-28">
            <div className="h-[300px] md:h-[460px] rounded-3xl overflow-hidden">
              <Photo
                src="/media/img/machine-ground.webp"
                alt="Summit BWT self-contained mobile building wash unit on site"
                sizes="(min-width: 1024px) 50vw, 100vw"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </AnimatedSection>

          <article className="max-w-[720px] mx-auto">
            {/* What we do */}
            <AnimatedSection>
              <Label>What we do</Label>
              <p className={bodyText}>
                Summit BWT provides commercial building wash services powered by purpose-built, battery-electric
                technology housed inside a fully self-contained mobile unit that arrives on-site ready to work.
              </p>
              <p className={`${bodyText} mt-6`}>
                Rather than relying on water volume the way drones and traditional water blasters do, our technology
                physically scrubs the building. The result is a deeper, more thorough clean, delivered with a fraction of
                the water and none of the risk to surfaces or sealants that high-pressure methods can bring.
              </p>
              <p className={`${bodyText} mt-6 pl-5 border-l border-white/15`}>
                In New Zealand, Summit BWT provides the machinery and technology. The building wash service itself is
                delivered by JT Group.
              </p>
            </AnimatedSection>

            {/* Our mission */}
            <AnimatedSection className="mt-24 md:mt-32">
              <Label>Our mission</Label>
              <p className={statementText}>
                To change what's possible in commercial building wash — a cleaner result, with less water, less risk and
                less impact, for the building owners, facilities managers and maintenance teams who look after our
                high-rise buildings.
              </p>
            </AnimatedSection>

            {/* Our values — a flowing list, not boxed cards */}
            <AnimatedSection className="mt-24 md:mt-32">
              <Label>Our values</Label>
              <div className="divide-y divide-white/[0.08]">
                {values.map((v, i) => (
                  <AnimatedSection key={v.title} delay={i * 0.06} className="py-7 first:pt-0">
                    <div className="flex gap-6">
                      <span className="text-white/20 text-[13px] font-light tabular-nums pt-1 flex-shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="text-white font-light text-[18px] tracking-[-0.01em]">{v.title}</h3>
                        <p className={`${bodyText} mt-2`}>{v.body}</p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>

            {/* How our technology works */}
            <AnimatedSection className="mt-24 md:mt-32">
              <Label>How our technology works</Label>
              <p className={bodyText}>
                Everything travels inside a battery-electric truck. Two purpose-built machines do the work:
              </p>
              <ul className="mt-4 space-y-3">
                <li className={`${bodyText} flex gap-4`}>
                  <span className="mt-[13px] w-3 h-px bg-white/35 flex-shrink-0" />
                  <span>
                    A <span className="text-white">Robot Brush Machine</span> that physically scrubs the exterior of the
                    building, replacing water pressure with direct, controlled contact.
                  </span>
                </li>
                <li className={`${bodyText} flex gap-4`}>
                  <span className="mt-[13px] w-3 h-px bg-white/35 flex-shrink-0" />
                  <span>
                    A <span className="text-white">Battery Electric Pressure Washer</span> that handles detail work,
                    powered entirely by battery rather than fuel.
                  </span>
                </li>
              </ul>
              <p className={`${bodyText} mt-6`}>
                Together they deliver a cleaner result while using significantly less water than conventional building
                wash methods, with zero on-site emissions from the pressure washer and none of the health and safety
                risk that comes with positioning personnel over the side of a building.
              </p>
              <p className={`${statementText} mt-10`}>
                It's building washing, rethought from the ground up.
              </p>
            </AnimatedSection>

            {/* CTA */}
            <AnimatedSection className="mt-20 md:mt-24 mb-24 flex flex-wrap gap-3">
              <a
                href="/machines"
                className="inline-flex items-center gap-2 text-white text-[14px] font-light px-7 py-3.5 rounded-full border border-white/20 hover:bg-white/[0.06] transition-colors"
              >
                Explore the machines
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 text-white/60 text-[14px] font-light px-7 py-3.5 rounded-full border border-white/10 hover:bg-white/[0.04] hover:text-white transition-colors"
              >
                Get in touch
              </a>
            </AnimatedSection>
          </article>
        </div>

        <Footer />
      </div>
    </PageTransition>
  );
}
