"use client";

import { mobileNav } from "@/data/portfolio";

export default function MobileBottomNav() {
  return (
    <nav className="fixed right-0 bottom-0 left-0 z-50 border-t border-[var(--border-light)] bg-white/90 backdrop-blur-md lg:hidden">
      <div className="flex items-center justify-around py-3">
        {mobileNav.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
          >
            <span className="h-1 w-1 rounded-full bg-[var(--accent-yellow-dark)]" />
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
