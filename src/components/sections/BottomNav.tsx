"use client";

import { Home, ArrowRight } from "lucide-react";
import { mobileNav } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useLenis, scrollToSection } from "@/components/providers/SmoothScroll";

export default function BottomNav() {
  const active = useActiveSection();
  const lenis = useLenis();

  const handleNav = (target: string) => {
    const offset = target === "connect" ? -96 : -80;
    scrollToSection(lenis, target, offset);
  };

  return (
    <nav
      aria-label="Site navigation"
      className="site-bottom-nav fixed bottom-6 left-1/2 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 sm:max-w-lg md:bottom-6 md:w-auto md:max-w-none"
    >
      <div className="flex items-center justify-center gap-0.5 rounded-full border border-white/10 bg-[#1a1a1a]/95 px-1.5 py-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-md sm:gap-1 sm:px-2 md:px-3 md:py-2">
        <button
          type="button"
          onClick={() => handleNav("home")}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white sm:h-9 sm:w-9"
          aria-label="Home"
        >
          <Home className="h-4 w-4" />
        </button>

        {mobileNav.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleNav(item.id)}
            className={`rounded-full px-2 py-1.5 text-[10px] font-medium transition-colors sm:px-2.5 sm:text-[11px] md:px-4 md:text-sm ${
              active === item.id
                ? "bg-white/15 text-white"
                : "text-white/60 hover:bg-white/10 hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}

        <button
          type="button"
          onClick={() => handleNav("connect")}
          className="ml-0.5 flex shrink-0 items-center gap-2 rounded-full bg-white px-2.5 py-1.5 text-[10px] font-semibold leading-none text-[#1a1a1a] transition-transform hover:scale-[1.03] sm:px-3 sm:py-2 sm:text-[11px] md:px-5 md:text-sm"
        >
          <span>Let&apos;s Talk</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" />
        </button>
      </div>
    </nav>
  );
}
