import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ZoomContainer = ({ children }) => {
  const containerRef = useRef(null);

  // Track scroll progress of the entire zoom section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // 1. Bezel (Monitor Outer Frame) animations
  // Gently zooms from 1x to 2.5x and fades out cleanly
  const bezelScale = useTransform(scrollYProgress, [0, 0.75, 1], [1, 2.2, 2.5]);
  const bezelOpacity = useTransform(scrollYProgress, [0, 0.5, 0.75], [1, 1, 0]);

  // 2. Screen Content (children browser content) animations
  // Zooms slightly slower to give a subtle depth effect and cross-fades
  const contentScale = useTransform(scrollYProgress, [0, 0.75, 1], [1, 1.05, 1.1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6, 0.85, 1], [1, 1, 0, 0]);

  return (
    <div ref={containerRef} className="relative h-[200vh] bg-[#111214]">
      {/* Pinned Sticky viewport wrapper */}
      <div className="sticky top-0 h-screen w-screen overflow-hidden flex items-center justify-center bg-[#111214]">
        
        {/* Render children inside monitor bezel and screen */}
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child)) {
            return React.cloneElement(child, {
              bezelScale,
              bezelOpacity,
              contentScale,
              contentOpacity,
            });
          }
          return child;
        })}
      </div>
    </div>
  );
};

export default ZoomContainer;
