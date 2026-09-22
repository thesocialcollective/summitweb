import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import PhotoLightbox from '../common/PhotoLightbox';
import Photo from '../common/Photo';
import { galleryPhotos } from '../common/galleryPhotos';

// Portrait cards doubled so the CSS keyframe can loop seamlessly at -50%.
const wheel = [...galleryPhotos, ...galleryPhotos];

export default function GalleryWheel() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <section className="relative bg-[#0a0a0a] border-b border-white/[0.05]">
      <div className="py-20 md:py-24">
        {/* Infinite portrait wheel */}
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
          <div
            className="flex w-max hover:[animation-play-state:paused] motion-reduce:[animation:none]"
            style={{ animation: 'gallery-wheel 55s linear infinite' }}
          >
            {wheel.map((p, i) => {
              const photoIndex = i % galleryPhotos.length;
              return (
                <button
                  key={i}
                  onClick={() => setLightboxIndex(photoIndex)}
                  aria-label={`Open ${p.title}`}
                  className="group relative flex-shrink-0 w-[220px] md:w-[280px] h-[320px] md:h-[400px] overflow-hidden text-left"
                >
                  <Photo
                    src={p.image}
                    alt={p.title}
                    sizes="(min-width: 768px) 280px, 220px"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-black/10 opacity-80 group-hover:opacity-95 transition-opacity" />
                  <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm border border-white/[0.12] flex items-center justify-center text-white/70 opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                    </svg>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white text-[14px] font-light leading-snug">{p.title}</p>
                    <p className="text-white/50 text-[12px] font-extralight mt-0.5">{p.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </div>
          <style>{`
            @keyframes gallery-wheel {
              from { transform: translateX(0); }
              to { transform: translateX(-50%); }
            }
          `}</style>
        </div>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <PhotoLightbox
            index={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onNavigate={setLightboxIndex}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
