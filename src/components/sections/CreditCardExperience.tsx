"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { experience } from "@/data/portfolio";
import { Eyebrow, RevealBlock, RevealLines } from "@/components/ui/RevealPrimitives";

gsap.registerPlugin(ScrollTrigger);

function EmvChip() {
  return (
    <div
      className="relative h-[28px] w-[40px] overflow-hidden rounded-[6px] border border-[#b8860b]/70 shadow-[inset_0_1px_2px_rgba(255,255,255,0.4)]"
      style={{
        background:
          "linear-gradient(145deg, #f3dc82 0%, #d4af37 38%, #a97b0b 72%, #e8c547 100%)",
      }}
      aria-hidden="true"
    >
      <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-px p-[3px] opacity-35">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="rounded-[1px] bg-[#6f520c]/60" />
        ))}
      </div>
      <div className="absolute left-0 top-0 h-full w-[38%] border-r border-[#6f520c]/35 bg-black/10" />
    </div>
  );
}

function ContactlessWaves() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 28 28"
      fill="none"
      className="text-[var(--foreground)]/50"
      aria-hidden="true"
    >
      <path d="M8 14c0-3.3 2.7-6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M5 14c0-5 4-9 9-9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M11 14c0-1.7 1.3-3 3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function CardBrand({ isAccent }: { isAccent: boolean }) {
  return (
    <div className="flex flex-col items-end" aria-hidden="true">
      <div
        className="grid h-9 w-9 place-items-center rounded-full border border-[var(--line-strong)]"
        style={{
          background: isAccent
            ? "radial-gradient(circle at 30% 30%, rgba(255,59,29,0.45), transparent 72%)"
            : "radial-gradient(circle at 30% 30%, rgba(243,241,234,0.22), transparent 72%)",
        }}
      >
        <span className="font-sans text-[11px] font-semibold tracking-tight text-[var(--foreground)]">
          DP
        </span>
      </div>
      <span className="mt-1 text-[8px] font-medium uppercase tracking-[0.22em] text-[var(--muted)]">
        Experience
      </span>
    </div>
  );
}

function CardBackdrop({ id, index }: { id: number; index: number }) {
  const realId = id > 100 ? id - 100 : id;
  const artwork =
    realId === 1
      ? "/experience-mern-paint.png"
      : realId === 2
      ? "/experience-prompt-paint.png"
      : "/experience-tetrathon-paint.jpg";

  const gradientStyles = [
    "linear-gradient(150deg, #0b090c 0%, #1d0c0c 36%, #2b100e 60%, #12090a 82%, #08080a 100%)",
    "linear-gradient(150deg, #090b10 0%, #111522 38%, #1d1620 64%, #0d0d14 86%, #08080a 100%)",
    "linear-gradient(150deg, #0a0909 0%, #241009 36%, #140c0a 66%, #09080a 100%)",
  ];

  return (
    <div className="absolute inset-0 overflow-hidden rounded-[1rem]">
      <div
        className="absolute inset-0"
        style={{ backgroundImage: gradientStyles[index % gradientStyles.length] }}
      />

      {artwork && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.3]"
          style={{
            backgroundImage: `url('${artwork}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            mixBlendMode: "screen",
          }}
        />
      )}

      {/* Subtle holographic diagonal band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[12%] right-[-18%] top-[54%] h-12 -rotate-[14deg] opacity-25"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,59,29,0.45), rgba(243,241,234,0.22), rgba(255,106,61,0.35), transparent)",
        }}
      />

      {/* Ambient corner ember glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(85% 65% at 14% 16%, rgba(255,59,29,0.18), transparent 58%), radial-gradient(75% 60% at 88% 88%, rgba(255,106,61,0.12), transparent 58%)",
        }}
      />

      {/* Subtle brushed edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-black/55"
      />
    </div>
  );
}

function CreditExperienceCard({
  item,
  index,
  isActive,
}: {
  item: (typeof experience)[number];
  index: number;
  isActive: boolean;
}) {
  const [flipped, setFlipped] = useState(false);

  const handleToggle = () => setFlipped((prev) => !prev);
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleToggle();
    }
  };

  return (
    <article
      className="relative h-[340px] w-[min(520px,calc(100vw-2.5rem))] shrink-0 snap-start transition-transform duration-500 ease-out sm:h-[330px] sm:w-[520px]"
      style={{
        transform: isActive ? "scale(1)" : "scale(0.96)",
        opacity: isActive ? 1 : 0.72,
      }}
    >
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${item.title} experience card at ${item.company}. ${
          flipped ? "Showing details" : "Showing summary"
        }. Press to flip.`}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className="credit-card-scene h-full w-full cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
      >
        <div
          className={`credit-card-inner ${flipped ? "is-flipped" : ""}`}
          style={{
            boxShadow: isActive
              ? "0 26px 64px rgba(0,0,0,0.65), 0 0 42px rgba(255,59,29,0.2)"
              : "0 16px 42px rgba(0,0,0,0.55), 0 0 24px rgba(255,59,29,0.08)",
          }}
        >
          {/* FRONT FACE */}
          <div className="credit-card-face border border-[var(--line-strong)]">
            <CardBackdrop id={item.id} index={index} />
            <div className="credit-card-shine pointer-events-none absolute inset-0 z-10 rounded-[1rem]" />

            <div className="relative z-20 flex h-full flex-col justify-between px-6 py-5 sm:px-7 sm:py-6">
              <div className="flex items-start justify-between">
                <EmvChip />
                <div className="flex items-center gap-3">
                  <ContactlessWaves />
                  <CardBrand isAccent={index % 2 === 0} />
                </div>
              </div>

              <div className="my-auto py-2 text-center">
                {item.roleLines.map((line) => (
                  <p
                    key={line}
                    className="font-display uppercase leading-[0.98] tracking-[0.06em] text-[var(--foreground)] drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
                    style={{ fontSize: "clamp(1.35rem, 2.4vw, 1.9rem)" }}
                  >
                    {line}
                  </p>
                ))}
              </div>

              <div>
                <p className="mb-3 text-center font-mono text-[11px] tracking-[0.34em] text-[var(--foreground)]/30">
                  •••• •••• •••• {String(item.id).padStart(4, "0")}
                </p>

                <div className="flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
                      Organization
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold uppercase tracking-[0.06em] text-[var(--foreground)]">
                      {item.company}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
                      Valid Thru
                    </p>
                    <p className="mt-0.5 font-mono text-[12px] font-semibold tracking-wider text-[var(--accent)]">
                      {item.duration}
                    </p>
                  </div>
                </div>

                <p className="mt-2.5 text-center text-[9px] uppercase tracking-[0.2em] text-[var(--foreground)]/40">
                  Click or tap card to flip
                </p>
              </div>
            </div>
          </div>

          {/* BACK FACE */}
          <div className="credit-card-face credit-card-face--back border border-[var(--line-strong)] bg-[#0b0b0e]">
            {/* Signature magnetic stripe */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[var(--accent)] via-[var(--accent-2)] to-[var(--accent)]"
            />
            <CardBackdrop id={item.id + 100} index={index} />

            <div className="relative z-20 flex h-full flex-col px-5 pb-3.5 pt-4 sm:px-6">
              <div className="flex items-center gap-2.5 border-b border-[var(--line)] pb-2.5">
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[var(--line-strong)] bg-black/40">
                  <Building2 className="h-4 w-4 text-[var(--accent)]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[var(--foreground)]">
                    {item.company}
                  </p>
                  <p className="flex items-center gap-1 text-[11px] text-[var(--muted)]">
                    <Sparkles className="h-3 w-3 text-[var(--accent)]" />
                    <span>{item.duration}</span>
                  </p>
                </div>
              </div>

              <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                {item.title}
              </p>

              <ul className="hide-scrollbar mt-2 min-h-0 flex-1 space-y-1.5 overflow-y-auto pr-1">
                {item.responsibilities.map((point) => (
                  <li
                    key={point}
                    className="flex gap-2 text-[12px] leading-snug text-[var(--foreground)]/85"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-2.5 border-t border-[var(--line)] pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {item.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/12 px-2.5 py-0.5 text-[10px] font-medium text-[var(--foreground)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-2 flex items-center justify-center gap-1.5 text-[9px] uppercase tracking-[0.18em] text-[var(--muted)]">
                <RotateCcw className="h-3 w-3" />
                <span>Tap to flip back</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function CreditCardExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackWrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const wrap = trackWrapRef.current;
    const track = trackRef.current;
    if (!section || !wrap || !track) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const getDistance = () => {
        const extra = track.scrollWidth - wrap.clientWidth;
        return Math.max(0, extra);
      };

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(getDistance() + 420, 1100)}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
            const idx = Math.min(
              experience.length - 1,
              Math.round(self.progress * (experience.length - 1))
            );
            setActiveIndex(idx);
          },
        },
      });

      triggerRef.current = tween.scrollTrigger ?? null;

      return () => {
        triggerRef.current = null;
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { clearProps: "x" });
      };
    });

    return () => mm.revert();
  }, []);

  const goToCard = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(experience.length - 1, targetIdx));
    const st = triggerRef.current;
    if (st) {
      const ratio = experience.length > 1 ? clamped / (experience.length - 1) : 0;
      const scrollY = st.start + ratio * (st.end - st.start);
      window.scrollTo({ top: scrollY, behavior: "smooth" });
    } else if (trackWrapRef.current) {
      trackWrapRef.current.scrollTo({
        left: clamped * 540,
        behavior: "smooth",
      });
      setActiveIndex(clamped);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-[3.5rem] pt-[7.5rem]"
    >
      <div className="flex flex-col gap-[1.5rem] px-[var(--gutter)] sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow>Experience &amp; Milestones</Eyebrow>
          <RevealLines
            as="h2"
            lines={["Where I've built."]}
            className="mt-[1.5rem] font-display text-h2 uppercase leading-none tracking-[-0.01em] text-[var(--foreground)] sm:text-h1"
          />
          <RevealBlock delay={80}>
            <p className="mt-[1rem] text-body text-[var(--muted)]">
              Scroll down to slide through each card · Click or tap any card to flip it in 3D.
            </p>
          </RevealBlock>
        </div>

        <div className="flex items-center gap-[0.75rem]">
          <button
            type="button"
            onClick={() => goToCard(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous experience card"
            className="grid h-[2.75rem] w-[2.75rem] place-items-center rounded-full border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--foreground)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => goToCard(activeIndex + 1)}
            disabled={activeIndex === experience.length - 1}
            aria-label="Next experience card"
            className="grid h-[2.75rem] w-[2.75rem] place-items-center rounded-full border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--foreground)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-35"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Scroll-linked horizontal card track — centered so Card 1 -> 2 -> 3 each land dead-center */}
      <div
        ref={trackWrapRef}
        className="hide-scrollbar mt-[2.75rem] w-full overflow-x-auto md:overflow-hidden"
      >
        <div
          ref={trackRef}
          className="flex w-max snap-x snap-mandatory items-center gap-[3rem] px-[var(--gutter)] py-[1.5rem] md:px-[calc(50vw-260px)]"
        >
          {experience.map((item, i) => (
            <CreditExperienceCard
              key={item.id}
              item={item}
              index={i}
              isActive={i === activeIndex}
            />
          ))}
        </div>
      </div>

      {/* Scroll progress indicator */}
      <div className="mt-[2.25rem] flex items-center gap-[1.5rem] px-[var(--gutter)]">
        <div className="flex items-center gap-[1rem]">
          {experience.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goToCard(i)}
              className={`text-eyebrow font-medium uppercase tabular-nums tracking-[0.2em] transition-colors duration-300 ${
                i === activeIndex ? "text-[var(--accent)]" : "text-[var(--muted)]"
              }`}
            >
              0{i + 1}
            </button>
          ))}
        </div>
        <div className="relative h-px flex-1 overflow-hidden bg-[var(--line)]">
          <div
            aria-hidden="true"
            className="h-full bg-[var(--accent)] transition-[width] duration-150 ease-out"
            style={{ width: `${Math.max(8, progress * 100)}%` }}
          />
        </div>
        <span className="hidden text-eyebrow uppercase tracking-[0.2em] text-[var(--muted)] sm:inline">
          {experience[activeIndex]?.company}
        </span>
      </div>
    </section>
  );
}
