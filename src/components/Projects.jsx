import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, Search, ArrowUpRight, Eye } from 'lucide-react';
import { PROJECTS, CATEGORIES } from '../data/projects';

export default function Projects({ onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = PROJECTS.filter(project => {
    const matchesCategory = selectedCategory === "All" || project.category.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.techStack.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          project.problem.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-24 bg-[#050507] border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-4 md:space-y-0">
          <div>
            <div className="font-mono text-xs text-purple-400 tracking-widest uppercase mb-2 flex items-center gap-2">
              <FolderGit2 className="w-3.5 h-3.5" />
              ENGINEERING PORTFOLIO & SCREENSHOT DEMOS
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans">
              SELECTED SYSTEMS
            </h2>
          </div>
          <p className="text-neutral-400 text-sm font-sans max-w-md">
            11 production engineering case studies featuring live screenshots, system architecture pipelines, and verified operational metrics.
          </p>
        </div>

        {/* CONTROLS: CATEGORY FILTERS & SEARCH */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10 font-mono text-xs">
          
          {/* CATEGORY TABS */}
          <div className="flex flex-wrap gap-1.5 p-1 bg-[#0A0A0F] border border-white/10 rounded-lg">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-md transition-all ${
                  selectedCategory === cat
                    ? 'bg-purple-600 text-white font-semibold shadow-md'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* SEARCH BAR */}
          <div className="relative">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by tech or keyword..."
              className="pl-9 pr-4 py-2 bg-[#0A0A0F] border border-white/10 focus:border-purple-500/50 rounded-lg text-white font-mono text-xs focus:outline-none w-full md:w-64"
            />
          </div>

        </div>

        {/* PROJECT EXPLORER GRID WITH REAL SCREENSHOT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onClick={() => onSelectProject(project)}
              className="tech-panel rounded-2xl border border-white/10 overflow-hidden tech-card-hover cursor-pointer flex flex-col justify-between group relative bg-[#090912] shadow-xl"
            >
              <div>
                
                {/* PROJECT IMAGE PREVIEW WITH HOVER ZOOM */}
                {project.image && (
                  <div className="relative h-48 w-full overflow-hidden bg-black/60 border-b border-white/10 group-hover:border-purple-500/40 transition-colors">
                    <img 
                      src={project.image} 
                      alt={project.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090912] via-transparent to-black/30 pointer-events-none" />

                    {/* OVERLAY BADGE */}
                    <div className="absolute top-3 left-3 flex items-center gap-2 font-mono text-[10px]">
                      <span className="px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-purple-500/40 text-purple-300 font-bold">
                        {project.category}
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-mono text-[10px] bg-purple-950/90 border border-purple-400/50 text-purple-200 px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-lg">
                      <Eye className="w-3 h-3 text-cyan-300" />
                      <span>VIEW FULL DEMO</span>
                    </div>
                  </div>
                )}

                <div className="p-6 space-y-4">
                  
                  {/* HEADER: ID & ARROW */}
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-purple-400 font-bold tracking-wider">{project.id.toUpperCase()}</span>
                    <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-purple-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  {/* PROJECT NAME & TAGLINE */}
                  <div>
                    <h3 className="text-xl font-bold text-white font-sans group-hover:text-purple-300 transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-neutral-400 text-xs font-sans mt-1 leading-relaxed">
                      {project.tagline}
                    </p>
                  </div>

                  {/* METRICS & SYSTEM HIGHLIGHT */}
                  <div className="p-3 rounded-xl bg-[#050507] border border-white/5 space-y-2 font-mono text-xs">
                    <div>
                      <span className="text-neutral-500 text-[10px] block uppercase">PROBLEM</span>
                      <span className="text-neutral-300 line-clamp-2 text-[11px] font-sans">{project.problem}</span>
                    </div>
                    <div>
                      <span className="text-purple-400 text-[10px] block uppercase">IMPACT</span>
                      <span className="text-emerald-400 font-medium text-[11px] font-sans">{project.impact}</span>
                    </div>
                  </div>

                </div>

              </div>

              {/* FOOTER TECH STACK TAGS */}
              <div className="px-6 pb-6 pt-2 border-t border-white/10 flex flex-wrap gap-1.5 font-mono text-[10px]">
                {project.techStack.map((tech) => (
                  <span key={tech} className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-neutral-300">
                    {tech}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}