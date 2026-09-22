import { motion, useReducedMotion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { EASE_SMOOTH } from '../../config/appConfig';

export default function AnimatedSection({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  duration = 0.4,
}) {
  const { ref, isInView } = useScrollAnimation();
  const prefersReduced = useReducedMotion();

  const offsets = {
    up: { y: 14 },
    down: { y: -14 },
    left: { x: 14 },
    right: { x: -14 },
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, ...offsets[direction] }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: prefersReduced ? 0 : duration, delay: prefersReduced ? 0 : delay, ease: EASE_SMOOTH }}
    >
      {children}
    </motion.div>
  );
}
