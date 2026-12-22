export type ProjectStatus = "Shipped" | "Systems" | "Team Build" | "AI + ML" | "Pre-launch";

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  dotColor: "emerald" | "blue" | "amber" | "purple" | "cyan";
  span: "full" | "half";
  themeBg: string;
  accentColor: string;
  wordmark: string;
  wordmarkSub: string;
  badgeText: string;
  image?: string;
  overview: string;
  keyMetric: {
    label: string;
    value: string;
    detail: string;
  };
  highlights: string[];
  stack: string[];
  link?: string;
  github?: string;
}

export interface ApproachItem {
  number: string;
  title: string;
  summary: string;
  proof: string;
}

export interface IdeDependency {
  name: string;
  version: string;
  note: string;
}

export interface IdeFile {
  id: string;
  name: string;
  language: string;
  lines: { text: string; kind?: "comment" | "key" | "code" | "dep"; depName?: string }[];
}

export interface JourneyEntry {
  version: string;
  year: string;
  category: "WORK" | "BUILD" | "SYSTEMS" | "MILESTONE" | "LIFE";
  title: string;
  description: string;
}

export interface RoadmapBucket {
  tag: string;
  subtitle: string;
  items: string[];
  accent: "emerald" | "blue" | "purple";
}

export const profile = {
  monogram: "HG",
  domainLabel: "HARSHITGUPTA.DEV",
  eyebrow: "FULL STACK · SYSTEMS & UI",
  name: "Harshit Gupta",
  tagline: "Engineering resilient systems & deterministic interfaces.",
  subline:
    "Full-stack builder optimizing distributed systems, deterministic UI behavior, and accessibility-compliant interfaces—all engineered for long-term scale.",
  email: "guptaharshit2501@gmail.com",
  github: "https://github.com/01harshitgupta",
  githubHandle: "01harshitgupta",
  linkedin: "https://www.linkedin.com/in/harshit-gupta-36aa11282/",
  resume: "/resume3.pdf",
  location: "India",
};

export const projects: PortfolioProject[] = [
  {
    id: "searchx",
    title: "searchX",
    subtitle: "Hybrid C++20 search engine & full-stack web console",
    status: "Systems",
    dotColor: "blue",
    span: "full",
    themeBg: "linear-gradient(135deg, #091326 0%, #0f1d3e 55%, #070b14 100%)",
    accentColor: "#4d7cff",
    wordmark: "searchX",
    wordmarkSub: "C++20 · INDEXER · NEXT.JS 15",
    badgeText: "Systems + Full Stack",
    image: "/images/project-5.webp",
    overview:
      "A high-performance search engine pairing a native C++20 indexing core with a modern Next.js 15 interface. Engineered to bridge low-level retrieval speed with a clean, query-first web experience backed by PostgreSQL and Redis caching.",
    keyMetric: {
      label: "Core Architecture",
      value: "C++20 + Next.js 15",
      detail: "Native CMake retrieval core bridged cleanly to an Express & Redis API layer.",
    },
    highlights: [
      "Inverted index & query processing written in modern C++20 and compiled via CMake for predictable latency.",
      "Node.js + Express orchestration layer with Redis hot-query caching and PostgreSQL persistence.",
      "Next.js 15 + TailwindCSS frontend engineered for responsive, zero-jank search feedback.",
      "Clean separation between indexing engine, API gateway, and presentation state.",
    ],
    stack: ["C++20", "CMake", "Node.js", "Express.js", "Next.js 15", "TailwindCSS", "PostgreSQL", "Redis"],
    github: "https://github.com/01harshitgupta/searchX",
  },
  {
    id: "creatorstack",
    title: "CreatorStack",
    subtitle: "Digital creator marketplace on React 19 & Firebase",
    status: "Pre-launch",
    dotColor: "amber",
    span: "half",
    themeBg: "linear-gradient(135deg, #101424 0%, #1d163b 100%)",
    accentColor: "#8b5cf6",
    wordmark: "CreatorStack",
    wordmarkSub: "MARKETPLACE · REACT 19",
    badgeText: "Full Stack · Marketplace",
    overview:
      "A modern marketplace enabling creators to publish, organize, and distribute digital products through a crisp TypeScript storefront powered by Firebase Auth, Firestore, and Storage.",
    keyMetric: {
      label: "Stack Focus",
      value: "React 19 + TS",
      detail: "Real-time Firestore state synced with role-scoped auth and asset storage.",
    },
    highlights: [
      "Strict TypeScript component architecture built on React 19 and Vite for instant HMR and lean bundles.",
      "Firebase Auth + Firestore rules enforcing clean creator vs. buyer access boundaries.",
      "Asset upload and delivery pipeline backed by Firebase Storage with optimistic UI feedback.",
    ],
    stack: ["React 19", "TypeScript", "Vite", "TailwindCSS", "Firebase Auth", "Firestore", "Firebase Storage"],
    github: "https://github.com/01harshitgupta/CreatorStack",
  },
  {
    id: "ai-internship-recommender",
    title: "AI Internship Recommender",
    subtitle: "ML-driven matching platform with FastAPI & TensorFlow",
    status: "AI + ML",
    dotColor: "purple",
    span: "half",
    themeBg: "linear-gradient(135deg, #0d1624 0%, #171530 100%)",
    accentColor: "#a78bfa",
    wordmark: "MatchAI",
    wordmarkSub: "TENSORFLOW · FASTAPI",
    badgeText: "Full Stack · Machine Learning",
    image: "/images/project-1.webp",
    overview:
      "An intelligent recommendation platform that ranks internship opportunities against candidate profiles using TensorFlow scoring models served behind a containerized FastAPI backend.",
    keyMetric: {
      label: "Deployment",
      value: "Dockerized ML",
      detail: "FastAPI inference service paired with PostgreSQL and a React discovery UI.",
    },
    highlights: [
      "TensorFlow recommendation pipeline scoring skill-fit and domain alignment programmatically.",
      "Typed FastAPI service exposing ranked matches and filter endpoints backed by PostgreSQL.",
      "Containerized with Docker for reproducible local dev and cloud deployment.",
    ],
    stack: ["Python", "TensorFlow", "React", "FastAPI", "PostgreSQL", "Docker"],
  },
  {
    id: "just-convert",
    title: "JUST-CONVERT",
    subtitle: "Real-time document conversion suite via Socket.io",
    status: "Shipped",
    dotColor: "emerald",
    span: "half",
    themeBg: "linear-gradient(135deg, #07191a 0%, #0d2630 100%)",
    accentColor: "#34d399",
    wordmark: "JUST·CONVERT",
    wordmarkSub: "REAL-TIME PDF PIPELINE",
    badgeText: "Full Stack · Live",
    image: "/images/project-2.webp",
    overview:
      "A live web utility for converting and managing PDFs/documents with real-time progress streaming over Socket.io so users see exact processing status without polling.",
    keyMetric: {
      label: "Transport",
      value: "Live WebSockets",
      detail: "Bi-directional Socket.io job events keep the UI deterministic throughout conversion.",
    },
    highlights: [
      "Event-driven conversion updates streamed over Socket.io instead of repetitive REST polling.",
      "Express + MongoDB backend handling upload metadata, job lifecycle, and cleanup.",
      "Deployed live on Render with responsive drag-and-drop workflow.",
    ],
    stack: ["React", "Socket.io", "Node.js", "Express.js", "MongoDB"],
    link: "https://pdf-converter-frontend-0kfh.onrender.com/",
  },
  {
    id: "rusteze",
    title: "RUSTEZE",
    subtitle: "Authenticated full-stack web platform shipped on Vercel",
    status: "Shipped",
    dotColor: "emerald",
    span: "half",
    themeBg: "linear-gradient(135deg, #1b1116 0%, #24182e 100%)",
    accentColor: "#60a5fa",
    wordmark: "RUSTEZE",
    wordmarkSub: "MERN · JWT AUTH",
    badgeText: "Full Stack · Live",
    image: "/images/project-4.webp",
    overview:
      "End-to-end MERN platform featuring JWT authentication, protected routes, responsive layouts, and clean RESTful service design deployed live on Vercel.",
    keyMetric: {
      label: "Auth Model",
      value: "Stateless JWT",
      detail: "Protected API endpoints and token-aware client state across routes.",
    },
    highlights: [
      "JWT-based session flow securing user actions and private resources.",
      "Express REST API with modular controller/route structure and MongoDB schemas.",
      "Fast production frontend deployed continuously via Vercel.",
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB", "JWT"],
    link: "https://rusteze-eta.vercel.app/",
  },
  {
    id: "statsmetric",
    title: "Statsmetric",
    subtitle: "Data aggregation dashboard consuming live APIs",
    status: "Shipped",
    dotColor: "cyan",
    span: "half",
    themeBg: "linear-gradient(135deg, #081526 0%, #0d2138 100%)",
    accentColor: "#38bdf8",
    wordmark: "Statsmetric",
    wordmarkSub: "LIVE API ANALYTICS",
    badgeText: "Full Stack · Live",
    image: "/images/project-3.webp",
    overview:
      "A focused metrics web app that fetches, normalizes, and visualizes live third-party API feeds behind an Express proxy layer.",
    keyMetric: {
      label: "Data Layer",
      value: "API Proxy",
      detail: "Server-side normalization shields the React UI from brittle upstream payloads.",
    },
    highlights: [
      "Express aggregation layer cleanly isolating external API keys and response transforms.",
      "Crisp, scannable dashboard UI built for quick comparison across devices.",
      "Shipped live on Netlify for instant browser access.",
    ],
    stack: ["Express", "React", "Node.js", "REST APIs"],
    link: "https://cheery-kheer-cfa7fb.netlify.app/",
  },
  {
    id: "chator-bot",
    title: "CHATOR-BOT",
    subtitle: "Real-time messaging app with JWT auth & Socket.io",
    status: "Team Build",
    dotColor: "amber",
    span: "half",
    themeBg: "linear-gradient(135deg, #101222 0%, #171e36 100%)",
    accentColor: "#818cf8",
    wordmark: "CHATOR·BOT",
    wordmarkSub: "SOCKET.IO MESSAGING",
    badgeText: "Full Stack · Realtime",
    image: "/images/project-3.webp",
    overview:
      "A real-time chat platform combining persistent MongoDB message history, JWT-verified rooms, and instant Socket.io message broadcasting.",
    keyMetric: {
      label: "Latency Path",
      value: "Socket.io Rooms",
      detail: "Persistent history paired with instant fan-out delivery across active clients.",
    },
    highlights: [
      "JWT authentication middleware verifying both HTTP requests and real-time socket handshakes.",
      "Persistent thread storage in MongoDB with instant optimistic UI rendering.",
      "Modular React + Express codebase designed for clean feature extension.",
    ],
    stack: ["Socket.io", "Express", "React", "Node.js", "MongoDB", "JWT"],
  },
];

export const stripItems = [
  { id: "searchx", title: "searchX", sub: "Hybrid C++20 search engine...", status: "SYSTEMS", dot: "blue" as const, tag: "searchX" },
  { id: "creatorstack", title: "CreatorStack", sub: "React 19 creator marketplace...", status: "PRE-LAUNCH", dot: "amber" as const, tag: "CS" },
  { id: "ai-internship-recommender", title: "MatchAI", sub: "ML internship recommender...", status: "AI + ML", dot: "purple" as const, tag: "AI" },
  { id: "just-convert", title: "JUST-CONVERT", sub: "Real-time PDF conversion...", status: "SHIPPED", dot: "emerald" as const, tag: "JC" },
  { id: "rusteze", title: "RUSTEZE", sub: "Full-stack JWT web app...", status: "SHIPPED", dot: "emerald" as const, tag: "RZ" },
  { id: "statsmetric", title: "Statsmetric", sub: "Live API metrics dashboard...", status: "SHIPPED", dot: "cyan" as const, tag: "SM" },
];

export const approachItems: ApproachItem[] = [
  {
    number: "01",
    title: "Design for failure first",
    summary:
      "Networks drop, APIs rate-limit, and payloads drift. Systems stay calm when retries, fallbacks, and strict boundaries are designed before the happy path.",
    proof: "JWT guards · API proxy isolation · deterministic error states",
  },
  {
    number: "02",
    title: "Deterministic UI behavior",
    summary:
      "Interfaces should never surprise the user with race conditions or layout jumps. State transitions are explicit, predictable, and accessible across every viewport.",
    proof: "TypeScript strict · keyboard nav · WCAG-first contrast",
  },
  {
    number: "03",
    title: "Understand one layer deeper",
    summary:
      "Knowing how C++20 memory layout, WebSocket handshakes, and browser compositing work under the hood makes high-level React and Node code dramatically better.",
    proof: "C++20 / CMake · Socket.io internals · GPU transforms",
  },
  {
    number: "04",
    title: "Ship, then refine",
    summary:
      "Working software in production teaches faster than a month of diagrams. Launch the tightest useful slice, inspect real behavior, and iterate cleanly.",
    proof: "Vercel · Netlify · Render live deploys",
  },
  {
    number: "05",
    title: "Speed is a feature",
    summary:
      "Caching hot queries in Redis, trimming bundle weight with Vite, and keeping animation math off the main thread compound into software that feels alive.",
    proof: "Redis cache · Vite bundling · GSAP compositing",
  },
  {
    number: "06",
    title: "Engineer for long-term scale",
    summary:
      "Readable folder boundaries, typed contracts, and modular services let future features plug in without rewriting the foundation every quarter.",
    proof: "Clean API seams · modular TS · Dockerized services",
  },
];

export const ideDependencies: Record<string, IdeDependency> = {
  typescript: {
    name: "typescript",
    version: "^5.5.0",
    note: "Strict mode everywhere — catch contract mismatches before runtime.",
  },
  react: {
    name: "react",
    version: "^19.0.0",
    note: "Primary UI engine — composable state, hooks, and deterministic rendering.",
  },
  nextjs: {
    name: "next.js",
    version: "^15.0.0",
    note: "App Router, server-aware data flows, powering searchX frontend.",
  },
  cpp20: {
    name: "c++20",
    version: "std=20",
    note: "Low-level systems work, inverted indexing, and performance-critical paths.",
  },
  nodejs: {
    name: "node.js",
    version: "^20.0.0",
    note: "Event-driven APIs, Express services, and WebSocket orchestration.",
  },
  postgresql: {
    name: "postgresql",
    version: "^16.0.0",
    note: "Relational backbone for structured queries and durable state.",
  },
  redis: {
    name: "redis",
    version: "^7.2.0",
    note: "Hot-path query caching and fast ephemeral coordination.",
  },
  mongodb: {
    name: "mongodb",
    version: "^7.0.0",
    note: "Flexible document storage for chat threads and utility workflows.",
  },
  socketio: {
    name: "socket.io",
    version: "^4.7.0",
    note: "Real-time bidirectional events for JUST-CONVERT & CHATOR-BOT.",
  },
  python: {
    name: "python",
    version: "^3.12.0",
    note: "ML pipelines, FastAPI backends, and rapid prototyping.",
  },
  tensorflow: {
    name: "tensorflow",
    version: "^2.16.0",
    note: "Recommendation scoring and machine learning workflows.",
  },
  docker: {
    name: "docker",
    version: "^26.0.0",
    note: "Reproducible containers across local dev and cloud runtimes.",
  },
  tailwindcss: {
    name: "tailwindcss",
    version: "^3.4.0",
    note: "Utility-first styling system for rapid, consistent UI craft.",
  },
  threejs: {
    name: "three.js",
    version: "^0.168.0",
    note: "Interactive WebGL scenes, lighting rigs, and 3D storytelling.",
  },
  gsap: {
    name: "gsap",
    version: "^3.12.0",
    note: "Scroll-choreographed timelines and crisp easing physics.",
  },
  firebase: {
    name: "firebase",
    version: "^10.12.0",
    note: "Auth, Firestore, and Storage powering CreatorStack.",
  },
};

export const ideFiles: IdeFile[] = [
  {
    id: "package",
    name: "package.json",
    language: "JSON",
    lines: [
      { text: "{" },
      { text: '  "name": "harshit-gupta",' },
      { text: '  "version": "2026.1.0",' },
      { text: '  "role": "Full Stack Developer · Systems & UI",' },
      { text: '  "location": "India",' },
      { text: '  "dependencies": {' },
      { text: '    "typescript": "^5.5.0",', kind: "dep", depName: "typescript" },
      { text: '    "react": "^19.0.0",', kind: "dep", depName: "react" },
      { text: '    "next.js": "^15.0.0",', kind: "dep", depName: "nextjs" },
      { text: '    "c++20": "std=20",', kind: "dep", depName: "cpp20" },
      { text: '    "node.js": "^20.0.0",', kind: "dep", depName: "nodejs" },
      { text: '    "postgresql": "^16.0.0",', kind: "dep", depName: "postgresql" },
      { text: '    "redis": "^7.2.0",', kind: "dep", depName: "redis" },
      { text: '    "mongodb": "^7.0.0",', kind: "dep", depName: "mongodb" },
      { text: '    "socket.io": "^4.7.0",', kind: "dep", depName: "socketio" },
      { text: '    "python": "^3.12.0",', kind: "dep", depName: "python" },
      { text: '    "tensorflow": "^2.16.0",', kind: "dep", depName: "tensorflow" },
      { text: '    "docker": "^26.0.0",', kind: "dep", depName: "docker" },
      { text: '    "tailwindcss": "^3.4.0",', kind: "dep", depName: "tailwindcss" },
      { text: '    "three.js": "^0.168.0",', kind: "dep", depName: "threejs" },
      { text: '    "gsap": "^3.12.0",', kind: "dep", depName: "gsap" },
      { text: '    "firebase": "^10.12.0"', kind: "dep", depName: "firebase" },
      { text: "  }," },
      { text: '  "scripts": {' },
      { text: '    "build": "design -> architect -> ship -> measure",' },
      { text: '    "focus": "distributed systems & deterministic UI"' },
      { text: "  }" },
      { text: "}" },
    ],
  },
  {
    id: "languages",
    name: "languages.ts",
    language: "TypeScript",
    lines: [
      { text: "// Core languages — ordered by daily mileage", kind: "comment" },
      { text: "export const languages = {" },
      { text: '  typescript: "strict mode, type-safe APIs & UI state",' },
      { text: '  javascript: "ES2024, async pipelines, browser internals",' },
      { text: '  cpp20:      "searchX indexing core, CMake, performance",' },
      { text: '  python:     "FastAPI services, TensorFlow ML pipelines",' },
      { text: '  sql:        "PostgreSQL schema design & query tuning",' },
      { text: "} as const;" },
    ],
  },
  {
    id: "backend",
    name: "backend.ts",
    language: "TypeScript",
    lines: [
      { text: "// API, real-time & storage stack", kind: "comment" },
      { text: "export const backend = {" },
      { text: '  runtime:   ["Node.js", "Express.js", "FastAPI"],' },
      { text: '  realtime:  ["Socket.io", "event-driven job updates"],' },
      { text: '  databases: ["PostgreSQL", "MongoDB", "Firestore"],' },
      { text: '  caching:   ["Redis hot-query layer"],' },
      { text: '  auth:      ["JWT stateless middleware", "Firebase Auth"],' },
      { text: "};" },
    ],
  },
  {
    id: "frontend",
    name: "frontend.tsx",
    language: "TypeScript JSX",
    lines: [
      { text: "// Crafting deterministic, high-FPS interfaces", kind: "comment" },
      { text: "export function InterfaceStack() {" },
      { text: "  return (" },
      { text: "    <Experience" },
      { text: '      frameworks={["React 19", "Next.js 15", "Vite"]}' },
      { text: '      styling={["TailwindCSS", "Design Systems", "A11y"]}' },
      { text: '      motion={["GSAP ScrollTrigger", "Lenis", "Three.js"]}' },
      { text: "      responsive" },
      { text: "      accessible" },
      { text: "    />" },
      { text: "  );" },
      { text: "}" },
    ],
  },
  {
    id: "systems",
    name: "systems.cpp",
    language: "C++20",
    lines: [
      { text: "// searchX — where low-level speed meets product craft", kind: "comment" },
      { text: "#include <string>" },
      { text: "#include <vector>" },
      { text: "" },
      { text: "struct SearchCore {" },
      { text: '  std::string standard = "C++20";' },
      { text: '  std::string build    = "CMake";' },
      { text: '  std::vector<std::string> layers = {"Indexer", "QueryEngine", "RedisCache"};' },
      { text: "};" },
    ],
  },
  {
    id: "infra",
    name: "infra.yaml",
    language: "YAML",
    lines: [
      { text: "# Shipping & developer tooling", kind: "comment" },
      { text: "containers:" },
      { text: "  - Docker" },
      { text: "  - CMake toolchains" },
      { text: "deployments:" },
      { text: "  - Vercel   # RUSTEZE & frontends" },
      { text: "  - Render   # JUST-CONVERT real-time pipeline" },
      { text: "  - Netlify  # Statsmetric dashboard" },
      { text: "design_tools:" },
      { text: "  - Figma" },
      { text: "  - Prototyping & Motion Design" },
    ],
  },
];

export const journeyEntries: JourneyEntry[] = [
  {
    version: "v 4.2.0",
    year: "2026",
    category: "SYSTEMS",
    title: "searchX — C++20 engine meets Next.js 15",
    description:
      "Built a hybrid search platform combining a native C++20/CMake indexing core with Express, Redis caching, PostgreSQL, and a modern Next.js 15 interface.",
  },
  {
    version: "v 4.1.0",
    year: "2026",
    category: "BUILD",
    title: "CreatorStack — digital creator marketplace",
    description:
      "Architected a TypeScript + React 19 marketplace backed by Firebase Auth, Firestore, and Storage with crisp, responsive creator storefronts.",
  },
  {
    version: "v 4.0.0",
    year: "2026",
    category: "MILESTONE",
    title: "Portfolio rebuilt as a living product",
    description:
      "Reimagined the personal site with liquid-glass navigation, scroll-choreographed reveals, an interactive workspace IDE, and WebGL motion.",
  },
  {
    version: "v 3.5.0",
    year: "2025",
    category: "BUILD",
    title: "AI-Based Internship Recommendation System",
    description:
      "Shipped a Dockerized FastAPI + TensorFlow recommendation engine paired with PostgreSQL and a React discovery UI.",
  },
  {
    version: "v 3.2.0",
    year: "2025",
    category: "WORK",
    title: "JUST-CONVERT — live real-time PDF utility",
    description:
      "Launched a full-stack document converter streaming real-time job progress over Socket.io, backed by Node, Express, and MongoDB.",
  },
  {
    version: "v 2.8.0",
    year: "2024",
    category: "WORK",
    title: "RUSTEZE & Statsmetric shipped to production",
    description:
      "Deployed authenticated MERN apps and live API analytics dashboards across Vercel and Netlify, sharpening end-to-end delivery.",
  },
  {
    version: "v 2.1.0",
    year: "2024",
    category: "BUILD",
    title: "CHATOR-BOT — WebSocket messaging foundation",
    description:
      "Built real-time chat rooms with JWT handshakes, persistent MongoDB threads, and instant Socket.io broadcasting.",
  },
  {
    version: "v 1.0.0",
    year: "2023",
    category: "LIFE",
    title: "Initial public release — building in full stack",
    description:
      "Started shipping web apps, exploring systems fundamentals, and obsessing over how crisp UI meets resilient backend engineering.",
  },
];

export const roadmapBuckets: RoadmapBucket[] = [
  {
    tag: "NOW",
    subtitle: "Currently shipping & sharpening",
    accent: "emerald",
    items: [
      "Benchmarking & scaling searchX retrieval core",
      "Polishing CreatorStack toward public launch",
      "Deepening distributed systems & observability",
    ],
  },
  {
    tag: "NEXT",
    subtitle: "On the immediate horizon",
    accent: "blue",
    items: [
      "Open-sourcing reusable UI & systems primitives",
      "Shipping AI-assisted developer workflow tools",
      "Full-time / high-impact software engineering roles",
    ],
  },
  {
    tag: "SOMEDAY",
    subtitle: "Ambitious bets worth building together",
    accent: "purple",
    items: [
      "Designing ultra-fast developer-first platforms",
      "Speaking & writing deep technical case studies",
      "Leading architecture on products used by millions",
    ],
  },
];
