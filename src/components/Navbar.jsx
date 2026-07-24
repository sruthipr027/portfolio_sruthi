import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { MagneticButton } from './parallax';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      // Offset scrolling slightly to account for navbar height
      const offset = isScrolled ? 80 : 100;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsOpen(false);
    }
  };

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
        <motion.nav
          layout
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', layout: { duration: 0.3 } }}
          className={`pointer-events-auto transition-all duration-300 ${
            isScrolled
              ? 'mt-4 px-6 py-1.5 rounded-full border border-zinc-800 bg-[#18191b]/90 backdrop-blur-md shadow-sm w-fit max-w-[90vw]'
              : 'w-full px-8 py-3 border-b border-zinc-900 bg-[#111214]/90 backdrop-blur-md'
          }`}
        >
          <div className="flex justify-between items-center gap-8 h-10">
            {/* Logo */}
            <motion.div
              layout
              className="flex-shrink-0 flex items-center cursor-pointer font-mono"
              onClick={() => scrollToSection('home')}
            >
              <MagneticButton radius={25} className="flex items-center">
                <span className="text-[#EDEDEC] font-light text-lg tracking-wider">
                  SP
                </span>
              </MagneticButton>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1 font-mono text-xs">
              {navItems.map((item) => (
                <MagneticButton
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  radius={20}
                  className="text-zinc-400 hover:text-[#EDEDEC] px-4 py-2 rounded-lg transition-colors relative group"
                >
                  {item.label.toLowerCase()}
                  <span className="absolute bottom-0 left-4 right-4 h-[1.5px] bg-[#3B4B8C] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </MagneticButton>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <MagneticButton
                onClick={() => setIsOpen(!isOpen)}
                radius={20}
                className="text-zinc-400 hover:text-[#EDEDEC] transition-colors p-2 rounded-lg"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </MagneticButton>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="md:hidden overflow-hidden mt-4 pt-2 border-t border-zinc-800 bg-transparent"
              >
                <div className="flex flex-col space-y-2 pb-4">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className="w-full text-left text-zinc-400 hover:text-[#EDEDEC] px-4 py-2 rounded-lg text-xs font-mono transition-colors hover:bg-zinc-900/60"
                    >
                      {item.label.toLowerCase()}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      </div>

      {/* Spacer */}
      <div className="h-16" />
    </>
  );
};

export default Navbar;