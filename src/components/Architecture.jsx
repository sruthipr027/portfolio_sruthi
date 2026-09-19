import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Network, Eye, Cpu, Database, Server, Smartphone, ArrowDown, Sparkles } from 'lucide-react';

export default function Architecture() {
  const [activePipeline, setActivePipeline] = useState('iot');
  const [hoveredStep, setHoveredStep] = useState(null);

  const iotNodes = [
    { id: 'devices', title: 'IoT Edge Devices', tech: 'Sensors / PLCs', desc: 'Continuous environmental data collection (emissions, flow rates, temperature)' },
    { id: 'gateway', title: 'MQTT / WS Gateway', tech: 'EMQX / WebSockets', desc: 'Bi-directional pub/sub message broker with low overhead & sub-50ms latency' },
    { id: 'api', title: 'Node.js Core API', tech: 'Express / Node Streams', desc: 'Ingestion validation, rate-limiting, business rules execution, and authentication' },
    { id: 'storage', title: 'Timeseries & Cache', tech: 'MongoDB + Redis', desc: 'Timeseries persistence for long-term audits + Redis sub-second caching' },
    { id: 'ui', title: 'React Control UI', tech: 'React + Canvas', desc: '60fps live monitoring dashboard with exceedance gauges & historical charts' }
  ];

  const aiNodes = [
    { id: 'cctv', title: 'Surveillance / Cam Feeds', tech: 'RTSP Video Streams', desc: 'High-speed camera video input from roads or industrial smokestacks' },
    { id: 'python', title: 'Python Pipeline', tech: 'OpenCV Frame Extractor', desc: 'Extracts keyframes, normalizes resolution, and feeds inferencing loop' },
    { id: 'yolo', title: 'YOLOv8 Detection', tech: 'PyTorch / YOLOv8', desc: 'Identifies road damage/potholes or industrial plume smoke opacity in real time' },
    { id: 'llm', title: 'AI Audit Generator', tech: 'Gemini API', desc: 'Drafts formal regulatory inspection notices and calculates violation compensation' },
    { id: 'board', title: 'Government Board UI', tech: 'React Inspection Portal', desc: 'Alerts authority officers with visual bounding box proof and draft legal notices' }
  ];

  const currentNodes = activePipeline === 'iot' ? iotNodes : aiNodes;

  return (
    <section id="architecture" className="py-24 bg-[#050507] border-b border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
          <div>
            <div className="font-mono text-xs text-purple-400 tracking-widest uppercase mb-2 flex items-center gap-2">
              <Network className="w-3.5 h-3.5" />
              SYSTEM DESIGN & DATA PIPELINES
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans">
              HOW I THINK ABOUT SYSTEMS
            </h2>
          </div>
          <p className="text-neutral-400 text-sm font-sans max-w-md">
            Interactive system architecture diagrams illustrating telemetry ingestion and AI computer vision processing pipelines.
          </p>
        </div>

        {/* PIPELINE TOGGLE TABS */}
        <div className="flex items-center gap-3 mb-10 font-mono text-xs">
          <button
            onClick={() => setActivePipeline('iot')}
            className={`px-5 py-2.5 rounded-lg border transition-all ${
              activePipeline === 'iot'
                ? 'bg-purple-600 text-white border-purple-400 font-bold shadow-lg shadow-purple-950/50'
                : 'bg-[#0A0A0F] border-white/10 text-neutral-400 hover:text-white'
            }`}
          >
            01. IoT TELEMETRY & WEBSOCKET PIPELINE
          </button>
          <button
            onClick={() => setActivePipeline('ai')}
            className={`px-5 py-2.5 rounded-lg border transition-all ${
              activePipeline === 'ai'
                ? 'bg-cyan-600 text-white border-cyan-400 font-bold shadow-lg shadow-cyan-950/50'
                : 'bg-[#0A0A0F] border-white/10 text-neutral-400 hover:text-white'
            }`}
          >
            02. AI COMPUTER VISION PIPELINE
          </button>
        </div>

        {/* ARCHITECTURE DIAGRAM BOARD */}
        <div className="tech-panel p-8 rounded-xl border border-white/10 space-y-8">
          
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="text-purple-400 font-bold uppercase tracking-wider">
              {activePipeline === 'iot' ? 'IOT TELEMETRY STREAM ARCHITECTURE' : 'AI PERCEPTION INFERENCE ARCHITECTURE'}
            </span>
            <span className="text-neutral-500">HOVER NODE TO INSPECT DESIGN INTENT</span>
          </div>

          {/* VERTICAL / HORIZONTAL FLOW GRAPH */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative font-mono text-xs">
            {currentNodes.map((node, index) => {
              const isHovered = hoveredStep === node.id;

              return (
                <React.Fragment key={node.id}>
                  
                  {/* NODE CARD */}
                  <motion.div
                    onMouseEnter={() => setHoveredStep(node.id)}
                    onMouseLeave={() => setHoveredStep(null)}
                    whileHover={{ scale: 1.02 }}
                    className={`p-5 rounded-xl border transition-all flex flex-col justify-between h-44 cursor-pointer ${
                      isHovered
                        ? 'bg-purple-950/60 border-purple-400 text-white shadow-xl shadow-purple-950/60'
                        : 'bg-[#0A0A0F] border-white/10 text-neutral-300 hover:border-purple-500/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-purple-400 text-[10px] font-bold">NODE 0{index + 1}</span>
                      <span className="text-[10px] text-cyan-400 font-semibold">{node.tech}</span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-bold text-white font-sans text-sm">{node.title}</h4>
                      <p className="text-[11px] text-neutral-400 font-sans leading-relaxed line-clamp-3">
                        {node.desc}
                      </p>
                    </div>

                    <div className="text-[9px] text-neutral-500 flex items-center gap-1 pt-2 border-t border-white/5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> ACTIVE PIPE
                    </div>
                  </motion.div>

                </React.Fragment>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
