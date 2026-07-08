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
      "OpenAI",
      "Gemini",
      "Claude",
      "LangChain",
      "RAG",
      "AI Agents",
      "Workflow Automation",
    ],
  },
  {
    label: "Low-Code / No-Code",
    items: [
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
    category: "Personal AI OS",
    description:
      "Architected a production-oriented AI operating system with a multi-agent system, RAG pipelines, vector memory, and real-time UX via SSE and WebSockets.",
    tech: ["Next.js 15", "FastAPI", "Python", "PostgreSQL", "Qdrant", "Redis"],
    url: "",
    liveUrl: "",
    color: "#8b5cf6",
    featured: true,
  },
  {
    id: 2,
    title: "FoundIt",
    category: "Lost & Found Platform",
    description:
      "Built an AI-powered platform matching item reports with recovered items in real time using a responsive frontend and a custom matching algorithm.",
    tech: ["React", "TypeScript", "Tailwind CSS", "REST API"],
    url: "",
    liveUrl: "",
    color: "#06b6d4",
  },
  {
    id: 3,
    title: "StorePilot",
    category: "Retail Management System",
    description:
      "Built an AI-powered retail management system covering POS, billing, inventory tracking, invoicing, and reporting for end-to-end store operations.",
    tech: ["AI", "POS", "Inventory", "Billing"],
    url: "",
    liveUrl: "",
    color: "#10b981",
  },
  {
    id: 4,
    title: "NeuralWire",
    category: "Tech Intelligence Platform",
    description:
      "Built a premium AI and technology intelligence platform with an AI-inspired storytelling UI, authentication, and an advanced curated dashboard.",
    tech: ["Next.js", "Express.js", "MongoDB", "Google OAuth"],
    url: "",
    liveUrl: "",
    color: "#f59e0b",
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
