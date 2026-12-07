import { EXPERIENCES } from '../data/experience';
import { PROJECTS, CATEGORIES } from '../data/projects';
import { TECH_MATRIX } from '../data/technologies';

const PROFILE = {
  name: 'Sruthi P R',
  role: 'Software Lead @ Ebhoom',
  tagline:
    'Full Stack Engineer specializing in IoT telemetry, real-time industrial systems, AI computer vision, and scalable web applications.',
  email: 'sruthipr27@gmail.com',
  github: 'https://github.com/sruthipr027',
  linkedin: 'https://www.linkedin.com/in/sruthi-p-r-794a79259/',
};

export const INITIAL_SUGGESTIONS = [
  'What is my experience?',
  'What are my projects?',
  'What are my skills?',
  'How can I contact you?',
];

function normalize(input) {
  return input
    .toLowerCase()
    .replace(/[^\w\s+#./-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function includesAny(text, keywords) {
  return keywords.some((kw) => text.includes(kw));
}

function findMatchingProjects(query) {
  const q = normalize(query);

  // Match specific project by name, id, or distinctive keywords
  const directMatches = PROJECTS.filter((p) => {
    const name = p.name.toLowerCase();
    const id = p.id.toLowerCase();
    const tokens = name.split(/\s+/).filter((t) => t.length > 2);
    return (
      q.includes(name) ||
      q.includes(id) ||
      tokens.some((token) => q.includes(token) && !['system', 'real', 'time', 'portal', 'website', 'management', 'monitoring', 'control', 'dashboard', 'calculator', 'suite', 'hub'].includes(token))
    );
  });

  if (directMatches.length > 0) return directMatches;

  // Match by category
  const matchedCategory = CATEGORIES.filter((c) => c !== 'All').find((cat) => {
    const catLower = cat.toLowerCase();
    if (catLower === 'industrial iot' && includesAny(q, ['iot', 'industrial', 'telemetry', 'sensor', 'mqtt'])) return true;
    if (catLower === 'ai & vision' && includesAny(q, ['ai', 'vision', 'computer vision', 'yolo', 'opencv', 'gemini'])) return true;
    if (catLower === 'full stack' && includesAny(q, ['full stack', 'fullstack', 'mern', 'carbon', 'inventory', 'bigbasket'])) return true;
    if (catLower === 'government tech' && includesAny(q, ['government', 'govt', 'state', 'kspcb', 'pollution board'])) return true;
    if (catLower === 'systems & desktop' && includesAny(q, ['desktop', 'qt', 'qml', 'c++', 'systems'])) return true;
    if (catLower === 'web dev' && includesAny(q, ['web dev', 'svg', 'website'])) return true;
    return q.includes(catLower);
  });

  if (matchedCategory) {
    return PROJECTS.filter((p) => p.category === matchedCategory);
  }

  return [];
}

function findMatchingSkills(query) {
  const q = normalize(query);
  const matches = [];

  for (const group of TECH_MATRIX) {
    if (q.includes(group.category.toLowerCase())) {
      return { group, items: group.items };
    }
    for (const item of group.items) {
      const nameLower = item.name.toLowerCase();
      const baseName = nameLower.replace(/\s*\(.*?\)/g, '');
      if (
        q.includes(nameLower) ||
        q.includes(baseName) ||
        (baseName === 'node.js' && includesAny(q, ['node', 'nodejs'])) ||
        (baseName === 'next.js' && includesAny(q, ['next', 'nextjs'])) ||
        (baseName === 'qt framework' && q.includes('qt')) ||
        (baseName === 'git / github' && includesAny(q, ['git', 'github'])) ||
        (baseName === 'gemini api' && q.includes('gemini')) ||
        (baseName === 'rest apis' && includesAny(q, ['rest', 'api']))
      ) {
        matches.push({ ...item, category: group.category });
      }
    }
  }

  return { group: null, items: matches };
}

function buildExperienceResponse(query) {
  const q = normalize(query);

  // Check if asking about a specific company/role/year
  const specific = EXPERIENCES.find(
    (exp) =>
      q.includes(exp.company.toLowerCase()) ||
      q.includes(exp.role.toLowerCase()) ||
      q.includes(exp.year.toLowerCase().slice(0, 4))
  );

  if (specific && !includesAny(q, ['all', 'timeline', 'history', 'what is my experience', 'my experience'])) {
    return {
      text: `Here are the details for **${specific.role} @ ${specific.company}** (${specific.year}):\n${specific.summary}`,
      highlights: [
        {
          title: `${specific.role} @ ${specific.company}`,
          subtitle: `${specific.year} • ${specific.type}`,
          description: specific.details.map((d) => `• ${d}`).join('\n'),
          tags: specific.tech,
        },
      ],
      actions: [{ label: 'View Engineering Journey', type: 'scroll', target: '#journey' }],
      suggestions: ['Show full career timeline', 'What are my projects?', 'What are my skills?'],
    };
  }

  return {
    text: `Here is ${PROFILE.name}'s career progression — spanning from MERN stack foundations in 2023 to leading production IoT, real-time telemetry, and AI systems at Ebhoom:`,
    highlights: EXPERIENCES.map((exp) => ({
      title: `${exp.role} @ ${exp.company}`,
      subtitle: `${exp.year} • ${exp.type}`,
      description: `${exp.summary}\n${exp.details.slice(0, 2).map((d) => `• ${d}`).join('\n')}`,
      tags: exp.tech.slice(0, 5),
    })),
    actions: [{ label: 'Jump to Engineering Journey', type: 'scroll', target: '#journey' }],
    suggestions: ['Tell me about Ebhoom lead role', 'What are my projects?', 'What are my skills?'],
  };
}

function buildProjectsResponse(query) {
  const matched = findMatchingProjects(query);

  if (matched.length === 1) {
    const p = matched[0];
    return {
      text: `**${p.name}** (${p.category}) — ${p.tagline}`,
      highlights: [
        {
          title: p.name,
          subtitle: p.category,
          description: `Problem: ${p.problem}\nImpact: ${p.impact}`,
          tags: p.techStack,
          project: p,
        },
      ],
      actions: [{ label: 'Browse All Projects', type: 'scroll', target: '#projects' }],
      suggestions: ['Show all projects', 'How does EMS architecture work?', 'What are my skills?'],
    };
  }

  if (matched.length > 1) {
    return {
      text: `Found ${matched.length} matching projects. Click any project card below to inspect its full case study & data flow:`,
      highlights: matched.map((p) => ({
        title: p.name,
        subtitle: p.category,
        description: p.tagline,
        tags: p.techStack.slice(0, 4),
        project: p,
      })),
      actions: [{ label: 'View Projects Section', type: 'scroll', target: '#projects' }],
      suggestions: ['Show AI & Vision projects', 'Show Industrial IoT projects', 'What is my experience?'],
    };
  }

  // General overview of all 11 projects
  return {
    text: `${PROFILE.name} has engineered ${PROJECTS.length} production systems across Industrial IoT, AI & Vision, Full Stack, Government Tech, and Qt/C++ Desktop. Click any project below to open its full case study:`,
    highlights: PROJECTS.map((p) => ({
      title: p.name,
      subtitle: `${p.category}${p.isFlagship ? ' • Flagship' : ''}`,
      description: p.tagline,
      tags: p.techStack.slice(0, 4),
      project: p,
    })),
    actions: [{ label: 'Go to Selected Systems', type: 'scroll', target: '#projects' }],
    suggestions: ['Show AI & Vision projects', 'Tell me about EMS Monitoring', 'What are my skills?'],
  };
}

function buildSkillsResponse(query) {
  const { group, items } = findMatchingSkills(query);

  if (group) {
    return {
      text: `**${group.category}** — ${group.description}:`,
      highlights: group.items.map((item) => ({
        title: item.name,
        subtitle: `${item.usage} • ${item.level}`,
        description: item.details,
      })),
      actions: [{ label: 'View Engineering Stack', type: 'scroll', target: '#stack' }],
      suggestions: ['Show all skills', 'What are my AI & Vision skills?', 'What are my projects?'],
    };
  }

  if (items.length > 0) {
    const skillNames = items.map((i) => i.name.toLowerCase());
    const relatedProjects = PROJECTS.filter((p) =>
      p.techStack.some((t) => skillNames.some((s) => t.toLowerCase().includes(s.split(' ')[0]) || s.includes(t.toLowerCase())))
    );

    return {
      text: `Yes — here is ${PROFILE.name}'s proficiency in the requested ${items.length === 1 ? 'skill' : 'skills'}:`,
      highlights: [
        ...items.map((item) => ({
          title: `${item.name} (${item.category})`,
          subtitle: `${item.usage} • ${item.level}`,
          description: item.details,
        })),
        ...relatedProjects.slice(0, 3).map((p) => ({
          title: `Used in: ${p.name}`,
          subtitle: p.category,
          description: p.tagline,
          project: p,
        })),
      ],
      actions: [{ label: 'View Full Tech Matrix', type: 'scroll', target: '#stack' }],
      suggestions: ['What are all my skills?', 'What is my experience?', 'What are my projects?'],
    };
  }

  return {
    text: `${PROFILE.name}'s technical stack spans 6 core domains. Production-hardened technologies include React, TypeScript, Node.js, Express, WebSockets, MQTT, MongoDB, AWS, YOLOv8, OpenCV, Gemini API, and Qt/QML:`,
    highlights: TECH_MATRIX.map((cat) => ({
      title: cat.category,
      subtitle: `${cat.items.length} technologies`,
      description: cat.description,
      tags: cat.items.map((i) => i.name),
    })),
    actions: [{ label: 'Inspect Tech Matrix', type: 'scroll', target: '#stack' }],
    suggestions: ['Show AI & Computer Vision skills', 'Show Backend & IoT skills', 'What are my projects?'],
  };
}

function buildContactResponse() {
  return {
    text: `You can reach **${PROFILE.name}** (${PROFILE.role}) directly via email or developer profiles:`,
    highlights: [
      {
        title: 'Direct Email',
        subtitle: PROFILE.email,
        description: 'Best channel for engineering roles, system consultation, or technical collaborations.',
      },
      {
        title: 'GitHub & LinkedIn',
        subtitle: '@sruthipr027 • Sruthi P R',
        description: 'Explore repositories, engineering profile, and professional network.',
      },
    ],
    actions: [
      { label: 'Copy Email', type: 'copy_email', target: PROFILE.email },
      { label: 'Go to Contact Form', type: 'scroll', target: '#contact' },
      { label: 'GitHub', type: 'link', target: PROFILE.github },
      { label: 'LinkedIn', type: 'link', target: PROFILE.linkedin },
    ],
    suggestions: ['What is my experience?', 'What are my projects?', 'What are my skills?'],
  };
}

function buildArchitectureResponse() {
  const ems = PROJECTS.find((p) => p.id === 'ems-monitoring');
  return {
    text: `Here is the flagship real-time IoT telemetry architecture built for **${ems.name}**:`,
    highlights: [
      {
        title: 'End-to-End Telemetry Pipeline',
        subtitle: 'Sub-second latency • 99.9% uptime',
        description: ems.dataFlow.map((step) => `${step.step}. ${step.node} (${step.tech}) — ${step.detail}`).join('\n'),
        project: ems,
      },
    ],
    actions: [{ label: 'View Architecture Section', type: 'scroll', target: '#architecture' }],
    suggestions: ['What are my projects?', 'What is my experience?', 'What are my skills?'],
  };
}

function buildAboutResponse() {
  return {
    text: `**${PROFILE.name}** is a **${PROFILE.role}**.\n${PROFILE.tagline}\n\nAcross ${EXPERIENCES.length} career milestones and ${PROJECTS.length} production systems, she bridges physical IoT hardware, real-time streaming backends, AI computer vision, and modern web/desktop interfaces.`,
    actions: [
      { label: 'Engineer Profile', type: 'scroll', target: '#about' },
      { label: 'Systems I Build', type: 'scroll', target: '#systems-build' },
    ],
    suggestions: ['What is my experience?', 'What are my projects?', 'What are my skills?'],
  };
}

export function generateChatbotResponse(rawQuery) {
  const q = normalize(rawQuery);

  if (!q) {
    return {
      text: 'Ask me anything about Sruthi P R — experience, projects, technical skills, architecture, or contact details.',
      suggestions: INITIAL_SUGGESTIONS,
    };
  }

  // Greetings & Help
  if (/^(hi|hello|hey|yo|hola|good morning|good afternoon|good evening|help|menu|start)$/.test(q)) {
    return {
      text: `Hello! I'm **SRUTHI.OS Assistant**. I can walk you through ${PROFILE.name}'s work experience, ${PROJECTS.length} engineering projects, full tech stack, and contact details. What would you like to explore?`,
      suggestions: INITIAL_SUGGESTIONS,
    };
  }

  // Contact / Hire
  if (includesAny(q, ['contact', 'email', 'mail', 'reach', 'hire', 'linkedin', 'github', 'connect', 'resume', 'social'])) {
    return buildContactResponse();
  }

  // Architecture / Data flow
  if (includesAny(q, ['architecture', 'data flow', 'pipeline', 'how does ems'])) {
    return buildArchitectureResponse();
  }

  // Specific project lookup takes priority if a project name/category is mentioned
  const matchedProjects = findMatchingProjects(q);
  if (
    matchedProjects.length > 0 &&
    !includesAny(q, ['skill', 'skills', 'stack', 'tech matrix', 'experience', 'career', 'journey'])
  ) {
    return buildProjectsResponse(q);
  }

  // Experience / Career
  if (includesAny(q, ['experience', 'career', 'work', 'job', 'role', 'timeline', 'journey', 'company', 'ebhoom', 'luminar', 'lead', 'intern', 'trainee'])) {
    return buildExperienceResponse(q);
  }

  // Projects
  if (includesAny(q, ['project', 'projects', 'built', 'build', 'portfolio', 'case study', 'case studies', 'systems', 'work samples'])) {
    return buildProjectsResponse(q);
  }

  // Skills / Tech Stack
  if (includesAny(q, ['skill', 'skills', 'tech', 'stack', 'technologies', 'technology', 'language', 'languages', 'framework', 'frameworks', 'tool', 'tools', 'know', 'proficient', 'frontend', 'backend', 'devops', 'cloud', 'database', 'storage', 'desktop'])) {
    return buildSkillsResponse(q);
  }

  // Specific technology query without the word "skill" (e.g. "React?", "YOLOv8")
  const skillProbe = findMatchingSkills(q);
  if (skillProbe.group || skillProbe.items.length > 0) {
    return buildSkillsResponse(q);
  }

  // About / Bio
  if (includesAny(q, ['about', 'who are you', 'who is sruthi', 'sruthi', 'bio', 'summary', 'profile', 'introduce'])) {
    return buildAboutResponse();
  }

  // Fallback
  return {
    text: `I didn't catch an exact match for "${rawQuery}", so here are the main areas I can answer right away:`,
    highlights: [
      {
        title: 'Experience',
        subtitle: `${EXPERIENCES.length} Career Milestones`,
        description: 'Software Lead @ Ebhoom (2025–Present), Junior Developer @ Ebhoom (2024), MERN Trainee @ Luminar (2023).',
      },
      {
        title: 'Projects',
        subtitle: `${PROJECTS.length} Production Systems`,
        description: 'EMS Real-Time Monitoring, Telangana Pollution AI, KSPCB Portal, BigBasket Hub, Pothole AI, Water Flow QML, and more.',
      },
      {
        title: 'Skills & Stack',
        subtitle: `${TECH_MATRIX.length} Technical Domains`,
        description: 'React, Node.js, WebSockets, MQTT, MongoDB, AWS, YOLOv8, OpenCV, Gemini API, Qt/C++.',
      },
    ],
    suggestions: INITIAL_SUGGESTIONS,
  };
}
