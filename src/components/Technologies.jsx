import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, Server, Database, Monitor, Cpu, Wrench, Search, 
  Layers, X, ExternalLink, SlidersHorizontal, Terminal 
} from 'lucide-react';

const CATEGORIES = [
  { id: 'all', label: 'All Stack (25+)', icon: Layers },
  { id: 'frontend', label: 'Frontend', icon: Code2 },
  { id: 'backend', label: 'Backend', icon: Server },
  { id: 'database', label: 'Databases', icon: Database },
  { id: 'desktop', label: 'Desktop & C++', icon: Monitor },
  { id: 'devops', label: 'Tools & DevOps', icon: Wrench },
  { id: 'ai', label: 'AI & Vision', icon: Cpu },
];

const TECH_MATRIX_DATA = [
  // Frontend
  {
    name: "React",
    category: "frontend",
    level: "Expert",
    score: 96,
    tags: ["State Management", "Hooks", "Virtual DOM", "Component Architecture"],
    useCase: "Building complex real-time telemetry dashboards and interactive web applications.",
    sampleCode: `const [telemetry, setTelemetry] = useState<SensorData[]>([]);
useEffect(() => {
  const socket = connectWebSocket();
  socket.on('data', (data) => setTelemetry(prev => [...prev, data]));
}, []);`
  },
  {
    name: "JavaScript",
    category: "frontend",
    level: "Expert",
    score: 98,
    tags: ["ES6+", "Async/Await", "DOM Manipulation", "Prototypes"],
    useCase: "Core language foundation for frontend logic, API integrations, and event handlers."
  },
  {
    name: "Next.js",
    category: "frontend",
    level: "Intermediate",
    score: 85,
    tags: ["App Router", "SSR", "API Routes", "SEO Optimization"],
    useCase: "Full-stack SSR applications with server routes and optimized page delivery."
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    level: "Expert",
    score: 96,
    tags: ["Custom Design Systems", "Responsive Grid", "Dark Mode", "Utility First"],
    useCase: "Rapid creation of modern, responsive, slate-styled user interfaces."
  },
  {
    name: "Framer Motion",
    category: "frontend",
    level: "Advanced",
    score: 90,
    tags: ["Layout Animations", "Parallax Scroll", "AnimatePresence", "Gestures"],
    useCase: "Micro-interactions, smooth page transitions, and interactive UI animations."
  },

  // Backend
  {
    name: "Node.js",
    category: "backend",
    level: "Expert",
    score: 95,
    tags: ["Event Loop", "Streams", "REST APIs", "Async Processing"],
    useCase: "High-concurrency backend services for environmental data processing and API gateways."
  },
  {
    name: "Express.js",
    category: "backend",
    level: "Expert",
    score: 95,
    tags: ["Middleware", "Routing", "JWT Auth", "Error Handling"],
    useCase: "Modular RESTful microservices and backend API routing for web dashboards."
  },
  {
    name: "Python",
    category: "backend",
    level: "Advanced",
    score: 88,
    tags: ["REST APIs", "Scripting", "Data Processing", "AI Integration"],
    useCase: "AI/ML model execution pipelines, geometry calculation algorithms, and automation."
  },
  {
    name: "WebSockets",
    category: "backend",
    level: "Advanced",
    score: 92,
    tags: ["Bi-directional Stream", "Real-time Telemetry", "Trip Alerts", "Low Latency"],
    useCase: "Sub-50ms real-time control streams for remote industrial pump and valve operation."
  },
  {
    name: "MQTT Protocol",
    category: "backend",
    level: "Intermediate",
    score: 86,
    tags: ["Pub/Sub Broker", "Sensor Data Stream", "Low Bandwidth", "IoT Sensors"],
    useCase: "Ingesting continuous environmental pollution sensor telemetry from IoT hardware."
  },

  // Databases
  {
    name: "MongoDB",
    category: "database",
    level: "Expert",
    score: 94,
    tags: ["NoSQL", "Aggregation Pipelines", "Mongoose ORM", "Document Stores"],
    useCase: "Storing time-series emission sensor telemetry, device logs, and user profiles."
  },
  {
    name: "SQL (PostgreSQL / MySQL)",
    category: "database",
    level: "Advanced",
    score: 88,
    tags: ["Relational Schema", "Queries", "Transactions", "Indexing"],
    useCase: "Structured enterprise data modeling, inventory records, and regulatory compliance logs."
  },
  {
    name: "Firebase",
    category: "database",
    level: "Intermediate",
    score: 82,
    tags: ["Firestore", "Realtime DB", "Auth", "Hosting"],
    useCase: "Real-time state synchronization and rapid prototyping for mobile/web apps."
  },

  // Desktop & C++
  {
    name: "Qt Framework",
    category: "desktop",
    level: "Advanced",
    score: 89,
    tags: ["Cross-Platform", "C++ Integration", "Signal & Slot", "Enterprise Desktop"],
    useCase: "Building enterprise-grade desktop applications for water distribution monitoring."
  },
  {
    name: "QML",
    category: "desktop",
    level: "Advanced",
    score: 88,
    tags: ["Declarative UI", "Qt Quick", "Custom Controls", "Hardware Abstraction"],
    useCase: "Fluid desktop UI design for real-time water flow telemetry dashboards."
  },
  {
    name: "C++",
    category: "desktop",
    level: "Intermediate",
    score: 84,
    tags: ["Object-Oriented", "Memory Management", "Hardware Abstraction"],
    useCase: "Low-level desktop performance modules and Qt hardware abstractions."
  },

  // Tools & DevOps
  {
    name: "Git & GitHub",
    category: "devops",
    level: "Expert",
    score: 96,
    tags: ["Version Control", "PR Reviews", "Branching", "Git Flow"],
    useCase: "Team code collaboration, code reviews, and versioned software releases."
  },
  {
    name: "AWS (S3 / EC2)",
    category: "devops",
    level: "Advanced",
    score: 87,
    tags: ["S3 Buckets", "EC2 Instances", "Cloud Deployment", "Storage"],
    useCase: "Cloud hosting for PDF reports, telemetry logs, and backend deployments."
  },
  {
    name: "Docker",
    category: "devops",
    level: "Intermediate",
    score: 83,
    tags: ["Containerization", "Docker Compose", "Isolated Environments"],
    useCase: "Packaging full-stack microservices for consistent state data center deployments."
  },
  {
    name: "CI/CD Pipelines",
    category: "devops",
    level: "Intermediate",
    score: 82,
    tags: ["GitHub Actions", "Automated Testing", "Build Pipelines"],
    useCase: "Automated test execution and seamless production deployment workflows."
  },

  // AI & ML
  {
    name: "YOLOv8",
    category: "ai",
    level: "Advanced",
    score: 89,
    tags: ["Object Detection", "Computer Vision", "Pothole AI", "Model Inference"],
    useCase: "Training custom computer vision models for automated pothole detection and mapping."
  },
  {
    name: "OpenCV",
    category: "ai",
    level: "Advanced",
    score: 88,
    tags: ["Image Processing", "Pixel Geometry", "Contour Analysis", "Filtering"],
    useCase: "Processing photographs for tree height calculations and camera smoke density detection."
  },
  {
    name: "Gemini API",
    category: "ai",
    level: "Intermediate",
    score: 86,
    tags: ["LLM Integration", "Notice Automation", "Prompt Engineering"],
    useCase: "Generating legal regulatory notices and pollution compensation reports automatically."
  },
  {
    name: "TensorFlow",
    category: "ai",
    level: "Intermediate",
    score: 80,
    tags: ["Deep Learning", "Neural Networks", "Classification"],
    useCase: "Machine learning model experimentation for environmental anomaly detection."
  }
];

const Technologies = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTech, setSelectedTech] = useState(null);
  const [viewMode, setViewMode] = useState('grid');

  const filteredTech = TECH_MATRIX_DATA.filter((tech) => {
    const matchesCategory = activeCategory === 'all' || tech.category === activeCategory;
    const matchesSearch = 
      tech.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tech.useCase.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tech.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="tech-matrix" className="py-20 relative bg-tech-grid border-t border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-mono mb-3">
              <SlidersHorizontal size={13} className="text-zinc-400" />
              <span>Full Stack & Specialized Tech Stack</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Interactive Tech Matrix
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 font-mono max-w-2xl">
              Spanning modern Web Development, IoT Systems, Desktop C++/Qt, and Computer Vision AI.
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skills (React, MQTT, Qt)..."
                className="w-full bg-[#121215] border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-600 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            <div className="flex items-center bg-[#121215] p-1 rounded-full border border-zinc-800 font-mono text-xs">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1 rounded-full transition-colors ${
                  viewMode === 'grid' ? 'bg-zinc-800 text-white font-medium shadow-sm' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode('levels')}
                className={`px-3 py-1 rounded-full transition-colors ${
                  viewMode === 'levels' ? 'bg-zinc-800 text-white font-medium shadow-sm' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                Proficiency
              </button>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-zinc-800 pb-4 overflow-x-auto no-scrollbar font-mono text-xs">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-zinc-800 border border-zinc-700 text-white font-medium shadow-sm'
                    : 'bg-[#121215] border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                }`}
              >
                <Icon size={14} className={isActive ? 'text-white' : 'text-zinc-500'} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Results Counter */}
        <div className="flex justify-between items-center mb-6 text-xs font-mono text-zinc-500">
          <span>Showing {filteredTech.length} technologies</span>
        </div>

        {/* Grid View */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence>
              {filteredTech.map((tech) => (
                <motion.div
                  key={tech.name}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setSelectedTech(tech)}
                  className="glass-card glass-card-hover p-5 rounded-2xl border border-zinc-800 flex flex-col justify-between cursor-pointer group bg-[#0c0c0e]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-bold text-white group-hover:text-zinc-200 transition-colors">
                        {tech.name}
                      </h3>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-900 text-zinc-300 border border-zinc-800">
                        {tech.level}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-400 leading-relaxed font-sans mb-4 line-clamp-2">
                      {tech.useCase}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {tech.tags.slice(0, 3).map((tag, idx) => (
                        <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#121215] text-zinc-400 border border-zinc-800">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-zinc-800/80 text-[11px] font-mono text-zinc-500 group-hover:text-white transition-colors">
                      <span>Inspect details</span>
                      <ExternalLink size={12} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Level & Proficiency Bar View */}
        {viewMode === 'levels' && (
          <div className="space-y-3">
            {filteredTech.map((tech) => (
              <div
                key={tech.name}
                onClick={() => setSelectedTech(tech)}
                className="glass-card p-4 rounded-xl border border-zinc-800 hover:border-zinc-700 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all bg-[#0c0c0e]"
              >
                <div className="sm:w-1/3">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-white">{tech.name}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-900 text-zinc-300 border border-zinc-800">
                      {tech.level}
                    </span>
                  </div>
                  <div className="text-xs text-zinc-500 truncate mt-0.5">{tech.useCase}</div>
                </div>

                <div className="flex-1 flex items-center gap-3">
                  <div className="flex-1 bg-zinc-900 rounded-full h-2 overflow-hidden border border-zinc-800">
                    <div
                      className="bg-white h-full rounded-full transition-all duration-500"
                      style={{ width: `${tech.score}%` }}
                    />
                  </div>
                  <span className="font-mono text-xs text-zinc-400 w-10 text-right">{tech.score}%</span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Tech Detail Modal */}
      <AnimatePresence>
        {selectedTech && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="glass-card max-w-xl w-full p-6 rounded-2xl border border-zinc-800 bg-[#0c0c0e] shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedTech(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-zinc-900 text-zinc-400 hover:text-white transition-colors border border-zinc-800"
              >
                <X size={16} />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-white font-mono font-bold text-xs">
                  {selectedTech.name.substring(0, 2)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{selectedTech.name}</h3>
                  <span className="text-xs font-mono text-zinc-400">Category: {selectedTech.category.toUpperCase()} • {selectedTech.level}</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="bg-[#121215] p-4 rounded-xl border border-zinc-800">
                  <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-1">Production Usage</div>
                  <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed">{selectedTech.useCase}</p>
                </div>

                <div>
                  <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">Core Concepts</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedTech.tags.map((tag, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg bg-[#121215] text-zinc-300 border border-zinc-800 text-xs font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedTech.sampleCode && (
                  <div>
                    <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                      <Terminal size={12} />
                      <span>Code Snippet</span>
                    </div>
                    <pre className="p-3.5 rounded-xl bg-[#09090b] border border-zinc-800 text-xs font-mono text-zinc-300 overflow-x-auto leading-relaxed">
                      <code>{selectedTech.sampleCode}</code>
                    </pre>
                  </div>
                )}
              </div>

              <div className="flex justify-end pt-4 border-t border-zinc-800">
                <button
                  onClick={() => setSelectedTech(null)}
                  className="px-4 py-2 rounded-full bg-white hover:bg-zinc-200 text-zinc-950 font-mono text-xs font-semibold transition-colors"
                >
                  Close Window
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Technologies;