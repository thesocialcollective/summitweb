import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { SCROLL_TRIGGER_THRESHOLD } from '../config/appConfig';

export function useScrollAnimation(options = {}) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    amount: options.threshold ?? SCROLL_TRIGGER_THRESHOLD,
    ...options,
  });
  return { ref, isInView };
}
