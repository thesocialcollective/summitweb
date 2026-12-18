import { useEffect, useRef, useState } from 'react';
import Navbar from '../layout/Navbar';
import Footer from '../layout/Footer';
import PageTransition from '../layout/PageTransition';
import ScrollParticles from '../common/ScrollParticles';
import AnimatedSection from '../common/AnimatedSection';
import Seo from '../common/Seo';
import Photo from '../common/Photo';

const values = [
  { title: 'We scrub, not just spray.', body: 'Scrubbing is a different way of cleaning a building, and you can see it in the result.' },
  { title: 'We back it up.', body: 'What we say about our machines comes from real results on real buildings.' },
  { title: 'Built on experience.', body: "We've spent decades cleaning buildings ourselves. We built these machines because we know what buildings need." },
  { title: 'Safety first.', body: 'Cutting down the need for people to work at height was one of the main reasons we built this technology.' },
  { title: 'Looking after the environment.', body: 'Battery power and using far less water are part of how we work every day. They also give the building owners we work with something real to report on.' },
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
        title="Our Story | 40 Years in the Building Wash Industry"
        description="Summit Building Wash Technologies grew out of 40 years in the building wash industry. Backed by JT Group, we build battery-electric machines that scrub the building instead of relying on water pressure."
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
                Summit Building Wash Technologies grew out of 40 years in the building wash industry. In that time
                we've learned exactly what buildings need, and where the usual methods fall short.
              </p>
              <p className={`${bodyText} mt-6`}>
                Those 40 years belong to JT Group, the commercial cleaning and building services business behind us.
                Their clients and know-how are behind everything we build. We started Summit BWT to fix a problem the
                industry has put up with for too long. Water pressure on its own isn't enough to properly clean a
                building.
              </p>
              <p className={`${statementText} mt-10`}>
                We built something better.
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
                Summit BWT provides commercial building washing using our own battery-electric machines. Everything is
                housed in a self-contained mobile unit that turns up on site ready to go.
              </p>
              <p className={`${bodyText} mt-6`}>
                Drones and traditional water blasters rely on lots of water. Our machines scrub the building instead.
                You get a deeper clean using a fraction of the water, without the risk to surfaces and sealants that
                high pressure can cause.
              </p>
              <p className={`${bodyText} mt-6 pl-5 border-l border-white/15`}>
                In New Zealand, Summit BWT provides the machines and technology, and JT Group does the washing.
              </p>
            </AnimatedSection>

            {/* Our mission */}
            <AnimatedSection className="mt-24 md:mt-32">
              <Label>Our mission</Label>
              <p className={statementText}>
                To change what's possible in commercial building washing. A cleaner result with less water, less risk and
                less impact, for the owners, facilities managers and maintenance teams who look after our high-rise
                buildings.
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
                Everything travels in a battery-electric truck, and two machines we built ourselves do the work:
              </p>
              <ul className="mt-4 space-y-3">
                <li className={`${bodyText} flex gap-4`}>
                  <span className="mt-[13px] w-3 h-px bg-white/35 flex-shrink-0" />
                  <span>
                    A <span className="text-white">Robot Brush Machine</span> that scrubs the outside of the building in
                    direct contact with the surface, instead of relying on water pressure.
                  </span>
                </li>
                <li className={`${bodyText} flex gap-4`}>
                  <span className="mt-[13px] w-3 h-px bg-white/35 flex-shrink-0" />
                  <span>
                    A <span className="text-white">Battery Electric Pressure Washer</span> that handles the detail work,
                    running on battery instead of fuel.
                  </span>
                </li>
              </ul>
              <p className={`${bodyText} mt-6`}>
                Together they give you a cleaner building using far less water than the usual methods. The pressure
                washer produces zero emissions on site, and nobody has to be positioned over the side of the building.
              </p>
              <p className={`${statementText} mt-10`}>
                That's building washing, done properly.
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
