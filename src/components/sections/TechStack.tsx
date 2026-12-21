"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Folder, FolderOpen, Terminal } from "lucide-react";
import { techStackCategories, techMarquee } from "@/data/portfolio";

export default function TechStack() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = techStackCategories[activeIndex];

  return (
    <section
      id="tech"
      className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg-primary)] py-20 md:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-20" aria-hidden />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-yellow)] shadow-[0_0_10px_rgba(255,222,89,0.5)]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Tech Stack
              </span>
            </div>
            <h2 className="text-[clamp(2.5rem,8vw,4.5rem)] font-bold leading-[0.95] tracking-tight text-[var(--text-primary)]">
              Tools &amp; Technologies
            </h2>
          </div>

          <p className="font-mono text-xs text-[var(--text-muted)]">
            {techMarquee.length} packages installed
          </p>
        </motion.div>

        {/* IDE / Terminal Window */}
        <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0c0c10] shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
          {/* Window Chrome */}
          <div className="flex items-center justify-between border-b border-[var(--border)] bg-[#141419] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
              <Terminal className="h-3.5 w-3.5 text-[var(--accent-yellow)]" />
              <span>dhwanit@portfolio:~/tech-stack</span>
            </div>
            <span className="font-mono text-[10px] text-[var(--text-muted)]">
              {active.items.length} items
            </span>
          </div>

          {/* Body: Sidebar + Output */}
          <div className="grid md:grid-cols-[260px_1fr]">
            {/* Directory Sidebar */}
            <div className="flex flex-row gap-1 overflow-x-auto border-b border-[var(--border)] bg-[#0f0f14] p-3 md:flex-col md:border-r md:border-b-0 md:p-4">
              {techStackCategories.map((cat, idx) => {
                const isSelected = idx === activeIndex;
                const slug = cat.label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
                return (
                  <button
                    key={cat.label}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 font-mono text-xs transition-colors ${
                      isSelected
                        ? "bg-[var(--accent-yellow)]/15 text-[var(--accent-yellow)]"
                        : "text-[var(--text-secondary)] hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    {isSelected ? (
                      <FolderOpen className="h-4 w-4 shrink-0 text-[var(--accent-yellow)]" />
                    ) : (
                      <Folder className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                    )}
                    <span className="truncate">{slug}/</span>
                  </button>
                );
              })}
            </div>

            {/* Command Output */}
            <div className="p-6 md:p-8">
              <p className="mb-5 font-mono text-xs text-[var(--text-muted)]">
                <span className="text-[var(--accent-yellow)]">$</span> ls -la ./
                {active.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}/
              </p>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                {active.items.map((tech) => (
                  <div
                    key={tech}
                    className="group flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 font-mono text-xs text-[var(--text-secondary)] transition-all duration-150 hover:border-[var(--accent-yellow)]/40 hover:bg-[var(--accent-yellow)]/10 hover:text-white"
                  >
                    <span className="text-[var(--accent-yellow)]/60 group-hover:text-[var(--accent-yellow)]">
                      &gt;
                    </span>
                    <span className="truncate">{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
