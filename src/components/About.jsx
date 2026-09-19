import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, CheckCircle2, ChevronRight, Cpu, Layers, 
  Zap, ShieldCheck, Sparkles, Briefcase, Compass, Code2, Target 
} from 'lucide-react';

const NARRATIVE_TABS = [
  {
    id: 'bio',
    label: '01. Mission & Background',
    icon: Compass,
    title: 'Software Lead & Full Stack Systems Developer',
    paragraphs: [
      "I'm a Full Stack Developer and Software Lead at Ebhoom specializing in building high-performance applications that solve real-world industrial and environmental challenges. My journey progressed from foundational training at Luminar Technolab, through hands-on development at Ebhoom, to leading software engineering.",
      "I specialize in developing IoT monitoring systems, real-time WebSockets/MQTT dashboards, and AI-powered applications that enable organizations to track emissions, optimize operations, and make data-driven decisions.",
      "Passionate about writing clean, maintainable code and delivering exceptional user experiences, I approach every project as an opportunity to innovate, solve complex technical challenges, and create meaningful real-world impact."
    ]
  },
  {
    id: 'stack',
    label: '02. Technical Versatility',
    icon: Code2,
    title: 'Cross-Domain Engineering Versatility',
    paragraphs: [
      "My technical versatility spans modern full-stack web platforms (React, Next.js, Node.js, Express), real-time IoT stream processing (WebSockets, MQTT), and enterprise desktop applications (Qt Framework, QML, C++).",
      "In the AI domain, I integrate computer vision models (YOLOv8, OpenCV) for automated detection and leverage GenAI (Gemini API) for automating legal regulatory notices and compliance reports.",
      "Whether modeling time-series telemetry in MongoDB/SQL or deploying secure applications to state data centers and AWS S3 infrastructure, I focus on scalable, maintainable architectures."
    ]
  },
  {
    id: 'principles',
    label: '03. Engineering Principles',
    icon: Target,
    title: 'Core System Guarantees & Values',
    paragraphs: [
      "Sub-50ms Latency SLAs: Designing real-time bi-directional WebSockets to ensure instant industrial valve operation and zero trip alert delays.",
      "Clean Maintainable Code: Enforcing modular component architecture, robust error boundaries, and strict type safety.",
      "Real-World Value First: Building production-ready software deployed in state data centers, serving government boards (TSPCB, KSPCB) and enterprise logistics hubs."
    ]
  }
];

const EXPERIENCES = [
  {
    id: 'ebhoom-head',
    role: "SOFTWARE LEAD",
    company: "EBHOOM",
    period: "02/2025 – Present",
    status: "Current Leadership Role",
    desc: "Leading the software engineering team, architecting full-stack IoT & AI solutions, mentoring developers, driving technical innovation across pollution monitoring platforms.",
    highlights: [
      "Architected real-time WebSocket & MQTT telemetry engines for pollution monitoring",
      "Led integration of computer vision (YOLOv8) & Gemini AI automation",
      "Mentored junior engineering team and established clean code standards"
    ],
    skills: ["Team Leadership", "Software Architecture", "AI/ML Integration", "IoT Monitoring", "React/Node"]
  },
  {
    id: 'ebhoom-junior',
    role: "JUNIOR DEVELOPER",
    company: "EBHOOM",
    period: "08/2024 – 01/2025",
    status: "Growth Phase",
    desc: "Contributed to full-stack IoT pollution control systems, implemented real-time telemetry graphs, and collaborated on production features.",
    highlights: [
      "Built real-time emission dashboards with MQTT sensor data",
      "Developed BigBasket operations hub & QR-based device management",
      "Integrated Nodemailer automated threshold exceedance email alerts"
    ],
    skills: ["Full Stack", "IoT Systems", "WebSockets", "React", "Express", "MongoDB"]
  },
  {
    id: 'luminar-trainee',
    role: "MERN STACK TRAINEE",
    company: "LUMINAR TECHNOLAB",
    period: "07/2023 – 02/2024",
    status: "Foundation",
    desc: "Intensive full-stack development training focusing on MERN stack fundamentals, database schema design, REST APIs, and modern frontend practices.",
    highlights: [
      "Mastered MongoDB, Express, React, Node.js architecture",
      "Built multiple full-stack web applications from scratch",
      "Gained foundational principles of scalable web engineering"
    ],
    skills: ["React", "Node.js", "Express", "MongoDB", "REST APIs", "JavaScript"]
  }
];

const CASE_STUDIES = [
  {
    id: "remote-op-control",
    title: "Remote Operations Control Dashboard",
    metricCallout: "Sub-50ms Real-Time Latency",
    tag: "Industrial IoT / WebSockets / Canvas",
    problem: "Industrial plants lacked a reliable, low-latency interface to remotely operate high-power pumps and valves while receiving instant trip alerts.",
    architecture: "React frontend with HTML5 Canvas API renderer, Node.js WebSocket gateway, and automated trip control logic.",
    challenge: "Handling concurrent WebSocket frame updates across high-frequency sensor feeds without dropping canvas rendering frames.",
    impact: "Enabled safe remote operation of critical industrial valves with zero trip latency failures across 100+ active plant devices."
  },
  {
    id: "pollution-ai-monitor",
    title: "Telangana Pollution AI Stack Monitor",
    metricCallout: "85% Faster Notice Generation",
    tag: "Government AI / Computer Vision / Gemini API",
    problem: "Manual stack emission inspection by environmental officers was slow and prone to missed regulatory compliance violations.",
    architecture: "React UI + Node.js backend + Computer Vision smoke density classifier + Gemini AI automated legal notice generator.",
    challenge: "Extracting structured violation parameters from noisy camera feeds and transforming them into legally binding notice templates.",
    impact: "Reduced notice processing time by 85% for Telangana Pollution Control Board while improving inspection accuracy."
  },
  {
    id: "kspcb-monitoring-portal",
    title: "KSPCB Environmental Monitoring Portal",
    metricCallout: "State Data Center Deployed",
    tag: "Government Tech / Node.js / MongoDB",
    problem: "Karnataka State Pollution Control Board needed a centralized portal deployed in state data centers to aggregate multi-district IoT sensor telemetry.",
    architecture: "Node.js & Express API services, MongoDB state storage, real-time alert dispatchers, and state data center deployment.",
    challenge: "Aggregating millions of daily IoT sensor payloads from heterogeneous industrial hardware units across the state.",
    impact: "Successfully deployed in state data center, automatically generating exceedance alerts and regulatory compliance reports."
  },
  {
    id: "ems-monitoring-system",
    title: "EMS Real-time Pollution System",
    metricCallout: "MQTT Stream & Nodemailer Alerts",
    tag: "IoT & Analytics / MQTT / Chart.js",
    problem: "Industrial clients required live emission trend graphs, carbon footprint calculations, and instant threshold exceedance emails.",
    architecture: "React + Chart.js + Node.js Express + MongoDB + MQTT telemetry stream + Nodemailer + AWS S3 document storage.",
    challenge: "Calculating dynamic rolling averages and carbon metrics on live MQTT sensor streams without database locking.",
    impact: "Delivered continuous real-time pollution tracking with automated daily PDF reports delivered via S3 and Nodemailer."
  }
];

const About = () => {
  const [activeTab, setActiveTab] = useState('bio');
  const [activeCaseStudy, setActiveCaseStudy] = useState(CASE_STUDIES[0]);

  const currentTab = NARRATIVE_TABS.find(t => t.id === activeTab);

  return (
    <section id="about" className="py-20 relative bg-[#0a0a0f] border-t border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-950/60 border border-violet-500/30 text-violet-300 text-xs font-mono mb-3">
            <User size={13} className="text-violet-400" />
            <span>Engineer Dossier & Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            About Sruthi P R
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 font-mono max-w-2xl">
            Software Lead @ Ebhoom • Specializing in IoT Monitoring, Real-Time WebSockets, and AI Systems.
          </p>
        </div>

        {/* Unique Dossier Card */}
        <div className="glass-card rounded-2xl border border-violet-500/30 bg-[#0e1017] overflow-hidden shadow-xl mb-16">
          
          {/* Header Bar */}
          <div className="bg-[#13151f] px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-violet-950 border border-violet-500/40 flex items-center justify-center font-mono font-bold text-violet-300 text-xs">
                SP
              </div>
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span>Sruthi P R</span>
                  <span className="text-xs font-normal font-mono px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800">
                    Software Lead @ Ebhoom
                  </span>
                </h3>
                <span className="text-xs font-mono text-slate-400">
                  Full Stack Developer • IoT & AI Systems Specialist
                </span>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap items-center gap-1 bg-[#0a0a0f] p-1 rounded-xl border border-slate-800 font-mono text-xs">
              {NARRATIVE_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all ${
                      isActive
                        ? 'bg-violet-600 text-white font-medium shadow-md'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <Icon size={13} className={isActive ? 'text-violet-200' : 'text-slate-500'} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <h4 className="text-xl font-bold text-white flex items-center gap-2">
                  <Sparkles size={18} className="text-violet-400" />
                  <span>{currentTab.title}</span>
                </h4>

                <div className="space-y-3 text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
                  {currentTab.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Metric Highlights Footer */}
          <div className="bg-[#0a0a0f] p-6 border-t border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-4 font-mono">
            <div className="bg-[#141724] p-4 rounded-xl border border-slate-800">
              <div className="text-2xl sm:text-3xl font-bold text-white">11+</div>
              <div className="text-xs text-violet-300 mt-1">Shipped Production Systems</div>
            </div>
            <div className="bg-[#141724] p-4 rounded-xl border border-slate-800">
              <div className="text-2xl sm:text-3xl font-bold text-cyan-300">20+</div>
              <div className="text-xs text-slate-400 mt-1">Core Tech Skills</div>
            </div>
            <div className="bg-[#141724] p-4 rounded-xl border border-slate-800">
              <div className="text-2xl sm:text-3xl font-bold text-violet-300">1+ Yr</div>
              <div className="text-xs text-slate-400 mt-1">Software Lead @ Ebhoom</div>
            </div>
            <div className="bg-[#141724] p-4 rounded-xl border border-slate-800">
              <div className="text-2xl sm:text-3xl font-bold text-emerald-400">3+ Yrs</div>
              <div className="text-xs text-slate-400 mt-1">Full Stack Development</div>
            </div>
          </div>
        </div>

        {/* Experience Timeline Section (#experience) */}
        <div id="experience" className="mt-16 mb-20">
          <div className="flex items-center gap-2 mb-8 text-sm font-mono text-violet-300 uppercase tracking-wider">
            <Briefcase size={16} />
            <span>Professional Journey Timeline</span>
          </div>

          <div className="relative border-l-2 border-slate-800 ml-3 sm:ml-6 space-y-10 pl-6 sm:pl-8">
            {EXPERIENCES.map((exp) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25 }}
                className="relative group"
              >
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#0a0a0f] border-2 border-violet-400 group-hover:border-emerald-400 transition-all" />

                <div className="glass-card p-6 rounded-2xl border border-slate-800 bg-[#0e1017] hover:border-violet-500/40 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-violet-950 text-violet-300 border border-violet-800">
                      {exp.status}
                    </span>
                    <span className="text-xs font-mono text-slate-400">{exp.period}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white mt-1">{exp.role}</h3>
                  <div className="text-xs font-mono text-cyan-400 mb-3">{exp.company}</div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans mb-4">
                    {exp.desc}
                  </p>

                  <div className="space-y-1.5 mb-4 text-xs font-mono text-slate-300">
                    {exp.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800">
                    {exp.skills.map((s, i) => (
                      <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#141724] text-slate-400 border border-slate-800">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* STAR Case Study Blueprints */}
        <div className="mt-16">
          <div className="flex items-center gap-2 mb-6 text-sm font-mono text-cyan-400 uppercase tracking-wider">
            <Layers size={16} />
            <span>Production STAR Case Studies & Impact</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Case Selector */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {CASE_STUDIES.map((cs) => {
                const isActive = activeCaseStudy.id === cs.id;
                return (
                  <button
                    key={cs.id}
                    onClick={() => setActiveCaseStudy(cs)}
                    className={`text-left p-4 rounded-xl border transition-all ${
                      isActive
                        ? 'bg-[#141724] border-violet-500/60 shadow-md'
                        : 'bg-[#0e1017] border-slate-800 hover:bg-[#141724]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-mono text-violet-300">{cs.tag}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-mono">
                        {cs.metricCallout}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-white flex items-center justify-between">
                      <span>{cs.title}</span>
                      <ChevronRight size={16} className={`transition-transform ${isActive ? 'rotate-90 text-violet-400' : 'text-slate-600'}`} />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Case Detail Inspector */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCaseStudy.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="glass-card p-6 sm:p-7 rounded-2xl border border-violet-500/30 bg-[#0e1017]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-800">
                    <div>
                      <span className="text-xs font-mono text-cyan-400">{activeCaseStudy.tag}</span>
                      <h4 className="text-xl font-bold text-white mt-0.5">{activeCaseStudy.title}</h4>
                    </div>
                    <div className="px-3 py-1 rounded-xl bg-violet-950 border border-violet-700/50 text-violet-200 text-xs font-mono font-semibold">
                      {activeCaseStudy.metricCallout}
                    </div>
                  </div>

                  <div className="space-y-3.5 text-xs sm:text-sm font-mono">
                    <div className="bg-[#141724] p-3.5 rounded-xl border border-slate-800">
                      <div className="text-rose-400 font-semibold text-xs uppercase mb-1">Problem Statement</div>
                      <p className="text-slate-300 leading-relaxed font-sans">{activeCaseStudy.problem}</p>
                    </div>

                    <div className="bg-[#141724] p-3.5 rounded-xl border border-slate-800">
                      <div className="text-cyan-400 font-semibold text-xs uppercase mb-1">Architecture Choice</div>
                      <p className="text-slate-300 leading-relaxed font-sans">{activeCaseStudy.architecture}</p>
                    </div>

                    <div className="bg-[#141724] p-3.5 rounded-xl border border-slate-800">
                      <div className="text-violet-300 font-semibold text-xs uppercase mb-1">Key Engineering Challenge</div>
                      <p className="text-slate-300 leading-relaxed font-sans">{activeCaseStudy.challenge}</p>
                    </div>

                    <div className="bg-emerald-950/30 p-3.5 rounded-xl border border-emerald-800/40">
                      <div className="text-emerald-400 font-semibold text-xs uppercase mb-1">Concrete Performance Impact</div>
                      <p className="text-emerald-200 leading-relaxed font-sans font-medium">{activeCaseStudy.impact}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;