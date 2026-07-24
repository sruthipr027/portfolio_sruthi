import { useRef } from 'react';
import { motion, useSpring, useTransform, useMotionValue } from 'framer-motion';

const Experience = ({ scrollYProgress }) => {
  const timelineRef = useRef(null);

  // Setup progress mapping for the timeline line.
  const fallbackScroll = useMotionValue(0.35);
  const activeScroll = scrollYProgress || fallbackScroll;
  const timelineProgress = useTransform(activeScroll, [0.25, 0.45], [0, 1]);

  const scaleY = useSpring(timelineProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const experiences = [
    {
      role: 'Software Head',
      company: 'Ebhoom',
      period: '02/2025 – Present',
      description: 'Supervising sprints, architecting microservice infrastructures, and directing automated computer vision pipelines.',
      type: 'current',
      highlights: ['Team Leadership', 'Architecture', 'AI/CV Models', 'System Ops'],
    },
    {
      role: 'Junior Developer',
      company: 'Ebhoom',
      period: '08/2024 – 01/2025',
      duration: '6 mos',
      description: 'Engineered real-time telemetry dashboards for pollution monitoring, sync logs, and device profiles.',
      type: 'junior',
      highlights: ['IoT Systems', 'WebSockets', 'Dashboard UI', 'APIs'],
    },
    {
      role: 'MERN Stack Trainee',
      company: 'Luminar Technolab',
      period: '07/2023 – 02/2024',
      duration: '8 mos',
      description: 'Acquired foundation in React/Node engineering, API controllers, database schemas, and clean state handling.',
      type: 'internship',
      highlights: ['React', 'Node.js', 'MongoDB', 'Express'],
    }
  ];

  return (
    <section
      id="experience"
      className="w-[100vw] h-full shrink-0 flex items-center justify-center relative overflow-y-auto py-12 bg-[#111214] font-sans border-r border-zinc-900"
    >
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 w-full flex flex-col justify-center">
        {/* Header */}
        <div className="mb-10 select-none">
          <span className="text-[10px] tracking-[0.3em] text-[#3B4B8C] font-mono uppercase block font-semibold">02 / experience</span>
          <h2 className="text-3xl font-extralight text-[#EDEDEC] tracking-tight mt-2">
            Professional Experience
          </h2>
        </div>

        {/* Timeline wrapper */}
        <div
          ref={timelineRef}
          className="relative max-h-[58vh] overflow-y-auto pr-2 pl-4 [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-zinc-800 [&::-webkit-scrollbar-thumb]:rounded-full"
        >
          {/* Subtle Vertical Track Line */}
          <div className="absolute left-[9px] top-1 bottom-1 w-[1px] bg-zinc-800/80 z-0" />
          
          {/* Animated active segment */}
          <motion.div
            style={{
              scaleY,
              originY: 0,
              willChange: 'transform',
            }}
            className="absolute left-[9px] top-1 w-[1.5px] bg-[#3B4B8C] z-0 h-[92%]"
          />

          {/* Experience list */}
          <div className="space-y-8 relative z-10 pl-6">
            {experiences.map((exp, index) => {
              const isCurrent = exp.type === 'current';
              const isJunior = exp.type === 'junior';
              const isIntern = exp.type === 'internship';

              // Assign custom border/bg styling based on role type
              let cardStyles = 'border-zinc-800 bg-[#151618]/70 hover:border-zinc-700/80 hover:bg-[#151618]';
              let roleDotColor = 'bg-zinc-700';
              let badgeText = null;

              if (isCurrent) {
                cardStyles = 'border-emerald-500/25 bg-gradient-to-br from-[#12221b]/80 to-[#121315]/80 hover:border-emerald-500/35 shadow-[0_4px_25px_rgba(16,185,129,0.04)]';
                roleDotColor = 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]';
                badgeText = <span className="px-1.5 py-0.5 rounded text-[8px] bg-emerald-500/10 text-emerald-400 font-mono uppercase tracking-wider font-semibold border border-emerald-500/20">current</span>;
              } else if (isJunior) {
                cardStyles = 'border-blue-500/15 bg-gradient-to-br from-[#111927]/60 to-[#121315]/80 hover:border-blue-500/25';
                roleDotColor = 'bg-blue-400';
                badgeText = <span className="px-1.5 py-0.5 rounded text-[8px] bg-blue-500/10 text-blue-450 font-mono uppercase tracking-wider font-semibold border border-blue-500/20">junior</span>;
              } else if (isIntern) {
                cardStyles = 'border-amber-500/15 bg-[#151618]/70 hover:border-amber-500/25 hover:bg-[#151618]';
                roleDotColor = 'bg-amber-400';
                badgeText = <span className="px-1.5 py-0.5 rounded text-[8px] bg-amber-500/10 text-amber-550 font-mono uppercase tracking-wider font-semibold border border-amber-500/20">trainee</span>;
              }

              return (
                <div key={index} className="relative flex gap-6">
                  {/* Timeline node */}
                  <div className="absolute -left-[30px] top-[7px] w-2.5 h-2.5 rounded-full border border-zinc-800 bg-[#111214] flex items-center justify-center">
                    <div className={`w-1.5 h-1.5 rounded-full ${roleDotColor}`} />
                  </div>

                  {/* Card Content */}
                  <div className="flex-grow">
                    <div className={`p-5 rounded-xl border transition-all duration-300 ${cardStyles}`}>
                      {/* Title row */}
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-semibold text-[#EDEDEC]">
                            {exp.role}
                          </h3>
                          {badgeText}
                        </div>
                        <span className="text-[10px] text-zinc-500 font-mono">
                          {exp.period}
                        </span>
                      </div>

                      {/* Company & Details */}
                      <p className="text-xs text-[#3B4B8C] font-mono mb-2">
                        {exp.company}
                      </p>

                      <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      {/* Highlights */}
                      <div className="flex flex-wrap gap-1.5 select-none">
                        {exp.highlights.map((h, idx) => {
                          let highlightStyle = 'bg-[#111214] text-zinc-500 border border-zinc-800/40';
                          if (isCurrent) {
                            highlightStyle = 'bg-emerald-500/5 text-emerald-450 border border-emerald-500/20';
                          } else if (isJunior) {
                            highlightStyle = 'bg-blue-500/5 text-blue-400 border border-blue-500/20';
                          } else if (isIntern) {
                            highlightStyle = 'bg-amber-500/5 text-amber-400 border border-amber-500/20';
                          }
                          return (
                            <span
                              key={idx}
                              className={`px-2 py-0.5 text-[9px] font-mono rounded ${highlightStyle}`}
                            >
                              {h.toLowerCase()}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;