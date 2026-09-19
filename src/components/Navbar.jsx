import React, { useState, useEffect } from 'react';
import { Terminal, Command, Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar({ onOpenCommandPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['hero', 'systems-build', 'about', 'journey', 'projects', 'featured-ems', 'architecture', 'stack', 'terminal', 'contact'];
      const current = sections.find(section => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 120 && rect.bottom >= 120;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Systems', href: '#systems-build' },
    { name: 'Journey', href: '#journey' },
    { name: 'Projects', href: '#projects' },
    { name: 'Architecture', href: '#architecture' },
    { name: 'Stack', href: '#stack' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'py-3 bg-[#050507]/90 backdrop-blur-md border-b border-white/10 shadow-2xl' 
          : 'py-5 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* LOGO / CALLSIGN */}
          <a 
            href="#hero" 
            className="flex items-center gap-3 group focus:outline-none focus:ring-1 focus:ring-purple-500 rounded"
          >
            <div className="w-9 h-9 rounded bg-[#0A0A0F] border border-purple-500/40 flex items-center justify-center font-mono text-xs font-bold text-purple-400 group-hover:border-purple-400 group-hover:bg-purple-950/30 transition-all">
              SP
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-sm font-semibold tracking-wider text-neutral-200 group-hover:text-white transition-colors">
                SRUTHI P R
              </span>
              <span className="font-mono text-[10px] text-neutral-500 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                SOFTWARE LEAD
              </span>
            </div>
          </a>

          {/* DESKTOP NAV LINKS */}
          <nav className="hidden md:flex items-center gap-1 bg-[#0A0A0F]/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-full font-mono text-xs transition-all ${
                    isActive 
                      ? 'text-white bg-purple-600/30 border border-purple-500/40 font-medium' 
                      : 'text-neutral-400 hover:text-neutral-200 hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* RIGHT UTILITIES: CMD+K & CONTACT */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenCommandPalette}
              className="flex items-center gap-2 px-3 py-1.5 bg-[#0A0A0F] border border-white/10 hover:border-purple-500/40 rounded-lg text-neutral-400 hover:text-neutral-200 text-xs font-mono transition-all group"
              title="Open Command Palette (Cmd + K)"
            >
              <Command className="w-3.5 h-3.5 text-purple-400 group-hover:scale-110 transition-transform" />
              <span>CMD + K</span>
            </button>

            <a
              href="#contact"
              className="flex items-center gap-1.5 px-4 py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-mono font-medium transition-all shadow-lg shadow-purple-900/30 hover:shadow-purple-700/40"
            >
              <span>CONTACT</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* MOBILE MENU TRIGGER */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={onOpenCommandPalette}
              className="p-2 bg-[#0A0A0F] border border-white/10 rounded text-neutral-300"
              aria-label="Command Palette"
            >
              <Command className="w-4 h-4 text-purple-400" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 bg-[#0A0A0F] border border-white/10 rounded text-neutral-300 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-purple-400" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#0A0A0F] border-b border-white/10 px-4 pt-3 pb-5 space-y-2 font-mono text-xs">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded text-neutral-300 hover:bg-purple-950/40 hover:text-purple-300"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded text-purple-400 font-semibold border border-purple-500/30 text-center bg-purple-950/20"
          >
            [ CONTACT ME ]
          </a>
        </div>
      )}
    </header>
  );
}