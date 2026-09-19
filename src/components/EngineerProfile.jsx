
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  Zap,
  Shield,
  Terminal,
  Sparkles,
  Radio,
  Cloud,
  Database,
  Layers,
  Pause,
  Play,
  Activity,
  Compass,
} from "lucide-react";

export default function EngineerProfile() {
  const [activeNode, setActiveNode] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isHoveringNode, setIsHoveringNode] = useState(false);
  const [orbitSpeed, setOrbitSpeed] = useState(1);

  // Keep your existing outerRingNodes and innerRingNodes arrays here.
  // Their IDs, labels, icons, descriptions, tags, angles, and radii
  // can remain exactly as they are.

  const outerRingNodes = [
    {
      id: "fullstack",
      label: "FULL STACK",
      icon: Layers,
      desc: "Production web architectures built with React, Node.js, Express, and MongoDB REST/GraphQL APIs.",
      tags: ["React", "Node.js", "Express", "MongoDB", "REST APIs"],
      angle: 0,
      radius: 168,
      color: "from-cyan-500 to-blue-600",
      borderColor: "border-cyan-400",
      textColor: "text-cyan-400",
      glowColor: "rgba(6,182,212,0.4)",
    },
    {
      id: "iot",
      label: "IOT & TELEMETRY",
      icon: Radio,
      desc: "Real-time telemetry sensor gateways, MQTT protocol streams, and remote device control interfaces.",
      tags: ["MQTT", "Sensor Gateways", "Modbus", "Hardware Control"],
      angle: 72,
      radius: 168,
      color: "from-amber-500 to-orange-600",
      borderColor: "border-amber-400",
      textColor: "text-amber-400",
      glowColor: "rgba(245,158,11,0.4)",
    },
    {
      id: "ai",
      label: "AI & VISION",
      icon: Sparkles,
      desc: "Computer vision pipelines with YOLOv8, OpenCV, and generative AI integrations using Gemini API.",
      tags: ["YOLOv8", "OpenCV", "Gemini API", "PyTorch"],
      angle: 144,
      radius: 168,
      color: "from-purple-500 to-indigo-600",
      borderColor: "border-purple-400",
      textColor: "text-purple-400",
      glowColor: "rgba(168,85,247,0.4)",
    },
    {
      id: "cloud",
      label: "CLOUD & DEVOPS",
      icon: Cloud,
      desc: "Scalable cloud infrastructure on AWS EC2/S3, Dockerized containers, Nginx reverse proxies, and CI/CD.",
      tags: ["AWS EC2/S3", "Docker", "Nginx", "CI/CD Pipelines"],
      angle: 216,
      radius: 168,
      color: "from-blue-500 to-cyan-500",
      borderColor: "border-blue-400",
      textColor: "text-blue-400",
      glowColor: "rgba(59,130,246,0.4)",
    },
    {
      id: "sysdesign",
      label: "SYSTEM ARCHITECTURE",
      icon: Shield,
      desc: "Fault-tolerant distributed systems, automated uptime monitoring, data security, and load handling.",
      tags: ["Microservices", "Observability", "Fault Tolerance", "Scaling"],
      angle: 288,
      radius: 168,
      color: "from-violet-500 to-purple-600",
      borderColor: "border-violet-400",
      textColor: "text-violet-400",
      glowColor: "rgba(139,92,246,0.4)",
    },
  ];

  const innerRingNodes = [
    {
      id: "realtime",
      label: "REAL-TIME STREAM",
      icon: Zap,
      desc: "Sub-second WebSockets data streams, event-driven socket loops, and live dashboard telemetry.",
      tags: ["WebSockets", "Socket.io", "Telemetry", "Event Loops"],
      angle: 30,
      radius: 112,
      color: "from-emerald-500 to-teal-600",
      borderColor: "border-emerald-400",
      textColor: "text-emerald-400",
      glowColor: "rgba(16,185,129,0.4)",
    },
    {
      id: "cpp",
      label: "C++ & SYSTEMS",
      icon: Cpu,
      desc: "High-performance C++ systems applications, Qt framework cross-platform GUIs, and native low-level code.",
      tags: ["C++17", "Qt Framework", "QML Desktop", "Native Systems"],
      angle: 150,
      radius: 112,
      color: "from-rose-500 to-pink-600",
      borderColor: "border-rose-400",
      textColor: "text-rose-400",
      glowColor: "rgba(244,63,94,0.4)",
    },
    {
      id: "database",
      label: "DATA PIPELINES",
      icon: Database,
      desc: "Time-series environmental logging, high-throughput aggregation routines, and memory caching.",
      tags: ["PostgreSQL", "MongoDB", "Redis", "Aggregations"],
      angle: 270,
      radius: 112,
      color: "from-teal-500 to-cyan-600",
      borderColor: "border-teal-400",
      textColor: "text-teal-400",
      glowColor: "rgba(20,184,166,0.4)",
    },
  ];

  const allNodes = [...outerRingNodes, ...innerRingNodes];
  const activeNodeData = allNodes.find((n) => n.id === activeNode);

  const outerDuration = 42 / orbitSpeed;
  const innerDuration = 30 / orbitSpeed;

  const orbitStyle = (duration, reverse = false) => ({
    animation: `${reverse ? "galaxyOrbitReverse" : "galaxyOrbit"} ${duration}s linear infinite`,
    animationPlayState:
      isPaused || isHoveringNode ? "paused" : "running",
  });

  const nodePosition = (node) => {
    const rad = (node.angle * Math.PI) / 180;
    return {
      left: "50%",
      top: "50%",
      transform: `translate(calc(-50% + ${Math.cos(rad) * node.radius}px), calc(-50% + ${Math.sin(rad) * node.radius}px))`,
    };
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#03040a] py-24 text-white"
    >
      <style>{`
        @keyframes galaxyOrbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes galaxyOrbitReverse {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }

        @keyframes galaxyPulse {
          0%, 100% { opacity: .45; transform: scale(1); }
          50% { opacity: .8; transform: scale(1.04); }
        }

        @keyframes starDrift {
          from { transform: translateY(0); }
          to { transform: translateY(-18px); }
        }

        .galaxy-star {
          position: absolute;
          width: 2px;
          height: 2px;
          border-radius: 999px;
          background: rgba(210, 225, 255, .65);
          animation: starDrift 8s ease-in-out infinite alternate;
        }

        .galaxy-ring {
          position: absolute;
          border: 1px solid rgba(148, 163, 184, .13);
          border-radius: 999px;
          pointer-events: none;
        }

        .galaxy-glass {
          background: linear-gradient(
            135deg,
            rgba(17, 24, 39, .86),
            rgba(7, 10, 22, .68)
          );
          border: 1px solid rgba(148, 163, 184, .18);
          box-shadow: 0 10px 40px rgba(0, 0, 0, .25);
          backdrop-filter: blur(18px);
        }

        @media (prefers-reduced-motion: reduce) {
          .galaxy-star,
          .galaxy-orbit,
          .galaxy-core {
            animation: none !important;
          }
        }

        @media (max-width: 640px) {
          .galaxy-orbit {
            transform: scale(.76);
          }
        }
      `}</style>

      {/* Deep-space background */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage: `
              radial-gradient(circle at 50% 45%, rgba(76, 29, 149, .14), transparent 32%),
              radial-gradient(circle at 80% 20%, rgba(14, 116, 144, .10), transparent 28%),
              radial-gradient(circle at 20% 85%, rgba(30, 64, 175, .08), transparent 30%)
            `,
          }}
        />

        {Array.from({ length: 75 }).map((_, i) => (
          <span
            key={i}
            className="galaxy-star"
            style={{
              left: `${(i * 47) % 100}%`,
              top: `${(i * 71) % 100}%`,
              opacity: 0.2 + ((i * 13) % 60) / 100,
              animationDelay: `${(i % 8) * -1}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <div className="mb-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[.28em] text-cyan-400/70">
            <span className="h-px w-8 bg-cyan-400/50" />
            Engineering · Systems · Intelligence
          </div>

          <h2 className="text-4xl font-semibold tracking-[-.04em] text-white sm:text-5xl">
            Engineer Profile
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
            Building connected software systems where cloud infrastructure,
            real-time data, and intelligent automation meet.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-8">
          {/* Biography */}
          <div className="space-y-6 lg:col-span-5">
            <div className="galaxy-glass relative overflow-hidden rounded-2xl p-7">
              <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-cyan-400 via-purple-500 to-transparent" />

              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                  About the engineer
                </div>

                <span className="rounded-full border border-white/10 px-2 py-1 font-mono text-[9px] text-slate-500">
                  001
                </span>
              </div>

              <h3 className="text-2xl font-medium tracking-tight text-white">
                Software Engineer
              </h3>

              <p className="mt-1 font-mono text-xs text-cyan-400/80">
                Backend · Cloud · IoT · AI
              </p>

              <div className="my-6 h-px bg-white/[0.07]" />

              <p className="text-sm leading-7 text-slate-300">
                I work at the intersection of software, connected hardware,
                and intelligent systems. At Ebhoom, I've engineered
                production solutions across frontend web UI, backend
                services, real-time IoT telemetry, cloud deployments, and
                computer vision AI models.
              </p>

              <p className="mt-4 text-sm leading-7 text-slate-500">
                My focus is building resilient end-to-end architectures that
                handle continuous data streams, industrial monitoring, and
                intelligent automation.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {["Real-time systems", "Cloud infrastructure", "AI vision"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] text-slate-400"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                ["11+", "Systems shipped"],
                ["20+", "Technologies"],
                ["3+", "Years building"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4"
                >
                  <div className="text-2xl font-semibold tracking-tight text-white">
                    {value}
                  </div>
                  <div className="mt-2 font-mono text-[9px] uppercase leading-4 tracking-wide text-slate-500">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Galaxy orbital system */}
          <div className="flex min-w-0 flex-col items-center lg:col-span-7">
            <div className="relative aspect-square w-full max-w-[510px]">
              {/* Ambient nebula */}
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[70px]"
                style={{
                  background:
                    "radial-gradient(circle, rgba(59,130,246,.10), rgba(124,58,237,.08), transparent 70%)",
                }}
              />

              {/* Subtle orbital reference rings */}
              <div className="galaxy-ring inset-[4%]" />
              <div className="galaxy-ring inset-[17%] border-dashed opacity-60" />
              <div className="galaxy-ring inset-[28%]" />
              <div className="galaxy-ring inset-[39%] border-dashed opacity-50" />

              {/* Orbit system */}
              <div
                className="galaxy-orbit absolute inset-0"
                style={orbitStyle(outerDuration)}
              >
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 510 510"
                  fill="none"
                >
                  <circle
                    cx="255"
                    cy="255"
                    r="168"
                    stroke="rgba(103, 232, 249, .17)"
                    strokeWidth="1"
                    strokeDasharray="2 10"
                  />
                  {outerRingNodes.map((node) => {
                    const rad = (node.angle * Math.PI) / 180;
                    const x = 255 + Math.cos(rad) * node.radius;
                    const y = 255 + Math.sin(rad) * node.radius;

                    return (
                      <line
                        key={node.id}
                        x1="255"
                        y1="255"
                        x2={x}
                        y2={y}
                        stroke="rgba(148,163,184,.13)"
                        strokeWidth="1"
                        strokeDasharray="3 8"
                      />
                    );
                  })}
                </svg>

                {outerRingNodes.map((node) => {
                  const Icon = node.icon;
                  const isSelected = activeNode === node.id;

                  return (
                    <div
                      key={node.id}
                      className="absolute z-20"
                      style={nodePosition(node)}
                    >
                      <div
                        className="galaxy-orbit"
                        style={orbitStyle(outerDuration, true)}
                        onMouseEnter={() => {
                          setIsHoveringNode(true);
                          setActiveNode(node.id);
                        }}
                        onMouseLeave={() => setIsHoveringNode(false)}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setActiveNode(isSelected ? null : node.id)
                          }
                          aria-label={`Inspect ${node.label}`}
                          className={`flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 font-mono text-[10px] tracking-wide transition-all duration-300 ${
                            isSelected
                              ? `border ${node.borderColor} bg-white/[0.10] text-white`
                              : "border border-white/10 bg-[#080c17]/90 text-slate-400 hover:border-white/30 hover:text-white"
                          }`}
                          style={{
                            boxShadow: isSelected
                              ? `0 0 25px ${node.glowColor}`
                              : "none",
                          }}
                        >
                          <Icon
                            className={`h-3.5 w-3.5 ${
                              isSelected ? "text-white" : node.textColor
                            }`}
                          />
                          {node.label}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Inner orbit */}
              <div
                className="galaxy-orbit absolute inset-0"
                style={orbitStyle(innerDuration, true)}
              >
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 510 510"
                  fill="none"
                >
                  <circle
                    cx="255"
                    cy="255"
                    r="112"
                    stroke="rgba(45,212,191,.20)"
                    strokeWidth="1"
                    strokeDasharray="2 7"
                  />
                </svg>

                {innerRingNodes.map((node) => {
                  const Icon = node.icon;
                  const isSelected = activeNode === node.id;

                  return (
                    <div
                      key={node.id}
                      className="absolute z-20"
                      style={nodePosition(node)}
                    >
                      <div
                        className="galaxy-orbit"
                        style={orbitStyle(innerDuration)}
                        onMouseEnter={() => {
                          setIsHoveringNode(true);
                          setActiveNode(node.id);
                        }}
                        onMouseLeave={() => setIsHoveringNode(false)}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setActiveNode(isSelected ? null : node.id)
                          }
                          aria-label={`Inspect ${node.label}`}
                          className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 font-mono text-[9px] tracking-wide transition-all duration-300 ${
                            isSelected
                              ? "border border-emerald-400/70 bg-emerald-400/10 text-white"
                              : "border border-white/10 bg-[#080c17]/90 text-slate-500 hover:border-emerald-400/40 hover:text-white"
                          }`}
                          style={{
                            boxShadow: isSelected
                              ? `0 0 20px ${node.glowColor}`
                              : "none",
                          }}
                        >
                          <Icon
                            className={`h-3 w-3 ${
                              isSelected ? "text-white" : node.textColor
                            }`}
                          />
                          {node.label}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Central stellar core */}
              <motion.div
                className="galaxy-core absolute left-1/2 top-1/2 z-30 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
                animate={
                  isPaused
                    ? {}
                    : {
                        boxShadow: [
                          "0 0 35px rgba(56,189,248,.12), 0 0 90px rgba(99,102,241,.08)",
                          "0 0 55px rgba(56,189,248,.24), 0 0 120px rgba(99,102,241,.14)",
                          "0 0 35px rgba(56,189,248,.12), 0 0 90px rgba(99,102,241,.08)",
                        ],
                      }
                }
                transition={{ duration: 5, repeat: Infinity }}
              >
                <div className="absolute inset-[-14px] rounded-full border border-cyan-400/10" />
                <div className="absolute inset-[-7px] rounded-full border border-purple-400/15" />

                <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-full border border-white/15 bg-[#070b16]/95 text-center">
                  <div
                    className="pointer-events-none absolute inset-0 opacity-50"
                    style={{
                      background:
                        "radial-gradient(circle at 35% 25%, rgba(103,232,249,.20), transparent 40%), radial-gradient(circle at 75% 80%, rgba(139,92,246,.18), transparent 50%)",
                    }}
                  />

                  <div className="relative">
                    <div className="mb-2 font-mono text-[8px] uppercase tracking-[.3em] text-cyan-400/70">
                      Stellar Core
                    </div>

                    <div className="text-sm font-semibold tracking-[.12em] text-white">
                      SRUTHI P R
                    </div>

                    <div className="mt-1 font-mono text-[8px] uppercase tracking-widest text-slate-500">
                      Software Engineer
                    </div>

                    <div className="mx-auto mt-3 flex w-fit items-center gap-1.5 rounded-full border border-cyan-400/20 bg-cyan-400/[0.05] px-2 py-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                      <span className="font-mono text-[8px] text-cyan-300">
                        SYSTEM ONLINE
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Controls */}
            <div className="mt-3 flex w-full max-w-[510px] flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3">
              <div className="flex items-center gap-2 font-mono text-[10px] text-slate-500">
                <Compass
                  className={`h-3.5 w-3.5 ${
                    isPaused ? "text-amber-400" : "text-cyan-400"
                  }`}
                />
                <span>
                  ORBIT{" "}
                  <strong className="text-slate-300">
                    {isPaused ? "PAUSED" : "ACTIVE"}
                  </strong>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex rounded-md border border-white/10 bg-white/[0.03] p-0.5">
                  {[1, 1.5, 2].map((speed) => (
                    <button
                      key={speed}
                      type="button"
                      onClick={() => setOrbitSpeed(speed)}
                      className={`rounded px-2 py-1 font-mono text-[10px] ${
                        orbitSpeed === speed
                          ? "bg-white/10 text-white"
                          : "text-slate-500 hover:text-white"
                      }`}
                    >
                      {speed}x
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setIsPaused(!isPaused)}
                  className="flex items-center gap-2 rounded-md border border-white/10 px-3 py-1.5 font-mono text-[10px] text-slate-400 transition hover:border-white/25 hover:text-white"
                >
                  {isPaused ? (
                    <Play className="h-3 w-3" />
                  ) : (
                    <Pause className="h-3 w-3" />
                  )}
                  {isPaused ? "RESUME" : "PAUSE"}
                </button>
              </div>
            </div>

            {/* Inspector */}
            <div className="galaxy-glass mt-3 min-h-[120px] w-full max-w-[510px] rounded-xl p-5">
              {activeNodeData ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {React.createElement(activeNodeData.icon, {
                        className: `h-4 w-4 ${activeNodeData.textColor}`,
                      })}
                      <span className="text-sm font-medium text-white">
                        {activeNodeData.label}
                      </span>
                    </div>

                    <span className="font-mono text-[9px] uppercase tracking-wider text-cyan-400/70">
                      Stack inspector
                    </span>
                  </div>

                  <p className="text-xs leading-6 text-slate-400">
                    {activeNodeData.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {activeNodeData.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[9px] text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex min-h-[80px] flex-col items-center justify-center gap-2 text-center">
                  <Activity className="h-4 w-4 text-cyan-400/60" />
                  <p className="max-w-sm font-mono text-[10px] leading-5 text-slate-500">
                    Select an orbital node to explore engineering capabilities
                    and production systems.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}