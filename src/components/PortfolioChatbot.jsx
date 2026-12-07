import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  X,
  Send,
  Sparkles,
  RotateCcw,
  ExternalLink,
  ArrowUpRight,
  Copy,
  Check,
  ChevronRight,
  User,
} from 'lucide-react';
import { generateChatbotResponse, INITIAL_SUGGESTIONS } from '../utils/chatbotEngine';

function formatMessageText(text) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="text-white font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function createWelcomeMessage() {
  return {
    id: 'welcome',
    sender: 'bot',
    text: "Hi! I'm **SRUTHI.OS Assistant**. Ask me about Sruthi P R's **experience**, **projects**, **skills**, or **contact details** — or tap a quick prompt below.",
    suggestions: INITIAL_SUGGESTIONS,
  };
}

export default function PortfolioChatbot({
  isOpen,
  onToggle,
  onClose,
  onSelectProject,
  onCopyEmail,
}) {
  const [messages, setMessages] = useState([createWelcomeMessage()]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [localCopied, setLocalCopied] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const replyTimerRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const focusTimer = setTimeout(() => inputRef.current?.focus(), 180);
      return () => clearTimeout(focusTimer);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    };
  }, []);

  const sendMessage = (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    replyTimerRef.current = setTimeout(() => {
      const response = generateChatbotResponse(trimmed);
      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        ...response,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 320);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    setIsTyping(false);
    setMessages([createWelcomeMessage()]);
  };

  const handleAction = (action) => {
    if (action.type === 'scroll') {
      const el = document.querySelector(action.target);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (action.type === 'copy_email') {
      onCopyEmail();
      setLocalCopied(true);
      setTimeout(() => setLocalCopied(false), 2000);
    } else if (action.type === 'link') {
      window.open(action.target, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <>
      {/* FLOATING CHATBOT LAUNCHER BUTTON */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 16 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onToggle}
            aria-label="Open portfolio AI assistant"
            className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#0A0A0F]/95 backdrop-blur-md border border-purple-500/40 hover:border-purple-400 text-white shadow-2xl shadow-purple-950/60 group transition-colors"
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-cyan-500 shadow-lg shadow-purple-900/50">
              <Bot className="w-4 h-4 text-white" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0A0A0F] animate-pulse" />
            </div>
            <div className="hidden sm:flex flex-col items-start text-left pr-1">
              <span className="font-mono text-[11px] font-bold tracking-wider text-white flex items-center gap-1">
                ASK AI
                <Sparkles className="w-3 h-3 text-cyan-400" />
              </span>
              <span className="font-mono text-[10px] text-neutral-400 group-hover:text-purple-300 transition-colors">
                Experience • Projects • Skills
              </span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* CHATBOT PANEL */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 w-[calc(100vw-2rem)] sm:w-[420px] h-[min(620px,calc(100vh-5.5rem))] bg-[#0A0A0F]/95 backdrop-blur-xl border border-white/15 rounded-2xl shadow-2xl shadow-black/80 flex flex-col overflow-hidden"
            role="dialog"
            aria-label="Portfolio AI Assistant"
          >
            {/* HEADER */}
            <div className="px-4 py-3 bg-[#050507] border-b border-white/10 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600/30 to-cyan-500/20 border border-purple-500/40 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-purple-300" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#050507]" />
                </div>
                <div>
                  <div className="font-mono text-xs font-bold text-white tracking-wider flex items-center gap-1.5">
                    <span>SRUTHI.OS</span>
                    <span className="text-purple-400">//</span>
                    <span className="text-cyan-400">ASSISTANT</span>
                  </div>
                  <div className="font-mono text-[10px] text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>ONLINE • PORTFOLIO KNOWLEDGE BASE</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={handleReset}
                  className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5 transition-colors"
                  title="Reset conversation"
                  aria-label="Reset conversation"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5 transition-colors"
                  title="Close assistant (Esc)"
                  aria-label="Close assistant"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* MESSAGE STREAM */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-tech-grid">
              {messages.map((msg, msgIdx) => {
                const isUser = msg.sender === 'user';
                const isLatestBot = !isUser && msgIdx === messages.length - 1;

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-2`}
                  >
                    <div
                      className={`flex items-start gap-2.5 max-w-[92%] ${
                        isUser ? 'flex-row-reverse' : 'flex-row'
                      }`}
                    >
                      {/* AVATAR */}
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border ${
                          isUser
                            ? 'bg-purple-600/20 border-purple-500/40 text-purple-300'
                            : 'bg-[#050507] border-cyan-500/30 text-cyan-400'
                        }`}
                      >
                        {isUser ? <User className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                      </div>

                      {/* BUBBLE */}
                      <div
                        className={`rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed font-sans space-y-2.5 ${
                          isUser
                            ? 'bg-purple-600 text-white rounded-tr-sm shadow-lg shadow-purple-950/40'
                            : 'bg-[#101017] border border-white/10 text-neutral-200 rounded-tl-sm'
                        }`}
                      >
                        <div className="whitespace-pre-line">{formatMessageText(msg.text)}</div>

                        {/* STRUCTURED HIGHLIGHTS */}
                        {msg.highlights && msg.highlights.length > 0 && (
                          <div className="space-y-2 pt-1">
                            {msg.highlights.map((item, idx) => {
                              const isProjectCard = Boolean(item.project && onSelectProject);
                              const CardWrapper = isProjectCard ? 'button' : 'div';
                              return (
                                <CardWrapper
                                  key={`${item.title}-${idx}`}
                                  type={isProjectCard ? 'button' : undefined}
                                  onClick={
                                    isProjectCard ? () => onSelectProject(item.project) : undefined
                                  }
                                  className={`w-full text-left p-2.5 rounded-xl bg-[#050507]/90 border border-white/10 space-y-1.5 ${
                                    isProjectCard
                                      ? 'hover:border-purple-500/50 hover:bg-purple-950/20 transition-all cursor-pointer group'
                                      : ''
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-mono text-[11px] font-bold text-white group-hover:text-purple-300 transition-colors">
                                      {item.title}
                                    </span>
                                    {isProjectCard && (
                                      <ChevronRight className="w-3.5 h-3.5 text-purple-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                                    )}
                                  </div>

                                  {item.subtitle && (
                                    <div className="font-mono text-[10px] text-cyan-400">
                                      {item.subtitle}
                                    </div>
                                  )}

                                  {item.description && (
                                    <div className="text-[11px] text-neutral-400 whitespace-pre-line leading-relaxed">
                                      {item.description}
                                    </div>
                                  )}

                                  {item.tags && item.tags.length > 0 && (
                                    <div className="flex flex-wrap gap-1 pt-0.5">
                                      {item.tags.map((tag) => (
                                        <span
                                          key={tag}
                                          className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[9px] text-neutral-300"
                                        >
                                          {tag}
                                        </span>
                                      ))}
                                    </div>
                                  )}
                                </CardWrapper>
                              );
                            })}
                          </div>
                        )}

                        {/* QUICK ACTIONS */}
                        {msg.actions && msg.actions.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {msg.actions.map((act) => {
                              const isCopy = act.type === 'copy_email';
                              return (
                                <button
                                  key={act.label}
                                  type="button"
                                  onClick={() => handleAction(act)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-purple-950/50 hover:bg-purple-800/60 border border-purple-500/30 text-purple-200 font-mono text-[10px] transition-colors"
                                >
                                  {isCopy ? (
                                    localCopied ? (
                                      <Check className="w-3 h-3 text-emerald-400" />
                                    ) : (
                                      <Copy className="w-3 h-3" />
                                    )
                                  ) : act.type === 'link' ? (
                                    <ExternalLink className="w-3 h-3" />
                                  ) : (
                                    <ArrowUpRight className="w-3 h-3" />
                                  )}
                                  <span>{isCopy && localCopied ? 'Email Copied!' : act.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* SUGGESTION CHIPS FOR LATEST BOT RESPONSE */}
                    {isLatestBot && msg.suggestions && msg.suggestions.length > 0 && !isTyping && (
                      <div className="flex flex-wrap gap-1.5 pl-9">
                        {msg.suggestions.map((suggestion) => (
                          <button
                            key={suggestion}
                            type="button"
                            onClick={() => sendMessage(suggestion)}
                            className="px-2.5 py-1 rounded-full bg-[#050507] hover:bg-purple-950/50 border border-white/10 hover:border-purple-500/40 text-neutral-300 hover:text-purple-200 font-mono text-[10px] transition-all"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* TYPING INDICATOR */}
              {isTyping && (
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#050507] border border-cyan-500/30 text-cyan-400 flex items-center justify-center shrink-0">
                    <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                  </div>
                  <div className="px-3.5 py-2.5 rounded-2xl rounded-tl-sm bg-[#101017] border border-white/10 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce"
                      style={{ animationDelay: '0.15s' }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce"
                      style={{ animationDelay: '0.3s' }}
                    />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* INPUT BAR */}
            <form
              onSubmit={handleSubmit}
              className="p-3 bg-[#050507] border-t border-white/10 flex items-center gap-2 shrink-0"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask: what is my experience, projects, skills..."
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#0A0A0F] border border-white/10 focus:border-purple-500 text-white placeholder:text-neutral-500 font-sans text-xs focus:outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="p-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 disabled:hover:bg-purple-600 text-white transition-colors shadow-lg shadow-purple-950/40 shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
