import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FileJson, FileText, FileCode, X } from 'lucide-react';

const HorizontalScroll = ({ children, scrollYProgress: parentScrollYProgress }) => {
  const containerRef = useRef(null);
  const [activeTab, setActiveTab] = useState(0);

  // Fallback scroll if not passed from parent
  const { scrollYProgress: localScroll } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scrollYProgress = parentScrollYProgress || localScroll;

  // Map scroll progress to horizontal translation (4 panels = translate 0% to -75%)
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  // Detect active tab based on scroll progress
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      if (v < 0.25) {
        setActiveTab(0);
      } else if (v < 0.5) {
        setActiveTab(1);
      } else if (v < 0.75) {
        setActiveTab(2);
      } else {
        setActiveTab(3);
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const tabs = [
    { label: 'skills.json', ext: 'json', iconColor: 'text-amber-500', Icon: FileJson },
    { label: 'experience.md', ext: 'md', iconColor: 'text-sky-400', Icon: FileText },
    { label: 'projects.jsx', ext: 'jsx', iconColor: 'text-cyan-400', Icon: FileCode },
    { label: 'contact.ts', ext: 'ts', iconColor: 'text-blue-400', Icon: FileCode }
  ];

  const handleTabClick = (index) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const topOfContainer = rect.top + window.scrollY;
    const totalScrollableHeight = containerRef.current.offsetHeight - window.innerHeight;
    
    // We map tabs [0, 1, 2, 3] to progress values [0, 0.33, 0.66, 1.0]
    const targetScrollY = topOfContainer + totalScrollableHeight * (index * 0.33);

    window.scrollTo({
      top: targetScrollY + 5,
      behavior: 'smooth'
    });
  };

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-[#111214]">
      {/* Sticky viewport container */}
      <div className="sticky top-0 h-screen w-screen overflow-hidden flex flex-col pt-16 bg-[#111214]">
        {/* VS Code Style Tab Bar */}
        <div className="h-10 border-b border-zinc-800 bg-[#141517] flex items-center select-none z-30 shrink-0 font-mono text-[11px] overflow-x-auto no-scrollbar">
          {tabs.map((tab, idx) => {
            const TabIcon = tab.Icon;
            const isActive = activeTab === idx;

            return (
              <button
                key={tab.label}
                onClick={() => handleTabClick(idx)}
                className={`flex items-center justify-between h-full px-4 border-r border-zinc-800 gap-2.5 transition-colors duration-150 select-none relative w-40 sm:w-48 text-left ${
                  isActive
                    ? 'bg-[#111214] text-[#EDEDEC]'
                    : 'bg-[#141517] text-zinc-500 hover:text-zinc-300 hover:bg-[#1a1b1f]'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <TabIcon size={14} className={tab.iconColor} />
                  <span className="truncate">{tab.label}</span>
                </div>
                
                {/* VS Code Close Tab Button */}
                <span className="p-0.5 rounded hover:bg-zinc-800 text-zinc-550 hover:text-zinc-350 transition-colors">
                  <X size={10} />
                </span>
              </button>
            );
          })}
          {/* Empty spacer filling the rest of the tab bar */}
          <div className="flex-grow h-full bg-[#141517] border-b border-zinc-800" />
        </div>

        {/* Panel slider wrapper */}
        <div className="flex-grow overflow-hidden relative bg-[#111214]">
          <motion.div
            style={{ x, willChange: 'transform' }}
            className="flex h-full w-[400vw] shrink-0 bg-[#111214]"
          >
            {React.Children.map(children, (child) => {
              if (React.isValidElement(child)) {
                return React.cloneElement(child, { scrollYProgress });
              }
              return child;
            })}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HorizontalScroll;
