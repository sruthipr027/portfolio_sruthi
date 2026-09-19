import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, ChevronDown, ChevronUp, Calendar, Building, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/experience';

export default function EngineeringTimeline() {
  const [expandedIndex, setExpandedIndex] = useState(0);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? -1 : index);
  };

  return (
    <section id="journey" className="py-24 bg-[#050507] border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="mb-16">
          <div className="font-mono text-xs text-purple-400 tracking-widest uppercase mb-2 flex items-center gap-2">
            <Briefcase className="w-3.5 h-3.5" />
            CAREER MILESTONES
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans">
            ENGINEERING JOURNEY
          </h2>
          <p className="text-neutral-400 text-sm font-sans mt-2 max-w-xl">
            From foundational MERN training to leading IoT, real-time telemetry, and AI systems engineering.
          </p>
        </div>

        {/* VERTICAL TIMELINE CONTAINER */}
        <div className="relative border-l-2 border-white/10 ml-4 sm:ml-8 space-y-10 pl-6 sm:pl-10">
          
          {EXPERIENCES.map((exp, idx) => {
            const isExpanded = expandedIndex === idx;

            return (
              <div key={exp.year} className="relative group">
                
                {/* TIMELINE NODE DOT */}
                <div 
                  onClick={() => toggleExpand(idx)}
                  className={`absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full border-2 cursor-pointer transition-all flex items-center justify-center ${
                    idx === 0 
                      ? 'bg-purple-600 border-purple-300 shadow-lg shadow-purple-900/50 scale-110' 
                      : 'bg-[#050507] border-white/30 group-hover:border-purple-400'
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full ${idx === 0 ? 'bg-white' : 'bg-purple-400'}`} />
                </div>

                {/* TIMELINE CARD */}
                <div className="tech-panel p-6 rounded-xl border border-white/10 tech-card-hover transition-all">
                  
                  {/* CARD HEADER */}
                  <div 
                    onClick={() => toggleExpand(idx)}
                    className="flex flex-col sm:flex-row sm:items-center justify-between cursor-pointer gap-2"
                  >
                    <div>
                      <div className="flex items-center gap-3 font-mono text-xs text-purple-400 mb-1">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.year}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-white/5 text-neutral-400 border border-white/10">
                          {exp.type}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white font-sans flex items-center gap-2">
                        <span>{exp.role}</span>
                        <span className="text-neutral-400 text-sm font-normal">@</span>
                        <span className="text-purple-300 text-base font-semibold">{exp.company}</span>
                      </h3>
                    </div>

                    <button 
                      className="self-start sm:self-center p-2 rounded bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
                      aria-label="Expand details"
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4 text-purple-400" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* SUMMARY */}
                  <p className="text-neutral-300 text-sm font-sans mt-3 font-light">
                    {exp.summary}
                  </p>

                  {/* TECH PILLS */}
                  <div className="flex flex-wrap gap-2 mt-4 font-mono text-[11px]">
                    {exp.tech.map((item) => (
                      <span key={item} className="px-2.5 py-1 rounded bg-[#0A0A0F] border border-white/10 text-neutral-300">
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* EXPANDABLE DETAILS */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden pt-4 mt-4 border-t border-white/10 space-y-2 font-sans text-xs text-neutral-300"
                      >
                        <div className="font-mono text-purple-400 text-[11px] font-semibold mb-2">KEY RESPONSIBILITIES & ACHIEVEMENTS:</div>
                        {exp.details.map((detail, dIdx) => (
                          <div key={dIdx} className="flex items-start gap-2 text-neutral-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
