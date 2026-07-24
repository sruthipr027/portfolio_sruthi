import { motion } from 'framer-motion';
import {
  Code2,
  Server,
  Database,
  Zap,
  Boxes,
  Cpu,
} from 'lucide-react';

const SimpleCard = ({ children, className = '', catIndex }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.5,
        delay: catIndex * 0.04,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const Technologies = () => {
  const techCategories = [
    {
      name: 'Frontend',
      icon: Code2,
      technologies: [
        { name: 'React', level: 'Expert' },
        { name: 'JavaScript', level: 'Expert' },
        { name: 'Next.js', level: 'Intermediate' },
        { name: 'Tailwind CSS', level: 'Expert' },
        { name: 'Framer Motion', level: 'Advanced' },
      ],
    },
    {
      name: 'Backend',
      icon: Server,
      technologies: [
        { name: 'Node.js', level: 'Expert' },
        { name: 'Express', level: 'Expert' },
        { name: 'Python', level: 'Advanced' },
        { name: 'MQTT', level: 'Intermediate' },
        { name: 'WebSockets', level: 'Advanced' },
      ],
    },
    {
      name: 'Databases',
      icon: Database,
      technologies: [
        { name: 'MongoDB', level: 'Expert' },
        { name: 'SQL', level: 'Advanced' },
        { name: 'Firebase', level: 'Intermediate' },
      ],
    },
    {
      name: 'Desktop',
      icon: Cpu,
      technologies: [
        { name: 'Qt', level: 'Advanced' },
        { name: 'QML', level: 'Advanced' },
        { name: 'C++', level: 'Intermediate' },
      ],
    },
    {
      name: 'Tools & DevOps',
      icon: Zap,
      technologies: [
        { name: 'Git', level: 'Expert' },
        { name: 'GitHub', level: 'Expert' },
        { name: 'AWS', level: 'Advanced' },
        { name: 'Docker', level: 'Intermediate' },
        { name: 'CI/CD', level: 'Intermediate' },
      ],
    },
    {
      name: 'AI & ML',
      icon: Boxes,
      technologies: [
        { name: 'YOLOv8', level: 'Advanced' },
        { name: 'OpenCV', level: 'Advanced' },
        { name: 'Gemini API', level: 'Intermediate' },
        { name: 'TensorFlow', level: 'Intermediate' },
      ],
    },
  ];

  return (
    <section
      id="technologies"
      className="w-[100vw] h-full shrink-0 flex items-center justify-center relative overflow-y-auto py-12 bg-[#111214] font-sans border-r border-zinc-900"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 w-full flex flex-col justify-center">
        {/* Header */}
        <div className="mb-10 select-none">
          <span className="text-[10px] tracking-[0.2em] text-zinc-500 font-mono uppercase block">01 / stack</span>
          <h2 className="text-2xl font-light text-[#EDEDEC] tracking-tight mt-2">
            Skills & Core Technologies
          </h2>
        </div>

        {/* Cards Grid (Quiet solid cards, no neons, no tilts) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-h-[58vh] overflow-y-auto pr-2">
          {techCategories.map((category, catIndex) => {
            const Icon = category.icon;

            return (
              <SimpleCard
                key={category.name}
                catIndex={catIndex}
                className="group relative h-full"
              >
                <div 
                  className="relative h-full rounded-xl border border-zinc-800 bg-[#151618] p-5 overflow-hidden transition-all duration-300 hover:border-zinc-700 hover:bg-[#18191b]"
                >
                  {/* Category icon & label (Quiet grey tones, indicator accent) */}
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center border border-zinc-800 bg-[#111214] text-zinc-400 transition-colors group-hover:text-[#3B4B8C]"
                    >
                      <Icon size={18} />
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-[#EDEDEC]">
                        {category.name}
                      </h3>
                      <p className="text-[10px] text-zinc-500 font-mono mt-0.5">
                        {category.technologies.length} components
                      </p>
                    </div>
                  </div>

                  {/* Tech List */}
                  <div className="space-y-1.5">
                    {category.technologies.map((tech, techIndex) => {
                      const level = tech.level.toLowerCase();
                      let badgeColors = 'border-zinc-800 text-zinc-500';
                      if (level === 'expert') {
                        badgeColors = 'border-emerald-500/20 bg-emerald-500/5 text-emerald-400';
                      } else if (level === 'intermediate') {
                        badgeColors = 'border-orange-500/20 bg-orange-500/5 text-orange-400';
                      } else if (level === 'advanced') {
                        badgeColors = 'border-blue-500/20 bg-blue-500/5 text-blue-400';
                      }

                      return (
                        <div
                          key={tech.name}
                          className="flex items-center justify-between rounded-lg border border-zinc-800/40 bg-[#111214]/60 px-3 py-1.5 transition-colors duration-300 hover:bg-[#111214]"
                        >
                          <span className="text-xs text-zinc-400">
                            {tech.name}
                          </span>

                          <span
                            className={`text-[9px] px-2 py-0.5 rounded border font-mono tracking-wider ${badgeColors}`}
                          >
                            {level}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </SimpleCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Technologies;