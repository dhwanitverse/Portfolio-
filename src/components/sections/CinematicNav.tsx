"use client";

import React, { useEffect, useState } from "react";
import { personalInfo } from "@/data/portfolio";

export interface NavItem {
  label: string;
  href: string;
}

interface CinematicNavProps {
  items: NavItem[];
  onNavigate: (href: string) => void;
}

export default function CinematicNav({ items, onNavigate }: CinematicNavProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto flex items-center justify-between border-b border-white/[0.04] bg-[#08080a]/95 px-[20px] pb-[0.75rem] sm:border-b-0 sm:bg-transparent sm:bg-gradient-to-b sm:from-[#08080a]/90 sm:via-[#08080a]/55 sm:to-transparent sm:px-[var(--gutter)] sm:py-[1.5rem] sm:backdrop-blur-[6px]"
          style={{ paddingTop: "max(14px, env(safe-area-inset-top))" }}
        >
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => handleLink(e, "#top")}
            className="flex min-h-[44px] min-w-[44px] items-center gap-[0.75rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            <span className="grid h-[44px] w-[44px] place-items-center rounded-full border border-[var(--line-strong)] font-sans text-eyebrow font-semibold tracking-[-0.01em] text-[var(--foreground)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)] sm:h-[2.5rem] sm:w-[2.5rem]">
              DP
            </span>
            <span className="hidden text-eyebrow font-medium uppercase tracking-[0.22em] text-[var(--muted)] sm:inline">
              {personalInfo.name}
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-[2.5rem] md:flex">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleLink(e, item.href)}
                  className="group relative inline-block text-eyebrow font-medium uppercase tracking-[0.18em] text-[var(--muted)] transition-colors duration-300 hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-[0.25rem] left-0 h-px w-0 bg-[var(--accent)] transition-all duration-300 ease-out group-hover:w-full"
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile burger */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu-panel"
            onClick={() => setOpen((prev) => !prev)}
            className="relative z-[60] flex h-[44px] w-[44px] min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-[0.375rem] md:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            <span
              className="block h-[0.125rem] w-[1.5rem] bg-[var(--foreground)] transition-transform duration-300 ease-out"
              style={{
                transform: open ? "translateY(0.5rem) rotate(45deg)" : "none",
              }}
            />
            <span
              className="block h-[0.125rem] w-[1.5rem] bg-[var(--foreground)] transition-opacity duration-200 ease-out"
              style={{ opacity: open ? 0 : 1 }}
            />
            <span
              className="block h-[0.125rem] w-[1.5rem] bg-[var(--foreground)] transition-transform duration-300 ease-out"
              style={{
                transform: open ? "translateY(-0.5rem) rotate(-45deg)" : "none",
              }}
            />
          </button>
        </nav>
      </header>

      {/* Mobile full-screen menu panel */}
      <div
        id="mobile-menu-panel"
        aria-hidden={!open}
        className="fixed inset-0 z-40 flex flex-col justify-center bg-[var(--background)] px-[var(--gutter)] transition-opacity duration-[450ms] ease-out md:hidden"
        style={{
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
        }}
      >
        <ul className="flex flex-col gap-[1.5rem]">
          {items.map((item, i) => (
            <li
              key={item.href}
              className="transition-all duration-[420ms] ease-out"
              style={{
                opacity: open ? 1 : 0,
                transform: open ? "translateY(0px)" : "translateY(48px)",
                transitionDelay: open ? `${120 + i * 55}ms` : "0ms",
              }}
            >
              <a
                href={item.href}
                onClick={(e) => handleLink(e, item.href)}
                className="font-display text-h2 uppercase leading-none tracking-[-0.01em] text-[var(--foreground)] transition-colors duration-300 hover:text-[var(--accent)]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
