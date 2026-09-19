import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Layers, Cpu, Server, Database, Cloud, Zap, ArrowRight, 
  CheckCircle2, Terminal, Shield, Activity 
} from 'lucide-react';

const PIPELINE_NODES = [
  {
    id: 'iot-sensors',
    name: '01. IoT Hardware Sensors & MQTT Brokers',
    subtitle: 'Industrial Pollution & Telemetry Hardware',
    latency: 'Sub-30ms',
    throughput: 'Continuous Stream',
    tech: ['MQTT', 'AEM Sensors', 'PLC Valves'],
    desc: 'Collects continuous particulate matter, gas concentration, and hydraulic valve status from field sensors across industrial sites.',
    payloadSample: `{
  "device_id": "sensor_ts_4091",
  "pm2_5": 42.8,
  "pm10": 89.2,
  "flow_rate_lps": 12.4,
  "timestamp": 1726058920
}`,
    failover: 'Local hardware buffer with automatic reconnect retry on network drop.'
  },
  {
    id: 'websocket-gateway',
    name: '02. Bi-directional WebSocket & Node Gateway',
    subtitle: 'Node.js Express / WebSocket Stream',
    latency: '15ms',
    throughput: '10k msg/s',
    tech: ['Node.js', 'Express', 'WebSockets', 'REST'],
    desc: 'Ingests real-time sensor streams, executes authentication, and broadcasts low-latency telemetry to connected monitoring dashboards.',
    payloadSample: `// WebSocket telemetry frame payload
wss.on('connection', (ws) => {
  ws.on('message', (data) => broadcastToClients(data));
});`,
    failover: 'Cluster load balancer with automatic health pinging.'
  },
  {
    id: 'ai-vision-engine',
    name: '03. Computer Vision & Gemini AI Pipeline',
    subtitle: 'OpenCV / YOLOv8 / Gemini API',
    latency: '45ms',
    throughput: '60 FPS Video Stream',
    tech: ['OpenCV', 'YOLOv8', 'Gemini API', 'Python'],
    desc: 'Processes CCTV video feeds to calculate stack smoke opacity and uses Gemini API to auto-generate regulatory compliance notices.',
    payloadSample: `{
  "stack_id": "stack_04_telangana",
  "smoke_opacity_pct": 78.4,
  "violation_detected": true,
  "generated_notice_id": "notice_9910a"
}`,
    failover: 'Fallback rule-based opacity estimation if AI API reaches rate limits.'
  },
  {
    id: 'timeseries-storage',
    name: '04. MongoDB Time-Series & S3 Storage',
    subtitle: 'MongoDB / AWS S3 Document Storage',
    latency: '20ms',
    throughput: '1M+ records/day',
    tech: ['MongoDB', 'Mongoose', 'AWS S3', 'Chart.js'],
    desc: 'Stores historical telemetry data for daily/monthly trend reports and uploads archived PDF compliance documents to S3 buckets.',
    payloadSample: `// Mongo Time-Series Aggregation
db.emissions.aggregate([
  { $match: { timestamp: { $gte: startDate } } },
  { $group: { _id: "$device_id", avg_pm25: { $avg: "$pm2_5" } } }
])`,
    failover: 'MongoDB Replica Set with multi-node failover.'
  },
  {
    id: 'react-alert-ui',
    name: '05. React Real-time UI & Nodemailer Alerts',
    subtitle: 'React Dashboard + Nodemailer Dispatch',
    latency: 'Sub-second',
    throughput: 'Real-time UI',
    tech: ['React', 'Tailwind', 'Canvas API', 'Nodemailer'],
    desc: 'Displays canvas-based pump control gauges, live Chart.js trend curves, and fires instant threshold violation email alerts to plant managers.',
    payloadSample: `// Emergency Nodemailer Violation Alert
await transporter.sendMail({
  to: 'compliance@pcb.gov.in',
  subject: 'CRITICAL: Emission Threshold Exceeded at Unit 4',
  text: 'Particulate matter exceeded 150 ug/m3 SLA limit.'
});`,
    failover: 'Browser local notification backup and SMS gateway hook.'
  }
];

const MODES = [
  { id: 'realtime-stream', label: 'Real-Time Telemetry Mode', icon: Zap },
  { id: 'ai-notice', label: 'AI Notice Automation Mode', icon: Server },
  { id: 'failover-alert', label: 'Threshold Exceedance Alert Mode', icon: Shield }
];

const SystemDesign = () => {
  const [selectedNode, setSelectedNode] = useState(PIPELINE_NODES[0]);
  const [activeMode, setActiveMode] = useState('realtime-stream');

  return (
    <section id="system-design" className="py-20 relative bg-tech-grid border-t border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-mono mb-3">
              <Layers size={13} className="text-zinc-400" />
              <span>Full-Stack Architecture Deep-Dive</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              IoT & AI System Architecture Flow
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 font-mono max-w-2xl">
              End-to-end telemetry execution pipeline: IoT Sensors → MQTT/WebSocket → OpenCV/Gemini AI → MongoDB → React Dashboard.
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#121215] p-1 rounded-full border border-zinc-800 font-mono text-xs">
            {MODES.map((mode) => {
              const Icon = mode.icon;
              const isActive = activeMode === mode.id;
              return (
                <button
                  key={mode.id}
                  onClick={() => setActiveMode(mode.id)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full transition-all ${
                    isActive
                      ? 'bg-zinc-800 text-white font-medium shadow-sm border border-zinc-700'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  <Icon size={13} className={isActive ? 'text-white' : 'text-zinc-600'} />
                  <span className="hidden sm:inline">{mode.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* System Topology Diagram */}
        <div className="mb-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {PIPELINE_NODES.map((node) => {
              const isSelected = selectedNode.id === node.id;
              return (
                <motion.button
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className={`p-4 rounded-2xl text-left border transition-all relative overflow-hidden flex flex-col justify-between h-32 ${
                    isSelected
                      ? 'bg-[#121215] border-zinc-600 shadow-sm ring-1 ring-zinc-700'
                      : 'bg-[#0c0c0e] border-zinc-800 hover:border-zinc-700 hover:bg-[#121215]'
                  }`}
                >
                  <div>
                    <div className="text-[10px] font-mono text-zinc-400 mb-1 flex items-center justify-between">
                      <span>{node.latency}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    </div>
                    <div className="text-xs font-bold text-white leading-snug line-clamp-2">
                      {node.name}
                    </div>
                  </div>

                  <div className="text-[11px] font-mono text-zinc-500 flex items-center justify-between pt-2 border-t border-zinc-800">
                    <span className="truncate">{node.subtitle}</span>
                    <ArrowRight size={12} className={isSelected ? 'text-white' : 'text-zinc-600'} />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Selected Node Telemetry */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedNode.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="glass-card p-6 sm:p-7 rounded-2xl border border-zinc-800 bg-[#0c0c0e]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-white">{selectedNode.name}</h3>
                  <span className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 font-mono text-xs">
                    {selectedNode.subtitle}
                  </span>
                </div>

                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-sans">
                  {selectedNode.desc}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2 font-mono text-xs">
                  <div className="bg-[#121215] p-3 rounded-xl border border-zinc-800">
                    <div className="text-zinc-500 text-[10px] uppercase">Latency SLA</div>
                    <div className="text-emerald-400 font-bold text-base mt-0.5">{selectedNode.latency}</div>
                  </div>
                  <div className="bg-[#121215] p-3 rounded-xl border border-zinc-800">
                    <div className="text-zinc-500 text-[10px] uppercase">Throughput</div>
                    <div className="text-zinc-200 font-bold text-base mt-0.5">{selectedNode.throughput}</div>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">Component Tech:</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedNode.tech.map((t, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-lg bg-[#121215] text-zinc-300 border border-zinc-800 text-xs font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-zinc-900 p-3.5 rounded-xl border border-zinc-800 text-xs font-mono">
                  <div className="text-zinc-300 font-semibold mb-1 flex items-center gap-1.5">
                    <Shield size={13} />
                    <span>Failover & Resilience Strategy:</span>
                  </div>
                  <p className="text-zinc-400 font-sans leading-relaxed">{selectedNode.failover}</p>
                </div>
              </div>

              {/* Right Column: Code Snippet / Payload */}
              <div className="lg:col-span-6 flex flex-col">
                <div className="flex items-center justify-between mb-2 text-xs font-mono text-zinc-500">
                  <span className="flex items-center gap-1.5 text-zinc-400">
                    <Terminal size={14} /> Payload Schema
                  </span>
                  <span className="text-[10px] text-emerald-400">Active Sync</span>
                </div>

                <div className="flex-1 bg-[#09090b] p-4 rounded-xl border border-zinc-800 font-mono text-xs text-zinc-300 overflow-x-auto">
                  <pre>
                    <code>{selectedNode.payloadSample}</code>
                  </pre>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};

export default SystemDesign;
