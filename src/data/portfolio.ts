// ─────────────────────────────────────────────────────────────────────────────
// Portfolio content — edit this file to update every section of the site.
// ─────────────────────────────────────────────────────────────────────────────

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
  bio: "Freshly graduated software engineer specialized in web development, backend systems, and AI integration (RAG, LLMs). Strong focus on performance, problem solving, and code quality.",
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
      "ZigZag is a French-learning platform built for non-French-speaking children aged 6–9. At its core is an animated 3D robot companion that speaks, listens, and guides each child through lessons. It features real-time speech recognition and pronunciation scoring. The RAG pipeline (Whisper + Llama 3.3 + FAISS) grounds all model responses in official lesson content, eliminating hallucinations. The system is designed as scalable microservices, making it production-ready. Built as my final-year capstone project at Update It.",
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
    year: "2025",
    featured: true,
  },
  {
    title: "Budget Tracking App",
    summary:
      "Full-stack personal finance app with budgets, recurring transactions, and a rich analytics dashboard.",
    description:
      "A full-stack personal finance app featuring JWT authentication, income/expense CRUD, and a rich dashboard showing balance history, category breakdowns, and date filters. Supports monthly budgets with real-time progress per category, recurring transactions, and type-safe database access via Prisma ORM.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Prisma", "JWT"],
    githubUrl: "https://github.com/Omar-mallat/Budget_tracking",
    year: "2024",
  },
  {
    title: "Labes App",
    summary:
      "AI-powered medical transcription that cuts documentation time by ~60% with real-time voice-to-report.",
    description:
      "A medical transcription platform enabling real-time voice transcription and automatic structured report generation. Cut documentation time for healthcare professionals by approximately 60%. Integrates OpenAI Whisper for speech recognition, FastAPI for the AI processing layer, and MongoDB for flexible report storage.",
    stack: ["React", "FastAPI", "OpenAI Whisper", "MongoDB", "Node.js"],
    githubUrl: "https://github.com/Omar-mallat/HealthCareApp",
    year: "2024",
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
    role: "Software Engineer Intern — Final Year Project",
    period: "Oct 2024 – May 2025",
    description: [
      "Built ZigZag end-to-end: a full-stack AI French-learning platform for children.",
      "Designed and implemented a RAG pipeline (Whisper + Llama 3.3 + FAISS) grounded in official lesson content.",
      "Architected a scalable microservices system with Docker, real-time speech recognition, and pronunciation scoring.",
      "Delivered the full product — from FastAPI backends to animated 3D Next.js frontend.",
    ],
    tech: ["Next.js", "FastAPI", "Node.js", "Docker", "FAISS", "Llama 3.3"],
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
    tech: ["Python", "Angular", "FastAPI", "PostgreSQL", "Git/GitHub", "Debugging", "Unit Testing", "SwaggerUI"],
  },
  {
    company: "BOX2HOME",
    role: "Full-Stack Developer",
    period: "2023",
    description: [
      "Developed web application features for an e-commerce logistics platform.",
      "Implemented RESTful API endpoints and integrated frontend components.",
      "Contributed to database schema design and query optimization.",
    ],
    tech: ["React", "Node.js", "PostgreSQL", "REST APIs"],
  },
];

// ─── Achievements ────────────────────────────────────────────────────────────

export const achievements: Achievement[] = [
  {
    title: "Winner — National Student Entrepreneur Competition",
    description:
      "First place in a national-level entrepreneurship competition for innovative tech startup concepts.",
    icon: "trophy",
  },
  {
    title: "2nd Place — ENIGDEV 3.0",
    description:
      "Runner-up in ENIGDEV 3.0, a national software development and innovation competition.",
    icon: "award",
  },
  {
    title: "TCPC by ICPC — Rank 48 / 100",
    description:
      "Placed in the top half nationally in the Tunisian Collegiate Programming Contest organized by ICPC.",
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
