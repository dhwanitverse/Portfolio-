"use client";

import React, { useEffect, useState } from "react";
import { personalInfo } from "@/data/portfolio";

interface CinematicPreloaderProps {
  onComplete: () => void;
}

export default function CinematicPreloader({ onComplete }: CinematicPreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [labelsHidden, setLabelsHidden] = useState(false);
  const [wiping, setWiping] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const id = requestAnimationFrame(() => {
        setDone(true);
        onComplete();
      });
      return () => cancelAnimationFrame(id);
    }

    window.scrollTo(0, 0);

    const duration = 2000;
    const startTime = performance.now();
    let rafId = 0;
    let fadeTimer = 0;
    let wipeTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Gentle ease-out progression for 0 -> 100
      const eased = 1 - Math.pow(1 - t, 1.4);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setLabelsHidden(true);
        fadeTimer = window.setTimeout(() => {
          setWiping(true);
          wipeTimer = window.setTimeout(() => {
            setDone(true);
            onComplete();
          }, 680);
        }, 500);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(wipeTimer);
    };
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      aria-hidden={wiping || done}
      className="fixed inset-0 z-[100] flex flex-col items-start justify-end gap-[0.75rem] p-[var(--gutter)] sm:flex-row sm:items-end sm:justify-between sm:gap-[1rem]"
      style={{
        transform: wiping ? "translateY(-100%)" : "translateY(0%)",
        transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
        pointerEvents: wiping ? "none" : "auto",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[var(--background)]"
      />

      <span
        className="font-display text-h3 uppercase leading-none tracking-[-0.01em] text-[var(--foreground)] transition-opacity duration-300 ease-out"
        style={{ opacity: labelsHidden ? 0 : 1 }}
      >
        {personalInfo.name}
      </span>

      <span
        className="font-display text-display leading-none tabular-nums text-[var(--foreground)] transition-opacity duration-300 ease-out"
        style={{ opacity: labelsHidden ? 0 : 1 }}
      >
        {progress}
        <span className="text-[var(--accent)]">%</span>
      </span>
    </div>
  );
}
