"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [phase, setPhase] = useState<"hello" | "ooo" | "name" | "done">("hello");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("ooo"), 1000);
    const t2 = setTimeout(() => setPhase("name"), 2200);
    const t3 = setTimeout(() => {
      setPhase("done");
      setVisible(false);
      onComplete();
    }, 3200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === "done" ? 0 : 1 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-[var(--bg-primary)]"
    >
      <div className="text-center">
        {phase === "hello" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-4"
          >
            <span className="text-6xl">👋</span>
            <h1 className="text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Hello
            </h1>
          </motion.div>
        )}

        {phase === "ooo" && (
          <div className="flex items-end justify-center">
            {Array.from({ length: 7 }).map((_, i) => (
              <motion.span
                key={i}
                className="inline-block text-4xl font-bold text-[var(--text-primary)] md:text-5xl"
                animate={{ y: [0, -20, 0] }}
                transition={{
                  duration: 0.45,
                  delay: i * 0.07,
                  repeat: 1,
                  ease: "easeOut",
                }}
              >
                o
              </motion.span>
            ))}
            <span className="text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              !
            </span>
          </div>
        )}

        {phase === "name" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-2"
          >
            <h1 className="gradient-name text-5xl font-extrabold md:text-7xl">
              {personalInfo.firstName}
            </h1>
            <p className="font-mono text-sm text-[var(--text-muted)]">
              Welcome to my portfolio
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
