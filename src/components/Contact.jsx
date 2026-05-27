import { motion } from 'framer-motion';
import {
  Mail,
  Github,
  Linkedin,
  ArrowUpRight,
} from 'lucide-react';

const socials = [
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com/sruthipr027',
    description: 'Explore my projects and repositories',
    gradient: 'from-gray-800 to-gray-900',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sruthi-p-r-794a79259/',
    description: 'Connect with me professionally',
    gradient: 'from-blue-600 to-cyan-500',
  },
  {
    icon: Mail,
    label: 'Email',
    href: 'mailto:sruthipr27@gmail.com',
    description: 'Send me a message anytime  sruthipr027@gmail.com',
    gradient: 'from-pink-500 to-red-500',
  },
];

const Contact = () => {
  const handleNavigation = (href) => {
    // Handle mail separately
    if (href.startsWith('mailto:')) {
      window.location.href = href;
      return;
    }

    // External links
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 bg-white dark:bg-gray-950"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 blur-3xl rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-light tracking-tight text-gray-900 dark:text-white mb-6">
            Let's Build Something
            <span className="block font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Amazing Together
            </span>
          </h2>

          <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            Interested in collaborating, discussing opportunities, or building
            impactful software solutions? Feel free to reach out through any of
            the platforms below.
          </p>
        </motion.div>

        {/* Social Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {socials.map((social, index) => {
            const Icon = social.icon;

            return (
              <motion.div
                key={index}
                onClick={() => handleNavigation(social.href)}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                whileTap={{ scale: 0.98 }}
                className="group relative overflow-hidden rounded-3xl border border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
              >
                {/* Gradient Glow */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br ${social.gradient}`}
                />

                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${social.gradient} flex items-center justify-center mb-6 shadow-lg`}
                >
                  <Icon className="text-white" size={28} />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                      {social.label}
                    </h3>

                    <ArrowUpRight
                      size={22}
                      className="text-gray-400 group-hover:text-blue-500 transition-colors duration-300"
                    />
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {social.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-24 pt-10 border-t border-gray-200 dark:border-gray-800 text-center"
        >
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            © {new Date().getFullYear()} Sruthi P R • Full Stack Developer
          </p>

          <p className="mt-3 text-blue-600 dark:text-cyan-400 font-medium">
            sruthipr27@gmail.com
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;