import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft, Sparkles, Trash2 } from 'lucide-react';

export default function LiveTerminal() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', content: 'Sruthi P R Engineering CLI Terminal v2.6. Type "help" for available commands.' }
  ]);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    const newHistory = [...history, { type: 'user', content: cmd }];

    if (cmd === 'help') {
      newHistory.push({
        type: 'output',
        content: `Available CLI Commands:
  help         - Displays this list of commands
  about        - Short biography and positioning
  stack        - List core technical stack
  projects     - List 11 production engineering case studies
  experience   - Display career timeline summary
  architecture - Trace real-time telemetry architecture
  contact      - Display email and profile links
  clear        - Clear terminal screen`
      });
    } else if (cmd === 'about') {
      newHistory.push({
        type: 'output',
        content: 'Sruthi P R — Software Lead @ Ebhoom. Full Stack Engineer specializing in IoT telemetry, real-time industrial systems, AI computer vision (YOLOv8/OpenCV), and scalable web applications.'
      });
    } else if (cmd === 'stack') {
      newHistory.push({
        type: 'output',
        content: 'React • Node.js • WebSockets • MQTT • MongoDB • AWS • Docker • Python • YOLOv8 • OpenCV • Qt/C++ • QML • Gemini API'
      });
    } else if (cmd === 'projects') {
      newHistory.push({
        type: 'output',
        content: `Selected Engineering Case Studies:
  1. EMS Real-Time Monitoring [Industrial IoT]
  2. Remote Operations Control [Industrial IoT]
  3. Telangana Pollution AI Monitor [AI & Vision]
  4. BigBasket Operations Hub [Full Stack]
  5. Goodfoot Carbon Dashboard [Full Stack]
  6. Inventory Management Suite [Full Stack]
  7. KSPCB Monitoring Portal [Government Tech]
  8. Pothole Detection AI System [AI & Vision]
  9. Tree Height Calculator [AI & Vision]
 10. Water Flow QML Dashboard [Systems & Desktop]
 11. SVG Solutions Website [Web Dev]`
      });
    } else if (cmd === 'experience') {
      newHistory.push({
        type: 'output',
        content: `Engineering Journey:
  • 2025 - PRESENT : SOFTWARE LEAD @ Ebhoom (IoT Architecture, WebSockets, AI, AWS)
  • 2024           : JUNIOR DEVELOPER @ Ebhoom (Full Stack, IoT Dashboards)
  • 2023           : MERN STACK TRAINEE @ Luminar Technolab (MERN Fundamentals)`
      });
    } else if (cmd === 'architecture') {
      newHistory.push({
        type: 'output',
        content: 'Data Flow: SENSORS → MQTT Broker → Node.js Ingestion → MongoDB Timeseries / Redis → WebSockets Relay → React Dashboard → Exceedance Alerts'
      });
    } else if (cmd === 'contact') {
      newHistory.push({
        type: 'output',
        content: 'Email: sruthipr27@gmail.com | GitHub: github.com/sruthipr027 | LinkedIn: linkedin.com/in/sruthi-p-r-794a79259/'
      });
    } else if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    } else {
      newHistory.push({
        type: 'error',
        content: `Command not recognized: "${cmd}". Type "help" to view valid CLI commands.`
      });
    }

    setHistory(newHistory);
    setInput('');
  };

  return (
    <section id="terminal" className="py-20 bg-[#0A0A0F] border-b border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION TITLE */}
        <div className="mb-8 flex items-center justify-between">
          <div className="font-mono text-xs text-purple-400 tracking-widest uppercase flex items-center gap-2">
            <TerminalIcon className="w-4 h-4" />
            INTERACTIVE CLI ENVIRONMENT
          </div>
          <button
            onClick={() => setHistory([])}
            className="flex items-center gap-1.5 px-3 py-1 bg-white/5 hover:bg-white/10 rounded text-neutral-400 hover:text-white text-xs font-mono transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>

        {/* TERMINAL CONTAINER */}
        <div className="tech-panel rounded-xl border border-white/15 overflow-hidden shadow-2xl">
          
          {/* TOP BAR */}
          <div className="bg-[#050507] px-4 py-3 border-b border-white/10 flex items-center justify-between font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
              <span className="ml-2 text-neutral-400 font-bold">sruthi@portfolio:~</span>
            </div>
            <span className="text-neutral-500 text-[10px]">zsh (interactive)</span>
          </div>

          {/* TERMINAL CONTENT SCREEN */}
          <div className="p-5 font-mono text-xs space-y-3 bg-[#07070B] min-h-[300px] max-h-[450px] overflow-y-auto">
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1">
                {item.type === 'user' && (
                  <div className="flex items-center gap-2 text-purple-400 font-bold">
                    <span>sruthi@portfolio:~$</span>
                    <span className="text-white">{item.content}</span>
                  </div>
                )}
                {item.type === 'system' && (
                  <div className="text-emerald-400">{item.content}</div>
                )}
                {item.type === 'output' && (
                  <pre className="text-neutral-300 whitespace-pre-wrap font-mono text-xs leading-relaxed pl-2 border-l border-purple-500/30">
                    {item.content}
                  </pre>
                )}
                {item.type === 'error' && (
                  <div className="text-rose-400">{item.content}</div>
                )}
              </div>
            ))}

            {/* INPUT LINE */}
            <form onSubmit={handleCommand} className="flex items-center gap-2 pt-2">
              <span className="text-purple-400 font-bold">sruthi@portfolio:~$</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="type 'help'..."
                className="flex-1 bg-transparent text-white focus:outline-none font-mono text-xs border-none"
                autoFocus={false}
              />
              <button type="submit" className="text-neutral-500 hover:text-purple-400">
                <CornerDownLeft className="w-4 h-4" />
              </button>
            </form>
            <div ref={bottomRef} />
          </div>

        </div>

      </div>
    </section>
  );
}
