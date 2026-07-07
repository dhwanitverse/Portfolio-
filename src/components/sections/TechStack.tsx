"use client";

import { motion } from "framer-motion";
import { techMarquee } from "@/data/portfolio";
import SectionTitle from "@/components/ui/SectionTitle";
import SectionShell from "@/components/ui/SectionShell";

export default function TechStack() {
  return (
    <SectionShell
      id="tech"
      className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg-secondary)]"
    >
      <SectionTitle label="Tech Stack" />

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-8 max-w-2xl text-[var(--text-secondary)]"
      >
        Tools and technologies I use to build intelligent products, scalable backends,
        and premium user experiences.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4 md:p-6"
      >
        <div className="grid grid-cols-1 gap-x-6 gap-y-2 md:grid-cols-2 lg:grid-cols-3">
          {techMarquee.map((tech, i) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: i * 0.015 }}
              className="flex items-center gap-2.5 rounded-lg px-2 py-1"
            >
              <span className="font-mono text-xs text-[var(--accent-yellow)]">—</span>
              <span className="text-sm text-[var(--text-secondary)] md:text-[15px]">{tech}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionShell>
  );
}
