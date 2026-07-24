import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, ArrowLeft, ArrowRight, Menu } from 'lucide-react';

// Image imports
import gf1 from '../assests/projects/goodfoot1.png';
import gf2 from '../assests/projects/goodfoot.png';
import SVG_1 from '../assests/projects/sdg1.png';
import SVG_2 from '../assests/projects/sdg2.png';
import remote from '../assests/projects/remote.png';
import remote1 from '../assests/projects/remote1.png';
import remote2 from '../assests/projects/remote2.png';
import ems from '../assests/projects/ems.png';
import ems1 from '../assests/projects/ems1.png';
import ems2 from '../assests/projects/ems2.png';
import inv from '../assests/projects/inv.png';
import inv1 from '../assests/projects/inv1.png';
import inv2 from '../assests/projects/inv2.png';
import kspcb from '../assests/projects/kspcb.png';
import kspcb1 from '../assests/projects/kspcb1.png';
import kspcb2 from '../assests/projects/kspcb2.png';
import pothole from '../assests/projects/poth.png';
import pothole1 from '../assests/projects/poth1.png';
import bb from '../assests/projects/bb.png';
import bb1 from '../assests/projects/bb1.png';
import bb2 from '../assests/projects/bb2.png';
import qt from '../assests/projects/qt.png';
import qt1 from '../assests/projects/qt1.png';
import telanganapcb from '../assests/projects/telangana.jpeg';
import telanganapcb1 from '../assests/projects/telangana1.jpeg';
import telanganapcb2 from '../assests/projects/telangana2.jpeg';
import Tree_1_Placeholder from '../assests/projects/tree.png';

const projects = [
  {
    title: 'Remote Operations Control',
    description: 'Industrial control dashboard enabling remote operation of pumps and valves with canvas-based status monitors.',
    role: 'Systems Architect',
    images: [remote, remote1, remote2],
    technologies: ['React', 'Node.js', 'WebSockets', 'Canvas API'],
    category: 'Industrial IoT',
    year: '2024',
    metric: 'Command latency reduced to 45ms',
    problem: 'Industrial operators lacked a real-time, lightweight portal to remotely control flow rates and trigger shutoffs. Heavy desktop systems suffered from latency spikes, leading to delayed sensor synchronization and equipment trips.',
    approach: 'Designed a lightweight Canvas-based pipeline combined with WebSockets for a sub-100ms real-time feedback loop. Created a custom heartbeat protocol to maintain state synchronization even during momentary connectivity loss.',
    outcome: 'Completed and deployed flow control dashboard, reducing overall latency to under 45ms and securing communication channels against unauthorized overrides.'
  },
  {
    title: 'Telangana Pollution AI Monitor',
    description: 'Web application for Telangana Pollution Control Board featuring AI-powered stack emission detection using computer vision.',
    role: 'Full Stack Developer',
    images: [telanganapcb, telanganapcb1, telanganapcb2],
    technologies: ['React', 'Node.js', 'Gemini API', 'Computer Vision'],
    category: 'Government AI',
    year: '2025',
    metric: 'Notice delivery cut by 60%',
    problem: 'Manual verification of stack emission violations was labor-intensive and slow, leading to delayed regulatory notices and continued environmental violations.',
    approach: 'Integrated automated object detection models that scan live video feeds. Leveraged Gemini AI APIs to parse logs, draft compliance warnings, and compute compensation figures instantly.',
    outcome: 'Accelerated regulatory notice workflows by 60%, establishing a continuous, low-latency stack monitoring pipeline for environmental compliance.'
  },
  {
    title: 'BigBasket Operations Hub',
    description: 'Real-time operations dashboard for e-commerce fulfillment. Tracks rain sensor device status and OTA firmware updates.',
    role: 'Frontend Developer',
    images: [bb, bb1, bb2],
    technologies: ['React', 'Node.js', 'Tailwind CSS', 'QR Integration', 'OTA Updates'],
    category: 'E-commerce Tech',
    year: '2025',
    metric: 'OTA updates synced in 2 mins',
    problem: 'Logistics hubs needed a centralized system to configure, calibrate, and push firmware updates to rain-sensor hardware in cold storage bays.',
    approach: 'Built a flat device management interface displaying instant ping statuses, device telemetry parameters, and multi-threaded OTA deployment progress indicators.',
    outcome: 'Standardized automated updates and QR-profile generation, reducing hardware provisioning and update cycles to under 2 minutes per sensor cluster.'
  },
  {
    title: 'Goodfoot Carbon Dashboard',
    description: 'Comprehensive analytics dashboard for the Goodfoot application—a platform built to reduce carbon emissions.',
    role: 'Lead Frontend Developer',
    images: [gf1, gf2],
    technologies: ['React', 'Redux', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    category: 'Dashboard & Analytics',
    year: '2024',
    metric: 'User carbon footprint cut 14%',
    problem: 'Goodfoot users lacked analytical insight into how their daily commutes and exercise targets directly reduced carbon emission logs.',
    approach: 'Formulated a highly structured analytics view featuring clean line graphs, weekly summaries, and custom calculations to convert activity metrics into raw carbon offsets.',
    outcome: 'Successfully launched the analytics portal, driving user engagement up by 25% and resulting in a documented 14% decrease in carbon footprint metrics.'
  },
  {
    title: 'EMS Real-time Monitoring',
    description: 'Advanced emission monitoring system displaying real-time sensor data via MQTT with live trend graphs.',
    role: 'Full Stack Developer',
    images: [ems, ems1, ems2],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'MQTT', 'WebSockets'],
    category: 'IoT & Analytics',
    year: '2024',
    metric: 'Data processing speed +200%',
    problem: 'Aggregating thousands of sensor events from multiple stack sensors caused write lockups on standard REST databases, delaying live dashboards.',
    approach: 'Transitioned the ingestion backend to use direct MQTT sockets and non-blocking worker pools, storing aggregated averages rather than raw streams.',
    outcome: 'Achieved a 200% increase in telemetry processing bandwidth, delivering lag-free live-graphs and instant violation notifications.'
  },
  {
    title: 'Inventory Management Suite',
    description: 'Enterprise-level inventory management system for tracking stock levels and purchase orders across locations.',
    role: 'Software Engineer',
    images: [inv, inv1, inv2],
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'Nodemailer'],
    category: 'Business Software',
    year: '2024',
    metric: 'Stock discrepancies cut to 0.1%',
    problem: 'Multi-location hubs suffered from stock sync latency, leading to order overlaps and manual stock calculation errors.',
    approach: 'Created transactional databases mapping real-time stock locks during checkouts, coupled with automated low-stock warnings to suppliers.',
    outcome: 'Lowered stock discrepancy records to under 0.1%, boosting checkout speed and optimizing warehouse fulfillment pipelines.'
  },
  {
    title: 'KSPCB Monitoring Portal',
    description: 'Pollution monitoring dashboard for Karnataka State Pollution Control Board aggregating IoT sensor telemetry.',
    role: 'Backend Developer',
    images: [kspcb, kspcb1, kspcb2],
    technologies: ['Node.js', 'Express', 'MongoDB', 'Real-time Integration', 'Alert Systems'],
    category: 'Government Tech',
    year: '2024',
    metric: 'Sensor reporting uptime 99.9%',
    problem: 'Karnataka state regulators needed a unified, secure dashboard to aggregate telemetry from different vendors and trigger regulatory reports.',
    approach: 'Architected vendor-agnostic APIs capable of handling heterogeneous payloads, deploying security layers to prevent telemetry tampering.',
    outcome: 'Successfully deployed the platform onto state servers, achieving 99.9% sensor uptime and facilitating quick regulatory audits.'
  },
  {
    title: 'Pothole Detection AI',
    description: 'AI-powered computer vision system for detecting road damage and mapping potholes using YOLOv8 models.',
    role: 'AI Research Lead',
    images: [pothole, pothole1],
    technologies: ['Python', 'YOLOv8', 'OpenCV', 'React', 'REST API'],
    category: 'Computer Vision',
    year: '2024',
    metric: 'Defect recognition at 94% accuracy',
    problem: 'Manual inspection of municipal road hazards was slow and dangerous, delaying road maintenance campaigns.',
    approach: 'Trained a YOLOv8 object detection model on road footage, deploying a REST API to classify defect shapes and mark GPS coordinates.',
    outcome: 'Achieved a 94% precision rate on test videos, showing how vision models can automate road-damage logs.'
  },
  {
    title: 'Tree Height Calculator',
    description: 'Automated measurement system for calculating tree heights using pixel geometry and image processing.',
    role: 'Algorithm Engineer',
    images: [Tree_1_Placeholder],
    technologies: ['React', 'Node.js', 'Tailwind CSS', 'Image Processing'],
    category: 'Environmental Tech',
    year: '2024',
    metric: 'Calculation accuracy +12%',
    problem: 'Estimating wood volume and tree canopy height in forestry surveys required manual laser tools, which were time-consuming.',
    approach: 'Formulated visual pixels-to-meters ratios and geometric calculations leveraging smartphone camera sensors.',
    outcome: 'Improved canopy height calculation speed, registering a 12% accuracy improvement compared to traditional estimates.'
  },
  {
    title: 'Water Flow QML Dashboard',
    description: 'Cross-platform desktop dashboard for monitoring municipal water distribution systems.',
    role: 'C++ Developer',
    images: [qt, qt1],
    technologies: ['C++', 'Qt', 'QML'],
    category: 'Enterprise Software',
    year: '2024',
    metric: 'Desktop load times under 0.8s',
    problem: 'Industrial monitoring laptops had low GPU specs and needed a lightweight UI that booted instantly and rendered fluid flow controls.',
    approach: 'Developed native C++ system controllers connected to QML graphics, optimizing threads to avoid locking the UI thread.',
    outcome: 'Achieved quick boot-ups under 0.8s and fluid 60fps animations, proving reliable for field deployments.'
  },
  {
    title: 'SVG Solutions Website',
    description: 'Corporate website showcasing optimized vector graphics solutions with responsive rendering.',
    role: 'Frontend Developer',
    images: [SVG_1, SVG_2],
    technologies: ['React', 'Tailwind CSS', 'Framer Motion'],
    category: 'Web Development',
    year: '2024',
    metric: 'Render speeds accelerated 3.5x',
    problem: 'Complex vector graphics catalogs loaded slowly, degrading performance on lower-powered devices.',
    approach: 'Optimized internal paths and inline tags, wrapping rendering vectors in Framer Motion lazy-mount states.',
    outcome: 'Accelerated initial browser layout speeds by 3.5 times, ensuring permanent transitions across all viewports.'
  },
];

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeProject = projects[activeIndex];
  const images = activeProject.images || [];

  const transitionSettings = { duration: 0.55, ease: [0.16, 1, 0.3, 1] };

  const handleNextProject = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  const handlePrevProject = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  return (
    <section
      id="projects"
      className="w-[100vw] h-full shrink-0 flex items-center justify-center relative overflow-y-auto py-12 bg-[#111214] font-sans border-r border-zinc-900"
    >
      <div className="w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 flex flex-col justify-center relative">
        
        {/* Header (Minimal Editorial Style) */}
        {!isExpanded && (
          <div className="mb-12 select-none">
            <span className="text-[10px] tracking-[0.3em] text-[#3B4B8C] font-mono uppercase block font-semibold">
              03 / selected work
            </span>
            <h2 className="text-3xl font-extralight text-[#EDEDEC] tracking-tight mt-2 flex items-center gap-2">
              Case Studies <span className="text-zinc-600 font-mono text-xs font-light">({projects.length})</span>
            </h2>
          </div>
        )}

        {/* Index Grid View */}
        {!isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 overflow-y-auto max-h-[58vh] pr-2 [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-zinc-800 [&::-webkit-scrollbar-thumb]:rounded-full"
          >
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                onClick={() => {
                  setActiveIndex(idx);
                  setIsExpanded(true);
                }}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="group cursor-pointer rounded-2xl border border-zinc-800/80 bg-gradient-to-b from-[#18191b]/80 to-[#121315]/80 p-5 flex flex-col justify-between h-[360px] relative overflow-hidden transition-all duration-300 hover:border-zinc-700/80 hover:shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
              >
                {/* Glow backdrop effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#3B4B8C]/0 via-transparent to-[#3B4B8C]/0 group-hover:from-[#3B4B8C]/5 group-hover:to-transparent transition-all duration-500 pointer-events-none" />

                <div className="space-y-4 z-10 flex-grow">
                  {/* Thumbnail screenshot with layoutId and standardised 8px radius */}
                  <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-zinc-950/80 border border-zinc-850/60 relative shadow-inner">
                    <motion.img
                      layoutId={`project-image-${project.title}`}
                      whileHover={{ scale: 1.03 }}
                      transition={transitionSettings}
                      src={project.images[0]}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale-[30%] opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 rounded-xl"
                    />
                    
                    {/* Shadow overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent opacity-80 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-baseline gap-2">
                      <h3 className="text-sm font-medium text-[#EDEDEC] group-hover:text-white transition-colors truncate">
                        {project.title}
                      </h3>
                      <span className="text-[10px] text-zinc-500 font-mono flex-shrink-0">
                        {project.year}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md border border-zinc-800 bg-[#141517] text-zinc-500 font-mono text-[9px] uppercase tracking-wider">
                        {project.category.toLowerCase()}
                      </span>
                      <span className="text-[10px] text-zinc-500 font-mono">
                        {project.role.toLowerCase()}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-zinc-400/90 leading-relaxed mt-4 line-clamp-2 z-10">
                  {project.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* STATE 2: Full Screen Takeover Page */}
        {mounted && createPortal(
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                key="project-takeover"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={transitionSettings}
                className="fixed inset-0 z-50 w-screen h-screen bg-black/85 backdrop-blur-md flex items-center justify-center overflow-hidden text-zinc-400 p-4 sm:p-6 md:p-8"
              >
                <motion.div
                  initial={{ scale: 0.95, y: 20, opacity: 0 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  exit={{ scale: 0.95, y: 20, opacity: 0 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                  className="w-full max-w-6xl h-[90vh] bg-[#0d0e10] border border-zinc-800/80 rounded-3xl shadow-[0_30px_100px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden relative"
                >
                  {/* Pinned Header Bar inside card */}
                  <div className="h-16 border-b border-zinc-800/60 bg-[#121315]/80 backdrop-blur-sm flex items-center justify-between px-6 shrink-0 z-30">
                    
                    {/* Left Side: Title and Breadcrumb */}
                    <div className="flex items-center gap-3 font-mono">
                      <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="p-2 rounded-xl border border-zinc-800 bg-[#151618]/60 hover:bg-[#1c1d21] text-zinc-400 hover:text-white transition-colors"
                        title="Toggle index drawer"
                      >
                        <Menu size={14} />
                      </button>
                      <span className="text-zinc-700">/</span>
                      <span className="text-[10px] text-zinc-550 uppercase tracking-widest hidden sm:inline">
                        projects
                      </span>
                      <span className="text-zinc-700 hidden sm:inline">/</span>
                      <span className="text-[11px] font-medium text-[#EDEDEC] truncate max-w-[150px] sm:max-w-none">
                        {activeProject.title.toLowerCase()}
                      </span>
                    </div>

                    {/* Right Side: Pinned Controls */}
                    <div className="flex items-center gap-3 select-none">
                      {/* Arrow navigation pill */}
                      <div className="flex items-center border border-zinc-800 rounded-xl overflow-hidden bg-[#151618]/60">
                        <button
                          onClick={handlePrevProject}
                          className="p-2.5 text-zinc-400 hover:text-white hover:bg-[#1c1d21] transition-colors border-r border-zinc-800"
                          title="Previous project"
                        >
                          <ArrowLeft size={14} />
                        </button>
                        <button
                          onClick={handleNextProject}
                          className="p-2.5 text-zinc-400 hover:text-white hover:bg-[#1c1d21] transition-colors"
                          title="Next project"
                        >
                          <ArrowRight size={14} />
                        </button>
                      </div>

                      {/* Close button */}
                      <button
                        onClick={() => {
                          setIsExpanded(false);
                          setIsSidebarOpen(false);
                        }}
                        className="p-2.5 rounded-xl border border-zinc-800 bg-[#151618]/60 hover:bg-[#1c1d21] text-zinc-400 hover:text-white transition-colors"
                        title="Back to catalog"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Scrollable Container */}
                  <div className="flex-grow overflow-y-auto [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-zinc-800 [&::-webkit-scrollbar-thumb]:rounded-full bg-[#0d0e10]">
                    <div className="w-full max-w-[1000px] mx-auto px-6 py-8 space-y-12">
                      
                      {/* Browser Frame Mockup */}
                      <div className="w-full select-none pt-2">
                        <div className="w-full rounded-2xl overflow-hidden border border-zinc-800/80 bg-[#141517] shadow-2xl flex flex-col">
                          {/* Browser Mockup Top bar */}
                          <div className="h-9 bg-[#121315] border-b border-zinc-800/60 flex items-center px-4 gap-3 shrink-0">
                            {/* Window controls */}
                            <div className="flex gap-1.5 items-center">
                              <div className="w-2 h-2 rounded-full bg-zinc-800" />
                              <div className="w-2 h-2 rounded-full bg-zinc-800" />
                              <div className="w-2 h-2 rounded-full bg-zinc-800" />
                            </div>
                            {/* Address bar */}
                            <div className="flex-grow max-w-[320px] mx-auto h-5 bg-[#0d0e10]/80 border border-zinc-800/60 rounded-md flex items-center justify-center font-mono text-[9px] text-zinc-650 tracking-wider">
                              https://sruthi.dev/{activeProject.title.toLowerCase().replace(/\s+/g, '-')}
                            </div>
                            {/* Empty spacing to balance address bar */}
                            <div className="w-12 h-2" />
                          </div>

                          {/* Image pane */}
                          <div className="w-full h-[40vh] sm:h-[45vh] bg-zinc-950 overflow-hidden relative">
                            <motion.img
                              layoutId={`project-image-${activeProject.title}`}
                              transition={transitionSettings}
                              src={images[0]}
                              alt={activeProject.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Info grid */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
                        
                        {/* Left Column: Role, Year, Metric, Technologies (4 cols) */}
                        <div className="md:col-span-4 space-y-6 md:pr-4">
                          <div className="pb-4 border-b border-zinc-900 flex justify-between md:flex-col md:gap-1">
                            <span className="text-[10px] font-mono text-zinc-550 uppercase tracking-widest">
                              role
                            </span>
                            <span className="text-xs text-[#EDEDEC] font-mono">
                              {activeProject.role}
                            </span>
                          </div>

                          <div className="pb-4 border-b border-zinc-900 flex justify-between md:flex-col md:gap-1">
                            <span className="text-[10px] font-mono text-zinc-550 uppercase tracking-widest">
                              timeline
                            </span>
                            <span className="text-xs text-[#EDEDEC] font-mono">
                              {activeProject.year}
                            </span>
                          </div>

                          <div className="pb-6 border-b border-zinc-900">
                            <span className="text-[10px] font-mono text-zinc-550 uppercase tracking-widest block mb-2">
                              operational metric
                            </span>
                            <div className="p-4 rounded-xl border border-zinc-850 bg-[#121315]/50 font-mono text-[11px] text-[#EDEDEC] leading-relaxed">
                              "{activeProject.metric}"
                            </div>
                          </div>

                          <div className="space-y-2">
                            <span className="text-[10px] font-mono text-zinc-550 uppercase tracking-widest block">
                              technologies
                            </span>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {activeProject.technologies.map((tech, idx) => (
                                <span
                                  key={idx}
                                  className="px-2.5 py-0.5 rounded-md border border-zinc-850 bg-[#121315]/60 text-zinc-500 font-mono text-[9px] uppercase tracking-wider"
                                >
                                  {tech.toLowerCase()}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Right Column: Challenge, Approach, Outcome (8 cols) */}
                        <div className="md:col-span-8 space-y-8 font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed">
                          
                          <div className="border-l-2 border-[#3B4B8C] pl-6 py-1 my-2 text-base font-light text-zinc-300 italic leading-relaxed">
                            {activeProject.description}
                          </div>

                          <div className="space-y-2.5 pt-2">
                            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block font-semibold">
                              [01. problem / challenge]
                            </span>
                            <p className="text-zinc-400 font-light pl-4 border-l border-zinc-900">
                              {activeProject.problem}
                            </p>
                          </div>

                          <div className="space-y-2.5">
                            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block font-semibold">
                              [02. strategy / approach]
                            </span>
                            <p className="text-zinc-400 font-light pl-4 border-l border-zinc-900">
                              {activeProject.approach}
                            </p>
                          </div>

                          <div className="space-y-2.5">
                            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block font-semibold">
                              [03. solution / outcome]
                            </span>
                            <p className="text-zinc-400 font-light pl-4 border-l border-zinc-900">
                              {activeProject.outcome}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Supplementary Images Gallery */}
                      {images.length > 1 && (
                        <div className="pt-8 border-t border-zinc-900 space-y-6">
                          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block font-semibold">
                            supplementary captures
                          </span>

                          <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar scroll-smooth">
                            {images.slice(1).map((img, idx) => (
                              <div key={idx} className="flex-shrink-0 w-[280px] sm:w-[360px] space-y-3">
                                <div className="aspect-[16/10] rounded-xl bg-zinc-950 border border-zinc-850 overflow-hidden relative shadow-lg">
                                  <img
                                    src={img}
                                    alt={`Screenshot capture ${idx + 1}`}
                                    className="w-full h-full object-contain p-2"
                                  />
                                </div>
                                <span className="text-[9px] font-mono text-zinc-600 block text-center select-none uppercase tracking-wider">
                                  figure {idx + 1}: dashboard telemetry logs
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Code Repo Link */}
                      <div className="pt-6 border-t border-zinc-900 flex justify-between items-center text-xs font-mono select-none">
                        <span className="text-zinc-650">catalog_system.sh</span>
                        <button
                          onClick={() => window.open('https://github.com/sruthipr027', '_blank')}
                          className="text-[#3B4B8C] hover:text-white hover:underline flex items-center gap-1 transition-colors"
                        >
                          explore github repository <ArrowUpRight size={13} />
                        </button>
                      </div>

                    </div>
                  </div>

                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      </div>

      {/* Collapsible Left-sliding projects index sidebar */}
      {mounted && createPortal(
        <AnimatePresence>
          {isSidebarOpen && isExpanded && (
            <>
              {/* Darkened blur backdrop */}
              <div
                onClick={() => setIsSidebarOpen(false)}
                className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px]"
              />
              {/* Drawer container */}
              <motion.div
                initial={{ x: -260 }}
                animate={{ x: 0 }}
                exit={{ x: -260 }}
                transition={transitionSettings}
                className="fixed left-0 top-0 bottom-0 w-[260px] bg-[#0c0d0f]/95 backdrop-blur-xl border-r border-zinc-800/80 z-50 p-5 overflow-y-auto flex flex-col justify-between font-mono select-none"
              >
                <div className="space-y-6">
                  <div className="flex justify-between items-center pb-3 border-b border-zinc-800/60">
                    <span className="text-[#3B4B8C] tracking-wider text-[10px] uppercase font-semibold">
                      projects index
                    </span>
                    <button
                      onClick={() => setIsSidebarOpen(false)}
                      className="p-1 rounded hover:bg-zinc-800 text-zinc-550 hover:text-[#EDEDEC] transition-colors"
                    >
                      <X size={12} />
                    </button>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    {projects.map((project, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setActiveIndex(idx);
                          setIsSidebarOpen(false);
                        }}
                        className={`px-3 py-2.5 text-left text-[11px] truncate rounded-xl transition-all duration-200 ${
                          activeIndex === idx
                            ? 'text-white bg-[#151618] border-l-2 border-[#3B4B8C] font-semibold'
                            : 'text-zinc-500 hover:text-zinc-350 hover:bg-[#121315]/50'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}. {project.title.toLowerCase()}
                      </button>
                    ))}
                  </div>
                </div>
                
                <span className="text-[8px] text-[#3B4B8C] tracking-widest pt-4 border-t border-zinc-800/60">
                  catalog_system.sh
                </span>
              </motion.div>
            </>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
};

export default Projects;