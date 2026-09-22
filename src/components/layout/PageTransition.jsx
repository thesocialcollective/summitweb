import { motion } from 'framer-motion';
import { EASE_SMOOTH } from '../../config/appConfig';

export default function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: EASE_SMOOTH }}
      style={{ backgroundColor: '#050505' }}
    >
      {children}
    </motion.div>
  );
}
