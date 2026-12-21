"use client";

import { techMarquee } from "@/data/portfolio";

/** Gentle vertical offsets for the wave effect */
const WAVE_A = [0, 2, 4, 5, 4, 2, 0, -2, -4, -5, -4, -2];
const WAVE_B = [-2, 0, 3, 5, 3, 0, -3, -5, -3, 0, 2, 4];

/** One scrolling arm of the X */
function XArm({
  reverse,
  opacity,
  wave,
  speedClass,
  angleDeg,
}: {
  reverse?: boolean;
  opacity: number;
  wave: number[];
  speedClass: string;
  /** Rotation in degrees, e.g. -22 or 22 */
  angleDeg: number;
}) {
  // Triple items so the track covers the full diagonal at any screen size
  const items = [...techMarquee, ...techMarquee, ...techMarquee];

  return (
    /*
     * Outer: centred absolutely, then rotated around that centre.
     * We set the transform manually so rotation and centering compose correctly.
     */
    <div
      className="hero-marquee-row absolute overflow-visible"
      style={{
        top: "50%",
        left: "50%",
        width: "240%",
        transform: `translate(-50%, -50%) rotate(${angleDeg}deg)`,
      }}
    >
      <div className="hero-marquee-mask">
        <div
          className={`hero-marquee-track flex whitespace-nowrap ${speedClass} ${
            reverse ? "hero-marquee-reverse" : "hero-marquee-forward"
          }`}
        >
          {items.map((tech, i) => (
            <span
              key={`${tech}-${i}-${reverse ? "r" : "f"}`}
              className="hero-marquee-word mx-3 inline-flex items-center font-mono text-[10px] tracking-wide text-white sm:mx-5 sm:text-[11px] md:mx-8 md:text-[13px] lg:mx-10 lg:text-[14px]"
              style={{
                ["--wave-y" as string]: `${wave[i % wave.length]}px`,
                opacity,
              }}
            >
              <span
                className="mr-1.5 sm:mr-2"
                style={{ color: "var(--accent-yellow)", opacity: 0.8 }}
              >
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
      {/* Arm 1 (\): top-left → bottom-right */}
      <XArm
        wave={WAVE_A}
        opacity={0.22}
        speedClass="hero-marquee-speed-a"
        angleDeg={-22}
      />
      {/* Arm 2 (/): bottom-left → top-right */}
      <XArm
        reverse
        wave={WAVE_B}
        opacity={0.18}
        speedClass="hero-marquee-speed-b"
        angleDeg={22}
      />
    </div>
  );
}
