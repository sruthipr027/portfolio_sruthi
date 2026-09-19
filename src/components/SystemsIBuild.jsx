import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Radio, Eye, Server, ArrowRight } from 'lucide-react';

export default function SystemsIBuild() {
  const systems = [
    {
      id: "01",
      title: "REAL-TIME WEB",
      icon: Globe,
      color: "from-purple-500/20 to-purple-900/10",
      accent: "text-purple-400",
      border: "hover:border-purple-500/50",
      badge: "Full Stack",
      tags: ["React", "Node.js", "WebSockets", "Redis", "REST APIs"],
      description: "Real-time dashboards, APIs and event-driven systems designed for responsive production applications."
    },
    {
      id: "02",
      title: "INDUSTRIAL IoT",
      icon: Radio,
      color: "from-cyan-500/20 to-cyan-900/10",
      accent: "text-cyan-400",
      border: "hover:border-cyan-500/50",
      badge: "Telemetry & Control",
      tags: ["MQTT", "WebSockets", "Sensors", "PLC", "Telemetry"],
      description: "Connected industrial systems that collect, process and visualize machine telemetry with sub-second responsiveness."
    },
    {
      id: "03",
      title: "AI & COMPUTER VISION",
      icon: Eye,
      color: "from-emerald-500/20 to-emerald-900/10",
      accent: "text-emerald-400",
      border: "hover:border-emerald-500/50",
      badge: "Perception & LLMs",
      tags: ["Python", "YOLOv8", "OpenCV", "Gemini API"],
      description: "Computer vision and AI pipelines for environmental monitoring, road hazard detection, and automated legal notice generation."
    },
    {
      id: "04",
      title: "CLOUD & INFRASTRUCTURE",
      icon: Server,
      color: "from-violet-500/20 to-indigo-900/10",
      accent: "text-indigo-400",
      border: "hover:border-indigo-500/50",
      badge: "DevOps & Deployments",
      tags: ["AWS", "Docker", "CI/CD", "Linux"],
      description: "Deploying scalable applications, containerized services, and cloud infrastructure for production environments."
    }
  ];

  return (
    <section id="systems-build" className="py-24 bg-[#050507] border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
          <div>
            <div className="font-mono text-xs text-purple-400 tracking-widest uppercase mb-2 flex items-center gap-2">
              <span className="w-2 h-2 bg-purple-500 rounded-full animate-ping"></span>
              CORE COMPETENCIES
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans">
              SYSTEMS I BUILD
            </h2>
          </div>
          <p className="text-neutral-400 text-sm font-sans max-w-md">
            Architecting end-to-end solutions connecting physical hardware, streaming telemetry, cloud servers, and intelligent models.
          </p>
        </div>

        {/* 4 SYSTEMS CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {systems.map((system, index) => {
            const IconComponent = system.icon;
            return (
              <motion.div
                key={system.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`tech-panel p-8 rounded-xl border border-white/10 ${system.border} tech-card-hover relative group overflow-hidden`}
              >
                {/* AMBIENT GRADIENT SHADOW */}
                <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-br ${system.color} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                <div className="relative z-10 space-y-6">
                  
                  {/* CARD TOP HEADER */}
                  <div className="flex items-center justify-between font-mono">
                    <span className="text-neutral-500 text-sm font-bold">{system.id}</span>
                    <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-400 text-[11px]">
                      {system.badge}
                    </span>
                  </div>

                  {/* ICON & TITLE */}
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg bg-[#0A0A0F] border border-white/10 ${system.accent}`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white font-sans tracking-wide">
                      {system.title}
                    </h3>
                  </div>

                  {/* DESCRIPTION */}
                  <p className="text-neutral-300 text-sm leading-relaxed font-sans font-light">
                    {system.description}
                  </p>

                  {/* TAGS MATRIX */}
                  <div className="pt-2 flex flex-wrap gap-2 font-mono text-xs">
                    {system.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded bg-[#07070B] border border-white/10 text-neutral-300 group-hover:border-white/20 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
