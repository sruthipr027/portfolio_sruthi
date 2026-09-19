import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SystemsIBuild from './components/SystemsIBuild';
import EngineerProfile from './components/EngineerProfile';
import EngineeringTimeline from './components/EngineeringTimeline';
import Projects from './components/Projects';
import FeaturedEMS from './components/FeaturedEMS';
import Architecture from './components/Architecture';
import TechMatrix from './components/TechMatrix';
import LiveTerminal from './components/LiveTerminal';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import CommandPaletteModal from './components/CommandPaletteModal';

function App() {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('sruthipr27@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#050507] text-[#F5F5F5] font-sans selection:bg-purple-900/40 selection:text-purple-200">
      
      {/* FLOATING NAVIGATION */}
      <Navbar onOpenCommandPalette={() => setIsCommandPaletteOpen(true)} />

      {/* 12 MASTER SECTIONS */}
      <main className="relative">
        <Hero />
        <SystemsIBuild />
        <EngineerProfile />
        <EngineeringTimeline />
        <Projects onSelectProject={(proj) => setSelectedProject(proj)} />
        <FeaturedEMS onOpenModal={(proj) => setSelectedProject(proj)} />
        <Architecture />
        <TechMatrix />
        <LiveTerminal />
        <Contact onCopyEmail={handleCopyEmail} copiedEmail={copiedEmail} />
      </main>

      {/* FOOTER */}
      <Footer />

      {/* FULL-SCREEN CASE STUDY MODAL */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* CMD+K COMMAND PALETTE MODAL */}
      <CommandPaletteModal
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onCopyEmail={handleCopyEmail}
      />
    </div>
  );
}

export default App;