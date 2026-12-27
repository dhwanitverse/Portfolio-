export const personalInfo = {
  name: "Dhwanit Prajapati",
  firstName: "Dhwanit",
  lastName: "Prajapati",
  title:
    "Computer Science Engineering Student | Full Stack Developer | AI Engineering Enthusiast | Content Creator",
  tagline:
    "B.Tech CSE (Data Science) · SAL College of Engineering, Ahmedabad · 2025–2027 (Pursuing)",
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
    items: ["C", "C++", "Java", "JavaScript", "TypeScript", "Python"],
  },
  {
    label: "Frontend & Mobile",
    items: [
      "React.js",
      "Next.js",
      "React Native",
      "Flutter",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    label: "Backend & APIs",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MongoDB", "Supabase", "Firebase"],
  },
  {
    label: "AI & Automation",
    items: [
      "AI",
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
      "LLMs",
      "LangChain",
      "RAG",
      "AI Automation",
      "Zoho CRM",
      "Zoho Flow",
      "Zoho Chatbot",
      "Deluge",
    ],
  },
  {
    label: "Tools",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Linux",
      "Postman",
      "Figma",
      "Cursor",
      "Claude",
      "Jupyter Notebook",
    ],
  },
] as const;

export const techMarquee = techStackCategories.flatMap((category) => category.items);

export const rotatingWords = [
  "full-stack apps",
  "mobile apps",
  "AI systems",
  "automation",
];

export const heroIntro =
  "Hey, I'm Dhwanit Prajapati — a CSE (Data Science) student at SAL College of Engineering, Ahmedabad (B.Tech 2025–2027, currently pursuing). I build full-stack web and mobile applications, AI-powered systems, and digital content. Currently working with React, Next.js, Flutter, FastAPI, and Generative AI.";

export const terminalLines = [
  { type: "system", text: "Last login: Sat Aug  2 10:00:00 on console" },
  { type: "prompt", text: "$ whoami" },
  { type: "output", text: "dhwanit-prajapati" },
  { type: "prompt", text: "$ cat role.txt" },
  { type: "output", text: "Full Stack Developer | AI Enthusiast | Content Creator" },
  { type: "prompt", text: "$ ls projects/" },
  { type: "output", text: "bhumi  venuza  huddle  storepilot  durga  foundit" },
  { type: "prompt", text: "$ echo $ACHIEVEMENT" },
  { type: "output", text: "Top 10 Finalist @ TetraTHON 2026 🏆" },
];

// ─── Projects (reference data — UI renders from Projects.tsx) ─────────────────
export const projects = [
  {
    id: 1,
    title: "Bhumi",
    category: "AgriTech Application",
    description:
      "Farmer-focused app that helps farmers manage their crops and identify crop damage through a crop detection system. Built for TetraTHON 2026 — reached the Top 10 finalists.",
    tech: ["Flutter", "Python", "Supabase"],
    url: "",
    liveUrl: "",
    color: "#10b981",
    featured: true,
  },
  {
    id: 2,
    title: "VENUZA",
    category: "Full-Stack Event Booking Platform",
    description:
      "A modern event discovery and digital ticketing platform that allows users to discover concerts, conferences, sports and entertainment events, check ticket availability, and book digital passes through an intuitive interface.",
    tech: ["React", "Vite", "REST API", "MongoDB"],
    url: "",
    liveUrl: "https://event-booking-hazel.vercel.app/",
    color: "#ef4444",
  },
  {
    id: 6,
    title: "Huddle",
    category: "Full-Stack Social Community Platform",
    description:
      "Modern community platform where ideas meet people. Share thoughts, photos, videos, and multi-page PDF slides, discover topics, bookmark posts, customize profiles, and connect through direct messaging with Google Sign-In and JWT authentication.",
    tech: ["React", "Vite", "Material UI", "REST API", "JWT Auth"],
    url: "",
    liveUrl: "https://huddle-social-seven.vercel.app/",
    color: "#3b82f6",
  },
  {
    id: 3,
    title: "StorePilot",
    category: "Grocery Store Management System",
    description:
      "Business and inventory management app for grocery shopkeepers. Features inventory management, monthly sales analytics, expiry tracking, invoice generation, customer Khata management, and a Store Copilot assistant.",
    tech: ["MongoDB"],
    url: "",
    liveUrl: "",
    color: "#f59e0b",
  },
  {
    id: 4,
    title: "DURGA",
    category: "Women Safety Application",
    description:
      "Flutter mobile app for a women-safety and emergency-assistance solution, built for Smart India Hackathon (SIH).",
    tech: ["Flutter"],
    url: "",
    liveUrl: "",
    color: "#a855f7",
  },
  {
    id: 5,
    title: "FoundIt",
    category: "AI Lost & Found Platform",
    description:
      "Responsive frontend for a lost-and-found platform that helps students recover lost belongings on campus using an AI-based matching approach.",
    tech: ["React", "TypeScript", "Tailwind CSS", "REST API"],
    url: "",
    liveUrl: "",
    color: "#06b6d4",
  },
  // ── Archived projects — not shown in UI ───────────────────────────────────
  // { id: 10, title: "Friday AI", category: "Personal AI OS", tech: ["Next.js 15","FastAPI","Python","PostgreSQL","Qdrant","Redis"], url: "", liveUrl: "", color: "#8b5cf6", featured: true },
  // { id: 11, title: "NeuralWire", category: "Tech Intelligence Platform", tech: ["Next.js","Express.js","MongoDB","Google OAuth"], url: "", liveUrl: "", color: "#f59e0b" },
  // { id: 12, title: "Movies Website", category: "Netflix Clone", tech: ["React","Tailwind CSS","TMDB API"], url: "", liveUrl: "", color: "#ef4444" },
];

export const experience = [
  {
    id: 1,
    company: "Tectrionix",
    roleLines: ["MERN & AI", "AUTOMATION", "INTERN"],
    title: "MERN & AI Automation Intern",
    duration: "14 Mar 2026 – 7 Jul 2026",
    responsibilities: [
      "Hands-on exposure to Zoho CRM, Zoho Flow, and Zoho Chatbot, learning how business processes become automation solutions.",
      "Worked with Deluge scripting and Client Scripts on Zoho customization tasks.",
      "Contributed to website and application development tasks.",
    ],
    techStack: [
      "Zoho CRM",
      "Zoho Flow",
      "Zoho Chatbot",
      "Deluge",
      "Client Scripts",
      "Git",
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
  {
    id: 3,
    company: "TetraTHON 2026",
    roleLines: ["TOP 10", "FINALIST"],
    title: "Top 10 Finalist — TetraTHON 2026",
    duration: "31 Jul – 2 Aug 2026",
    responsibilities: [
      "36-Hour Indo-French AI Innovation Sprint hosted by Navrachana University, Vadodara in partnership with ISEN Méditerranée, France.",
      "Built Bhumi — a farmer-focused AgriTech app for crop management and crop damage detection.",
      "Reached the Top 10 among all competing teams.",
      "Hold a participation certificate for this event.",
    ],
    techStack: [
      "Flutter",
      "Python",
      "Supabase",
      "AgriTech",
    ],
    variant: "violet" as const,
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
