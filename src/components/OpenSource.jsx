import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GitCommit, Star, GitFork, BookOpen, Clock, ArrowUpRight, 
  Terminal, ExternalLink, Code2, Layers, CheckCircle2 
} from 'lucide-react';

const REPOSITORIES = [
  {
    name: "sruthipr027/iot-websocket-control",
    stars: "42",
    forks: "12",
    lang: "React / Node.js",
    desc: "Real-time industrial IoT WebSocket control pipeline for pump telemetry and emergency trip alarms.",
    url: "https://github.com/sruthipr027"
  },
  {
    name: "sruthipr027/yolov8-pothole-detector",
    stars: "38",
    forks: "9",
    lang: "Python / OpenCV",
    desc: "Computer vision model training and inference API for automated road hazard mapping.",
    url: "https://github.com/sruthipr027"
  },
  {
    name: "sruthipr027/ems-pollution-mqtt",
    stars: "29",
    forks: "7",
    lang: "Node.js / MQTT",
    desc: "Environmental emission monitoring service with MQTT subscriber telemetry and automated PDF reporting.",
    url: "https://github.com/sruthipr027"
  }
];

const BLOG_POSTS = [
  {
    id: "websocket-industrial",
    title: "Building Zero-Latency WebSocket Control Pipelines for Industrial IoT",
    readTime: "6 min read",
    date: "2026",
    tag: "IoT & WebSockets",
    snippet: "How we implemented bi-directional WebSockets to achieve sub-50ms pump trip alerts with HTML5 Canvas UI rendering.",
    content: "When monitoring high-power industrial pumps and hydraulic valves, REST API polling is insufficient. We architected a bi-directional WebSocket gateway in Node.js connected to React Canvas UI renderers to ensure instant trip warnings and zero-latency operational control."
  },
  {
    id: "computer-vision-smoke",
    title: "AI Stack Emission Inspection using OpenCV & Gemini API",
    readTime: "7 min read",
    date: "2026",
    tag: "AI & Computer Vision",
    snippet: "Combining CCTV camera opacity classification with Gemini AI for automated pollution notice generation.",
    content: "For government environmental monitoring, automating stack emission inspection speeds up compliance enforcement. By feeding camera frame opacity data into Gemini API, we automatically generate regulatory legal notices and compensation reports."
  },
  {
    id: "qt-cpp-dashboards",
    title: "Architecting Cross-Platform Enterprise Dashboards with Qt, QML & C++",
    readTime: "5 min read",
    date: "2025",
    tag: "Desktop & C++",
    snippet: "Offloading hardware telemetry communication to C++ core modules while delivering fluid QML desktop interfaces.",
    content: "Enterprise water distribution monitoring requires native desktop speed and resilience. Using Qt C++ signals and slots coupled with QML declarative layouts, we built responsive desktop monitoring software for public utility engineers."
  }
];

const OpenSource = () => {
  const [selectedPost, setSelectedPost] = useState(null);

  return (
    <section id="open-source" className="py-20 relative bg-[#090a0f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-indigo-300 text-xs font-mono mb-3">
            <GitCommit size={13} className="text-indigo-400" />
            <span>Open Source & Technical Writing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Repositories & Engineering Deep-Dives
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 font-mono max-w-2xl">
            Selected open-source repositories and technical breakdown articles.
          </p>
        </div>

        {/* GitHub Contributions Metrics Bar */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 mb-12 bg-[#0e1017]">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-950/80 border border-indigo-500/40 flex items-center justify-center text-indigo-300">
                <GitCommit size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">GitHub Activity Highlights</h3>
                <span className="text-xs font-mono text-slate-400">sruthipr027 • Full Stack & IoT Ecosystem</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 font-mono text-xs">
              <div>
                <div className="text-xl font-bold text-white">11+</div>
                <div className="text-slate-400 text-[11px]">Production Systems</div>
              </div>
              <div>
                <div className="text-xl font-bold text-indigo-300">20+</div>
                <div className="text-slate-400 text-[11px]">Technologies</div>
              </div>
              <div>
                <div className="text-xl font-bold text-emerald-400">100%</div>
                <div className="text-slate-400 text-[11px]">Code Quality</div>
              </div>
            </div>
          </div>
        </div>

        {/* Repositories & Writing Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Repositories */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 mb-4 text-xs font-mono text-indigo-300 uppercase tracking-wider">
              <Code2 size={15} />
              <span>Public Repositories & Code</span>
            </div>

            {REPOSITORIES.map((repo, idx) => (
              <a
                key={idx}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="glass-card glass-card-hover block p-5 rounded-2xl border border-slate-800 group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors flex items-center gap-1.5">
                    <span>{repo.name}</span>
                    <ArrowUpRight size={14} className="text-slate-500 group-hover:text-indigo-300" />
                  </span>
                  <div className="flex items-center gap-3 font-mono text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Star size={13} className="text-amber-400" />
                      {repo.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork size={13} className="text-cyan-400" />
                      {repo.forks}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed font-sans mb-3">
                  {repo.desc}
                </p>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950/80 text-indigo-300 border border-indigo-800">
                    {repo.lang}
                  </span>
                </div>
              </a>
            ))}
          </div>

          {/* Technical Writing */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 mb-4 text-xs font-mono text-cyan-400 uppercase tracking-wider">
              <BookOpen size={15} />
              <span>Technical Articles & Architecture Guides</span>
            </div>

            {BLOG_POSTS.map((post) => (
              <div
                key={post.id}
                onClick={() => setSelectedPost(post)}
                className="glass-card glass-card-hover p-5 rounded-2xl border border-slate-800 cursor-pointer group"
              >
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                  <span className="text-indigo-300">{post.tag}</span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {post.readTime} • {post.date}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors mb-2">
                  {post.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed font-sans line-clamp-2">
                  {post.snippet}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* Article Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card max-w-2xl w-full p-6 sm:p-8 rounded-2xl border border-indigo-500/40 bg-[#0e1017] shadow-2xl relative"
            >
              <div className="flex items-center justify-between text-xs font-mono text-indigo-300 mb-3">
                <span>{selectedPost.tag} • {selectedPost.date}</span>
                <span>{selectedPost.readTime}</span>
              </div>

              <h2 className="text-2xl font-bold text-white mb-4 leading-snug">
                {selectedPost.title}
              </h2>

              <div className="p-4 rounded-xl bg-[#13151f] border border-slate-800 text-slate-300 text-sm leading-relaxed mb-6 font-sans">
                {selectedPost.content}
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-slate-800">
                <span className="text-xs font-mono text-slate-400">Written by Sruthi P R</span>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs transition-colors"
                >
                  Close Article
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default OpenSource;
