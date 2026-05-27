import { motion } from 'framer-motion';
import { Briefcase, TrendingUp, Award } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: 'MERN STACK TRAINEE',
      company: 'LUMINAR TECHNOLAB',
      period: '07/2023 – 02/2024',
      duration: '8 months',
      description: 'Intensive full-stack development training focusing on MERN stack fundamentals, database design, and API development.',
      type: 'internship',
      icon: Briefcase,
      highlights: ['React', 'Node.js', 'MongoDB', 'Express'],
      achievements: 'Foundation in modern web development'
    },
    {
      role: 'JUNIOR DEVELOPER',
      company: 'EBHOOM',
      period: '08/2024 – 01/2025',
      duration: '6 months',
      description: 'Contributed to full-stack development projects, implemented features, and collaborated with senior developers on production systems.',
      type: 'junior',
      icon: TrendingUp,
      highlights: ['Full Stack', 'IoT Systems', 'Real-time Data', 'Production Code'],
      achievements: 'Built scalable solutions for pollution monitoring'
    },
    {
      role: 'SOFTWARE HEAD',
      company: 'EBHOOM',
      period: '02/2025 – Present',
      duration: 'Ongoing',
      description: 'Leading software development team, architecting solutions, mentoring junior developers, and driving technical innovation.',
      type: 'current',
      icon: Award,
      highlights: ['Team Leadership', 'Architecture', 'Mentoring', 'AI/ML Integration'],
      achievements: 'Scaling platform and leading cutting-edge projects'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section id="experience" className="py-24 bg-white dark:bg-gray-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-light tracking-tight text-gray-900 dark:text-white mb-4">
            Professional Journey
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
          <p className="mt-6 text-lg text-gray-600 dark:text-gray-400">
            From hands-on training to technical leadership
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          className="relative"
        >
          {/* Vertical Line - Desktop Only */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-blue-500 via-cyan-500 to-blue-500 rounded-full" style={{ height: '1300px', top: '40px' }}></div>

          {/* Experience Cards */}
          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const Icon = exp.icon;
              const isCurrentRole = exp.type === 'current';

              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`flex flex-col lg:flex-row gap-8 lg:gap-0 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Content - Half Width on Desktop */}
                  <div className="w-full lg:w-1/2 flex items-center">
                    <motion.div
                      whileHover={{ y: -4 }}
                      className={`w-full p-8 rounded-2xl border transition-all duration-300 ${
                        isCurrentRole
                          ? 'bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-500/10 dark:to-cyan-500/10 border-blue-200 dark:border-blue-500/30 shadow-lg'
                          : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-lg'
                      }`}
                    >
                      {/* Badge */}
                      <div className="inline-block mb-4">
                        <span
                          className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                            isCurrentRole
                              ? 'bg-blue-600 text-white'
                              : exp.type === 'junior'
                              ? 'bg-cyan-600 text-white'
                              : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                          }`}
                        >
                          {exp.type === 'current' ? 'Current Role' : exp.type === 'junior' ? 'Growth Phase' : 'Foundation'}
                        </span>
                      </div>

                      {/* Title & Company */}
                      <h3 className="text-2xl font-light text-gray-900 dark:text-white mb-1">
                        {exp.role}
                      </h3>
                      <p className="text-blue-600 dark:text-blue-400 font-medium text-lg mb-4">
                        {exp.company}
                      </p>

                      {/* Date & Duration */}
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                          📅 {exp.period}
                        </p>
                        <span className="hidden sm:block text-gray-300 dark:text-gray-600">•</span>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                          ⏱️ {exp.duration}
                        </p>
                      </div>

                      {/* Description */}
                      <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-6">
                        {exp.description}
                      </p>

                      {/* Highlights */}
                      <div className="mb-6">
                        <p className="text-xs uppercase tracking-widest font-bold text-gray-500 dark:text-gray-400 mb-3">
                          Key Areas
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {exp.highlights.map((highlight, idx) => (
                            <motion.span
                              key={idx}
                              whileHover={{ scale: 1.05 }}
                              className="px-3 py-1.5 text-xs font-medium rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                            >
                              {highlight}
                            </motion.span>
                          ))}
                        </div>
                      </div>

                      {/* Achievement */}
                      <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                        <p className="text-xs uppercase tracking-widest font-bold text-gray-500 dark:text-gray-400 mb-2">
                          Achievement
                        </p>
                        <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                          ✨ {exp.achievements}
                        </p>
                      </div>
                    </motion.div>
                  </div>

                  {/* Timeline Marker - Center on Desktop */}
                  <div className="w-full lg:w-0 flex justify-center lg:justify-center items-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                      className="relative z-10"
                    >
                      <div
                        className={`w-16 h-16 rounded-full flex items-center justify-center border-4 transition-all duration-300 ${
                          isCurrentRole
                            ? 'bg-blue-600 border-white dark:border-gray-950 shadow-lg'
                            : 'bg-white dark:bg-gray-900 border-blue-500'
                        }`}
                      >
                        <Icon
                          size={24}
                          className={isCurrentRole ? 'text-white' : 'text-blue-600'}
                        />
                      </div>

                      {/* Connecting Line for Current */}
                      {isCurrentRole && (
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          transition={{ delay: 0.3, duration: 0.5 }}
                          className="absolute top-1/2 -left-8 w-16 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full origin-left hidden lg:block"
                        />
                      )}
                    </motion.div>
                  </div>

                  {/* Empty Space - Right Side on Desktop */}
                  <div className="hidden lg:block w-1/2"></div>
                </motion.div>
              );
            })}
          </div>

          {/* Future Milestone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-center">
              <div className="text-center">
                <div className="inline-block mb-6">
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-5xl"
                  >
                    🚀
                  </motion.div>
                </div>
                <h3 className="text-2xl font-light text-gray-900 dark:text-white mb-2">
                  What's Next?
                </h3>
                <p className="text-gray-600 dark:text-gray-400 max-w-md">
                  Scaling Ebhoom's platform, mentoring top talent, and innovating with emerging technologies
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;