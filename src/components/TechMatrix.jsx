import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, Search, CheckCircle2, Code2, Server, Database, 
  Cloud, Monitor, Layers, Grid, List, X, ExternalLink, 
  Sparkles, Terminal, ChevronRight, Activity, ArrowUpRight
} from 'lucide-react';
import { TECH_MATRIX } from '../data/technologies';

// Brand logo mapping via CDN simpleicons
const TECH_LOGOS = {
  'React': 'https://cdn.simpleicons.org/react/61DAFB',
  'TypeScript': 'https://cdn.simpleicons.org/typescript/3178C6',
  'Next.js': 'https://cdn.simpleicons.org/nextdotjs/white',
  'JavaScript (ES6+)': 'https://cdn.simpleicons.org/javascript/F7DF1E',
  'Tailwind CSS': 'https://cdn.simpleicons.org/tailwindcss/06B6D4',
  'Framer Motion': 'https://cdn.simpleicons.org/framer/0055FF',
  'Node.js': 'https://cdn.simpleicons.org/nodedotjs/5FA04E',
  'Express': 'https://cdn.simpleicons.org/express/white',
  'WebSockets': 'https://cdn.simpleicons.org/socketdotio/white',
  'MQTT': 'https://cdn.simpleicons.org/mqtt/white',
  'Python': 'https://cdn.simpleicons.org/python/3776AB',
  'REST APIs': 'https://cdn.simpleicons.org/openapiinitiative/6BA539',
  'MongoDB': 'https://cdn.simpleicons.org/mongodb/47A248',
  'PostgreSQL': 'https://cdn.simpleicons.org/postgresql/4169E1',
  'MySQL': 'https://cdn.simpleicons.org/mysql/4479A1',
  'Firebase': 'https://cdn.simpleicons.org/firebase/FFCA28',
  'Redis': 'https://cdn.simpleicons.org/redis/DC382D',
  'AWS': 'https://cdn.simpleicons.org/amazonaws/FF9900',
  'Docker': 'https://cdn.simpleicons.org/docker/2496ED',
  'CI/CD': 'https://cdn.simpleicons.org/githubactions/2088FF',
  'Linux': 'https://cdn.simpleicons.org/linux/FCC624',
  'Git / GitHub': 'https://cdn.simpleicons.org/git/F05032',
  'YOLOv8': 'https://cdn.simpleicons.org/opencv/5C3EE8',
  'OpenCV': 'https://cdn.simpleicons.org/opencv/5C3EE8',
  'Gemini API': 'https://cdn.simpleicons.org/googlegemini/8E75B2',
  'TensorFlow': 'https://cdn.simpleicons.org/tensorflow/FF6F00',
  'C++': 'https://cdn.simpleicons.org/cplusplus/00599C',
  'Qt Framework': 'https://cdn.simpleicons.org/qt/41CD52',
  'QML': 'https://cdn.simpleicons.org/qt/41CD52'
};

const getTechLogo = (name) => {
  if (TECH_LOGOS[name]) return TECH_LOGOS[name];
  const clean = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  return `https://cdn.simpleicons.org/${clean}/white`;
};

// Domain configuration mapping for icons and color accents
const DOMAIN_META = {
  'FRONTEND': {
    icon: Code2,
    accentColor: 'from-purple-500 to-indigo-500',
    badgeStyle: 'bg-purple-500/10 text-purple-300 border-purple-500/20 hover:border-purple-500/40',
    dotColor: 'bg-purple-400',
    iconColor: 'text-purple-400'
  },
  'BACKEND': {
    icon: Server,
    accentColor: 'from-cyan-500 to-blue-500',
    badgeStyle: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20 hover:border-cyan-500/40',
    dotColor: 'bg-cyan-400',
    iconColor: 'text-cyan-400'
  },
  'DATA & STORAGE': {
    icon: Database,
    accentColor: 'from-emerald-500 to-teal-500',
    badgeStyle: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20 hover:border-emerald-500/40',
    dotColor: 'bg-emerald-400',
    iconColor: 'text-emerald-400'
  },
  'CLOUD & DEVOPS': {
    icon: Cloud,
    accentColor: 'from-amber-500 to-orange-500',
    badgeStyle: 'bg-amber-500/10 text-amber-300 border-amber-500/20 hover:border-amber-500/40',
    dotColor: 'bg-amber-400',
    iconColor: 'text-amber-400'
  },
  'AI & COMPUTER VISION': {
    icon: Cpu,
    accentColor: 'from-rose-500 to-pink-500',
    badgeStyle: 'bg-rose-500/10 text-rose-300 border-rose-500/20 hover:border-rose-500/40',
    dotColor: 'bg-rose-400',
    iconColor: 'text-rose-400'
  },
  'DESKTOP & SYSTEMS': {
    icon: Monitor,
    accentColor: 'from-blue-500 to-cyan-500',
    badgeStyle: 'bg-blue-500/10 text-blue-300 border-blue-500/20 hover:border-blue-500/40',
    dotColor: 'bg-blue-400',
    iconColor: 'text-blue-400'
  }
};

const getUsageBadgeStyle = (usage) => {
  switch (usage) {
    case 'PRODUCTION':
      return {
        pill: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
        dot: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]'
      };
    case 'WORKING KNOWLEDGE':
      return {
        pill: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
        dot: 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]'
      };
    case 'PROJECT EXPERIENCE':
      return {
        pill: 'bg-purple-500/10 text-purple-300 border-purple-500/30',
        dot: 'bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.8)]'
      };
    default:
      return {
        pill: 'bg-white/5 text-neutral-400 border-white/10',
        dot: 'bg-neutral-500'
      };
  }
};

export default function TechMatrix() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [selectedItem, setSelectedItem] = useState(null);

  // Compute category tab list with item counts
  const categories = useMemo(() => {
    const list = [
      { 
        id: 'ALL', 
        label: 'ALL DOMAINS', 
        icon: Layers,
        count: TECH_MATRIX.reduce((acc, cat) => acc + cat.items.length, 0)
      }
    ];

    TECH_MATRIX.forEach(cat => {
      const meta = DOMAIN_META[cat.category] || { icon: Layers };
      list.push({
        id: cat.category,
        label: cat.category,
        icon: meta.icon,
        count: cat.items.length
      });
    });

    return list;
  }, []);

  // Total stats computation
  const stats = useMemo(() => {
    let total = 0;
    let production = 0;
    TECH_MATRIX.forEach(cat => {
      cat.items.forEach(item => {
        total++;
        if (item.usage === 'PRODUCTION') production++;
      });
    });
    return { total, production, domains: TECH_MATRIX.length };
  }, []);

  // Filtered dataset
  const filteredCategories = useMemo(() => {
    return TECH_MATRIX.map(cat => {
      const matchesCat = selectedCategory === 'ALL' || cat.category === selectedCategory;
      if (!matchesCat) return null;

      const q = searchQuery.toLowerCase().trim();
      const filteredItems = cat.items.filter(item => 
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.details.toLowerCase().includes(q) ||
        item.level.toLowerCase().includes(q) ||
        item.usage.toLowerCase().includes(q)
      );

      if (filteredItems.length === 0) return null;

      return {
        ...cat,
        items: filteredItems
      };
    }).filter(Boolean);
  }, [selectedCategory, searchQuery]);

  const totalFilteredCount = useMemo(() => {
    return filteredCategories.reduce((acc, cat) => acc + cat.items.length, 0);
  }, [filteredCategories]);

  return (
    <section id="stack" className="py-24 bg-[#050507] text-white border-b border-white/10 relative overflow-hidden">
      {/* Ambient background glow elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-purple-900/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-cyan-900/10 blur-[140px] pointer-events-none rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* SECTION HEADER WITH SCROLL ANIMATION */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 font-mono text-xs font-medium mb-3">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>PRODUCTION MATRIX</span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-sans">
              ENGINEERING <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-white">STACK</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:max-w-md">
            <p className="text-neutral-400 text-xs sm:text-sm font-sans leading-relaxed">
              Categorized technical matrix evaluated by production deployments, architecture design, real-time protocols, and specialized software systems.
            </p>

            {/* Quick Metrics Badge */}
            <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.03] border border-white/10 font-mono text-[11px] shrink-0">
              <div className="text-center px-2">
                <div className="text-purple-400 font-bold text-sm">{stats.total}</div>
                <div className="text-neutral-500 text-[9px] uppercase">Techs</div>
              </div>
              <div className="w-[1px] h-6 bg-white/10" />
              <div className="text-center px-2">
                <div className="text-emerald-400 font-bold text-sm">{stats.production}</div>
                <div className="text-neutral-500 text-[9px] uppercase">Prod</div>
              </div>
              <div className="w-[1px] h-6 bg-white/10" />
              <div className="text-center px-2">
                <div className="text-cyan-400 font-bold text-sm">{stats.domains}</div>
                <div className="text-neutral-500 text-[9px] uppercase">Domains</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CONTROLS BAR: CATEGORY TABS, SEARCH & VIEW SWITCHER WITH SCROLL ANIMATION */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10"
        >
          
          {/* CATEGORY TABS WITH SLIDING Framer Motion ANIMATION */}
          <div className="flex items-center gap-1.5 p-1.5 bg-[#0A0A0F] border border-white/10 rounded-xl overflow-x-auto no-scrollbar font-mono text-xs">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all duration-200 whitespace-nowrap ${
                    isSelected ? 'text-white font-semibold' : 'text-neutral-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="activeStackTab"
                      className="absolute inset-0 bg-gradient-to-r from-purple-600/90 to-indigo-600/90 rounded-lg shadow-lg shadow-purple-500/20"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-neutral-400'}`} />
                    <span>{cat.label}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-white/5 text-neutral-500'
                    }`}>
                      {cat.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* SEARCH & VIEW MODE CONTROLS */}
          <div className="flex items-center gap-3">
            
            {/* SEARCH INPUT */}
            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search stack or details..."
                className="w-full pl-9 pr-8 py-2 bg-[#0A0A0F] border border-white/10 focus:border-purple-500/50 rounded-xl text-white font-mono text-xs focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* VIEW MODE TOGGLE */}
            <div className="flex items-center p-1 bg-[#0A0A0F] border border-white/10 rounded-xl font-mono text-xs shrink-0">
              <button
                onClick={() => setViewMode('grid')}
                title="Grid view"
                className={`p-1.5 rounded-lg transition-all ${
                  viewMode === 'grid' ? 'bg-white/15 text-white' : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                title="List view"
                className={`p-1.5 rounded-lg transition-all ${
                  viewMode === 'list' ? 'bg-white/15 text-white' : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>

          </div>

        </motion.div>

        {/* RESULTS HEADER & COUNTER */}
        <div className="flex items-center justify-between mb-6 font-mono text-xs text-neutral-500">
          <span>Displaying {totalFilteredCount} stack components</span>
          {searchQuery && (
            <span className="text-purple-400">Filtering by "{searchQuery}"</span>
          )}
        </div>

        {/* EMPTY STATE */}
        {filteredCategories.length === 0 && (
          <div className="py-16 text-center border border-dashed border-white/10 rounded-2xl bg-white/[0.01]">
            <Search className="w-8 h-8 text-neutral-600 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-white mb-1">No matching technologies found</h3>
            <p className="text-xs text-neutral-400 font-mono">Try adjusting your search query or switching categories.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('ALL'); }}
              className="mt-4 px-4 py-2 rounded-xl bg-purple-600/20 text-purple-300 border border-purple-500/30 font-mono text-xs hover:bg-purple-600/30 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* TECH CATEGORY SECTIONS WITH SCROLL STAGGER */}
        <div className="space-y-12">
          {filteredCategories.map((catObj) => {
            const domainMeta = DOMAIN_META[catObj.category] || { 
              icon: Layers, 
              badgeStyle: 'bg-white/10 text-white border-white/10',
              iconColor: 'text-purple-400'
            };
            const DomainIcon = domainMeta.icon;

            return (
              <motion.div 
                key={catObj.category} 
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                
                {/* CATEGORY TITLE BAR */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono">
                  <div className="flex items-center gap-2.5">
                    <div className={`p-1.5 rounded-lg bg-white/5 border border-white/10 ${domainMeta.iconColor}`}>
                      <DomainIcon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-white tracking-wider font-sans uppercase">
                      {catObj.category}
                    </h3>
                    <span className="text-[10px] text-neutral-400 px-2 py-0.5 rounded-full bg-white/5 border border-white/10">
                      {catObj.items.length}
                    </span>
                  </div>
                  <span className="text-neutral-400 text-xs hidden sm:inline-block font-sans font-light">
                    {catObj.description}
                  </span>
                </div>

                {/* GRID VIEW */}
                {viewMode === 'grid' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <AnimatePresence>
                      {catObj.items.map((item, idx) => {
                        const usageStyle = getUsageBadgeStyle(item.usage);
                        const logoUrl = getTechLogo(item.name);

                        return (
                          <motion.div
                            key={item.name}
                            layout
                            initial={{ opacity: 0, y: 20, scale: 0.96 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, margin: "-20px" }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.35, delay: (idx % 3) * 0.08 }}
                            onClick={() => setSelectedItem({ ...item, category: catObj.category, catDescription: catObj.description })}
                            className="group relative p-5 rounded-2xl bg-[#0A0A0F]/90 border border-white/[0.08] hover:border-purple-500/40 hover:bg-white/[0.02] transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden shadow-lg hover:shadow-purple-500/10"
                          >
                            {/* Top subtle domain accent bar */}
                            <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${domainMeta.accentColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                            <div>
                              {/* Header row with Tech Logo, Name, and Usage badge */}
                              <div className="flex items-start justify-between gap-3 mb-3">
                                <div className="flex items-center gap-3">
                                  {/* LOGO AVATAR BOX */}
                                  <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 group-hover:border-purple-500/40 p-2 flex items-center justify-center relative shadow-sm shrink-0 transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_15px_rgba(168,85,247,0.25)]">
                                    <img 
                                      src={logoUrl} 
                                      alt={item.name}
                                      className="w-6 h-6 object-contain filter drop-shadow"
                                      onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = `https://cdn.simpleicons.org/codefactor/purple`;
                                      }}
                                    />
                                  </div>

                                  <div>
                                    <h4 className="font-bold text-white text-base font-sans group-hover:text-purple-200 transition-colors leading-snug">
                                      {item.name}
                                    </h4>
                                    <div className="text-purple-400/90 font-mono text-[11px] font-semibold flex items-center gap-1 mt-0.5">
                                      <ChevronRight className="w-3 h-3 text-purple-500" />
                                      {item.level}
                                    </div>
                                  </div>
                                </div>

                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10px] font-mono font-bold shrink-0 ${usageStyle.pill}`}>
                                  <span className={`w-1.5 h-1.5 rounded-full ${usageStyle.dot}`} />
                                  {item.usage}
                                </span>
                              </div>
                              
                              {/* Details text */}
                              <p className="text-neutral-400 font-sans text-xs leading-relaxed font-light line-clamp-3 mb-4">
                                {item.details}
                              </p>
                            </div>

                            {/* Card Footer Micro-action */}
                            <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-neutral-400 group-hover:text-purple-300 transition-colors">
                              <span>Technical Details</span>
                              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                )}

                {/* LIST VIEW */}
                {viewMode === 'list' && (
                  <div className="space-y-2 font-mono text-xs">
                    {catObj.items.map((item, idx) => {
                      const usageStyle = getUsageBadgeStyle(item.usage);
                      const logoUrl = getTechLogo(item.name);

                      return (
                        <motion.div
                          key={item.name}
                          initial={{ opacity: 0, x: -15 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: "-20px" }}
                          transition={{ duration: 0.3, delay: idx * 0.04 }}
                          onClick={() => setSelectedItem({ ...item, category: catObj.category, catDescription: catObj.description })}
                          className="p-3.5 sm:p-4 rounded-xl bg-[#0A0A0F] border border-white/10 hover:border-purple-500/40 hover:bg-white/[0.03] transition-all flex flex-col md:flex-row md:items-center justify-between gap-3 cursor-pointer group"
                        >
                          <div className="flex items-center gap-3 md:w-1/3">
                            <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 p-1.5 flex items-center justify-center shrink-0 group-hover:border-purple-500/40 transition-colors">
                              <img 
                                src={logoUrl} 
                                alt={item.name}
                                className="w-5 h-5 object-contain"
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = `https://cdn.simpleicons.org/codefactor/purple`;
                                }}
                              />
                            </div>
                            <span className="font-bold text-white text-sm font-sans group-hover:text-purple-300 transition-colors">
                              {item.name}
                            </span>
                            <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[10px] font-mono font-semibold ${usageStyle.pill}`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${usageStyle.dot}`} />
                              {item.usage}
                            </span>
                          </div>

                          <div className="text-purple-400 text-xs font-semibold md:w-1/4">
                            {item.level}
                          </div>

                          <div className="text-neutral-400 font-sans text-xs truncate flex-1">
                            {item.details}
                          </div>

                          <div className="text-neutral-400 group-hover:text-purple-300 transition-colors shrink-0">
                            <ArrowUpRight className="w-4 h-4" />
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}

              </motion.div>
            );
          })}
        </div>

      </div>

      {/* TECH DETAIL MODAL */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-lg p-6 sm:p-8 rounded-3xl bg-[#0A0A0F] border border-white/15 shadow-2xl overflow-hidden font-sans"
            >
              {/* Background ambient glow */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 blur-3xl rounded-full pointer-events-none" />

              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/5 border border-white/10 text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Header */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-white/[0.05] border border-white/15 p-3 flex items-center justify-center shadow-lg shrink-0">
                  <img 
                    src={getTechLogo(selectedItem.name)} 
                    alt={selectedItem.name}
                    className="w-8 h-8 object-contain filter drop-shadow"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://cdn.simpleicons.org/codefactor/purple`;
                    }}
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">{selectedItem.name}</h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs font-mono text-purple-400 font-semibold">{selectedItem.category}</span>
                    <span className="text-neutral-600 text-xs">•</span>
                    <span className="text-xs font-mono text-neutral-400">{selectedItem.level}</span>
                  </div>
                </div>
              </div>

              {/* Usage & Domain Badge */}
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-mono font-bold ${getUsageBadgeStyle(selectedItem.usage).pill}`}>
                  <span className={`w-2 h-2 rounded-full ${getUsageBadgeStyle(selectedItem.usage).dot}`} />
                  {selectedItem.usage} EVALUATION
                </span>
              </div>

              {/* Body Content */}
              <div className="space-y-4 mb-8">
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                  <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-purple-400" />
                    <span>Implementation Scope & Details</span>
                  </div>
                  <p className="text-neutral-200 text-sm leading-relaxed font-light mt-2">
                    {selectedItem.details}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 font-mono text-xs">
                  <div className="text-neutral-500 text-[10px] uppercase mb-1">Domain Architecture</div>
                  <div className="text-neutral-300 font-sans text-xs">{selectedItem.catDescription}</div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end pt-4 border-t border-white/10">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-mono text-xs font-semibold transition-colors shadow-lg shadow-purple-600/30"
                >
                  Close Specification
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}


