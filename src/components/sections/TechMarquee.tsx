"use client";

import { personalInfo, techMarquee } from "@/data/portfolio";

export default function TechMarquee() {
  const items = [...techMarquee, ...techMarquee];
  const nameItems = Array(8).fill(personalInfo.firstName);

  return (
    <div className="fixed top-0 right-0 left-0 z-50 border-b border-[var(--border-light)] bg-[var(--bg-cream)]">
      {/* Name row */}
      <div className="overflow-hidden border-b border-[var(--border-light)] py-1.5">
        <div className="flex animate-marquee-reverse whitespace-nowrap">
          {nameItems.map((name, i) => (
            <span
              key={`name-${i}`}
              className="mx-8 text-sm font-bold text-[var(--text-primary)] opacity-40 md:text-base"
            >
              {name}
            </span>
          ))}
          {nameItems.map((name, i) => (
            <span
              key={`name-dup-${i}`}
              className="mx-8 text-sm font-bold text-[var(--text-primary)] opacity-40 md:text-base"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      {/* Tech row */}
      <div className="overflow-hidden py-2">
        <div className="flex animate-marquee whitespace-nowrap">
          {items.map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="mx-4 inline-flex items-center gap-2 font-mono text-xs text-[var(--text-muted)] md:text-sm"
            >
              <span className="text-[var(--text-primary)]">—</span>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
