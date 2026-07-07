"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type MinimalProject = {
  id: string;
  title: string;
  url: string;
  href: string;
  icon: string;
  iconGradient: string;
  iconGlow: string;
};

const projects: MinimalProject[] = [
  {
    id: "friday-ai",
    title: "Friday AI",
    url: "friday-ai.dev",
    href: "https://friday-ai.dev",
    icon: "F",
    iconGradient: "linear-gradient(145deg, rgba(139,92,246,0.92), rgba(59,130,246,0.92))",
    iconGlow: "0 10px 22px rgba(6,10,20,0.45), 0 0 22px rgba(129,140,248,0.35)",
  },
  {
    id: "stocksathi",
    title: "StockSathi",
    url: "stocksathi.app",
    href: "https://stocksathi.app",
    icon: "S",
    iconGradient: "linear-gradient(145deg, rgba(34,211,238,0.92), rgba(59,130,246,0.9))",
    iconGlow: "0 10px 22px rgba(6,10,20,0.45), 0 0 20px rgba(34,211,238,0.32)",
  },
  {
    id: "neuralwire",
    title: "NeuralWire",
    url: "neuralwire.dev",
    href: "https://neuralwire.dev",
    icon: "N",
    iconGradient: "linear-gradient(145deg, rgba(56,189,248,0.92), rgba(99,102,241,0.9))",
    iconGlow: "0 10px 22px rgba(6,10,20,0.45), 0 0 20px rgba(96,165,250,0.3)",
  },
  {
    id: "inferno",
    title: "Inferno",
    url: "infernocore.netlify.app",
    href: "https://infernocore.netlify.app",
    icon: "I",
    iconGradient: "linear-gradient(145deg, rgba(232,121,249,0.88), rgba(59,130,246,0.9))",
    iconGlow: "0 10px 22px rgba(6,10,20,0.45), 0 0 20px rgba(196,181,253,0.32)",
  },
];

function ProjectCard({ project, index }: { project: MinimalProject; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className="group/project relative"
    >
      <div
        className="pointer-events-none absolute bottom-[-10px] right-[-10px] -z-10 h-[84%] w-[94%] rounded-[24px] border border-indigo-300/35 bg-indigo-300/65 opacity-0 transition-all duration-[280ms] ease-out group-hover/project:translate-x-0.5 group-hover/project:translate-y-0.5 group-hover/project:opacity-100"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-[-18px] right-[-18px] -z-20 h-[76%] w-[89%] rounded-[24px] border border-cyan-300/35 bg-cyan-300/60 opacity-0 transition-all duration-[280ms] ease-out group-hover/project:translate-x-1 group-hover/project:translate-y-1 group-hover/project:opacity-100"
        aria-hidden
      />

      <Link
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group/card relative block cursor-pointer rounded-[24px] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/55 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080d17]"
      >
        <div
          className="pointer-events-none absolute -inset-px rounded-[25px] opacity-0 blur-[2px] transition-opacity duration-[280ms] ease-out group-hover/card:opacity-100 group-focus-visible/card:opacity-100"
          style={{
            background:
              "linear-gradient(135deg, rgba(129,140,248,0.34), rgba(34,211,238,0.3), rgba(59,130,246,0.34))",
          }}
        />
        <div className="pointer-events-none absolute inset-[2px] rounded-[22px] opacity-0 transition-opacity duration-[280ms] ease-out group-hover/card:opacity-100 group-focus-visible/card:opacity-100 bg-gradient-to-br from-violet-100/50 via-cyan-100/40 to-blue-100/45" />

        <div
          className="relative flex h-[128px] items-center gap-6 overflow-hidden rounded-[24px] border border-white/70 bg-white px-8 py-7 transition-all duration-[280ms] ease-out will-change-transform group-hover/card:-translate-y-0.5 group-focus-visible/card:-translate-y-0.5"
          style={{
            boxShadow: "0 14px 0 rgba(0,0,0,0.2), 0 16px 28px rgba(10,16,30,0.2)",
          }}
        >
          <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-[0.06]" aria-hidden />
          <div
            className="pointer-events-none absolute inset-0 rounded-[24px] opacity-0 transition-opacity duration-[280ms] ease-out group-hover/card:opacity-100 group-focus-visible/card:opacity-100"
            style={{
              boxShadow:
                "0 22px 40px rgba(2,8,20,0.26), 0 0 0 1px rgba(99,102,241,0.24), 0 0 28px rgba(34,211,238,0.24)",
            }}
          />

          <div
            className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-[18px] border border-slate-200 text-[1.35rem] font-bold text-white transition-all duration-[280ms] ease-out group-hover/card:scale-[1.025] group-focus-visible/card:scale-[1.025]"
            style={{ background: project.iconGradient, boxShadow: project.iconGlow }}
            aria-hidden
          >
            {project.icon}
          </div>

          <div className="relative z-10 min-w-0 flex-1">
            <h3 className="truncate text-[1.05rem] font-semibold text-slate-900 transition-colors duration-[280ms] ease-out group-hover/card:text-black group-focus-visible/card:text-black">
              {project.title}
            </h3>
            <p className="mt-1 truncate font-mono text-xs text-cyan-700 transition-colors duration-[280ms] ease-out group-hover/card:text-cyan-500 group-focus-visible/card:text-cyan-500">
              {project.url}
            </p>
          </div>

          <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition-all duration-[280ms] ease-out group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 group-hover/card:text-slate-700 group-focus-visible/card:translate-x-0.5 group-focus-visible/card:-translate-y-0.5 group-focus-visible/card:text-slate-700" />
        </div>
      </Link>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden border-t border-[var(--border)] py-[140px]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "linear-gradient(180deg, #05070c 0%, #060a12 52%, #05070c 100%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 opacity-28 [background-size:18px_18px] [background-image:radial-gradient(circle,_rgba(148,163,184,0.22)_1px,_transparent_1px)]" />
      <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-violet-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.42 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-[clamp(2.8rem,8vw,5.2rem)] font-bold tracking-tight text-white">Projects</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.42, delay: 0.06 }}
          className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
