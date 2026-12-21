"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { experience } from "@/data/portfolio";

const CARD_WIDTH = 500;
const CARD_HEIGHT = 315;
const CARD_HEIGHT_MOBILE = 380;
const FLIP_DRAG_THRESHOLD = 14;
const VISIBLE_RESPONSIBILITIES_DESKTOP = 5;
const VISIBLE_RESPONSIBILITIES_MOBILE = 3;

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isMobile;
}

function EmvChip() {
  return (
    <div
      className="relative h-[26px] w-[36px] overflow-hidden rounded-[5px] border border-[#b8860b]/70 shadow-[inset_0_1px_2px_rgba(255,255,255,0.35)]"
      style={{
        background: "linear-gradient(145deg, #f0d878 0%, #d4af37 35%, #b8860b 70%, #e8c547 100%)",
      }}
      aria-hidden
    >
      <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-px p-[3px] opacity-35">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="rounded-[1px] bg-[#8b6914]/55" />
        ))}
      </div>
      <div className="absolute top-0 left-0 h-full w-[38%] border-r border-[#8b6914]/30 bg-black/10" />
    </div>
  );
}

function ContactlessWaves() {
  return (
    <svg width="26" height="26" viewBox="0 0 28 28" fill="none" className="text-white/55" aria-hidden>
      <path d="M8 14c0-3.3 2.7-6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M5 14c0-5 4-9 9-9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M11 14c0-1.7 1.3-3 3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function CardBrand({ variant }: { variant: "violet" | "cyan" }) {
  const color = variant === "violet" ? "#a78bfa" : "#22d3ee";
  return (
    <div className="flex flex-col items-end" aria-hidden>
      <div
        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15"
        style={{ background: `radial-gradient(circle at 30% 30%, ${color}44, transparent 70%)` }}
      >
        <span className="text-[10px] font-bold tracking-tight text-white/90">DP</span>
      </div>
      <span className="mt-0.5 font-mono text-[7px] tracking-[0.2em] text-white/35 uppercase">
        Experience
      </span>
    </div>
  );
}

function HolographicBand() {
  return (
    <div
      className="pointer-events-none absolute top-[52%] -right-12 left-[18%] h-12 -rotate-[14deg] opacity-30"
      style={{
        background:
          "linear-gradient(90deg, transparent, rgba(99,102,241,0.34), rgba(56,189,248,0.3), rgba(167,139,250,0.28), transparent)",
      }}
      aria-hidden
    />
  );
}

function CardTexture({
  id,
  variant,
}: {
  id: number;
  variant: "violet" | "cyan";
}) {
  const accent = variant === "violet" ? "#8b5cf6" : "#06b6d4";
  const isVioletCard = variant === "violet";

  const baseGradient = isVioletCard
    ? `
      linear-gradient(155deg, #08030f 0%, #18082f 32%, #2a0f52 58%, #120826 78%, #07030e 100%),
      radial-gradient(ellipse 78% 62% at 18% 18%, rgba(168,85,247,0.28) 0%, transparent 56%),
      radial-gradient(ellipse 62% 54% at 86% 84%, rgba(139,92,246,0.25) 0%, transparent 54%),
      radial-gradient(ellipse 38% 30% at 52% 46%, rgba(196,181,253,0.14) 0%, transparent 58%)
    `
    : `
      linear-gradient(145deg, #020611 0%, #041427 24%, #07203a 48%, #04192f 70%, #020611 100%),
      radial-gradient(ellipse 95% 72% at 16% 22%, rgba(37,99,235,0.32) 0%, transparent 56%),
      radial-gradient(ellipse 76% 58% at 86% 76%, rgba(14,116,144,0.3) 0%, transparent 54%),
      radial-gradient(ellipse 42% 34% at 56% 44%, rgba(59,130,246,0.22) 0%, transparent 58%)
    `;

  const overlayGradient = isVioletCard
    ? `
      linear-gradient(120deg, rgba(255,255,255,0.05) 0%, transparent 36%),
      radial-gradient(ellipse at 76% 22%, rgba(255,255,255,0.06) 0%, transparent 38%),
      radial-gradient(ellipse at 22% 84%, rgba(196,181,253,0.14) 0%, transparent 42%)
    `
    : `
      linear-gradient(125deg, rgba(255,255,255,0.06) 0%, transparent 42%),
      radial-gradient(ellipse at 26% 20%, rgba(255,255,255,0.09) 0%, transparent 42%),
      radial-gradient(ellipse at 84% 86%, rgba(56,189,248,0.16) 0%, transparent 44%)
    `;

  return (
    <div className="absolute inset-0 overflow-hidden rounded-[16px]">
      <div
        className="exp-card-gradient absolute inset-0"
        style={{
          backgroundImage: baseGradient,
        }}
      />
      {isVioletCard && (
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.34]"
          style={{
            backgroundImage: "url('/experience-mern-paint.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            mixBlendMode: "screen",
          }}
        />
      )}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage: overlayGradient,
        }}
      />
      <svg className="absolute inset-0 h-full w-full opacity-[0.1]" aria-hidden>
        <defs>
          <pattern id={`exp-marble-${id}`} width="54" height="54" patternUnits="userSpaceOnUse">
            {isVioletCard ? (
              <>
                <circle cx="10" cy="10" r="1.2" fill={accent} opacity="0.2" />
                <circle cx="28" cy="28" r="0.9" fill={accent} opacity="0.14" />
                <path
                  d="M4 44 L24 24 L44 44"
                  stroke={accent}
                  strokeWidth="0.35"
                  fill="none"
                  opacity="0.24"
                />
              </>
            ) : (
              <>
                <circle cx="8" cy="8" r="1.2" fill={accent} opacity="0.2" />
                <circle cx="30" cy="20" r="1" fill={accent} opacity="0.16" />
                <circle cx="46" cy="40" r="1.3" fill={accent} opacity="0.2" />
                <path
                  d="M6 14 L46 14 M6 30 L46 30"
                  stroke={accent}
                  strokeWidth="0.26"
                  opacity="0.2"
                />
                <path
                  d="M0 40 C10 34, 22 34, 32 40 S54 46, 54 40"
                  stroke={accent}
                  strokeWidth="0.28"
                  fill="none"
                  opacity="0.26"
                />
              </>
            )}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#exp-marble-${id})`} />
      </svg>
      {!isVioletCard && (
        <>
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.42]"
            style={{
              backgroundImage: "url('/experience-prompt-paint.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              mixBlendMode: "screen",
            }}
          />
          <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.24]" viewBox="0 0 100 100" aria-hidden>
            <path
              d="M-10 20 C8 4, 30 20, 44 10 C60 -2, 82 14, 108 2 L108 30 L-10 42 Z"
              fill="rgba(30,64,175,0.3)"
            />
            <path
              d="M-10 48 C8 36, 28 56, 46 46 C68 34, 88 54, 108 40 L108 62 L-10 74 Z"
              fill="rgba(14,116,144,0.28)"
            />
            <path
              d="M-10 72 C12 60, 30 84, 50 72 C72 60, 94 80, 108 66 L108 88 L-10 98 Z"
              fill="rgba(37,99,235,0.24)"
            />
          </svg>
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.2]"
            style={{
              backgroundImage:
                "radial-gradient(120% 80% at 10% 20%, rgba(96,165,250,0.25) 0%, transparent 60%), radial-gradient(90% 70% at 88% 78%, rgba(56,189,248,0.22) 0%, transparent 58%)",
              filter: "blur(8px)",
            }}
          />
        </>
      )}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_130%,rgba(56,189,248,0.18),transparent_58%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/52 via-transparent to-white/[0.03]" />
    </div>
  );
}

function CardEffects() {
  return (
    <>
      <div className="exp-flip-shine-loop pointer-events-none absolute inset-0 z-20 rounded-[16px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="flip-card-border-glow exp-border-pulse pointer-events-none absolute -inset-px z-30 rounded-[17px] opacity-0 transition-opacity duration-300" style={{ boxShadow: "0 0 24px rgba(139,92,246,0.35), inset 0 0 20px rgba(99,102,241,0.12)" }} />
    </>
  );
}

function FlipExperienceCard({
  item,
  index,
}: {
  item: (typeof experience)[0];
  index: number;
}) {
  const [flipped, setFlipped] = useState(false);
  const pointer = useRef({ x: 0, y: 0, moved: false });
  const isMobile = useIsMobile();

  const toggleFlip = useCallback(() => {
    setFlipped((prev) => !prev);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    pointer.current = { x: e.clientX, y: e.clientY, moved: false };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const dx = Math.abs(e.clientX - pointer.current.x);
    const dy = Math.abs(e.clientY - pointer.current.y);
    if (dx > FLIP_DRAG_THRESHOLD || dy > FLIP_DRAG_THRESHOLD) {
      pointer.current.moved = true;
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    const dx = Math.abs(e.clientX - pointer.current.x);
    const dy = Math.abs(e.clientY - pointer.current.y);
    if (dx < FLIP_DRAG_THRESHOLD && dy < FLIP_DRAG_THRESHOLD) {
      toggleFlip();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    }
  };

  const visibleResponsibilities = item.responsibilities.slice(
    0,
    isMobile ? VISIBLE_RESPONSIBILITIES_MOBILE : VISIBLE_RESPONSIBILITIES_DESKTOP
  );
  const cardHeight = isMobile ? CARD_HEIGHT_MOBILE : CARD_HEIGHT;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      className="experience-card relative w-[min(500px,calc(100vw-3rem))] shrink-0 md:w-[500px]"
      style={{ height: cardHeight }}
    >
      <div
        className={`flip-card-scene group h-full w-full md:cursor-pointer md:touch-manipulation ${
          isMobile ? "pointer-events-none" : "cursor-pointer touch-manipulation"
        }`}
        role={isMobile ? undefined : "button"}
        tabIndex={isMobile ? -1 : 0}
        aria-pressed={isMobile ? undefined : flipped}
        aria-label={
          isMobile
            ? undefined
            : `${item.title} experience card. ${flipped ? "Showing details" : "Showing summary"}. Press to flip.`
        }
        onPointerDown={isMobile ? undefined : handlePointerDown}
        onPointerMove={isMobile ? undefined : handlePointerMove}
        onPointerUp={isMobile ? undefined : handlePointerUp}
        onPointerCancel={
          isMobile
            ? undefined
            : () => {
                pointer.current.moved = true;
              }
        }
        onKeyDown={isMobile ? undefined : handleKeyDown}
      >
        <div
          className={`flip-card-inner ${flipped ? "is-flipped" : ""} ${isMobile ? "flip-card-inner--mobile" : ""}`}
          style={{
            boxShadow: flipped
              ? "0 24px 60px rgba(0,0,0,0.55), 0 0 48px rgba(139,92,246,0.2)"
              : "0 14px 40px rgba(0,0,0,0.45), 0 0 32px rgba(99,102,241,0.1)",
          }}
        >
          {/* Front — credit card */}
          <div className="flip-card-face credit-card-face border border-white/[0.12]">
            <CardTexture id={item.id} variant={item.variant} />
            <HolographicBand />
            <div className="exp-card-shine pointer-events-none absolute inset-0 z-20 rounded-[16px]" />
            <CardEffects />

            <div className="flip-card-content flex h-full flex-col px-6 py-5 md:px-7 md:py-6">
              <div className="flex items-start justify-between">
                <EmvChip />
                <div className="flex items-center gap-3">
                  <ContactlessWaves />
                  <CardBrand variant={item.variant} />
                </div>
              </div>

              <div className="flex flex-1 flex-col items-center justify-center py-2 text-center">
                {item.roleLines.map((line) => (
                  <p
                    key={line}
                    className="font-semibold leading-[1.18] tracking-[0.22em] text-white uppercase drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]"
                    style={{ fontSize: "clamp(0.9rem, 2.6vw, 1.15rem)" }}
                  >
                    {line}
                  </p>
                ))}
              </div>

              <p className="mb-3 text-center font-mono text-[10px] tracking-[0.35em] text-white/25">
                •••• •••• •••• {String(item.id).padStart(4, "0")}
              </p>

              <div className="flex items-end justify-between gap-6">
                <div className="min-w-0">
                  <p className="text-[8px] font-medium tracking-[0.16em] text-white/40 uppercase">
                    Company Name
                  </p>
                  <p className="mt-0.5 truncate text-sm font-semibold tracking-wide text-white uppercase">
                    {item.company}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-[8px] font-medium tracking-[0.16em] text-white/40 uppercase">
                    Valid Thru
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-semibold tracking-wider text-white">
                    {item.duration}
                  </p>
                </div>
              </div>

              <p className="mt-2.5 text-center text-[8px] tracking-[0.14em] text-white/30 uppercase md:block">
                {isMobile ? "Use button below for details" : "Tap card to view details"}
              </p>
            </div>
          </div>

          {/* Back — credit card reverse */}
          <div className="flip-card-face flip-card-face--back credit-card-face border border-white/[0.12] bg-[#080c16] md:pointer-events-auto">
            <div className="pointer-events-none absolute top-0 right-0 left-0 h-2 bg-gradient-to-r from-violet-500/40 via-cyan-400/40 to-violet-500/40" aria-hidden />

            <CardTexture id={item.id + 100} variant={item.variant} />
            <CardEffects />

            <div
              className={`flip-card-content flex h-full flex-col overflow-hidden px-5 pt-4 pb-3 md:px-6 ${
                isMobile ? "pointer-events-auto" : ""
              }`}
            >
              <div className="shrink-0 flex items-center gap-2.5 border-b border-white/[0.08] pb-2">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                  <Building2 className="h-3.5 w-3.5 text-[var(--accent-yellow)]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-white">{item.company}</p>
                  <p className="flex items-center gap-1 text-[10px] text-violet-300/90">
                    <Sparkles className="h-2.5 w-2.5" />
                    {item.duration}
                  </p>
                </div>
              </div>

              <p className="mt-2 shrink-0 text-[11px] font-semibold tracking-[0.1em] text-[var(--accent-yellow)] uppercase">
                {item.title}
              </p>

              <div
                className="flip-card-back-scroll mt-1.5 min-h-0 flex-1"
                onPointerDown={(e) => e.stopPropagation()}
              >
                <p className="mb-1 text-[9px] font-medium tracking-[0.12em] text-white/55 uppercase">
                  Responsibilities
                </p>
                <ul className="space-y-1">
                  {visibleResponsibilities.map((point) => (
                    <li key={point} className="flex gap-1.5 text-[11px] leading-relaxed text-white/85">
                      <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-violet-400/90" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-2 shrink-0 border-t border-white/[0.08] pt-2">
                <p className="mb-1.5 text-[9px] font-medium tracking-[0.12em] text-white/55 uppercase">
                  Tech Stack
                </p>
                <div
                  className="flip-card-tech-scroll flex max-h-[72px] flex-wrap gap-1.5 overflow-y-auto md:max-h-[56px]"
                  onPointerDown={(e) => e.stopPropagation()}
                >
                  {item.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-violet-400/25 bg-violet-500/15 px-2 py-0.5 text-[10px] font-medium leading-none text-violet-100/95"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-1.5 shrink-0 flex items-center justify-center gap-1 pt-1 text-[9px] tracking-wide text-white/45 uppercase">
                <RotateCcw className="h-2.5 w-2.5" />
                {isMobile ? "Use button below to close" : "Tap to flip back"}
              </p>
            </div>
          </div>
        </div>

        {isMobile && (
          <button
            type="button"
            onClick={toggleFlip}
            className="pointer-events-auto absolute bottom-4 left-1/2 z-40 -translate-x-1/2 rounded-full border border-white/20 bg-black/70 px-4 py-2 text-[10px] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-sm"
          >
            {flipped ? "Close details" : "View details"}
          </button>
        )}
      </div>
    </motion.article>
  );
}

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const slide = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -532 : 532, behavior: "smooth" });
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        document.documentElement.toggleAttribute("data-experience-view", entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      document.documentElement.removeAttribute("data-experience-view");
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="experience-section relative overflow-hidden border-t border-[var(--border)] py-20 md:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "linear-gradient(180deg, #05060A 0%, #070711 50%, #05060A 100%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-35" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle 360px at 8% 30%, rgba(139,92,246,0.1), transparent 70%), radial-gradient(circle 320px at 92% 38%, rgba(37,99,235,0.1), transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-6 md:px-8">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="text-[clamp(2.75rem,9vw,5.5rem)] leading-[0.95] font-bold tracking-tight text-[var(--text-primary)]"
          >
            Experience
          </motion.h2>

          <p className="mt-3 text-xs text-[var(--text-muted)] md:text-sm">
            Click or tap a card to flip and explore details
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => slide("left")}
            aria-label="Previous experience"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-yellow)] hover:text-[var(--accent-yellow)]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => slide("right")}
            aria-label="Next experience"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-yellow)] hover:text-[var(--accent-yellow)]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="hide-scrollbar relative z-10 mt-8 flex w-full flex-row flex-nowrap items-stretch gap-8 overflow-x-auto px-6 py-4 md:mt-10 md:px-12 lg:px-20"
      >
        {experience.map((item, i) => (
          <FlipExperienceCard key={item.id} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}
