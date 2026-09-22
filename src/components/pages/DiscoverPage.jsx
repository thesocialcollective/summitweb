import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../layout/Navbar';
import Footer from '../layout/Footer';
import PageTransition from '../layout/PageTransition';
import ScrollParticles from '../common/ScrollParticles';
import Seo from '../common/Seo';
import PhotoLightbox from '../common/PhotoLightbox';
import { galleryPhotos as photos } from '../common/galleryPhotos';
import { EASE_SMOOTH } from '../../config/appConfig';
import Photo from '../common/Photo';

const articles = [
  {
    outlet: 'Business View Oceania',
    logo: '/media/logos/business-view-oceania.png',
    title: 'Building Wash Robotics — interview with Summit BWT',
    action: 'Read',
    url: 'https://businessviewoceania.com/summit-building-wash-technologies-building-wash-robotics/',
  },
  {
    outlet: 'Newshub',
    logo: '/media/logos/newshub.svg',
    title: 'Wellington building cleaners develop high-rise washing machine',
    action: 'Read',
    url: 'https://www.newshub.co.nz/home/money/2021/07/wellington-building-cleaners-develop-high-rise-washing-machine.html',
  },
  {
    outlet: 'Rewiring Aotearoa',
    logo: '/media/logos/rewiring-aotearoa.svg',
    title: 'Bright Sparks: Ray Tomlinson',
    action: 'Read',
    url: 'https://www.rewiring.nz/news/bright-sparks-ray-tomlinson',
  },
  {
    outlet: 'Rotary Eastern Hutt',
    logo: '/media/logos/rotary.svg',
    title: 'World Beater from Lower Hutt',
    action: 'Read',
    url: 'https://www.easternhuttrotary.org.nz/stories/ray-tomlinson-world-beater-from-lower-hutt',
  },
  {
    outlet: 'Facebook',
    logo: '/media/logos/facebook.svg',
    title: 'The automated machine at Wellington International Airport',
    action: 'Watch',
    url: 'https://www.facebook.com/summitbwt/videos/wellington-international-airport-with-the-summit-bwt-automated-machine-faster-cl/1267209170583444/',
  },
  {
    outlet: 'LinkedIn',
    logo: '/media/logos/linkedin.png',
    title: 'Summit electric water blasters are going international',
    action: 'View',
    url: 'https://www.linkedin.com/posts/ray-tomlinson-05200527_summitbwts-electric-water-blasters-are-now-activity-7369582143099895811-dRLS',
  },
];

// Showcase grid order — photos open the lightbox (by photo index)
const galleryItems = [
  { type: 'photo', index: 0 },                                  // robot hero            2x2
  { type: 'photo', index: 1 },                                  // robot on facade       2x1
  { type: 'photo', index: 2 },                                  // robot ready to deploy 2x1
  { type: 'photo', index: 3 },                                  // e-water blaster       1x1
  { type: 'photo', index: 4 },                                  // on site               1x1
  { type: 'photo', index: 5 },                                  // vehicle-mounted       1x1
  { type: 'photo', index: 6 },                                  // robot machine         1x1
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_SMOOTH } },
};

export default function DiscoverPage() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <PageTransition>
      <Seo
        title="Discover — Robotic Building Wash in Action"
        description="See Summit BWT's battery-electric robotic building wash and Battery Electric Pressure Washer at work across New Zealand — plus coverage in the media. Precision over volume: we scrub, we don't just spray."
        path="/discover"
      />
      <ScrollParticles />
      <div className="relative z-[2] min-h-screen bg-[#0a0a0a]">
        <Navbar />

        <div className="px-6 md:px-10 pt-24 pb-24">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_SMOOTH }}
            className="mb-8"
          >
            <p className="text-white/15 text-[10px] font-light uppercase tracking-[0.3em] mb-1.5">Discover</p>
            <h1 className="text-lg md:text-xl font-extralight text-white tracking-[-0.02em]">
              Showcase
            </h1>
            <div className="h-px bg-white/20 mt-4 max-w-[160px]" />
          </motion.div>

          {/* Animated grid gallery */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[220px]"
          >
            {galleryItems.map((g, i) => {
              if (g.type === 'photo') {
                const photo = photos[g.index];
                return (
                  <motion.button
                    key={i}
                    variants={item}
                    onClick={() => setLightboxIndex(g.index)}
                    aria-label={`View ${photo.title}`}
                    className={`group relative block rounded-lg overflow-hidden cursor-pointer text-left ${photo.span}`}
                  >
                    <Photo
                      src={photo.image}
                      alt={photo.title}
                      sizes="(min-width: 768px) 50vw, 50vw"
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <p className="text-white text-sm font-light">{photo.title}</p>
                      <p className="text-white/50 text-xs font-extralight">{photo.subtitle}</p>
                    </div>
                    {/* Expand hint */}
                    <div className="absolute top-4 right-4 w-[32px] h-[32px] rounded-md bg-black/40 border border-white/[0.1] flex items-center justify-center text-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                      </svg>
                    </div>
                  </motion.button>
                );
              }

              return null;
            })}
          </motion.div>

          {/* Articles */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, ease: EASE_SMOOTH }}
            className="mt-24 mb-8"
          >
            <p className="text-white/15 text-[10px] font-light uppercase tracking-[0.3em] mb-1.5">In the media</p>
            <h2 className="text-lg md:text-xl font-extralight text-white tracking-[-0.02em]">
              Articles
            </h2>
            <div className="h-px bg-white/20 mt-4 max-w-[160px]" />
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4"
          >
            {articles.map((a) => (
              <motion.a
                key={a.url}
                variants={item}
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-10 p-5 min-h-[180px] bg-white/[0.02] border border-white/[0.05] rounded-lg hover:bg-white/[0.045] hover:border-white/[0.1] transition-all"
              >
                <img
                  src={a.logo}
                  alt={a.outlet}
                  loading="lazy"
                  decoding="async"
                  className="h-[20px] md:h-[24px] max-w-[120px] object-contain object-left brightness-0 invert opacity-45 group-hover:opacity-70 transition-opacity self-start"
                />
                <div>
                  <p className="text-white/50 text-[13px] font-light leading-snug group-hover:text-white/85 transition-colors">
                    {a.title}
                  </p>
                  <p className="text-white/25 text-[11px] font-light mt-2.5 group-hover:text-white/50 transition-colors">
                    {a.action} <span aria-hidden="true">&#8599;</span>
                  </p>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Photo lightbox */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <PhotoLightbox
              index={lightboxIndex}
              onClose={() => setLightboxIndex(null)}
              onNavigate={setLightboxIndex}
            />
          )}
        </AnimatePresence>

        <Footer />
      </div>
    </PageTransition>
  );
}
