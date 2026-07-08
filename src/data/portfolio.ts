export const personalInfo = {
  name: "Dhwanit Prajapati",
  firstName: "Dhwanit",
  lastName: "Prajapati",
  title: "AI Engineer | Full Stack Software Engineer",
  tagline:
    "Building production-grade AI systems and modern full-stack applications.",
  email: "dhwanit006@gmail.com",
  location: "Ahmedabad, India",
  resumeUrl: "#",
  github: "https://github.com/dhwanitverse",
  linkedin: "https://www.linkedin.com/in/dhwanit-prajapati-a0307b30a/",
  twitter: "https://x.com/dhwanit006",
  instagram: "https://www.instagram.com/dhwanit.hub/",
  whatsapp: "https://wa.me/919081785154",
};

export const socialLinks = [
  { name: "GitHub", href: "https://github.com/dhwanitverse", icon: "github" as const },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/dhwanit-prajapati-a0307b30a/", icon: "linkedin" as const },
  { name: "X (Twitter)", href: "https://x.com/dhwanit006", icon: "twitter" as const },
  { name: "Instagram", href: "https://www.instagram.com/dhwanit.hub/", icon: "instagram" as const },
  { name: "Email", href: "mailto:dhwanit006@gmail.com", icon: "mail" as const },
];

export const footerMarquee = {
  line1: "Thanks for visiting my portfolio!",
  line2: [
    "Crafted with 💛 by Dhwanit Prajapati",
    "Code & Crafted with 💛 by Dhwanit Prajapati",
  ],
};

export const footerSocials = [
  { name: "GitHub", href: "https://github.com/dhwanitverse", icon: "github" as const },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/dhwanit-prajapati-a0307b30a/", icon: "linkedin" as const },
  { name: "X (Twitter)", href: "https://x.com/dhwanit006", icon: "twitter" as const },
  { name: "Instagram", href: "https://www.instagram.com/dhwanit.hub/", icon: "instagram" as const },
  { name: "WhatsApp", href: personalInfo.whatsapp, icon: "whatsapp" as const },
];

export const techStackCategories = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Java", "Kotlin", "HTML", "CSS", "SQL"],
  },
  {
    label: "Frontend",
    items: ["React.js", "Next.js", "React Native", "Tailwind CSS"],
  },
  {
    label: "Backend",
    items: ["FastAPI", "Node.js", "Express.js", "REST APIs", "Webhooks", "SQLAlchemy"],
  },
  {
    label: "Database & Cache",
    items: ["MongoDB", "PostgreSQL", "Redis", "Qdrant"],
  },
  {
    label: "AI & Automation",
    items: [
      "AI Chatbots",
      "Prompt Engineering",
      "OpenAI API",
      "Gemini API",
      "OpenAI",
      "Gemini",
      "Claude",
      "LangChain",
      "RAG",
      "AI Agents",
      "Workflow Automation",
      "Zoho Flow",
      "Zoho Client Scripts",
      "Bubble.io",
    ],
  },
  {
    label: "Tools & Platforms",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "Android Studio",
      "VS Code",
      "Render",
      "Arduino IDE",
      "Docker",
      "Google Cloud",
      "Vercel",
    ],
  },
] as const;

export const techMarquee = techStackCategories.flatMap((category) => category.items);

export const rotatingWords = [
  "AI agents",
  "automation",
  "RAG systems",
  "performance",
];

export const heroIntro =
  "Hey, I'm Dhwanit Prajapati, an AI Engineer and Full Stack Developer. I build production-grade generative AI systems, multi-agent workflows, RAG pipelines, and modern web applications using React, Next.js, FastAPI, Node.js, and PostgreSQL.";

export const terminalLines = [
  { type: "system", text: "Last login: Tue Jul  7 10:00:00 on console" },
  { type: "prompt", text: "$ whoami" },
  { type: "output", text: "dhwanit-prajapati" },
  { type: "prompt", text: "$ cat role.txt" },
  { type: "output", text: "AI Engineer | Full Stack Software Engineer" },
  { type: "prompt", text: "$ ls projects/" },
  { type: "output", text: "friday-ai  stocksathi  neuralwire  inferno" },
  { type: "prompt", text: "$ echo $STATUS" },
  { type: "output", text: "Building production-grade AI systems and apps..." },
];

export const projects = [
  {
    id: 1,
    title: "Friday AI",
    category: "AI Assistant",
    description:
      "AI voice assistant with memory, agents, voice, research, and automation.",
    tech: ["Flutter", "FastAPI", "PostgreSQL", "RAG"],
    url: "friday-ai.dev",
    liveUrl: "https://friday-ai.dev",
    color: "#8b5cf6",
    featured: true,
  },
  {
    id: 2,
    title: "StockSathi",
    category: "SaaS Platform",
    description:
      "Retail intelligence platform with leakage detection and AI copilot.",
    tech: ["React", "Node.js", "MongoDB", "AI Copilot"],
    url: "stocksathi.app",
    liveUrl: "https://stocksathi.app",
    color: "#06b6d4",
  },
  {
    id: 3,
    title: "NeuralWire",
    category: "Tech Blog",
    description:
      "AI tech blog platform with CRUD, auth, and modern UI.",
    tech: ["Next.js", "Express.js", "MongoDB", "Auth"],
    url: "neuralwire.dev",
    liveUrl: "https://neuralwire.dev",
    color: "#f59e0b",
  },
  {
    id: 4,
    title: "Inferno",
    category: "MERN App",
    description:
      "MERN gaming website for PS5 game data.",
    tech: ["React", "Node.js", "MongoDB", "Express.js"],
    url: "infernocore.netlify.app",
    liveUrl: "https://infernocore.netlify.app",
    color: "#ef4444",
  },
];

export const experience = [
  {
    id: 1,
    company: "Tectironix",
    roleLines: ["MERN & AI", "AUTOMATION", "INTERN"],
    title: "AI Engineer Intern",
    duration: "2025 – Present",
    responsibilities: [
      "Developed AI-powered applications by integrating large language models into production features.",
      "Built full-stack web applications using MERN and PostgreSQL-based stacks.",
      "Designed and shipped REST APIs connecting frontend clients to AI services.",
      "Applied prompt engineering and AI automation to streamline multi-step workflows and improve reliability.",
      "Collaborated in Agile teams using Git to ship iteratively and maintain code quality.",
    ],
    techStack: [
      "FastAPI",
      "React",
      "Node.js",
      "MERN",
      "PostgreSQL",
      "Python",
      "LLMs",
      "AI Automation",
      "Prompt Engineering",
      "Docker",
      "Git",
      "OpenAI APIs",
    ],
    variant: "violet" as const,
  },
  {
    id: 2,
    company: "Scaler — Young Innovators Program",
    roleLines: ["PROMPT", "ENGINEERING", "INTERN"],
    title: "AI Engineer Intern — Prompt Engineering",
    duration: "Jun 2024 – Jul 2024",
    responsibilities: [
      "Selected for the Scaler Young Innovator Internship Challenge (YIIC), Edition 4.",
      "Engineered advanced prompts for LLMs to produce reliable and context-aware outputs.",
      "Collaborated in a cross-functional Agile team under industry mentor guidance.",
      "Improved delivery speed and output quality through iterative prompt evaluation.",
    ],
    techStack: [
      "Prompt Engineering",
      "OpenAI",
      "Claude",
      "Gemini",
      "Cursor",
      "LLMs",
      "AI Automation",
    ],
    variant: "cyan" as const,
  },
];

export const sectionNav = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "connect", label: "Contact" },
];

export const mobileNav = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "connect", label: "Contact" },
];
