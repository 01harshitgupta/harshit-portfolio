export type ProjectCategory = "All" | "Systems" | "Full Stack" | "AI / ML";

export interface ResumeProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  status: string;
  summary: string;
  bullets: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
  image?: string;
  github?: string;
  live?: string;
}

export interface SearchXBenchmark {
  query: string;
  docsMatched: number;
  uncachedMs: number;
  daemonMs: number;
  redisMs: number;
  topHit: string;
  ndcg: string;
}

export interface PipelineStage {
  id: string;
  step: string;
  name: string;
  tech: string;
  stat: string;
  detail: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
  relatedProject: string;
}

export interface EducationEntry {
  period: string;
  institution: string;
  degree: string;
  score?: string;
  location: string;
}

export interface ActivityEntry {
  role: string;
  org: string;
  period: string;
  description: string;
  tag: string;
}

export interface AchievementEntry {
  rank: string;
  title: string;
  venue: string;
  year: string;
  highlight?: boolean;
}

export const candidate = {
  name: "Harshit Gupta",
  shortName: "HARSHIT G.",
  roleLine: "B.Tech in Electrical Engineering · Punjab Engineering College, Chandigarh",
  phone: "+91 93529 97958",
  email: "guptaharshit2501@gmail.com",
  location: "Chandigarh, India",
  coords: "30.7676° N, 76.7870° E",
  github: "https://github.com/01harshitgupta",
  githubHandle: "01harshitgupta",
  linkedin: "https://www.linkedin.com/in/harshit-gupta-36aa11282/",
  resumePdf: "/harshit_resume1.pdf",
};

export const tickerHighlights = [
  "75.7× FASTER QUERIES",
  "0.68ms TCP DAEMON",
  "0.17ms REDIS HITS",
  "0.9766 NDCG@10",
  "54% SMALLER INDEX",
  "SCES-2027 OPAL-RT PAPER",
  "1ST PLACE ROBO SOCCER",
  "5TH IIT KANPUR LINE FOLLOWER",
  "TOP 10 / 200+ IEEE PRAJNA AI",
  "GKDC 2025 GO-KART",
];

export const searchXBenchmarks: SearchXBenchmark[] = [
  {
    query: "bm25f exact phrase ranking",
    docsMatched: 18,
    uncachedMs: 51.5,
    daemonMs: 0.68,
    redisMs: 0.17,
    topHit: "srhx-v4/ranker/bm25f.cpp",
    ndcg: "0.9766",
  },
  {
    query: "delta varbyte mmap loader",
    docsMatched: 12,
    uncachedMs: 48.2,
    daemonMs: 0.64,
    redisMs: 0.16,
    topHit: "srhx-v4/index/varbyte_codec.hpp",
    ndcg: "1.0000",
  },
  {
    query: "ssrf safe bfs crawler",
    docsMatched: 14,
    uncachedMs: 53.8,
    daemonMs: 0.72,
    redisMs: 0.18,
    topHit: "srhx-v4/crawl/bfs_worker.cpp",
    ndcg: "0.9620",
  },
  {
    query: "trie levenshtein typo fix",
    docsMatched: 9,
    uncachedMs: 46.9,
    daemonMs: 0.61,
    redisMs: 0.15,
    topHit: "srhx-v4/query/fuzzy_trie.cpp",
    ndcg: "0.9850",
  },
];

export const searchXPipeline: PipelineStage[] = [
  {
    id: "crawler",
    step: "01",
    name: "BFS Crawler",
    tech: "C++20 · Multithreaded",
    stat: "SSRF Safe",
    detail:
      "Concurrent BFS crawler enforcing robots.txt rules, SSRF IP filtering, and exponential backoff retries with zero third-party search APIs.",
  },
  {
    id: "parser",
    step: "02",
    name: "HTML Parser",
    tech: "C++20 · Tokenizer",
    stat: "18-doc eval",
    detail:
      "Extracts title, headings, body text, and link graphs cleanly to feed weighted BM25F fields and iterative PageRank scoring.",
  },
  {
    id: "index",
    step: "03",
    name: "SRHX v4 Index",
    tech: "Delta + VarByte · mmap",
    stat: "-54% size · 3.95ms load",
    detail:
      "Compressed inverted index cutting disk footprint by 54% using delta+VarByte encoding and memory-mapping into RAM in 3.95 ms.",
  },
  {
    id: "ranker",
    step: "04",
    name: "Rank & Typo Engine",
    tech: "BM25F · PageRank · Trie",
    stat: "0.9766 NDCG@10",
    detail:
      "Combines BM25F field weighting, exact phrase matching, PageRank authority, and Trie/Levenshtein typo correction (1.0000 MRR).",
  },
  {
    id: "daemon",
    step: "05",
    name: "TCP Daemon",
    tech: "127.0.0.1 Socket Server",
    stat: "0.68ms (75.7×)",
    detail:
      "Persistent local TCP daemon eliminates cold-start overhead, dropping uncached query latency from 51.5 ms down to 0.68 ms.",
  },
  {
    id: "api",
    step: "06",
    name: "Cache & Web Console",
    tech: "Redis · Express · Next.js",
    stat: "0.17ms hit · 8/8 ctest",
    detail:
      "Redis (Memurai) serves hot queries in 0.17 ms behind an admin-auth, rate-limited Express API and a responsive Next.js interface.",
  },
];

export const flagshipProject: ResumeProject = {
  id: "searchx",
  index: "01",
  title: "SearchX",
  subtitle: "From-Scratch Web Search Engine",
  category: "Systems",
  year: "2026",
  status: "8/8 ctest passing",
  summary:
    "A local-first web search engine written from scratch in C++20 with zero third-party search APIs — engineered from multithreaded crawling all the way to a 0.17 ms Redis-cached Next.js console.",
  bullets: [
    "Built a multithreaded BFS crawler (robots.txt, SSRF protection, backoff retries), HTML parser, BM25F + exact phrase search, PageRank, and Trie/Levenshtein typo correction; reached 0.9766 NDCG@10 and 1.0000 MRR on an 18-doc eval suite.",
    "Cut index size 54% with delta+VarByte (SRHX v4, mmap load in 3.95 ms), dropped uncached queries from 51.5 ms to 0.68 ms (75.7× faster) via a persistent 127.0.0.1 TCP daemon with 0.17 ms Redis hits, and hardened the API with admin auth and rate limiting.",
  ],
  stack: ["C++20", "CMake", "CTest", "TCP Sockets", "PostgreSQL", "Redis", "Express.js", "Next.js"],
  metrics: [
    { label: "Uncached Speedup", value: "75.7×" },
    { label: "TCP Daemon", value: "0.68 ms" },
    { label: "Redis Cache Hit", value: "0.17 ms" },
    { label: "Index Compression", value: "−54%" },
    { label: "NDCG@10 / MRR", value: "0.9766 / 1.0" },
    { label: "mmap Load", value: "3.95 ms" },
  ],
  image: "/images/project-5.webp",
  github: "https://github.com/01harshitgupta/searchX",
};

export const secondaryProjects: ResumeProject[] = [
  {
    id: "creatorstack",
    index: "02",
    title: "CreatorStack",
    subtitle: "Brand–Creator Collaboration Platform",
    category: "Full Stack",
    year: "2026",
    status: "Full-Stack · Live",
    summary:
      "Marketplace streamlining campaign discovery, creator evaluation, and structured deal-management workflows between brands and creators.",
    bullets: [
      "Built a full-stack marketplace covering campaign discovery, creator evaluation, and structured deal-management workflows between brands and creators.",
      "Developed interactive React dashboards and end-to-end partnership state transitions so brands can filter candidates and track active campaigns in one view.",
    ],
    stack: ["React.js", "JavaScript", "TypeScript", "Vite", "Tailwind CSS", "Firebase"],
    metrics: [
      { label: "Workflow", value: "End-to-End" },
      { label: "Domain", value: "Marketplace" },
    ],
    github: "https://github.com/01harshitgupta/CreatorStack",
  },
  {
    id: "internmatch",
    index: "03",
    title: "InternMatch",
    subtitle: "Internship Recommendation Engine",
    category: "AI / ML",
    year: "2025",
    status: "ML · REST API",
    summary:
      "Skill-based recommendation engine matching candidate profiles to internship listings via Scikit-learn similarity scoring over a modular Flask REST API.",
    bullets: [
      "Built a skill-based recommendation engine matching candidate profiles to internship listings using Scikit-learn similarity scoring served over a Flask REST API.",
      "Structured feature preprocessing and profile-to-listing ranking logic into modular API endpoints for repeatable matching results.",
    ],
    stack: ["Python", "Flask", "Scikit-learn", "REST APIs"],
    metrics: [
      { label: "Engine", value: "Scikit-learn" },
      { label: "Service", value: "Flask API" },
    ],
    image: "/images/project-1.webp",
    github: "https://github.com/01harshitgupta",
  },
  {
    id: "just-convert",
    index: "04",
    title: "JUST-CONVERT",
    subtitle: "Real-Time Document Conversion Suite",
    category: "Full Stack",
    year: "2025",
    status: "Live on Render",
    summary:
      "Document conversion web app streaming live processing progress over WebSockets (Socket.io) with Node.js, Express, and MongoDB.",
    bullets: [
      "Eliminated blind polling by pushing deterministic job lifecycle events directly over Socket.io.",
      "Persisted upload metadata and conversion states in MongoDB with responsive drag-and-drop UX.",
    ],
    stack: ["React.js", "Socket.io", "Node.js", "Express.js", "MongoDB"],
    metrics: [
      { label: "Transport", value: "WebSockets" },
      { label: "Deploy", value: "Render" },
    ],
    image: "/images/project-2.webp",
    live: "https://pdf-converter-frontend-0kfh.onrender.com/",
  },
  {
    id: "rusteze",
    index: "05",
    title: "RUSTEZE",
    subtitle: "Authenticated MERN Web Platform",
    category: "Full Stack",
    year: "2024",
    status: "Live on Vercel",
    summary:
      "End-to-end full-stack platform implementing stateless JWT authentication, protected API routes, and responsive React interfaces.",
    bullets: [
      "Designed modular Express controllers and MongoDB schemas secured by JWT middleware.",
      "Deployed continuously on Vercel with clean route protection across client views.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    metrics: [
      { label: "Auth", value: "JWT" },
      { label: "Deploy", value: "Vercel" },
    ],
    image: "/images/project-4.webp",
    live: "https://rusteze-eta.vercel.app/",
  },
  {
    id: "statsmetric",
    index: "06",
    title: "Statsmetric",
    subtitle: "Live API Analytics Dashboard",
    category: "Full Stack",
    year: "2024",
    status: "Live on Netlify",
    summary:
      "Metrics dashboard fetching, normalizing, and visualizing live third-party API feeds through an Express proxy layer.",
    bullets: [
      "Isolated upstream API integration and payload transformation inside a clean Node/Express backend.",
      "Shipped a fast, scannable React interface live on Netlify.",
    ],
    stack: ["Express.js", "React.js", "Node.js", "REST APIs"],
    metrics: [
      { label: "Pattern", value: "API Proxy" },
      { label: "Deploy", value: "Netlify" },
    ],
    image: "/images/project-3.webp",
    live: "https://cheery-kheer-cfa7fb.netlify.app/",
  },
];

export const researchPaper = {
  title: "CyberSecurity Assessment of Microgrids using Real-Time Cyber-Physical Simulation",
  venue: "9th Student’s Conference on Engineering and Systems (SCES-2027)",
  status: "Submitted · 2026",
  platform: "OPAL-RT (HYPERSIM & EXataCPS)",
  summary:
    "Authored a conference paper evaluating cyber-physical vulnerabilities and resilience in modern microgrids using real-time hardware-in-the-loop co-simulation combining HYPERSIM power systems modeling and EXataCPS communication network emulation.",
  tags: ["OPAL-RT", "HYPERSIM", "EXataCPS", "Microgrid Security", "Co-Simulation"],
};

export const activities: ActivityEntry[] = [
  {
    role: "Core Implementation Member",
    org: "Robotics Society of PEC",
    period: "PEC Chandigarh",
    description:
      "Planned and executed technical events and hands-on robotics activities for the student community.",
    tag: "Robotics",
  },
  {
    role: "Go-Kart Manufacturing Team Member",
    org: "GKDC 2025",
    period: "2025",
    description:
      "Worked in a multidisciplinary engineering team on fabrication, assembly, and track testing of a competition go-kart.",
    tag: "Hardware",
  },
  {
    role: "Active Member",
    org: "IEEE & SME Club",
    period: "Ongoing",
    description:
      "Participating in engineering workshops, interdisciplinary technical initiatives, and community build sprints.",
    tag: "Community",
  },
];

export const achievements: AchievementEntry[] = [
  {
    rank: "PAPER",
    title: "CyberSecurity Assessment of Microgrids using Real-Time Cyber-Physical Simulation",
    venue: "Submitted 2026 · 9th SCES-2027 (OPAL-RT: HYPERSIM & EXataCPS)",
    year: "2026",
    highlight: true,
  },
  {
    rank: "1ST",
    title: "Robo Soccer Competition",
    venue: "College-level Robotics Championship",
    year: "PEC",
    highlight: true,
  },
  {
    rank: "5TH",
    title: "Line Follower Robotics Competition",
    venue: "IIT Kanpur",
    year: "National",
  },
  {
    rank: "TOP 10",
    title: "IEEE PRAJNA AI Hackathon",
    venue: "Out of 200+ competing teams",
    year: "Hackathon",
  },
  {
    rank: "SHORTLIST",
    title: "Hackfluence 2026 Mentorship Round",
    venue: "Selected for engineering mentorship cohort",
    year: "2026",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    items: ["C++ (C++20)", "C", "Python", "JavaScript", "TypeScript", "SQL"],
    relatedProject: "SearchX",
  },
  {
    id: "backend",
    label: "Backend & Systems",
    items: [
      "Node.js",
      "Express.js",
      "Flask",
      "REST APIs",
      "TCP Sockets",
      "Multithreading",
      "JWT",
      "Socket.io",
      "WebSockets",
      "Rate Limiting",
    ],
    relatedProject: "SearchX",
  },
  {
    id: "frontend",
    label: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS", "GSAP"],
    relatedProject: "CreatorStack",
  },
  {
    id: "databases",
    label: "Databases & Caching",
    items: ["PostgreSQL", "Redis (Memurai)", "MongoDB", "MongoDB Atlas"],
    relatedProject: "SearchX",
  },
  {
    id: "core-cs",
    label: "Core CS",
    items: [
      "Data Structures & Algorithms",
      "OOP",
      "Operating Systems",
      "Computer Networks",
      "DBMS",
      "System Design",
      "Information Retrieval",
    ],
    relatedProject: "InternMatch",
  },
  {
    id: "tools",
    label: "Tools & Engineering",
    items: ["Git", "GitHub", "CMake", "CTest", "Postman", "VS Code", "MATLAB"],
    relatedProject: "SearchX",
  },
];

export const educationEntries: EducationEntry[] = [
  {
    period: "2024 – 2028",
    institution: "Punjab Engineering College, Chandigarh",
    degree: "B.Tech in Electrical Engineering",
    location: "Chandigarh",
  },
  {
    period: "2023",
    institution: "Saraswati Senior Secondary School, Sikar",
    degree: "Senior Secondary (Class XII, CBSE)",
    score: "81.6%",
    location: "Sikar, Rajasthan",
  },
  {
    period: "2021",
    institution: "Saraswati English Medium School, Sikar",
    degree: "Secondary (Class X, CBSE)",
    score: "89.0%",
    location: "Sikar, Rajasthan",
  },
];
