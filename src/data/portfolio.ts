import resumePdf from './Mithilesh_CV_2026.pdf?url'

export interface ExperienceItem {
  id: string
  title: string
  metric: string
  summary: string
  stack: string[]
}

export interface ProjectItem {
  id: string
  name: string
  tagline: string
  year: string
  description: string
  highlights: string[]
  stack: string[]
  githubUrl: string
  liveUrl?: string
}

export interface SkillGroup {
  category: string
  rpgLabel: string
  items: string[]
}

export interface SystemNode {
  id: string
  label: string
  sublabel: string
  metric: string
  x: number
  y: number
  accent: 'teal' | 'copper' | 'mint' | 'slate'
  details: string
  stack: string[]
}

export const PROFILE = {
  name: 'Mithilesh Narayanan',
  role: 'Software Engineer',
  location: 'Bengaluru, Karnataka, India',
  email: 'nrmenonm@gmail.com',
  phone: '+91 9606132607',
  linkedin: 'https://linkedin.com/in/mithilesh-narayanan-a35a1b226',
  github: 'https://github.com/mmmithss',
  avatarSrc: `${import.meta.env.BASE_URL}image_1.JPG`,
  resumeUrl: resumePdf,
  bioParagraphs: [
    "I'm a Software Engineer interested in building intelligent systems and meaningful products. My work spans AI engineering, backend development, and full-stack applications, with a particular interest in NLP, distributed systems, and scalable architectures.",
    'I enjoy taking ideas from the drawing board to production, exploring new technologies, and solving problems that push me beyond what I already know. For me, engineering is as much about understanding the problem as it is about building the solution.',
  ],
  howIWorkParagraphs: [
    "I'm naturally curious, detail-oriented, and probably my own toughest critic. I tend to double-check things, question my approach, and make sure what I build actually works.",
    'I also enjoy experimenting with new technologies and using AI-assisted development (yes, I vibe code too!). I see it as a way to move faster, explore unfamiliar tools, and bring ideas to life, while relying on strong fundamentals to understand, validate, and improve what I build.',
    "I value constructive feedback, take ownership of my work, and believe there's always something new to learn.",
  ],
}

export const HERO_METRICS = [
  { label: 'Articles Processed', value: '4.8M+' },
  { label: 'Canonical Events', value: '946K+' },
  { label: 'Platform APIs', value: '100+' },
  { label: 'Tracked Enterprises', value: '300+' },
  { label: 'Title Screening Speed', value: '40–60 docs/s' },
  { label: 'NER + Embed Throughput', value: '7–8 docs/s' },
]

export const EXPERIENCE = {
  company: 'Insytelli Services LLP',
  role: 'Junior Software Engineer',
  period: 'Nov 2025 – Oct 2026',
  location: 'Bengaluru, India',
  about:
    'Insytelli focused on building market and competitive intelligence solutions. Working with minimal supervision, I took ownership of developing core parts of the platform from the ground up, making independent technical and architectural decisions across data acquisition, AI/NLP pipelines, backend systems, and full-stack application development.',
  aboutLifecycle:
    'I worked across the entire development lifecycle, from researching and evaluating technologies to designing, implementing, deploying, and optimizing production systems.',
  systems: [
    {
      id: 'platform-rbac',
      title: 'Enterprise Market Intelligence Platform & RBAC',
      metric: '100+ APIs · 300+ Enterprises',
      summary:
        'Built a full-stack Next.js 16, React 19, and FastAPI intelligence platform with ReactFlow & D3.js visualizations, live scraper orchestration, real-time worker logs, and multi-tier RBAC across SuperAdmin, Admin, and Client interfaces.',
      stack: ['Next.js 16', 'React 19', 'FastAPI', 'ReactFlow', 'D3.js', 'RBAC'],
    },
    {
      id: 'mcp-chat',
      title: 'MCP-Powered Agentic Ads Chat',
      metric: 'Dynamic Tool Calling',
      summary:
        'Engineered a conversational analytics interface powered by Model Context Protocol (MCP) with OpenAI and DeepSeek APIs, enabling natural-language Q&A over live collected ads data.',
      stack: ['MCP', 'OpenAI API', 'DeepSeek API', 'TypeScript', 'FastAPI'],
    },
    {
      id: 'zero-llm',
      title: 'Zero-LLM News & Event Intelligence Pipeline',
      metric: '4.8M+ Articles · 946K+ Events',
      summary:
        'Architected an end-to-end deterministic extraction and classification pipeline across 90+ signals and 11 categories, eliminating generative LLM inference and token costs from core processing.',
      stack: ['Python', 'Semantic Routing', 'MongoDB', 'OpenSearch'],
    },
    {
      id: 'hybrid-inference',
      title: 'Hybrid CPU/GPU Inference & FAISS Clustering',
      metric: '7–8 docs/s · 40–60 docs/s',
      summary:
        'Built dual inference paths using quantized INT8 ONNX Runtime (GLiNER NER, BAAI/bge-m3) on CPU and a batched GPU microservice (up to 500 articles over raw FP32 binary payloads) paired with incremental FAISS clustering.',
      stack: ['ONNX Runtime', 'PyTorch', 'FAISS', 'GLiNER', 'BAAI/bge-m3'],
    },
    {
      id: 'scrapers',
      title: 'Automated Scraper Orchestration',
      metric: '26+ Job Boards & Regulatory Feeds',
      summary:
        'Built a FastAPI + Docker worker orchestrator running Playwright, Crawlee, and Cheerio scrapers across job boards, SEC EDGAR, Espacenet, and ad libraries with SHA-256 deduplication and 1.5–2.0 GB cgroup caps.',
      stack: ['FastAPI', 'Docker', 'Playwright', 'Crawlee', 'Cheerio'],
    },
    {
      id: 'telemetry-scaling',
      title: 'Telemetry, Infra Scaling & Product Ownership',
      metric: '50 rows/2s · 8 GB Host Hardening',
      summary:
        'Built an async PostgreSQL telemetry service with ring-buffered flushing and heartbeat daemons; led vertical & horizontal server scaling plus dedicated GPU hosting, and benchmarked competitor products to drive roadmap priorities.',
      stack: ['PostgreSQL', 'psutil', 'NGINX', 'Linux', 'Capacity Planning'],
    },
  ] satisfies ExperienceItem[],
}

export const SYSTEM_NODES: SystemNode[] = [
  {
    id: 'ingest',
    label: 'Scraper Gate',
    sublabel: 'Playwright · Crawlee · Cheerio',
    metric: '26+ Sources',
    x: 5,
    y: 20,
    accent: 'teal',
    details:
      'Centralized FastAPI + Docker orchestrator running anti-bot Playwright, Crawlee, and Cheerio workers across SEC EDGAR, Espacenet, job boards, and ad libraries with SHA-256 deduplication and 1.5–2.0 GB cgroup limits.',
    stack: ['FastAPI', 'Docker', 'Playwright', 'Crawlee', 'Cheerio'],
  },
  {
    id: 'inference',
    label: 'Inference Forge',
    sublabel: 'INT8 ONNX + GPU FP32 Batch',
    metric: '7–8 docs/sec',
    x: 37,
    y: 14,
    accent: 'mint',
    details:
      'Quantized INT8 ONNX Runtime (GLiNER NER + BAAI/bge-m3 embeddings) paired with a dedicated GPU batch microservice transferring up to 500 articles as raw FP32 binary payloads without JSON overhead.',
    stack: ['ONNX Runtime', 'GLiNER', 'BAAI/bge-m3', 'PyTorch'],
  },
  {
    id: 'clustering',
    label: 'Signal Sanctum',
    sublabel: '90+ Signals · FAISS (k=50)',
    metric: '4.8M+ Articles',
    x: 69,
    y: 22,
    accent: 'copper',
    details:
      'In-memory dot-product semantic routing (40–60 docs/s title screening) and incremental FAISS clustering (k=50) feeding 946K+ canonical events and deterministic (S, P, O) MongoDB extraction with zero LLM cost.',
    stack: ['FAISS', 'Semantic Routing', 'MongoDB', 'PostgreSQL'],
  },
  {
    id: 'mcp',
    label: 'MCP Oracle',
    sublabel: 'OpenAI · DeepSeek Tool Calls',
    metric: 'Live Ads Q&A',
    x: 20,
    y: 65,
    accent: 'copper',
    details:
      'Model Context Protocol (MCP) server exposing live collected ads datasets so OpenAI and DeepSeek models dynamically invoke tools to answer user analytical questions in chat.',
    stack: ['MCP', 'OpenAI API', 'DeepSeek API', 'FastAPI'],
  },
  {
    id: 'platform',
    label: 'Citadel Console',
    sublabel: 'RBAC · Next.js 16 · D3.js',
    metric: '100+ APIs',
    x: 60,
    y: 67,
    accent: 'teal',
    details:
      'Full-stack Next.js 16 + React 19 platform with SuperAdmin, Admin, and Client RBAC interfaces, real-time PostgreSQL worker telemetry, and interactive D3.js / ReactFlow enterprise visualizations.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'D3.js', 'ReactFlow'],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'befitra',
    name: 'BeFitRa',
    tagline: 'Cross-Platform Fitness & Social Mobile App',
    year: '2025',
    description:
      'Personalized workout logging, macronutrient tracking, interactive fitness charts, and an Instagram-style community feed backed by indexed MongoDB schemas.',
    highlights: [
      'Indexed MongoDB schemas for fast workout & nutrition queries',
      'Interactive progress & caloric expenditure visualizations',
      'Social workout feed for sharing daily milestones',
    ],
    stack: ['React Native', 'TypeScript', 'MongoDB'],
    githubUrl: 'https://github.com/mmmithss/BeFitRa/tree/main',
  },
  {
    id: 'gobaatein',
    name: 'Go Baatein',
    tagline: 'Real-Time P2P Communication Platform',
    year: '2024',
    description:
      'Low-latency peer-to-peer chat and WebRTC video calling platform built to bridge regional language barriers across India using English.',
    highlights: [
      'Stream API real-time messaging + WebRTC video calling',
      'JWT-authenticated session management & MongoDB persistence',
      'Zustand global state with mobile-first Tailwind UI',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'Stream API', 'WebRTC', 'Zustand'],
    githubUrl: 'https://github.com/mmmithss/GoBaatein',
    liveUrl: 'https://gobaatein.onrender.com/',
  },
  {
    id: 'ai-assistant',
    name: 'Conversational AI Assistant',
    tagline: 'End-to-End Type-Safe Streaming SaaS',
    year: '2024',
    description:
      'Full-stack conversational AI assistant powered by Google Gemini 1.5 Flash API with real-time streaming, JWT auth, and persistent multi-session history.',
    highlights: [
      'Strict end-to-end TypeScript safety across client & API',
      'Protected JWT routes & per-user MongoDB history storage',
      'Real-time streaming response rendering & session preservation',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Gemini API'],
    githubUrl: 'https://github.com/mmmithss/Saas-using-Gemini-API',
    liveUrl: 'https://personal-chatbot-tzl2.onrender.com/',
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    rpgLabel: 'Runes & Tongues',
    items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'Cypher', 'C++', 'C', 'Bash'],
  },
  {
    category: 'Frameworks & UI',
    rpgLabel: 'Weapons & Shields',
    items: [
      'FastAPI',
      'Next.js 16',
      'React 19',
      'React Native',
      'React Query',
      'Node.js',
      'Express.js',
      'Tailwind CSS v4',
      'Zustand',
      'ReactFlow',
      'D3.js',
    ],
  },
  {
    category: 'AI, Agents & Search',
    rpgLabel: 'Arcane Spells',
    items: [
      'PyTorch',
      'ONNX Runtime (INT8)',
      'NLP',
      'OCR',
      'LangChain',
      'LangGraph',
      'FAISS',
      'GLiNER',
      'BAAI/bge-m3',
      'MCP',
      'OpenAI / DeepSeek / Gemini',
    ],
  },
  {
    category: 'Data, Auth & DevOps',
    rpgLabel: 'Vaults & Relics',
    items: [
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Neo4j',
      'OpenSearch',
      'Keycloak',
      'Docker',
      'Kubernetes',
      'NGINX',
      'Playwright',
      'Crawlee',
      'Cheerio',
      'Postman',
    ],
  },
  {
    category: 'AI-Assisted Dev',
    rpgLabel: 'Guild Companions',
    items: ['Antigravity', 'Claude Code'],
  },
]

export const EDUCATION = {
  degree: 'B.E. in Information Science & Engineering',
  school: 'Brindavan College of Engineering (VTU)',
  cgpa: '8.6 / 10.0',
  period: '2021 – 2025',
  certifications: [
    'Java Full-Stack Certification — EduBridge',
    'DevOps Certification — Aitech Nu Global Technologies (2025)',
    'Machine Learning Internship — SkillDZire (Dec 2024)',
  ],
}
