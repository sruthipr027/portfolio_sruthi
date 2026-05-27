import { motion } from 'framer-motion';
import {
  Code2,
  Server,
  Database,
  Zap,
  Cloud,
  Boxes,
  Cpu,
} from 'lucide-react';

const Technologies = () => {
  const techCategories = [
    {
      name: 'Frontend',
      icon: Code2,
      accent: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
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
      accent: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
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
      accent: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      technologies: [
        { name: 'MongoDB', level: 'Expert' },
        { name: 'SQL', level: 'Advanced' },
        { name: 'Firebase', level: 'Intermediate' },
      ],
    },
    {
      name: 'Desktop',
      icon: Cpu,
      accent: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
      technologies: [
        { name: 'Qt', level: 'Advanced' },
        { name: 'QML', level: 'Advanced' },
        { name: 'C++', level: 'Intermediate' },
      ],
    },
    {
      name: 'Tools & DevOps',
      icon: Zap,
      accent: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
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
      accent: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
      technologies: [
        { name: 'YOLOv8', level: 'Advanced' },
        { name: 'OpenCV', level: 'Advanced' },
        { name: 'Gemini API', level: 'Intermediate' },
        { name: 'TensorFlow', level: 'Intermediate' },
      ],
    },
  ];

  const levelStyles = {
    Expert:
      'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10',
    Advanced:
      'bg-blue-500/10 text-blue-400 border border-blue-500/10',
    Intermediate:
      'bg-white/5 text-gray-400 border border-white/5',
  };

  return (
    <section
      id="technologies"
      className="relative py-28 bg-[#070B14] overflow-hidden"
    >
      {/* subtle background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/5 blur-3xl rounded-full" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-500/5 blur-3xl rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <span className="text-sm tracking-[0.35em] uppercase text-gray-500">
            My Expertise
          </span>

          <h2 className="mt-4 text-5xl md:text-6xl font-semibold text-white tracking-tight">
            Tech Stack
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-gray-400 text-lg leading-relaxed">
            Building scalable digital products with modern frontend,
            backend, cloud, and AI technologies.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
          {techCategories.map((category, catIndex) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: catIndex * 0.08,
                }}
                whileHover={{ y: -6 }}
                className="group relative"
              >
                <div className="relative h-full rounded-3xl border border-white/8 bg-white/[0.03] backdrop-blur-xl p-7 overflow-hidden transition-all duration-500 hover:border-white/15 hover:bg-white/[0.05]">
                  
                  {/* subtle gradient overlay */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-white/[0.03] to-transparent" />

                  {/* Top */}
                  <div className="flex items-center gap-4 mb-8 relative z-10">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${category.accent}`}
                    >
                      <Icon size={24} />
                    </div>

                    <div>
                      <h3 className="text-xl font-medium text-white">
                        {category.name}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        {category.technologies.length} Technologies
                      </p>
                    </div>
                  </div>

                  {/* Tech List */}
                  <div className="space-y-3 relative z-10">
                    {category.technologies.map((tech, techIndex) => (
                      <motion.div
                        key={tech.name}
                        initial={{ opacity: 0, x: -15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{
                          delay:
                            0.2 + catIndex * 0.05 + techIndex * 0.04,
                        }}
                        whileHover={{ x: 4 }}
                        className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 transition-all duration-300 hover:bg-white/[0.04]"
                      >
                        <span className="text-sm font-medium text-gray-200">
                          {tech.name}
                        </span>

                        <span
                          className={`text-[11px] px-2.5 py-1 rounded-full font-medium tracking-wide ${levelStyles[tech.level]}`}
                        >
                          {tech.level}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-20 pt-10 border-t border-white/5"
        >
          {[
            { label: 'Languages', value: '5+' },
            { label: 'Frameworks', value: '10+' },
            { label: 'Cloud & DevOps', value: '6+' },
            { label: 'AI Tools', value: '4+' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 text-center"
            >
              <div className="text-3xl font-semibold text-white">
                {stat.value}
              </div>

              <div className="mt-2 text-sm text-gray-500">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Technologies;