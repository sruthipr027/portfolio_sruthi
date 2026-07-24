import { useEffect, useState } from 'react';

const ParallaxWrapper = ({ children }) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <div
      className="relative"
      style={{
        scrollBehavior: prefersReducedMotion ? 'auto' : 'smooth',
      }}
    >
      {children}
    </div>
  );
};

export default ParallaxWrapper;
