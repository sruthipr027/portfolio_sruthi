import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, ShieldCheck, Activity, Cpu, ArrowDown, ExternalLink, Github, Linkedin } from 'lucide-react';

export default function Hero({ onNavigateToSystems }) {
  const [latency, setLatency] = useState(18);
  const [uptime] = useState('99.9%');
  const [activeTab, setActiveTab] = useState('status');
  const [cmdInput, setCmdInput] = useState('');
  const [terminalOutput, setTerminalOutput] = useState('System telemetry active. Type "help" for available commands.');

  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(prev => Math.floor(16 + Math.random() * 5));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleCommandSubmit = (e) => {
    e.preventDefault();
    const cmd = cmdInput.trim().toLowerCase();
    setCmdInput('');

    if (cmd === 'help') {
      setTerminalOutput('Available commands: status, stack, contact, clear, systems');
    } else if (cmd === 'status') {
      setTerminalOutput('● ALL SYSTEMS OPERATIONAL | Node: Ebhoom-Prod-01');
    } else if (cmd === 'stack') {
      setTerminalOutput('React, Node.js, WebSockets, MQTT, YOLOv8, OpenCV, C++/Qt, AWS');
    } else if (cmd === 'contact') {
      setTerminalOutput('Email: sruthipr27@gmail.com | GitHub: @sruthipr027');
    } else if (cmd === 'systems') {
      setTerminalOutput('EMS Real-Time, Remote Ops Control, Telangana AI, BigBasket Hub');
    } else if (cmd === 'clear') {
      setTerminalOutput('');
    } else {
      setTerminalOutput(`Command not recognized: "${cmd}". Type "help" for available commands.`);
    }
  };

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center bg-[#050507] bg-tech-grid overflow-hidden border-b border-white/10">
      
      {/* AMBIENT RADIAL LIGHTING */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-radial-glow pointer-events-none opacity-80" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN: HERO HEADLINE & CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* STATUS BADGES */}
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>SYSTEM ONLINE</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/40 border border-purple-500/30 text-purple-300">
                <Cpu className="w-3.5 h-3.5 text-purple-400" />
                <span>SOFTWARE LEAD @ EBHOOM</span>
              </div>
            </div>

            {/* MAIN HEADLINE */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight font-sans">
              I BUILD{' '}
              <span className="text-purple-400">
                REAL-TIME
              </span>{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-emerald-400">
                SYSTEMS
              </span>{' '}
              THAT CONNECT SOFTWARE, MACHINES &{' '}
              <span className="text-cyan-400">INTELLIGENCE</span>.
            </h1>

            {/* SUBHEADLINE */}
            <p className="text-neutral-400 text-base sm:text-lg leading-relaxed max-w-2xl font-sans font-light">
              Full Stack Engineer specializing in IoT telemetry, real-time industrial systems, AI computer vision and scalable web applications.
            </p>

            {/* CTA BUTTONS */}
            <div className="pt-2 flex flex-wrap items-center gap-4 font-mono text-xs">
              <a
                href="#projects"
                className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-semibold tracking-wide shadow-lg shadow-purple-950/50 border border-purple-400/30 transition-all flex items-center gap-2 group"
              >
                <span>[ VIEW SYSTEMS ]</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </a>

              <a
                href="#contact"
                className="px-6 py-3 bg-[#0A0A0F] hover:bg-white/5 text-neutral-200 hover:text-white rounded-lg border border-white/10 hover:border-purple-500/40 transition-all"
              >
                [ CONTACT ME ]
              </a>

              {/* SECONDARY SOCIAL LINKS */}
              <div className="flex items-center gap-3 pl-2 border-l border-white/10">
                <a
                  href="https://github.com/sruthipr027"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-[#0A0A0F] border border-white/10 hover:border-purple-500/40 rounded-lg text-neutral-400 hover:text-white transition-all"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/sruthi-p-r-794a79259/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-[#0A0A0F] border border-white/10 hover:border-purple-500/40 rounded-lg text-neutral-400 hover:text-white transition-all"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* CORE CAPABILITIES QUICK PILLS */}
            <div className="pt-4 flex flex-wrap items-center gap-2 font-mono text-[11px] text-neutral-400">
              <span className="text-neutral-500">CORE PIPELINES:</span>
              {['IoT Telemetry', 'WebSockets', 'MQTT', 'YOLOv8', 'React/Node', 'Qt/C++'].map((skill) => (
                <span key={skill} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-neutral-300">
                  {skill}
                </span>
              ))}
            </div>

          </motion.div>

          {/* RIGHT COLUMN: INTERACTIVE SRUTHI.OS SYSTEM STATUS PANEL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="tech-panel rounded-xl overflow-hidden shadow-2xl border border-white/10">
              
              {/* TERMINAL HEADER BAR */}
              <div className="bg-[#0f0f17] px-4 py-3 border-b border-white/10 flex items-center justify-between font-mono text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  <span className="ml-2 font-bold text-purple-400 tracking-widest">SRUTHI.OS v2.6</span>
                </div>
                <div className="flex items-center gap-2 text-neutral-500 text-[10px]">
                  <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                  <span>ACTIVE DEMO</span>
                </div>
              </div>

              {/* DASHBOARD CONTENT */}
              <div className="p-5 font-mono text-xs space-y-5 bg-[#0A0A0F]">
                
                {/* ROLE SUMMARY */}
                <div className="p-3 rounded bg-white/[0.02] border border-white/5 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-neutral-500 tracking-wider">PRIMARY ROLE</div>
                    <div className="text-neutral-200 font-semibold mt-0.5">Software Lead @ Ebhoom</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-neutral-500 tracking-wider">NODE STATUS</div>
                    <div className="text-emerald-400 font-medium flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> ONLINE
                    </div>
                  </div>
                </div>

                {/* ACTIVE SUBSYSTEMS TREE */}
                <div>
                  <div className="text-[10px] text-neutral-500 tracking-wider mb-2">ACTIVE SUBSYSTEMS</div>
                  <div className="space-y-1.5 text-neutral-300">
                    <div className="flex items-center justify-between px-2.5 py-1 rounded bg-purple-950/20 border border-purple-500/20">
                      <span>├─ IoT Telemetry Stream</span>
                      <span className="text-emerald-400 font-bold text-[11px]">ONLINE</span>
                    </div>
                    <div className="flex items-center justify-between px-2.5 py-1 rounded bg-purple-950/20 border border-purple-500/20">
                      <span>├─ WebSocket Gateway</span>
                      <span className="text-emerald-400 font-bold text-[11px]">ONLINE</span>
                    </div>
                    <div className="flex items-center justify-between px-2.5 py-1 rounded bg-purple-950/20 border border-purple-500/20">
                      <span>├─ MQTT Broker Cluster</span>
                      <span className="text-emerald-400 font-bold text-[11px]">ONLINE</span>
                    </div>
                    <div className="flex items-center justify-between px-2.5 py-1 rounded bg-purple-950/20 border border-purple-500/20">
                      <span>├─ AI Vision Pipeline</span>
                      <span className="text-emerald-400 font-bold text-[11px]">ONLINE</span>
                    </div>
                    <div className="flex items-center justify-between px-2.5 py-1 rounded bg-purple-950/20 border border-purple-500/20">
                      <span>└─ AWS Cloud Infrastructure</span>
                      <span className="text-emerald-400 font-bold text-[11px]">ONLINE</span>
                    </div>
                  </div>
                </div>

                {/* NETWORK METRICS */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-2.5 rounded bg-white/[0.02] border border-white/5">
                    <div className="text-[10px] text-neutral-500">LATENCY</div>
                    <div className="text-cyan-400 font-semibold text-sm mt-0.5">{latency} ms</div>
                  </div>
                  <div className="p-2.5 rounded bg-white/[0.02] border border-white/5">
                    <div className="text-[10px] text-neutral-500">SYSTEM UPTIME</div>
                    <div className="text-emerald-400 font-semibold text-sm mt-0.5">{uptime}</div>
                  </div>
                </div>

                {/* INTERACTIVE MINI PROMPT */}
                <div className="pt-2 border-t border-white/10 space-y-2">
                  <div className="text-[10px] text-neutral-500">CLI STATUS FEED</div>
                  <div className="p-2 rounded bg-black/60 border border-white/10 text-neutral-300 text-[11px] min-h-[36px]">
                    {terminalOutput}
                  </div>
                  
                  <form onSubmit={handleCommandSubmit} className="flex items-center gap-2">
                    <span className="text-purple-400 font-bold font-mono">&gt;</span>
                    <input
                      type="text"
                      value={cmdInput}
                      onChange={(e) => setCmdInput(e.target.value)}
                      placeholder="type 'help' or command..."
                      className="flex-1 bg-transparent text-white focus:outline-none font-mono text-xs border-b border-purple-500/30 focus:border-purple-400 py-1"
                    />
                    <button type="submit" className="px-2 py-0.5 bg-purple-900/40 text-purple-300 text-[10px] rounded hover:bg-purple-800/60">
                      EXEC
                    </button>
                  </form>
                </div>

              </div>
              
              <div className="bg-[#07070B] px-4 py-2 border-t border-white/5 text-[10px] text-neutral-500 font-mono flex items-center justify-between">
                <span>DEMO TELEMETRY INTERFACE</span>
                <span className="text-neutral-400">SRUTHI.OS</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}