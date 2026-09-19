export const TECH_MATRIX = [
  {
    category: "FRONTEND",
    description: "Component-driven, responsive, real-time user interfaces",
    items: [
      { name: "React", usage: "PRODUCTION", level: "Core Architecture", details: "Hooks, Custom State Management, WebSockets integration, Performance optimization" },
      { name: "TypeScript", usage: "PRODUCTION", level: "Type Safety", details: "Strict interface definitions, generic types, API payload contract validation" },
      { name: "Next.js", usage: "WORKING KNOWLEDGE", level: "Full Stack Web", details: "Server-side rendering, App Router, API routes optimization" },
      { name: "JavaScript (ES6+)", usage: "PRODUCTION", level: "Language Core", details: "Async/await, Event Loop, Closures, DOM manipulation" },
      { name: "Tailwind CSS", usage: "PRODUCTION", level: "Design Systems", details: "Custom color tokens, micro-interactions, responsive design systems" },
      { name: "Framer Motion", usage: "PRODUCTION", level: "Motion & UI Physics", details: "Keyframe sequences, gesture animations, layout animations" }
    ]
  },
  {
    category: "BACKEND",
    description: "Event-driven microservices, APIs, and real-time streaming",
    items: [
      { name: "Node.js", usage: "PRODUCTION", level: "Server Runtime", details: "Stream processing, event-driven architecture, high concurrency" },
      { name: "Express", usage: "PRODUCTION", level: "API Layer", details: "RESTful endpoints, middleware chains, error handling protocols" },
      { name: "WebSockets", usage: "PRODUCTION", level: "Bi-directional Data", details: "Full-duplex real-time relay, sub-50ms latency channels" },
      { name: "MQTT", usage: "PRODUCTION", level: "IoT Messaging", details: "Pub/Sub architecture, quality-of-service (QoS) handling, hardware telemetry" },
      { name: "Python", usage: "WORKING KNOWLEDGE", level: "Scripting & AI", details: "Computer vision scripts, AI model wrappers, REST microservices" },
      { name: "REST APIs", usage: "PRODUCTION", level: "Protocol Standard", details: "Stateless architecture, authentication middleware, OpenAPI specs" }
    ]
  },
  {
    category: "DATA & STORAGE",
    description: "Database design, timeseries persistence, and caching",
    items: [
      { name: "MongoDB", usage: "PRODUCTION", level: "NoSQL & Timeseries", details: "Aggregation pipelines, timeseries collections, indexing strategies" },
      { name: "PostgreSQL", usage: "WORKING KNOWLEDGE", level: "Relational DB", details: "Relational schema design, SQL queries, join optimization" },
      { name: "MySQL", usage: "PROJECT EXPERIENCE", level: "Relational DB", details: "Transaction handling, relational tables" },
      { name: "Firebase", usage: "PROJECT EXPERIENCE", level: "Realtime DB", details: "Firestore, authentication, push notification relays" },
      { name: "Redis", usage: "WORKING KNOWLEDGE", level: "In-Memory Cache", details: "Session caching, pub/sub queues, rate limiting" }
    ]
  },
  {
    category: "CLOUD & DEVOPS",
    description: "Infrastructure deployment, containerization, and pipelines",
    items: [
      { name: "AWS", usage: "PRODUCTION", level: "Cloud Platform", details: "EC2 instances, S3 bucket storage, cloud deployment" },
      { name: "Docker", usage: "WORKING KNOWLEDGE", level: "Containerization", details: "Dockerfile creation, multi-stage builds, container isolation" },
      { name: "CI/CD", usage: "WORKING KNOWLEDGE", level: "Automation", details: "GitHub Actions workflows, build checks, deployment pipelines" },
      { name: "Linux", usage: "PRODUCTION", level: "OS & Server Admin", details: "Bash scripting, systemctl services, reverse proxy Nginx configuration" },
      { name: "Git / GitHub", usage: "PRODUCTION", level: "Version Control", details: "Branching strategies, code review workflows, release tagging" }
    ]
  },
  {
    category: "AI & COMPUTER VISION",
    description: "Intelligent perception, object detection, and LLM integrations",
    items: [
      { name: "YOLOv8", usage: "PRODUCTION", level: "Object Detection", details: "Road damage detection, plume classification, real-time object tracking" },
      { name: "OpenCV", usage: "PRODUCTION", level: "Image Processing", details: "Frame extraction, color space transformations, geometric pixel measurement" },
      { name: "Gemini API", usage: "PRODUCTION", level: "Generative AI", details: "Automated regulatory audit drafting, violation penalty computation" },
      { name: "TensorFlow", usage: "PROJECT EXPERIENCE", level: "Deep Learning", details: "Model loading, inference execution" }
    ]
  },
  {
    category: "DESKTOP & SYSTEMS",
    description: "Native cross-platform applications & low-level hardware bridging",
    items: [
      { name: "C++", usage: "WORKING KNOWLEDGE", level: "Systems Code", details: "Memory management, binary buffer manipulation, hardware sockets" },
      { name: "Qt Framework", usage: "PRODUCTION", level: "Desktop Engine", details: "Signal/slot mechanism, cross-platform compilation" },
      { name: "QML", usage: "PRODUCTION", level: "UI Engine", details: "60fps vector animations, hardware-accelerated dashboard components" }
    ]
  }
];
