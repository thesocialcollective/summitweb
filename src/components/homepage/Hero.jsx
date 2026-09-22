import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE_SMOOTH } from '../../config/appConfig';
import Photo from '../common/Photo';

const cards = [
  {
    id: 'facade',
    image: '/media/img/robot-facade-new.webp',
    alt: 'Summit BWT robotic wash machine climbing a glass facade',
    // Robot sits right-of-centre — pull the mobile crop across to it
    objectClass: 'object-[70%_center] sm:object-center',
  },
  {
    id: 'vehicle',
    image: '/media/img/emini-kairangi-tray.webp',
    alt: 'Summit electric water blaster mounted in a vehicle tray',
    objectClass: 'object-[center_60%] sm:object-center',
  },
  {
    id: 'onsite',
    image: '/media/img/machine-ground.webp',
    alt: 'Summit machine on site',
    objectClass: 'object-center',
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // On mobile, show a single static photo (no card-stack / click-through)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const getCardStyle = (index) => {
    const pos = (index - activeIndex + cards.length) % cards.length;
    if (pos === 0) {
      // Front card — full size
      return { zIndex: 3, y: 0, scale: 1, opacity: 1 };
    } else if (pos === 1) {
      // Second card — peeking above
      return { zIndex: 2, y: -14, scale: 0.96, opacity: 0.5 };
    } else {
      // Third card — peeking further above
      return { zIndex: 1, y: -26, scale: 0.92, opacity: 0.3 };
    }
  };

  return (
    <section className="relative h-[100svh] bg-[#0a0a0a] flex flex-col">
      {/* Dark navbar space */}
      <div className="h-[72px] flex-shrink-0" />

      {/* Card stack area */}
      <div className="relative flex-1">
        {cards.map((card, index) => {
          // Mobile: render only the active photo, static and non-interactive
          if (isMobile && index !== activeIndex) return null;

          const style = getCardStyle(index);
          const isFront = (index - activeIndex + cards.length) % cards.length === 0;

          return (
            <motion.div
              key={card.id}
              animate={isMobile ? { y: 0, scale: 1, opacity: 1 } : {
                y: style.y,
                scale: style.scale,
                opacity: style.opacity,
              }}
              transition={{ duration: 0.5, ease: EASE_SMOOTH }}
              className={`absolute inset-0 rounded-t-[20px] md:rounded-t-[28px] overflow-hidden ${isMobile ? '' : 'cursor-pointer'}`}
              style={{ zIndex: style.zIndex }}
              onClick={() => {
                if (!isMobile && !isFront) setActiveIndex(index);
              }}
            >
              <Photo
                src={card.image}
                alt={card.alt}
                sizes="100vw"
                // The front card is the largest-contentful paint; the cards
                // stacked behind it are decoration and can load lazily.
                loading={isFront ? 'eager' : 'lazy'}
                fetchPriority={isFront ? 'high' : 'low'}
                decoding="async"
                className={`absolute inset-0 w-full h-full object-cover ${card.objectClass || 'object-center'}`}
              />

              {/* Overlay */}
              {isFront ? (
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/10" />
              ) : (
                <div className="absolute inset-0 bg-black/50" />
              )}
            </motion.div>
          );
        })}

        {/* Text overlay */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_SMOOTH }}
          className="absolute bottom-10 left-6 md:left-10 z-10 pointer-events-none"
        >
          <h1 className="text-[clamp(2.2rem,5.5vw,5rem)] font-extralight tracking-[-0.04em] leading-[1.02] text-white max-w-[750px]">
            Powering electric<br />building wash solutions
          </h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: EASE_SMOOTH }}
            className="h-px bg-white/40 mt-10 origin-left"
            style={{ maxWidth: '320px' }}
          />
        </motion.div>

        {/* Card indicators — hidden on mobile (single static photo) */}
        <div className="absolute bottom-4 right-6 md:right-10 z-10 hidden sm:flex items-center gap-2">
          {cards.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-8 h-1 rounded-full transition-all duration-300 ${
                i === activeIndex ? 'bg-white/60' : 'bg-white/15 hover:bg-white/30'
              }`}
              aria-label={`View card ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
