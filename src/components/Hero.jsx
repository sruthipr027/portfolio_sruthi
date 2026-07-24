import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const codeText = `// Systems Engineer & Developer
const developer = {
  name: 'Sruthi P R',
  role: 'Software Head @ Ebhoom',
  stack: ['React', 'Node.js', 'WebSockets', 'Qt/C++'],
  mission: 'Building stable industrial software systems'
};`;

const highlightCode = (code) => {
  if (!code) return '';
  const lines = code.split('\n');
  return lines.map((line, lineIdx) => {
    if (line.trim().startsWith('//')) {
      return (
        <div key={lineIdx} className="text-zinc-550 italic font-light">
          {line}
        </div>
      );
    }
    
    let elements = [];
    let currentLine = line;
    
    if (currentLine.includes('const')) {
      elements.push(<span key="const" className="text-purple-400 font-medium">const </span>);
      elements.push(<span key="dev" className="text-sky-300">developer </span>);
      elements.push(<span key="eq" className="text-zinc-400">= </span>);
      elements.push(<span key="brace" className="text-zinc-500">{'{'}</span>);
    } else if (currentLine.includes('};')) {
      elements.push(<span key="close" className="text-zinc-500">{'};'}</span>);
    } else {
      const keyMatch = currentLine.match(/^\s*([a-zA-Z0-9_]+)\s*:/);
      if (keyMatch) {
        const keyName = keyMatch[1];
        const indent = currentLine.substring(0, currentLine.indexOf(keyName));
        elements.push(<span key="indent">{indent}</span>);
        elements.push(<span key="key" className="text-rose-400">{keyName}</span>);
        elements.push(<span key="colon" className="text-zinc-500">: </span>);
        
        const rest = currentLine.substring(currentLine.indexOf(':') + 1);
        if (rest.includes('[')) {
          elements.push(<span key="arr-open" className="text-zinc-400">[</span>);
          const itemsMatch = rest.match(/'([^']+)'/g);
          if (itemsMatch) {
            itemsMatch.forEach((item, idx) => {
              elements.push(<span key={`item-${idx}`} className="text-emerald-400">{item}</span>);
              if (idx < itemsMatch.length - 1) {
                elements.push(<span key={`comma-${idx}`} className="text-zinc-500">, </span>);
              }
            });
          }
          elements.push(<span key="arr-close" className="text-zinc-400">]</span>);
          if (rest.endsWith(',')) {
            elements.push(<span key="comma" className="text-zinc-500">,</span>);
          }
        } else {
          const strMatch = rest.match(/'([^']+)'/);
          if (strMatch) {
            elements.push(<span key="val" className="text-emerald-400">'{strMatch[1]}'</span>);
          }
          if (rest.endsWith(',')) {
            elements.push(<span key="comma" className="text-zinc-500">,</span>);
          }
        }
      } else {
        elements.push(<span key="raw">{currentLine}</span>);
      }
    }
    
    return (
      <div key={lineIdx} className="min-h-[1.5rem]">
        {elements}
      </div>
    );
  });
};

const Hero = ({
  bezelScale = 1,
  bezelOpacity = 1,
  contentScale = 1,
  contentOpacity = 1,
  contentFilter = 'blur(0px)',
}) => {
  const [typedCode, setTypedCode] = useState('');
  const [blink, setBlink] = useState(true);
  const [terminalLog, setTerminalLog] = useState(
    <div className="text-zinc-650">$ npm run dev</div>
  );
  
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  // Typing Script (Once on load)
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedCode(codeText.slice(0, index));
      index++;
      if (index > codeText.length) {
        clearInterval(interval);
      }
    }, 20);
    return () => clearInterval(interval);
  }, []);

  // Blinking cursor
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setBlink((b) => !b);
    }, 530);
    return () => clearInterval(cursorInterval);
  }, []);

  // One-time terminal state updates
  useEffect(() => {
    const t1 = setTimeout(() => {
      setTerminalLog(
        <div className="space-y-0.5">
          <div>$ npm run dev</div>
          <div className="text-cyan-400 font-semibold">[info] compiling system assets...</div>
        </div>
      );
    }, 1200);
    const t2 = setTimeout(() => {
      setTerminalLog(
        <div className="space-y-0.5">
          <div>$ npm run dev</div>
          <div className="text-cyan-400 font-semibold">[info] compiling system assets...</div>
          <div className="text-emerald-450 font-semibold">
            [info] ready. listening on <span className="text-[#3b4b8c] underline hover:text-white cursor-pointer select-text">http://localhost:3000</span>
          </div>
        </div>
      );
    }, 2600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative min-h-screen w-screen flex flex-col justify-center items-center overflow-hidden bg-[#111214] font-sans z-10"
    >
      {/* Dynamic Glowing Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[350px] h-[350px] rounded-full bg-violet-600/10 blur-[100px] animate-pulse pointer-events-none" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-[-10%] right-[-10%] w-[450px] h-[450px] rounded-full bg-emerald-500/10 blur-[130px] animate-pulse pointer-events-none" style={{ animationDuration: '12s' }} />
      <div className="absolute top-[40%] right-[10%] w-[250px] h-[250px] rounded-full bg-indigo-500/5 blur-[80px] animate-pulse pointer-events-none" style={{ animationDuration: '10s' }} />

      {/* Interactive Cursor Spotlight Glow */}
      {isHovered && (
        <div
          className="pointer-events-none absolute z-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-40 transition-opacity duration-300"
          style={{
            left: mousePosition.x - 250,
            top: mousePosition.y - 250,
            background: 'radial-gradient(circle, rgba(59,75,140,0.3) 0%, rgba(16,185,129,0.15) 50%, transparent 100%)'
          }}
        />
      )}

      {/* Centered browser frame with subtle shadow and flat perspective */}
      <motion.div
        style={{
          scale: bezelScale,
          opacity: bezelOpacity,
          willChange: 'transform, opacity',
        }}
        className="relative z-10 w-[88vw] max-w-[800px]"
      >
        {/* Browser Mockup Box (Flat matte outline with subtle gradient border glow) */}
        <div className="border border-zinc-800/80 rounded-2xl bg-[#141517]/85 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden relative aspect-video">
          
          {/* Header Bar */}
          <div className="h-9 border-b border-zinc-800/60 bg-[#121315]/80 flex items-center justify-between px-4 select-none shrink-0">
            {/* Traffic Dots */}
            <div className="flex gap-1.5 items-center">
              <div className="w-2 h-2 rounded-full bg-[#3B4B8C]/40" />
              <div className="w-2 h-2 rounded-full bg-[#3B4B8C]/40" />
              <div className="w-2 h-2 rounded-full bg-[#3B4B8C]/40" />
            </div>
            
            {/* Window title tab */}
            <div className="text-[10px] text-zinc-550 font-mono tracking-wider">
              developer_profile.js
            </div>

            {/* Split controls dummy */}
            <div className="w-10 h-2 bg-transparent" />
          </div>

          {/* Editor Content Area */}
          <motion.div
            style={{
              scale: contentScale,
              opacity: contentOpacity,
              filter: contentFilter,
              willChange: 'transform, opacity, filter',
            }}
            className="flex-grow flex flex-col bg-[#0d0e10]/90 text-zinc-400 overflow-hidden font-mono text-[11px] sm:text-xs"
          >
            {/* Code pane */}
            <div className="flex-grow p-5 overflow-y-auto leading-relaxed flex flex-row font-mono [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-zinc-800">
              {/* Line Numbers */}
              <div className="w-6 select-none text-zinc-700 text-right pr-3 border-r border-zinc-850 flex flex-col font-light gap-0.5">
                {[...Array(7)].map((_, i) => (
                  <span key={i} className="min-h-[1.5rem]">{i + 1}</span>
                ))}
              </div>
              
              {/* Typings area */}
              <div className="flex-grow pl-4 whitespace-pre-wrap text-zinc-300 relative select-text selection:bg-zinc-800">
                {highlightCode(typedCode)}
                <span
                  className={`inline-block w-1.5 h-3.5 ml-0.5 bg-[#3B4B8C] align-middle ${
                    blink ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </div>
            </div>

            {/* Minimal flat Terminal status panel */}
            <div className="h-[28%] border-t border-zinc-850 bg-[#121315]/80 p-4 shrink-0 flex flex-col font-mono text-[10px] text-zinc-500">
              <div className="leading-relaxed">
                {terminalLog}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Quiet Typography label beside/below */}
      <motion.div 
        style={{ opacity: bezelOpacity }}
        className="mt-10 text-center select-none z-20"
      >
        <h1 className="text-4xl sm:text-5xl font-extralight tracking-tight text-[#EDEDEC]">
          Sruthi <span className="bg-gradient-to-r from-indigo-400 via-[#3B4B8C] to-emerald-400 bg-clip-text text-transparent font-medium">P R</span>
        </h1>
        <p className="text-xs text-zinc-500 font-mono tracking-widest uppercase mt-3 flex items-center justify-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Systems Engineer & Developer
        </p>
      </motion.div>

      {/* Quiet scroll prompt */}
      <motion.div
        style={{ opacity: bezelOpacity }}
        className="absolute bottom-8 flex flex-col items-center select-none"
      >
        <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-650 uppercase">
          scroll to enter
        </span>
      </motion.div>
    </div>
  );
};

export default Hero;