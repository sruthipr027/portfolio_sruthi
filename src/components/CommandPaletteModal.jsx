import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Command, ArrowRight, Mail, Github, Linkedin, ExternalLink, Hash, Check, Bot } from 'lucide-react';

export default function CommandPaletteModal({ isOpen, onClose, onCopyEmail, onOpenChatbot }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const actions = [
    { type: 'nav', label: 'Go to Hero Section', href: '#hero', icon: Hash },
    { type: 'nav', label: 'Go to Systems I Build', href: '#systems-build', icon: Hash },
    { type: 'nav', label: 'Go to Engineer Profile', href: '#about', icon: Hash },
    {type: 'nav', label: 'Go to Engineering Journey', href: '#journey', icon: Hash },
    { type: 'nav', label: 'Go to Selected Systems', href: '#projects', icon: Hash },
    { type: 'nav', label: 'Go to System Architecture', href: '#architecture', icon: Hash },
    { type: 'nav', label: 'Go to Engineering Stack', href: '#stack', icon: Hash },
    { type: 'nav', label: 'Go to Contact', href: '#contact', icon: Hash },
    { type: 'action', label: 'Ask Portfolio AI Chatbot (Experience, Projects, Skills)', action: 'open_chatbot', icon: Bot },
    { type: 'action', label: 'Copy Email (sruthipr27@gmail.com)', action: 'copy_email', icon: Mail },
    { type: 'link', label: 'Open GitHub Profile (@sruthipr027)', href: 'https://github.com/sruthipr027', icon: Github },
    { type: 'link', label: 'Open LinkedIn Profile (Sruthi P R)', href: 'https://www.linkedin.com/in/sruthi-p-r-794a79259/', icon: Linkedin },
  ];

  const filteredActions = actions.filter(a =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery('');
      }

      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % (filteredActions.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredActions.length) % (filteredActions.length || 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredActions[selectedIndex]) {
          executeAction(filteredActions[selectedIndex]);
        }
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredActions, selectedIndex]);

  const executeAction = (actionItem) => {
    if (actionItem.type === 'nav') {
      onClose();
      window.location.href = actionItem.href;
    } else if (actionItem.type === 'link') {
      window.open(actionItem.href, '_blank', 'noopener,noreferrer');
      onClose();
    } else if (actionItem.action === 'open_chatbot') {
      onClose();
      if (onOpenChatbot) onOpenChatbot();
    } else if (actionItem.action === 'copy_email') {
      onCopyEmail();
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/80 backdrop-blur-md">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          className="bg-[#0A0A0F] border border-white/15 rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden font-sans"
        >
          {/* SEARCH INPUT BAR */}
          <div className="p-4 border-b border-white/10 flex items-center gap-3">
            <Command className="w-5 h-5 text-purple-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(0);
              }}
              placeholder="Type a command or section..."
              className="flex-1 bg-transparent text-white font-mono text-sm focus:outline-none placeholder:text-neutral-500"
              autoFocus
            />
            <button
              onClick={onClose}
              className="px-2 py-1 bg-white/5 hover:bg-white/10 rounded text-neutral-400 text-xs font-mono"
            >
              ESC
            </button>
          </div>

          {/* ACTION RESULTS LIST */}
          <div className="max-h-80 overflow-y-auto p-2 font-mono text-xs space-y-1">
            {filteredActions.length > 0 ? (
              filteredActions.map((item, idx) => {
                const isSelected = selectedIndex === idx;
                const IconComp = item.icon;

                return (
                  <button
                    key={item.label}
                    onClick={() => executeAction(item)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`w-full px-3 py-2.5 rounded-lg flex items-center justify-between text-left transition-colors ${
                      isSelected
                        ? 'bg-purple-600 text-white font-semibold'
                        : 'text-neutral-300 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <IconComp className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-purple-400'}`} />
                      <span>{item.label}</span>
                    </div>

                    <ArrowRight className={`w-3.5 h-3.5 ${isSelected ? 'opacity-100' : 'opacity-0'}`} />
                  </button>
                );
              })
            ) : (
              <div className="p-4 text-center text-neutral-500 text-xs">
                No matching commands found.
              </div>
            )}
          </div>

          <div className="bg-[#050507] px-4 py-2 border-t border-white/5 flex items-center justify-between text-[10px] text-neutral-500 font-mono">
            <span>Use ↑ ↓ to navigate, Enter to select</span>
            <span>Cmd + K</span>
          </div>

        </motion.div>

      </div>
    </AnimatePresence>
  );
}
