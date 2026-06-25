export type NavItem = {
  label: string;
  href: string;
};

export type Project = {
  title: string;
  summary: string;
  description: string;
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  year: string;
};

export type SkillGroup = {
  category: string;
  skills: string[];
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  description: string[];
  tech?: string[];
};

export type Achievement = {
  title: string;
  description: string;
  icon: "trophy" | "award" | "star";
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "mail";
};

// ─── Personal ────────────────────────────────────────────────────────────────

export const personal = {
  name: "Omar Mallat",
  title: "Full-Stack Software Engineer",
  tagline: "I build web apps and AI-powered systems end to end.",
  bio: "Freshly graduated full-stack software engineer specialized in web development and backend systems. Hands-on experience with React/Next.js, Node.js, FastAPI and AI integration (RAG, LLM), with a strong focus on performance, problem solving and code quality.",
  location: "Tunis, Tunisia",
  email: "omarmallat222@gmail.com",
  phone: "+216 26 509 111",
  cvUrl: "/cv.pdf",
  github: "https://github.com/Omar-mallat",
  linkedin: "https://www.linkedin.com/in/omar-mallat-8157951a6/",
};

// ─── Navigation ──────────────────────────────────────────────────────────────

export const nav: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

// ─── Projects ────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    title: "ZigZag",
    summary:
      "French-learning platform for children powered by an animated AI robot that speaks, listens, and guides.",
    description:
      "ZigZag is a French-learning platform for non-French-speaking children (ages 6–9), built around an animated 3D robot companion that speaks, listens and guides each child. It features real-time speech recognition with pronunciation scoring, and a RAG architecture (Whisper + Llama 3.3 + FAISS) grounding every response in the official lessons to eliminate hallucinations. It runs on a scalable microservices architecture delivering a personalized learning path and supporting load growth. The company's first venture into EdTech, built as my final-year project at Update It.",
    stack: [
      "Next.js",
      "Node.js",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "Whisper",
      "Llama 3.3",
      "FAISS",
    ],
    year: "2026",
    featured: true,
  },
  {
    title: "Budget Tracking Application",
    summary:
      "Full-stack personal finance app with budgets, recurring transactions, and a rich analytics dashboard.",
    description:
      "A full-stack personal finance application with JWT authentication, income/expense CRUD, and a dashboard showing balance, history, and filters by category and date. Supports monthly budgets with real-time progress tracking per category and recurring transactions. The backend is built as modular authenticated REST endpoints, with type-safe database access via Prisma ORM.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Prisma", "JWT"],
    githubUrl: "https://github.com/Omar-mallat/Budget_tracking",
    year: "2026",
  },
  {
    title: "Labes App",
    summary:
      "AI-powered medical transcription that cuts documentation time by ~60% with real-time voice-to-report.",
    description:
      "An AI-powered medical transcription platform enabling real-time voice transcription and automatic report generation, cutting documentation time by approximately 60%, with an interface optimized for consultations. Integrates OpenAI Whisper for speech recognition, FastAPI for the AI processing layer, and MongoDB for flexible report storage.",
    stack: ["React", "FastAPI", "OpenAI Whisper", "MongoDB", "Node.js"],
    githubUrl: "https://github.com/Omar-mallat/HealthCareApp",
    year: "2025",
  },
];

// ─── Skills ──────────────────────────────────────────────────────────────────

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Python", "C/C++", "JavaScript", "TypeScript", "OOP"],
  },
  {
    category: "Frontend",
    skills: ["React", "Next.js", "Angular", "TailwindCSS", "HTML/CSS"],
  },
  {
    category: "Backend & DB",
    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "JWT",
      "PostgreSQL",
      "Prisma",
      "MongoDB",
    ],
  },
  {
    category: "AI / ML",
    skills: ["RAG", "LLMs", "Whisper", "FAISS"],
  },
  {
    category: "DevOps & Tools",
    skills: ["Docker", "Git/GitHub", "Postman", "Swagger", "Unit Testing"],
  },
  {
    category: "AI Dev Tools",
    skills: ["Claude Code", "Cursor", "GitHub Copilot"],
  },
];

// ─── Experience ──────────────────────────────────────────────────────────────

export const experience: ExperienceItem[] = [
  {
    company: "Update It",
    role: "Software Engineering Intern (Final-Year Project) — Full-Stack & AI",
    period: "Feb. 2026 – June 2026",
    description: [
      "Designed and developed ZigZag, a French-learning platform for non-French-speaking children (ages 6–9) built around an animated 3D robot companion that speaks, listens and guides each child; the company's first venture into EdTech.",
      "Implemented real-time speech recognition with pronunciation scoring and a RAG architecture (Whisper + Llama 3.3 + FAISS) grounding every response in the official lessons to eliminate hallucinations.",
      "Designed a scalable microservices architecture delivering a personalized learning path and supporting load growth.",
    ],
    tech: [
      "Next.js",
      "Node.js",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "Whisper",
      "Llama 3.3",
      "FAISS",
    ],
  },
  {
    company: "Coding Betounsi",
    role: "Software Engineering Intern",
    period: "Jul. 2025 – Sep. 2025",
    description: [
      "Debugged and reverse-engineered a payroll management system (calculation errors and data inconsistencies identified and fixed).",
      "Improved the Angular interface (in-browser payslip display) and optimized the employee creation form with a single-step contract creation.",
      "Developed backend unit tests to make payroll calculations more reliable and prevent regressions.",
    ],
    tech: [
      "Python",
      "Angular",
      "FastAPI",
      "PostgreSQL",
      "Git/GitHub",
      "Debugging",
      "Unit Testing",
      "SwaggerUI",
    ],
  },
  {
    company: "BOX2HOME",
    role: "Software Engineering Intern",
    period: "Jul. 2024 – Sep. 2024",
    description: [
      "Built a MERN dashboard enabling the IT manager to track and analyze developer productivity through their GitHub contributions.",
    ],
    tech: ["React", "MongoDB", "Node.js", "Express.js", "Postman", "RESTful API"],
  },
];

// ─── Achievements ────────────────────────────────────────────────────────────

export const achievements: Achievement[] = [
  {
    title: "Winner — National Student Entrepreneur Competition",
    description: "First place at the National Student Entrepreneur Competition, University of Gabès.",
    icon: "trophy",
  },
  {
    title: "2nd Place — ENIGDEV 3.0",
    description: "Runner-up at ENIGDEV 3.0, a problem-solving competition.",
    icon: "award",
  },
  {
    title: "TCPC by ICPC — Rank 48 / 100",
    description:
      "Participated in the TCPC by ICPC national competitive programming contest, ranking 48/100 (March 2026).",
    icon: "star",
  },
];

// ─── Social links ─────────────────────────────────────────────────────────────

export const social: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/Omar-mallat",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/omar-mallat-8157951a6/",
    icon: "linkedin",
  },
  {
    label: "Email",
    href: "mailto:omarmallat222@gmail.com",
    icon: "mail",
  },
];