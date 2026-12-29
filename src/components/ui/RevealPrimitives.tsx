"use client";

import React, { useEffect, useRef, useState } from "react";

function useInViewOnce<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0, rootMargin: "0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

export function Eyebrow({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-[0.75rem] text-eyebrow font-medium uppercase tracking-[0.22em] text-[var(--muted)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="inline-block h-[0.5rem] w-[0.5rem] shrink-0 rounded-full bg-[var(--accent)]"
      />
      <span>{children}</span>
    </span>
  );
}

export function RevealLines({
  lines,
  className = "",
  as: Tag = "h2",
  lineStagger = 90,
}: {
  lines: string[];
  className?: string;
  as?: "h2" | "h3" | "p";
  lineStagger?: number;
}) {
  const { ref, visible } = useInViewOnce<HTMLDivElement>();

  return (
    <div ref={ref}>
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={`${line}-${i}`} className="block overflow-hidden">
            <span
              className={`reveal-line ${visible ? "is-visible" : ""}`}
              style={{ transitionDelay: `${i * lineStagger}ms` }}
            >
              {line}
            </span>
          </span>
        ))}
      </Tag>
    </div>
  );
}

export function RevealBlock({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, visible } = useInViewOnce<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal-block ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function WordReveal({
  text,
  replayKey,
  className = "",
}: {
  text: string;
  replayKey: string | number;
  className?: string;
}) {
  const words = text.split(" ");

  return (
    <span key={replayKey} className={className}>
      {words.map((word, i) => (
        <span
          key={`${replayKey}-${i}`}
          className="word-reveal mr-[0.28em]"
          style={{ animationDelay: `${i * 22}ms` }}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
