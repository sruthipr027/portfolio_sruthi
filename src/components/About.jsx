import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';

const Counter = ({ value, duration = 2 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, { duration, ease: 'easeOut' });
      return controls.stop;
    }
  }, [isInView, value, count, duration]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
};

const SoftwareSystemVisual = () => {
  const [logs, setLogs] = useState([
    'sys_init.sh: executing...',
    'mqtt_broker: connected [port:1883]',
    'vision_model: loaded yolov8n.onnx',
    'socket_server: 4 active channels'
  ]);
  const [metrics, setMetrics] = useState({ cpu: 12, mem: 44, ping: 42 });

  useEffect(() => {
    const logPool = [
      'telemetry_stream: incoming payload',
      'db_pool: query executed in 4ms',
      'api_gateway: GET /v1/projects 200',
      'heartbeat: ping successful',
      'mqtt_broker: message published',
      'cv_worker: frame processed (94% accuracy)'
    ];

    const interval = setInterval(() => {
      setLogs((prev) => {
        const next = [...prev.slice(1), logPool[Math.floor(Math.random() * logPool.length)]];
        return next;
      });
      setMetrics({
        cpu: Math.floor(Math.random() * 15) + 8,
        mem: Math.floor(Math.random() * 5) + 40,
        ping: Math.floor(Math.random() * 10) + 38
      });
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-[360px] aspect-square rounded-2xl border border-zinc-800 bg-[#121315]/85 p-5 flex flex-col justify-between overflow-hidden shadow-2xl font-mono">
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="w-full h-full bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:16px_16px]" />
      </div>

      {/* Header bar */}
      <div className="flex justify-between items-center pb-3 border-b border-zinc-800/80 z-10 select-none">
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] text-zinc-550 uppercase tracking-wider font-semibold">sys_monitor.sh</span>
        </div>
        <span className="text-[9px] text-[#3B4B8C] font-semibold">status: active</span>
      </div>

      {/* Interactive SVG Network System Graph */}
      <div className="relative flex-grow flex items-center justify-center my-4 h-[120px] z-10">
        <svg viewBox="0 0 320 120" className="w-full h-full select-none" xmlns="http://www.w3.org/2000/svg">
          {/* Connection Paths */}
          <path
            d="M 50,60 L 160,30 L 270,60 M 50,60 L 160,90 L 270,60"
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="1.5"
            strokeDasharray="5 5"
            className="animate-[dash_10s_linear_infinite]"
          />
          
          {/* Node 1: Left */}
          <circle cx="50" cy="60" r="4" className="fill-[#3B4B8C] animate-pulse" />
          <circle cx="50" cy="60" r="10" stroke="#3B4B8C" strokeWidth="1" strokeOpacity="0.3" className="animate-ping [animation-duration:3s]" />
          <text x="50" y="80" textAnchor="middle" className="fill-zinc-500 font-mono text-[8px] uppercase tracking-wider">mqtt_ingest</text>
          
          {/* Node 2: Center Top */}
          <circle cx="160" cy="30" r="4" className="fill-emerald-400 animate-pulse" />
          <circle cx="160" cy="30" r="10" stroke="#10B981" strokeWidth="1" strokeOpacity="0.3" className="animate-ping [animation-duration:2.5s]" />
          <text x="160" y="18" textAnchor="middle" className="fill-zinc-550 font-mono text-[8px] uppercase tracking-wider">core_api</text>

          {/* Node 3: Center Bottom */}
          <circle cx="160" cy="90" r="4" className="fill-indigo-450 animate-pulse" />
          <circle cx="160" cy="90" r="10" stroke="#818CF8" strokeWidth="1" strokeOpacity="0.3" className="animate-ping [animation-duration:3.5s]" />
          <text x="160" y="108" textAnchor="middle" className="fill-zinc-550 font-mono text-[8px] uppercase tracking-wider">cv_engine</text>

          {/* Node 4: Right */}
          <circle cx="270" cy="60" r="4" className="fill-[#3B4B8C] animate-pulse" />
          <circle cx="270" cy="60" r="10" stroke="#3B4B8C" strokeWidth="1" strokeOpacity="0.3" className="animate-ping [animation-duration:4s]" />
          <text x="270" y="80" textAnchor="middle" className="fill-zinc-500 font-mono text-[8px] uppercase tracking-wider">socket_out</text>

          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B4B8C" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#10B981" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#3B4B8C" stopOpacity="0.6" />
            </linearGradient>
            <style>{`
              @keyframes dash {
                to {
                  stroke-dashoffset: -40;
                }
              }
              .animate-\\[dash_10s_linear_infinite\\] {
                animation: dash 3s linear infinite;
              }
            `}</style>
          </defs>
        </svg>
      </div>

      {/* Live System Metrics */}
      <div className="grid grid-cols-3 gap-2 py-2 border-t border-b border-zinc-800/60 z-10 text-center select-none text-[10px]">
        <div>
          <span className="text-[8px] text-zinc-550 uppercase tracking-widest block">cpu</span>
          <span className="text-zinc-300 font-semibold">{metrics.cpu}%</span>
        </div>
        <div>
          <span className="text-[8px] text-zinc-550 uppercase tracking-widest block">mem</span>
          <span className="text-zinc-300 font-semibold">{metrics.mem}%</span>
        </div>
        <div>
          <span className="text-[8px] text-zinc-550 uppercase tracking-widest block">ping</span>
          <span className="text-zinc-300 font-semibold">{metrics.ping}ms</span>
        </div>
      </div>

      {/* Terminal log logs */}
      <div className="h-[70px] overflow-hidden flex flex-col gap-0.5 pt-2 z-10 text-[9px] text-zinc-500 leading-normal select-text">
        {logs.map((log, idx) => (
          <div key={idx} className="truncate flex items-start gap-1">
            <span className="text-zinc-700">&gt;</span>
            <span className={idx === logs.length - 1 ? 'text-zinc-400' : ''}>{log}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const About = () => {
  const sectionRef = useRef(null);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen py-24 bg-[#111214] flex items-center justify-center border-b border-zinc-900"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Interactive Software Architecture Panel (5 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="lg:col-span-5 flex justify-center w-full"
        >
          <SoftwareSystemVisual />
        </motion.div>

        {/* Right Column: Editorial Profile Description (7 cols) */}
        <div className="lg:col-span-7 flex flex-col font-sans">
          
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <span className="text-[11px] tracking-[0.2em] text-[#3B4B8C] font-mono uppercase block font-semibold">01 / profile</span>
            <h2 className="text-2xl sm:text-3xl font-light text-[#EDEDEC] tracking-tight mt-2">
              Architecting software systems from the ground up.
            </h2>
          </motion.div>

          {/* Large Editorial Philosophy Quote Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="border-l border-zinc-800 pl-6 my-6 text-base sm:text-lg font-light text-zinc-400 leading-relaxed italic"
          >
            "I focus on engineering software systems where operational stability meets clean, precise logic. Every dashboard is an exercise in building reliable data flows."
          </motion.div>

          {/* Clean Biography Paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-zinc-400 text-xs sm:text-sm leading-relaxed space-y-4 mb-10"
          >
            <p>
              I am a systems developer and technical head with a focus on full-stack architecture, industrial IoT pipelines, and automated computer vision. My daily work revolves around crafting clean APIs, structuring robust database systems, and bridging hardware and web applications.
            </p>
            <p>
              My professional background spans training at Luminar Technolab, followed by engineering roles at Ebhoom, culminating in my current position directing technical sprints and overseeing development pipelines for industrial monitoring systems.
            </p>
          </motion.div>

          {/* Quiet Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-zinc-800"
          >
            <div>
              <span className="text-2xl font-light text-[#EDEDEC]"><Counter value={11} /></span>
              <span className="text-[10px] text-zinc-500 font-mono tracking-widest block uppercase mt-1.5">projects</span>
            </div>
            <div>
              <span className="text-2xl font-light text-[#EDEDEC]"><Counter value={20} /></span>
              <span className="text-[10px] text-zinc-500 font-mono tracking-widest block uppercase mt-1.5">technologies</span>
            </div>
            <div>
              <span className="text-2xl font-light text-[#EDEDEC]"><Counter value={1} /></span>
              <span className="text-[10px] text-zinc-500 font-mono tracking-widest block uppercase mt-1.5">year leading</span>
            </div>
            <div>
              <span className="text-2xl font-light text-[#EDEDEC]"><Counter value={3} /></span>
              <span className="text-[10px] text-zinc-500 font-mono tracking-widest block uppercase mt-1.5">years coding</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;