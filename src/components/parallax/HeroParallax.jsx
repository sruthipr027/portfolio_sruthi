import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const HeroParallax = ({ children }) => {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Layer 1 (Deep Background): 0.2x scroll speed
  const layer1Y = useTransform(
    scrollY,
    [0, 800],
    [0, 160],
    { clamp: true }
  );

  // Layer 2 (Midground): 0.5x scroll speed + opacity fade
  const layer2Y = useTransform(
    scrollY,
    [0, 600],
    [0, 300],
    { clamp: true }
  );

  const layer2Opacity = useTransform(
    scrollY,
    [0, 400, 600],
    [1, 0.5, 0],
    { clamp: true }
  );

  // Layer 3 (Foreground): Normal scroll speed (1x)
  const layer3Y = useTransform(
    scrollY,
    [0, 400],
    [0, 400],
    { clamp: true }
  );

  if (isMobile) {
    return (
      <section
        ref={containerRef}
        className="relative min-h-screen overflow-hidden"
      >
        {children}
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden"
    >
      {/* Layer 1: Deep Background (Grid Mesh Pattern) */}
      {!prefersReducedMotion && (
        <motion.div
          style={{
            y: layer1Y,
            willChange: 'transform',
          }}
          className="absolute inset-0 pointer-events-none"
        >
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `
                linear-gradient(0deg, transparent 24%, rgba(59, 130, 246, 0.15) 25%, rgba(59, 130, 246, 0.15) 26%, transparent 27%, transparent 74%, rgba(59, 130, 246, 0.15) 75%, rgba(59, 130, 246, 0.15) 76%, transparent 77%, transparent),
                linear-gradient(90deg, transparent 24%, rgba(59, 130, 246, 0.15) 25%, rgba(59, 130, 246, 0.15) 26%, transparent 27%, transparent 74%, rgba(59, 130, 246, 0.15) 75%, rgba(59, 130, 246, 0.15) 76%, transparent 77%, transparent)
              `,
              backgroundSize: '50px 50px',
            }}
          />
        </motion.div>
      )}

      {/* Layer 2: Midground (Abstract Geometric Shapes) */}
      {!prefersReducedMotion && (
        <motion.div
          style={{
            y: layer2Y,
            opacity: layer2Opacity,
            willChange: 'transform, opacity',
          }}
          className="absolute inset-0 pointer-events-none"
        >
          <div
            className="absolute top-20 left-10 text-8xl font-light text-blue-400/20"
            style={{ fontWeight: 300, letterSpacing: '-0.05em' }}
          >
            CREATE
          </div>
          <div
            className="absolute bottom-32 right-20 text-7xl font-light text-purple-400/15"
            style={{ fontWeight: 300, letterSpacing: '-0.05em' }}
          >
            BUILD
          </div>
        </motion.div>
      )}

      {/* Layer 3: Foreground (Main Content) */}
      <motion.div
        style={{
          y: !prefersReducedMotion ? layer3Y : 0,
          willChange: 'transform',
        }}
        className="relative z-10"
      >
        {children}
      </motion.div>
    </section>
  );
};

export default HeroParallax;
