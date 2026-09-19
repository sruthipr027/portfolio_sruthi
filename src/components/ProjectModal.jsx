import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Layers, AlertCircle, Image as ImageIcon } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  useEffect(() => {
    setActiveImgIndex(0);
  }, [project]);

  if (!project) return null;

  const imagesList = project.images && project.images.length > 0 
    ? project.images 
    : (project.image ? [project.image] : []);

  const currentImage = imagesList[activeImgIndex] || project.image;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 overflow-y-auto bg-black/80 backdrop-blur-xl">
        
        {/* MODAL CONTAINER */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="bg-[#0A0A0F] border border-white/15 rounded-2xl w-full max-w-5xl max-h-[92vh] overflow-y-auto shadow-2xl space-y-8 p-6 sm:p-10 relative font-sans text-neutral-200"
        >
          
          {/* CLOSE BUTTON */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-lg bg-white/10 hover:bg-white/20 text-neutral-300 hover:text-white transition-colors focus:outline-none z-20"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* HEADER INFO */}
          <div className="space-y-3 font-mono">
            <div className="flex items-center gap-3 text-xs">
              <span className="px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/40 text-purple-300 font-bold">
                {project.category}
              </span>
              <span className="text-neutral-500">PROJECT ID: {project.id}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-sans tracking-tight">
              {project.name}
            </h2>
            <p className="text-neutral-400 text-sm font-sans font-light leading-relaxed">
              {project.tagline}
            </p>
          </div>

          {/* PROJECT SCREENSHOT GALLERY */}
          {imagesList.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between font-mono text-xs text-neutral-400">
                <span className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-purple-400" />
                  <span>SYSTEM SCREENSHOT DEMO GALLERY ({activeImgIndex + 1} / {imagesList.length})</span>
                </span>
              </div>

              {/* MAIN SCREENSHOT DISPLAY */}
              <div className="relative rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl max-h-[460px] flex items-center justify-center">
                <img 
                  src={currentImage} 
                  alt={`${project.name} preview ${activeImgIndex + 1}`}
                  className="w-full h-full object-contain max-h-[440px] rounded-lg"
                />
              </div>

              {/* THUMBNAIL SWITCHER TABS */}
              {imagesList.length > 1 && (
                <div className="flex items-center gap-3 pt-2 font-mono text-xs overflow-x-auto pb-1">
                  {imagesList.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImgIndex(idx)}
                      className={`relative rounded-lg overflow-hidden border-2 transition-all h-16 w-24 flex-shrink-0 ${
                        activeImgIndex === idx
                          ? 'border-purple-500 ring-2 ring-purple-400/50 scale-105 opacity-100'
                          : 'border-white/10 opacity-60 hover:opacity-100 hover:border-white/30'
                      }`}
                    >
                      <img src={img} alt={`thumb ${idx}`} className="w-full h-full object-cover" />
                      <span className="absolute bottom-0.5 right-1 text-[9px] bg-black/80 px-1 rounded text-cyan-300 font-bold">
                        #{idx + 1}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* GRID: PROBLEM & IMPACT */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
            <div className="p-5 rounded-xl bg-[#050507] border border-white/10 space-y-2">
              <div className="text-purple-400 font-bold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-purple-400" />
                <span>THE PROBLEM</span>
              </div>
              <p className="text-neutral-300 font-sans text-xs leading-relaxed font-light">
                {project.problem}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#050507] border border-white/10 space-y-2">
              <div className="text-emerald-400 font-bold flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>BUSINESS & OPERATIONAL IMPACT</span>
              </div>
              <p className="text-neutral-300 font-sans text-xs leading-relaxed font-light">
                {project.impact}
              </p>
            </div>
          </div>

          {/* ANIMATED PIPELINE DIAGRAM */}
          <div className="p-6 rounded-xl bg-[#050507] border border-purple-500/30 space-y-4 font-mono text-xs">
            <div className="text-neutral-400 font-bold flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-400" />
              <span>SYSTEM ARCHITECTURE PIPELINE</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {project.dataFlow.map((step) => (
                <div key={step.step} className="p-3 rounded bg-[#0A0A0F] border border-white/10 space-y-1">
                  <div className="text-[10px] text-purple-400 font-bold">STEP {step.step}</div>
                  <div className="font-bold text-white text-xs">{step.node}</div>
                  <div className="text-[10px] text-cyan-400">{step.tech}</div>
                  <div className="text-[11px] text-neutral-400 font-sans line-clamp-2 mt-1">{step.detail}</div>
                </div>
              ))}
            </div>
          </div>

          {/* DETAILED SYSTEM OVERVIEW */}
          <div className="space-y-3 font-sans">
            <h3 className="text-lg font-bold text-white font-mono uppercase text-xs text-purple-400">
              SYSTEM IMPLEMENTATION & ENGINEERING APPROACH
            </h3>
            <p className="text-neutral-300 text-sm leading-relaxed font-light">
              {project.system}
            </p>
          </div>

          {/* TECHNOLOGY STACK MATRIX */}
          <div className="space-y-3 font-mono text-xs">
            <div className="text-neutral-400 uppercase font-bold text-[11px]">TECHNOLOGIES UTILIZED</div>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="px-3 py-1 rounded bg-purple-950/30 border border-purple-500/30 text-purple-200 font-semibold">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* MODAL FOOTER */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono text-xs text-neutral-500">
            <span>VERIFIED ENGINEERING CASE STUDY</span>
            <button
              onClick={onClose}
              className="px-5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors font-bold"
            >
              CLOSE CASE STUDY
            </button>
          </div>

        </motion.div>

      </div>
    </AnimatePresence>
  );
}
