import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const ScrollLinkedCard = ({ children, index }) => {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 80%', 'end 20%'],
  });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Smooth scroll-linked animations with spring physics
  const scaleSpring = useSpring(
    useTransform(
      scrollYProgress,
      [0, 0.5, 1],
      [0.95, 1, 1]
    ),
    { stiffness: 100, damping: 30, restDelta: 0.001 }
  );

  const opacitySpring = useSpring(
    useTransform(
      scrollYProgress,
      [0, 0.2, 1],
      [0.8, 1, 1]
    ),
    { stiffness: 100, damping: 30, restDelta: 0.001 }
  );

  const ySpring = useSpring(
    useTransform(
      scrollYProgress,
      [0, 0.5, 1],
      [20 * (index + 1), 0, -10 * (index + 1)]
    ),
    { stiffness: 100, damping: 30, restDelta: 0.001 }
  );

  if (prefersReducedMotion) {
    return (
      <motion.div
        ref={cardRef}
        className="relative"
        style={{ willChange: 'transform, opacity' }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={cardRef}
      style={{
        scale: scaleSpring,
        opacity: opacitySpring,
        y: ySpring,
        willChange: 'transform, opacity',
      }}
      className="relative"
    >
      {children}
    </motion.div>
  );
};

export default ScrollLinkedCard;
