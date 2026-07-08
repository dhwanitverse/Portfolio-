"use client";

import React, { MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import Image from "next/image";

type MinimalProject = {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  logo: string;
};

const projects: MinimalProject[] = [
  {
    id: "friday-ai",
    title: "Friday AI",
    subtitle: "Personal AI Operating System",
    href: "#",
    logo: "/logos/friday_ai.png",
  },
  {
    id: "foundit",
    title: "FoundIt",
    subtitle: "AI Lost & Found Matching Platform",
    href: "#",
    logo: "/logos/foundit.png",
  },
  {
    id: "storepilot",
    title: "StorePilot",
    subtitle: "AI Retail Management System",
    href: "#",
    logo: "/logos/storepilot.png",
  },
  {
    id: "neuralwire",
    title: "NeuralWire",
    subtitle: "AI & Technology Intelligence Platform",
    href: "#",
    logo: "/logos/neuralwire.png",
  },
  {
    id: "movies-website",
    title: "Movies Website",
    subtitle: "Netflix Clone",
    href: "#",
    logo: "/logos/movies.png",
  },
  {
    id: "modern-curator",
    title: "Modern Curator",
    subtitle: "Bookstore Website",
    href: "#",
    logo: "/logos/bookstore.png",
  },
];

function ProjectCard({ project, index }: { project: MinimalProject; index: number }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className="group/card relative"
    >
        <div
          onMouseMove={handleMouseMove}
          className="relative flex h-[110px] md:h-[120px] items-center gap-5 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] px-5 sm:px-6 transition-all duration-[350ms] ease-out will-change-transform hover:-translate-y-1.5 hover:scale-[1.02] hover:border-[var(--border-light)] hover:bg-[var(--bg-elevated)] hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.6)]"
        >
          {/* Mouse-tracking yellow radial glow */}
          <motion.div
            className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
            style={{
              background: useMotionTemplate`
                radial-gradient(
                  400px circle at ${mouseX}px ${mouseY}px,
                  rgba(255, 222, 89, 0.06),
                  transparent 80%
                )
              `,
            }}
          />

          {/* Border highlight sweep following mouse */}
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
            style={{
              background: useMotionTemplate`
                radial-gradient(
                  200px circle at ${mouseX}px ${mouseY}px,
                  rgba(255, 222, 89, 0.45),
                  transparent 80%
                )
              `,
              WebkitMaskImage: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
              padding: "1px",
            }}
          />

          {/* Subtle dot grid */}
          <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-[0.04]" aria-hidden />

          {/* Logo Container */}
          <div
            className="relative z-10 flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] transition-all duration-[350ms] ease-out group-hover/card:scale-[1.08] group-hover/card:-translate-y-0.5 group-hover/card:border-[var(--accent-yellow)]/40 group-hover/card:shadow-[0_0_22px_rgba(255,222,89,0.25)] overflow-hidden"
            aria-hidden
          >
            <Image src={project.logo} alt={project.title} fill className="object-cover" />
          </div>

          {/* Title */}
          <div className="relative z-10 min-w-0 flex-1">
            <h3 className="truncate text-[1rem] font-semibold text-[var(--text-primary)] tracking-wide transition-colors duration-300 group-hover/card:text-white">
              {project.title}
            </h3>
            <p className="mt-0.5 truncate font-mono text-[11px] text-[var(--text-muted)]">
              {project.subtitle}
            </p>
          </div>
        </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-24">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.42 }}
          className="mb-10 md:mb-12"
        >
          <div className="mb-3 flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-yellow)] shadow-[0_0_10px_rgba(255,222,89,0.45)]" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Projects
            </span>
          </div>
          <h2 className="text-[clamp(1.8rem,5vw,2.8rem)] font-bold tracking-tight text-[var(--text-primary)]">
            Things I&apos;ve built
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
            A selection of products and tools I&apos;ve engineered — from AI systems to full-stack platforms.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
