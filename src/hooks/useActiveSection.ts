"use client";

import { useEffect, useState } from "react";
import { sectionNav } from "@/data/portfolio";

export function useActiveSection() {
  const [active, setActive] = useState(sectionNav[0]?.id ?? "projects");

  useEffect(() => {
    const sections = sectionNav
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => !!el);

    if (!sections.length) return;

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target.id, entry.intersectionRatio);
        });

        let bestId = sections[0].id;
        let bestRatio = -1;

        sectionNav.forEach(({ id }) => {
          const ratio = ratios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestRatio > 0) setActive(bestId);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return active;
}
