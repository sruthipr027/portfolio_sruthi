import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white dark:bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-light tracking-tight text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-6"
        >
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            I'm a <span className="font-semibold text-gray-900 dark:text-white">Full Stack Developer</span> with expertise 
            in building scalable applications that solve real-world problems. My professional journey progressed from 
            foundational training at Luminar Technolab, through hands-on development at Ebhoom, to my current role as 
            <span className="font-semibold text-gray-900 dark:text-white"> Software Head</span>.
          </p>

          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            I specialize in developing <span className="font-semibold text-gray-900 dark:text-white">IoT monitoring systems</span>, 
            <span className="font-semibold text-gray-900 dark:text-white"> real-time dashboards</span>, and 
            <span className="font-semibold text-gray-900 dark:text-white"> AI-powered applications</span> that help 
            organizations monitor emissions, optimize operations, and make data-driven decisions.
          </p>

          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            I'm passionate about writing clean, maintainable code and building products with exceptional user experiences. 
            Every project is an opportunity to learn, solve complex challenges, and create meaningful impact through technology.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-gray-200 dark:border-gray-700"
        >
          {[
            { number: '11+', label: 'Projects' },
            { number: '20+', label: 'Technologies' },
            { number: '1+', label: 'Years Leading' },
            { number: '3+', label: 'Years Building' }
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + idx * 0.1 }}
            >
              <div className="text-3xl md:text-4xl font-light text-blue-600 dark:text-blue-400">
                {stat.number}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;