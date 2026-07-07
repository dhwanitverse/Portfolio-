"use client";

import { techMarquee } from "@/data/portfolio";

/** Gentle vertical offsets — kept small so letters are never clipped */
const WAVE_A = [0, 2, 4, 5, 4, 2, 0, -2, -4, -5, -4, -2];
const WAVE_B = [-2, 0, 3, 5, 3, 0, -3, -5, -3, 0, 2, 4];
const WAVE_A_SM = [0, 1, 2, 3, 2, 1, 0, -1, -2, -3, -2, -1];
const WAVE_B_SM = [-1, 0, 2, 3, 2, 0, -2, -3, -2, 0, 1, 2];

function MarqueeRow({
  reverse,
  opacity,
  wave,
  waveSm,
  speedClass,
  position,
}: {
  reverse?: boolean;
  opacity: number;
  wave: number[];
  waveSm: number[];
  speedClass: string;
  position: "top" | "bottom";
}) {
  const items = [...techMarquee, ...techMarquee];

  return (
    <div
      className={`hero-marquee-row absolute left-1/2 w-[175%] -translate-x-1/2 overflow-visible sm:w-[155%] md:w-[145%] lg:w-[140%] ${
        position === "top"
          ? "top-[30%] -rotate-[9deg] sm:top-[27%] sm:-rotate-[11deg] md:top-[25%] md:-rotate-[13deg] lg:top-[24%] lg:-rotate-[14deg]"
          : "bottom-[28%] rotate-[9deg] sm:bottom-[26%] sm:rotate-[11deg] md:bottom-[24%] md:rotate-[13deg] lg:bottom-[24%] lg:rotate-[14deg]"
      }`}
    >
      <div className="hero-marquee-mask">
        <div
          className={`hero-marquee-track flex whitespace-nowrap ${speedClass} ${reverse ? "hero-marquee-reverse" : "hero-marquee-forward"}`}
        >
          {items.map((tech, i) => (
            <span
              key={`${tech}-${i}-${reverse ? "r" : "f"}`}
              className="hero-marquee-word mx-3 inline-flex items-center font-mono text-[10px] tracking-wide text-white sm:mx-5 sm:text-[11px] md:mx-8 md:text-[13px] lg:mx-10 lg:text-[14px]"
              style={{
                ["--wave-y" as string]: `${wave[i % wave.length]}px`,
                ["--wave-y-sm" as string]: `${waveSm[i % waveSm.length]}px`,
                opacity,
              }}
            >
              <span className="mr-1.5 text-[var(--accent-yellow)] sm:mr-2" style={{ opacity: 0.85 }}>
                —
              </span>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HeroWaveMarquee() {
  return (
    <div
      className="hero-marquee-shell pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    >
      <MarqueeRow
        wave={WAVE_A}
        waveSm={WAVE_A_SM}
        opacity={0.2}
        speedClass="hero-marquee-speed-a"
        position="top"
      />
      <MarqueeRow
        reverse
        wave={WAVE_B}
        waveSm={WAVE_B_SM}
        opacity={0.16}
        speedClass="hero-marquee-speed-b"
        position="bottom"
      />
    </div>
  );
}
