import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE_SMOOTH } from '../../config/appConfig';
import { galleryPhotos as photos } from './galleryPhotos';
import Photo from './Photo';

// Full-screen photo carousel shared by the Discover page and the homepage
// image wheel. Controlled via `index` (null = closed).
export default function PhotoLightbox({ index, onClose, onNavigate }) {
  const photo = photos[index];

  const prev = useCallback(() => onNavigate((index - 1 + photos.length) % photos.length), [index, onNavigate]);
  const next = useCallback(() => onNavigate((index + 1) % photos.length), [index, onNavigate]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, prev, next]);

  if (photo == null) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EASE_SMOOTH }}
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex flex-col"
      onClick={onClose}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 md:px-10 h-[72px] flex-shrink-0">
        <p className="text-white/30 text-[12px] font-light tracking-wide">
          {index + 1} <span className="text-white/15">/ {photos.length}</span>
        </p>
        <button
          onClick={onClose}
          aria-label="Close"
          className="w-[40px] h-[40px] rounded-lg border border-white/[0.08] flex items-center justify-center text-white/40 hover:text-white hover:bg-white/[0.05] transition-all"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Image */}
      <div className="flex-1 flex items-center justify-center px-16 md:px-24 min-h-0 relative">
        {/* Prev */}
        <button
          onClick={(e) => { e.stopPropagation(); prev(); }}
          aria-label="Previous photo"
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-[44px] h-[44px] rounded-lg border border-white/[0.08] flex items-center justify-center text-white/40 hover:text-white hover:bg-white/[0.05] transition-all"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.3, ease: EASE_SMOOTH }}
            className="max-h-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <Photo
              src={photo.image}
              alt={photo.title}
              sizes="90vw"
              className="max-h-[calc(100svh-260px)] max-w-full w-auto h-auto object-contain rounded-lg"
            />
            <div className="mt-5 text-center">
              <p className="text-white text-sm font-light">{photo.title}</p>
              <p className="text-white/40 text-xs font-extralight mt-0.5">{photo.subtitle}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Next */}
        <button
          onClick={(e) => { e.stopPropagation(); next(); }}
          aria-label="Next photo"
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-[44px] h-[44px] rounded-lg border border-white/[0.08] flex items-center justify-center text-white/40 hover:text-white hover:bg-white/[0.05] transition-all"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      {/* Thumbnail strip */}
      <div
        className="flex-shrink-0 flex justify-center gap-2 px-6 pb-6 pt-4 overflow-x-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {photos.map((p, i) => (
          <button
            key={p.image}
            onClick={() => onNavigate(i)}
            aria-label={p.title}
            className={`relative w-[64px] h-[44px] rounded-md overflow-hidden flex-shrink-0 transition-all duration-200 ${
              i === index ? 'ring-1 ring-white/60 opacity-100' : 'opacity-35 hover:opacity-70'
            }`}
          >
            <Photo src={p.image} alt="" sizes="64px" loading="lazy" decoding="async" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </motion.div>
  );
}
