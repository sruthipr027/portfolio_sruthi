import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050507] py-12 border-t border-white/10 font-mono text-xs text-neutral-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-8">
          
          {/* LEFT: IDENTITY & POSITIONING */}
          <div className="space-y-1">
            <div className="text-white font-bold text-base tracking-wider font-sans">
              SRUTHI P R
            </div>
            <div className="text-purple-400 font-medium text-xs">
              Software Lead @ Ebhoom
            </div>
            <div className="text-neutral-500 text-[11px]">
              Full Stack • IoT & Real-Time Systems • AI & Computer Vision
            </div>
          </div>

          {/* RIGHT: SOCIAL LINKS & BACK TO TOP */}
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/sruthipr027"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Github className="w-4 h-4 text-purple-400" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/sruthi-p-r-794a79259/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Linkedin className="w-4 h-4 text-cyan-400" />
              <span>LinkedIn</span>
            </a>
            <a
              href="mailto:sruthipr27@gmail.com"
              className="text-neutral-400 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-4 h-4 text-emerald-400" />
              <span>Email</span>
            </a>

            <button
              onClick={scrollToTop}
              className="p-2 rounded bg-white/5 hover:bg-white/15 text-neutral-300 transition-colors ml-4"
              title="Return to top of page"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT & STATUS PING */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-500 gap-4">
          <div>
            © 2026 Sruthi P R. Built for real-world engineering impact.
          </div>
          <div className="flex items-center gap-2 font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>SYSTEM STATUS ● ONLINE</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
