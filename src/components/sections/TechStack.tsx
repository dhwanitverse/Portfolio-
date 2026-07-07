"use client";

import { motion } from "framer-motion";
import { techStackCategories, techMarquee } from "@/data/portfolio";
import SectionTitle from "@/components/ui/SectionTitle";
import SectionShell from "@/components/ui/SectionShell";

export default function TechStack() {
  return (
    <SectionShell
      id="tech"
      className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg-secondary)]"
    >
      <div className="mx-auto max-w-6xl">
        <SectionTitle label="Tech Stack" />

        <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg"
          >
            Tools and technologies I use to build intelligent products, scalable backends,
            and premium user experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="flex shrink-0 items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-4 py-2"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
              Total
            </span>
            <span className="text-lg font-semibold text-[var(--accent-yellow)]">
              {techMarquee.length}
            </span>
            <span className="text-sm text-[var(--text-secondary)]">technologies</span>
          </motion.div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {techStackCategories.map((category, categoryIndex) => (
            <motion.article
              key={category.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: categoryIndex * 0.06 }}
              className="group rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 transition-all duration-300 hover:border-[var(--border-light)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.25)] md:p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-yellow)] shadow-[0_0_10px_rgba(255,222,89,0.45)]" />
                  <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--text-primary)] md:text-xs">
                    {category.label}
                  </h3>
                </div>
                <span className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                  {category.items.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.items.map((tech, techIndex) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.2,
                      delay: categoryIndex * 0.04 + techIndex * 0.02,
                    }}
                    className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs text-[var(--text-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-yellow)]/35 hover:text-[var(--text-primary)] hover:shadow-[0_0_18px_rgba(255,222,89,0.1)] md:text-[13px]"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
