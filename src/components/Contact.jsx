import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, ArrowUpRight } from 'lucide-react';

const socials = [
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/sruthipr027',
    href: 'https://github.com/sruthipr027',
    colorClass: 'text-amber-500'
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/sruthi-p-r',
    href: 'https://www.linkedin.com/in/sruthi-p-r-794a79259/',
    colorClass: 'text-cyan-400'
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'sruthipr27@gmail.com',
    href: 'mailto:sruthipr27@gmail.com',
    colorClass: 'text-blue-400'
  },
];

const Contact = () => {
  const handleNavigation = (href) => {
    if (href.startsWith('mailto:')) {
      window.location.href = href;
      return;
    }
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="w-[100vw] h-full shrink-0 flex items-center justify-center relative overflow-y-auto py-12 bg-[#111214] font-sans"
    >
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 w-full flex flex-col justify-center">
        
        {/* Header */}
        <div className="mb-10 select-none">
          <span className="text-[10px] tracking-[0.3em] text-[#3B4B8C] font-mono uppercase block font-semibold">04 / connect</span>
          <h2 className="text-3xl font-extralight text-[#EDEDEC] tracking-tight mt-2">
            Get in Touch
          </h2>
        </div>

        {/* Two Column Layout split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start max-h-[58vh] overflow-y-auto pr-2 [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-zinc-800">
          
          {/* Left Column - Content & Availability */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
              Have a systems integration task, IoT pipeline design, or cross-platform application challenge you'd like to collaborate on? Let's discuss details and architecture.
            </p>
            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl border border-zinc-800 bg-[#151618]/40 text-zinc-550 font-mono text-[9px] uppercase tracking-widest font-semibold select-none">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                </span>
                active for sprints
              </div>
            </div>
          </div>

          {/* Right Column - Horizontal Actionable Links */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {socials.map((social, index) => {
              const Icon = social.icon;

              return (
                <motion.div
                  key={index}
                  onClick={() => handleNavigation(social.href)}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="group p-4 rounded-2xl border border-zinc-800 bg-[#151618]/30 hover:bg-[#151618]/80 hover:border-zinc-700/80 transition-all duration-300 cursor-pointer flex items-center justify-between shadow-sm relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#3B4B8C]/0 via-transparent to-zinc-900/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <div className="flex items-center gap-4 z-10 truncate mr-2">
                    <div className="w-10 h-10 rounded-xl bg-[#111214] border border-zinc-800 flex items-center justify-center text-zinc-400 group-hover:text-white transition-colors shrink-0">
                      <Icon size={16} className={social.colorClass} />
                    </div>
                    <div className="truncate">
                      <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block mb-0.5">
                        {social.label.toLowerCase()}
                      </span>
                      <h3 className="text-xs sm:text-sm font-medium text-[#EDEDEC] truncate">
                        {social.value}
                      </h3>
                    </div>
                  </div>

                  <div className="w-8 h-8 rounded-lg border border-zinc-800 bg-[#111214]/50 flex items-center justify-center text-zinc-500 group-hover:text-white group-hover:border-zinc-700/80 transition-all duration-300 shrink-0">
                    <ArrowUpRight size={14} className="group-hover:translate-x-[1px] group-hover:translate-y-[-1px] transition-transform" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Minimalist footer */}
        <div className="mt-12 pt-6 border-t border-zinc-900 text-center text-[9px] text-zinc-600 font-mono tracking-wider select-none">
          <p>© {new Date().getFullYear()} SRUTHI P R. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;