import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Copy, Check, Send, Terminal, ArrowUpRight } from 'lucide-react';

export default function Contact({ onCopyEmail, copiedEmail }) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Valid email is required';
    if (!formData.message.trim()) errs.message = 'Message is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setTimeout(() => {
        setFormData({ name: '', email: '', subject: '', message: '' });
        setSubmitted(false);
      }, 5000);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#050507] border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="mb-16">
          <div className="font-mono text-xs text-purple-400 tracking-widest uppercase mb-2 flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5" />
            NETWORK GATEWAY
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans">
            ESTABLISH CONNECTION
          </h2>
          <p className="text-neutral-400 text-sm font-sans mt-2 max-w-lg">
            Direct channel for engineering leads, recruitment opportunities, system consultation, or technical collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT: NETWORK CARDS & DIRECT LINKS */}
          <div className="lg:col-span-5 space-y-6 font-mono text-xs">
            
            {/* EMAIL COPY CARD */}
            <div className="tech-panel p-6 rounded-xl border border-white/10 space-y-4">
              <div className="flex items-center justify-between text-neutral-400">
                <span className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-purple-400" />
                  PRIMARY DIRECT EMAIL
                </span>
                <span className="text-[10px] text-emerald-400">● AVAILABLE</span>
              </div>

              <div className="p-3 rounded bg-[#050507] border border-white/10 flex items-center justify-between">
                <span className="text-white font-bold font-mono text-sm select-all">
                  sruthipr27@gmail.com
                </span>
                <button
                  onClick={onCopyEmail}
                  className="p-2 rounded bg-purple-950/50 hover:bg-purple-800/60 border border-purple-500/40 text-purple-300 transition-all flex items-center gap-1"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedEmail ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>
            </div>

            {/* GITHUB CARD */}
            <a
              href="https://github.com/sruthipr027"
              target="_blank"
              rel="noopener noreferrer"
              className="tech-panel p-5 rounded-xl border border-white/10 tech-card-hover flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded bg-[#050507] border border-white/10 text-neutral-300 group-hover:text-purple-400">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-white font-bold font-sans text-sm">GITHUB PROFILE</div>
                  <div className="text-neutral-500 text-[11px]">github.com/sruthipr027</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-purple-400 transition-colors" />
            </a>

            {/* LINKEDIN CARD */}
            <a
              href="https://www.linkedin.com/in/sruthi-p-r-794a79259/"
              target="_blank"
              rel="noopener noreferrer"
              className="tech-panel p-5 rounded-xl border border-white/10 tech-card-hover flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded bg-[#050507] border border-white/10 text-neutral-300 group-hover:text-cyan-400">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-white font-bold font-sans text-sm">LINKEDIN NETWORK</div>
                  <div className="text-neutral-500 text-[11px]">linkedin.com/in/sruthi-p-r-794a79259</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-cyan-400 transition-colors" />
            </a>

          </div>

          {/* RIGHT: CONTACT FORM */}
          <div className="lg:col-span-7">
            <div className="tech-panel p-8 rounded-xl border border-white/10 space-y-6">
              
              <div className="flex items-center justify-between font-mono text-xs border-b border-white/10 pb-4">
                <span className="text-white font-bold flex items-center gap-2">
                  <Send className="w-4 h-4 text-purple-400" />
                  TRANSMIT MESSAGE PAYLOAD
                </span>
                <span className="text-neutral-500">SECURE DISPATCH</span>
              </div>

              {submitted ? (
                <div className="p-6 rounded-lg bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 font-mono text-xs text-center space-y-2">
                  <Check className="w-8 h-8 text-emerald-400 mx-auto" />
                  <div className="font-bold text-sm">MESSAGE DISPATCHED SUCCESSFULLY</div>
                  <p className="text-neutral-300 font-sans text-xs">
                    Thank you for reaching out. I will respond to your transmission shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-neutral-400 text-[11px] uppercase mb-1">SENDER NAME *</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-2.5 bg-[#050507] border border-white/10 focus:border-purple-500 rounded-lg text-white font-mono text-xs focus:outline-none"
                      />
                      {errors.name && <span className="text-rose-400 text-[10px] mt-1 block">{errors.name}</span>}
                    </div>

                    <div>
                      <label className="block text-neutral-400 text-[11px] uppercase mb-1">SENDER EMAIL *</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@company.com"
                        className="w-full px-4 py-2.5 bg-[#050507] border border-white/10 focus:border-purple-500 rounded-lg text-white font-mono text-xs focus:outline-none"
                      />
                      {errors.email && <span className="text-rose-400 text-[10px] mt-1 block">{errors.email}</span>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-neutral-400 text-[11px] uppercase mb-1">SUBJECT</label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Engineering Role / Project Consultation"
                      className="w-full px-4 py-2.5 bg-[#050507] border border-white/10 focus:border-purple-500 rounded-lg text-white font-mono text-xs focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-400 text-[11px] uppercase mb-1">MESSAGE PAYLOAD *</label>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Detail your engineering enquiry or project requirements..."
                      className="w-full px-4 py-2.5 bg-[#050507] border border-white/10 focus:border-purple-500 rounded-lg text-white font-mono text-xs focus:outline-none resize-none"
                    />
                    {errors.message && <span className="text-rose-400 text-[10px] mt-1 block">{errors.message}</span>}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-mono text-xs font-bold rounded-lg shadow-lg shadow-purple-950/60 border border-purple-400/30 transition-all flex items-center justify-center gap-2"
                  >
                    <span>START A CONVERSATION →</span>
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}