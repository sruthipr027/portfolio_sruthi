import React, { useState, useEffect } from 'react';
import { Activity, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';

export default function FeaturedEMS({ onOpenModal }) {
  const emsProject = PROJECTS.find(p => p.id === 'ems-monitoring');
  const [selectedNodeIndex, setSelectedNodeIndex] = useState(0);
  const [activePacketIndex, setActivePacketIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActivePacketIndex(prev => (prev + 1) % emsProject.dataFlow.length);
    }, 1800);
    return () => clearInterval(interval);
  }, [emsProject.dataFlow.length]);

  const activeNode = emsProject.dataFlow[selectedNodeIndex];

  return (
    <section id="featured-ems" className="py-14 bg-[#0A0A0F] border-b border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER & SUMMARY */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-purple-950/60 border border-purple-500/40 text-purple-300 font-bold tracking-wider uppercase flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping"></span>
                FLAGSHIP SYSTEM ARCHITECTURE
              </span>
              <span className="text-neutral-500 font-mono">EMS TELEMETRY</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans">
              EMS REAL-TIME MONITORING
            </h2>
          </div>

          <button
            onClick={() => onOpenModal(emsProject)}
            className="self-start md:self-auto px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-mono text-xs font-bold rounded-lg shadow-lg shadow-purple-950/60 border border-purple-400/30 transition-all flex items-center gap-2"
          >
            <span>FULL CASE STUDY MODAL</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* ANIMATED PIPELINE ARCHITECTURE FLOW */}
        <div className="tech-panel p-5 sm:p-6 rounded-xl border border-white/10 space-y-6">
          
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="text-neutral-400 font-semibold flex items-center gap-2 text-[11px]">
              <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              LIVE TELEMETRY PACKET PROPAGATION (SENSORS → ALERTS)
            </span>
            <span className="text-purple-400 text-[11px]">Node #{activePacketIndex + 1} Transmitting...</span>
          </div>

          {/* PIPELINE NODES STEPPER */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 relative font-mono text-xs">
            {emsProject.dataFlow.map((step, idx) => {
              const isSelected = selectedNodeIndex === idx;
              const isPacketActive = activePacketIndex === idx;

              return (
                <button
                  key={step.step}
                  onClick={() => setSelectedNodeIndex(idx)}
                  className={`p-2.5 rounded-lg border text-left transition-all flex flex-col justify-between h-24 relative ${
                    isSelected
                      ? 'bg-purple-950/50 border-purple-500 text-white shadow-md shadow-purple-950/50 scale-[1.02]'
                      : 'bg-[#050507] border-white/10 text-neutral-400 hover:border-white/30 hover:text-neutral-200'
                  }`}
                >
                  {/* ANIMATED PACKET GLOW DOT */}
                  {isPacketActive && (
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-[9px] text-purple-400 font-bold">{step.step}</span>
                    <span className="text-[8px] text-neutral-500">NODE</span>
                  </div>

                  <div className="font-bold text-[11px] leading-tight text-neutral-200">
                    {step.node}
                  </div>

                  <div className="text-[9px] text-neutral-400 truncate">
                    {step.tech}
                  </div>
                </button>
              );
            })}
          </div>

          {/* SELECTED PIPELINE NODE INSPECTOR DETAIL */}
          <div className="p-4 rounded-xl bg-[#050507] border border-purple-500/30 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-purple-600 text-white font-bold text-[10px]">
                  STEP {activeNode.step}
                </span>
                <span className="text-sm font-bold text-white font-sans">{activeNode.label}</span>
              </div>
              <span className="text-cyan-400 text-[11px]">{activeNode.tech}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-sans text-xs text-neutral-300">
              <div>
                <span className="font-mono text-[9px] text-neutral-500 block uppercase mb-0.5">WHAT IT DOES</span>
                <p className="leading-relaxed font-light text-[11px]">{activeNode.detail}</p>
              </div>

              <div>
                <span className="font-mono text-[9px] text-purple-400 block uppercase mb-0.5">DATA FLOW SPECS</span>
                <p className="leading-relaxed font-light text-[11px]">
                  Continuous JSON event stream parsed via Node streams, rate-limited and routed to websockets & DB.
                </p>
              </div>

              <div>
                <span className="font-mono text-[9px] text-emerald-400 block uppercase mb-0.5">FAILURE HANDLING</span>
                <p className="leading-relaxed font-light text-[11px]">
                  MQTT QoS-1 buffer retention on disconnection, automatic socket reconnection, and fallbacks.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
