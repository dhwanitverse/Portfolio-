"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import {
  heroIntro,
  personalInfo,
  techStackCategories,
} from "@/data/portfolio";
import HeroParallaxPortrait from "@/components/ui/HeroParallaxPortrait";
import {
  Eyebrow,
  RevealBlock,
  RevealLines,
} from "@/components/ui/RevealPrimitives";
import CinematicPreloader from "@/components/sections/CinematicPreloader";
import CinematicNav, { type NavItem } from "@/components/sections/CinematicNav";
import CinematicProjects from "@/components/sections/CinematicProjects";
import CreditCardExperience from "@/components/sections/CreditCardExperience";
import CinematicContactFooter from "@/components/sections/CinematicContactFooter";

const NAV_ITEMS: NavItem[] = [
  { label: "Story", href: "#story" },
  { label: "Projects", href: "#projects" },
  { label: "Impact", href: "#impact" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const HERO_ROLES = ["Developer", "Builder", "AI Engineer", "Creator"];

const MARQUEE_WORDS = [
  "Build Bold",
  "Full Stack",
  "Applied AI",
  "Mobile Apps",
  "Ship The Future",
];

const PRINCIPLES = [
  {
    index: "01",
    title: "Full-stack web & mobile",
    body: "From responsive React and Next.js interfaces to Flutter mobile apps and FastAPI backends — built end to end.",
  },
  {
    index: "02",
    title: "Applied AI & automation",
    body: "Working with Generative AI, LLMs, LangChain, RAG, prompt engineering, and business workflows in Zoho CRM & Deluge.",
  },
  {
    index: "03",
    title: "Ship real products",
    body: "Turning hackathon sprints like TetraTHON 2026 and SIH into working platforms like Bhumi, VENUZA, and Huddle.",
  },
  {
    index: "04",
    title: "Learn & build loudly",
    body: "Pursuing B.Tech CSE (Data Science) at SAL College of Engineering while creating digital content and shipping consistently.",
  },
];

const IMPACT_STATS = [
  { value: "6", label: "Projects built" },
  { value: "Top 10", label: "Finalist at TetraTHON 2026" },
  { value: "2", label: "Internships" },
  { value: "40+", label: "Technologies & tools used" },
];

export default function Portfolio() {
  const lenisRef = useRef<Lenis | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const heroGlowRef = useRef<HTMLDivElement | null>(null);
  const heroTopRef = useRef<HTMLDivElement | null>(null);
  const heroNameRef = useRef<HTMLHeadingElement | null>(null);
  const heroScrollCueRef = useRef<HTMLButtonElement | null>(null);
  const [heroReady, setHeroReady] = useState(false);

  // Rem-based adaptive grid scale-up above 1920px
  useEffect(() => {
    const FONT_BASE = 16;
    const BASE_W = 1920;
    const COEF = 0.6666;

    const applyAdaptiveGrid = () => {
      const w = window.innerWidth;
      const reduction = ((BASE_W - w) / BASE_W) * 100 * COEF;
      const size = FONT_BASE - (FONT_BASE * reduction) / 100;
      if (size > FONT_BASE) {
        document.documentElement.style.fontSize = `${size}px`;
      } else {
        document.documentElement.style.removeProperty("font-size");
      }
    };

    applyAdaptiveGrid();
    window.addEventListener("resize", applyAdaptiveGrid);
    return () => window.removeEventListener("resize", applyAdaptiveGrid);
  }, []);

  // Lenis smooth scroll
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const id = requestAnimationFrame(() => setHeroReady(true));
      return () => cancelAnimationFrame(id);
    }

    const lenis = new Lenis({ smoothWheel: true });
    lenisRef.current = lenis;
    lenis.stop();
    lenis.on("scroll", ScrollTrigger.update);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handlePreloaderDone = useCallback(() => {
    setHeroReady(true);
    lenisRef.current?.start();
    window.requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  // Multi-layer scroll + subtle mouse parallax for the Hero section
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const st = {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 0.4,
      };

      if (heroGlowRef.current) {
        gsap.to(heroGlowRef.current, { y: 160, opacity: 0.25, ease: "none", scrollTrigger: st });
      }
      if (heroNameRef.current) {
        gsap.to(heroNameRef.current, { y: 110, opacity: 0.65, ease: "none", scrollTrigger: st });
      }
      if (heroTopRef.current) {
        gsap.to(heroTopRef.current, { y: -48, opacity: 0.15, ease: "none", scrollTrigger: st });
      }
      if (heroScrollCueRef.current) {
        gsap.to(heroScrollCueRef.current, { y: -24, opacity: 0, ease: "none", scrollTrigger: st });
      }
    }, hero);

    const isDesktop =
      window.innerWidth > 768 && window.matchMedia("(hover: hover)").matches;
    const onMouseMove = (e: MouseEvent) => {
      if (!isDesktop || !heroNameRef.current) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      gsap.to(heroNameRef.current, {
        x: -nx * 14,
        marginBottom: -ny * 6,
        duration: 0.8,
        ease: "power2.out",
        overwrite: "auto",
      });
    };
    if (isDesktop) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
    }

    return () => {
      if (isDesktop) window.removeEventListener("mousemove", onMouseMove);
      ctx.revert();
    };
  }, []);

  // Subtle scroll-linked parallax on Projects columns and Impact figures
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const isDesktop = window.innerWidth >= 768;
    if (!isDesktop) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-parallax-card]").forEach((el) => {
        const isOdd = el.dataset.parallaxCard === "odd";
        gsap.fromTo(
          el,
          { y: isOdd ? 56 : 20 },
          {
            y: isOdd ? -28 : -14,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax-stat]").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 18 + i * 10 },
          {
            y: -10 - i * 4,
            ease: "none",
            scrollTrigger: {
              trigger: "#impact",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.45,
            },
          }
        );
      });

      gsap.fromTo(
        "[data-parallax-watermark]",
        { y: 42, opacity: 0.55 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "#contact",
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.5,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const handleNavigate = useCallback((href: string) => {
    if (href === "#top") {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const target = document.querySelector(href);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement);
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const firstNameLetters = Array.from(personalInfo.firstName.toUpperCase());
  const lastNameLetters = Array.from(personalInfo.lastName.toUpperCase());

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <CinematicPreloader onComplete={handlePreloaderDone} />
      <CinematicNav items={NAV_ITEMS} onNavigate={handleNavigate} />

      <main className="relative w-full overflow-x-hidden">
        {/* ─── 1. HERO ──────────────────────────────────────────────────────── */}
        <section
          ref={heroRef}
          id="top"
          className="hero-section relative flex flex-col overflow-hidden"
        >
          {/* Subtle atmospheric backdrop glow behind the giant name */}
          <div
            ref={heroGlowRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[72vh] will-change-transform"
            style={{
              background:
                "radial-gradient(60% 55% at 50% 85%, rgba(255, 59, 29, 0.16), transparent 70%)",
            }}
          />

          {/* ── MOBILE HERO (< md): Natural tight editorial composition — zero overlap ── */}
          <div
            className="relative z-10 flex w-full flex-col px-[20px] md:hidden"
            style={{
              paddingTop: "calc(92px + env(safe-area-inset-top))",
              paddingBottom: "calc(22px + env(safe-area-inset-bottom))",
            }}
          >
            {/* 1. Role typography */}
            <h2
              className="font-display uppercase leading-[1.0] tracking-[-0.01em] text-[var(--foreground)]"
              style={{ fontSize: "clamp(2.25rem, 11vw, 3.35rem)" }}
            >
              {HERO_ROLES.map((role, i) => (
                <span key={`m-${role}`} className="block overflow-hidden">
                  <span
                    className={`reveal-line ${heroReady ? "is-visible" : ""}`}
                    style={{
                      transitionDuration: "720ms",
                      transitionDelay: heroReady ? `${140 + i * 70}ms` : "0ms",
                    }}
                  >
                    {role}
                  </span>
                </span>
              ))}
            </h2>

            {/* 2. Introduction paragraph — dedicated clear area */}
            <p
              className="mt-[0.95rem] max-w-[36ch] text-[#c8c6be]"
              style={{
                fontSize: "clamp(0.88rem, 3.7vw, 0.98rem)",
                lineHeight: 1.58,
                opacity: heroReady ? 1 : 0,
                transform: heroReady ? "translateY(0)" : "translateY(12px)",
                transitionProperty: "opacity, transform",
                transitionDuration: "500ms",
                transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                transitionDelay: heroReady ? "300ms" : "0ms",
              }}
            >
              CSE (Data Science) student at SAL College of Engineering, Ahmedabad (2025–2027). I build full-stack web and mobile apps, AI-powered systems, and digital content.
            </p>

            {/* 3. Centered portrait with smooth CSS alpha mask blending bottom into #08080a */}
            <div
              className="relative mx-auto mt-[0.85rem] w-[min(66vw,235px)]"
              style={{
                opacity: heroReady ? 1 : 0,
                transitionProperty: "opacity",
                transitionDuration: "680ms",
                transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                transitionDelay: heroReady ? "220ms" : "0ms",
              }}
            >
              <img
                src="/dhwanit-hero-hd.png?v=1"
                alt={`${personalInfo.name} portrait`}
                className="mx-auto block h-auto w-full object-contain object-bottom"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, #000000 0%, #000000 60%, rgba(0,0,0,0.45) 82%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, #000000 0%, #000000 60%, rgba(0,0,0,0.45) 82%, transparent 100%)",
                }}
              />
            </div>

            {/* 4. Oversized red name — visually connected just below blended portrait */}
            <h1
              aria-label={personalInfo.name}
              className="mt-[-0.65rem] flex w-full flex-col items-center overflow-hidden font-display uppercase leading-[0.88] tracking-[-0.015em] text-[var(--accent)]"
              style={{ fontSize: "clamp(3.15rem, 18vw, 5.4rem)" }}
            >
              <span className="block overflow-hidden whitespace-nowrap" aria-hidden="true">
                {firstNameLetters.map((letter, i) => (
                  <span
                    key={`mf-${i}`}
                    className={heroReady ? "letter-rise" : "inline-block opacity-0"}
                    style={{ animationDelay: `${i * 48}ms` }}
                  >
                    {letter}
                  </span>
                ))}
              </span>
              <span className="block overflow-hidden whitespace-nowrap" aria-hidden="true">
                {lastNameLetters.map((letter, i) => (
                  <span
                    key={`ml-${i}`}
                    className={heroReady ? "letter-rise" : "inline-block opacity-0"}
                    style={{ animationDelay: `${220 + i * 48}ms` }}
                  >
                    {letter}
                  </span>
                ))}
              </span>
            </h1>

            {/* 5. Compact independent scroll indicator */}
            <button
              type="button"
              onClick={() => handleNavigate("#story")}
              className="mt-[1.25rem] inline-flex w-fit items-center gap-[0.65rem] py-[0.25rem] text-[0.72rem] font-medium uppercase tracking-[0.22em] text-[#b4b2aa] transition-opacity duration-[520ms] ease-out hover:text-[var(--foreground)]"
              style={{
                opacity: heroReady ? 1 : 0,
                transitionDelay: heroReady ? "760ms" : "0ms",
              }}
            >
              <span aria-hidden="true" className="block h-px w-[2rem] bg-[var(--accent)]" />
              <span>Scroll to enter</span>
            </button>
          </div>

          {/* ── DESKTOP HERO (>= md): Preserved layered editorial composition ── */}
          <div
            ref={heroTopRef}
            className="relative z-30 hidden flex-row items-start justify-between gap-[1.5rem] px-[var(--gutter)] pt-[7.5rem] will-change-transform md:flex lg:pt-[5.75rem]"
          >
            <h2 className="font-display text-h2 uppercase leading-[1.05] tracking-[-0.01em] text-[var(--foreground)]">
              {HERO_ROLES.map((role, i) => (
                <span key={role} className="block overflow-hidden">
                  <span
                    className={`reveal-line ${heroReady ? "is-visible" : ""}`}
                    style={{
                      transitionDuration: "760ms",
                      transitionDelay: heroReady ? `${160 + i * 80}ms` : "0ms",
                    }}
                  >
                    {role}
                  </span>
                </span>
              ))}
            </h2>

            <p
              className="max-w-[26rem] text-right text-body text-[var(--muted)] transition-all duration-[520ms] ease-out"
              style={{
                opacity: heroReady ? 1 : 0,
                transform: heroReady ? "translateY(0)" : "translateY(16px)",
                transitionDelay: heroReady ? "360ms" : "0ms",
              }}
            >
              CSE (Data Science) student at SAL College of Engineering, Ahmedabad (2025–2027). I build full-stack web and mobile apps, AI-powered systems, and digital content.
            </p>
          </div>

          {/* Giant two-line accent-red name (desktop) */}
          <h1
            ref={heroNameRef}
            aria-label={personalInfo.name}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden translate-y-[6%] flex-col items-center font-display text-hero uppercase leading-[0.78] tracking-[-0.01em] text-[var(--accent)] will-change-transform md:flex"
          >
            <span className="block overflow-hidden whitespace-nowrap" aria-hidden="true">
              {firstNameLetters.map((letter, i) => (
                <span
                  key={`f-${i}`}
                  className={heroReady ? "letter-rise" : "inline-block opacity-0"}
                  style={{
                    animationDelay: `${i * 52}ms`,
                  }}
                >
                  {letter}
                </span>
              ))}
            </span>
            <span className="block overflow-hidden whitespace-nowrap" aria-hidden="true">
              {lastNameLetters.map((letter, i) => (
                <span
                  key={`l-${i}`}
                  className={heroReady ? "letter-rise" : "inline-block opacity-0"}
                  style={{
                    animationDelay: `${240 + i * 52}ms`,
                  }}
                >
                  {letter}
                </span>
              ))}
            </span>
          </h1>

          {/* Hero portrait cutout — desktop only (mobile renders in stacked flow above) */}
          <div className="hidden md:block">
            <HeroParallaxPortrait
              src="/dhwanit-hero-hd.png?v=1"
              alt={`${personalInfo.name} portrait`}
              ready={heroReady}
            />
          </div>

          {/* Bottom gradient melt (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] hidden h-[26vh] md:block"
            style={{
              background: "linear-gradient(to bottom, transparent, #08080a)",
            }}
          />

          {/* Scroll cue (desktop) */}
          <button
            ref={heroScrollCueRef}
            type="button"
            onClick={() => handleNavigate("#story")}
            className="absolute bottom-[2rem] left-[var(--gutter)] z-30 hidden items-center gap-[0.75rem] text-eyebrow uppercase tracking-[0.22em] text-[var(--muted)] transition-opacity duration-[520ms] ease-out hover:text-[var(--foreground)] will-change-transform md:flex"
            style={{
              opacity: heroReady ? 1 : 0,
              transitionDelay: heroReady ? "850ms" : "0ms",
            }}
          >
            <span aria-hidden="true" className="block h-px w-[2.5rem] bg-[var(--accent)]" />
            <span>Scroll to enter</span>
          </button>
        </section>

        {/* ─── 2. MARQUEE ───────────────────────────────────────────────────── */}
        <section
          aria-label="Operating principles"
          className="overflow-hidden border-y border-[var(--line)] py-[2rem]"
        >
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center" aria-hidden={dup === 1}>
                {MARQUEE_WORDS.map((word) => (
                  <span key={`${dup}-${word}`} className="flex items-center">
                    <span className="whitespace-nowrap font-display text-h2 uppercase tracking-[-0.01em] text-[var(--foreground)]">
                      {word}
                    </span>
                    <span
                      aria-hidden="true"
                      className="mx-[2rem] inline-block h-[0.625rem] w-[0.625rem] shrink-0 rounded-full bg-[var(--accent)]"
                    />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ─── 3. STORY ─────────────────────────────────────────────────────── */}
        <section
          id="story"
          className="px-[var(--gutter)] py-[var(--section)]"
        >
          <div className="grid grid-cols-1 gap-[3rem] lg:grid-cols-12 lg:gap-[var(--gutter)]">
            <div className="lg:col-span-6">
              <div className="lg:sticky lg:top-[7.5rem]">
                <Eyebrow>The Story</Eyebrow>
                <RevealLines
                  as="h2"
                  lines={["Curiosity is a", "competitive", "advantage."]}
                  className="mt-[1.5rem] max-w-[16ch] font-display text-h2 uppercase leading-[0.95] tracking-[-0.01em] text-[var(--foreground)] sm:text-h1"
                />
                <RevealBlock delay={100}>
                  <p className="mt-[2rem] max-w-[46ch] text-lead text-[var(--muted)]">
                    {heroIntro}
                  </p>
                </RevealBlock>
              </div>
            </div>

            <div className="lg:col-span-6 lg:pt-[0.5rem]">
              <ul>
                {PRINCIPLES.map((item, i) => (
                  <li key={item.index}>
                    <RevealBlock delay={i * 90}>
                      <div
                        className={`grid grid-cols-[auto_1fr] gap-x-[1.5rem] border-t border-[var(--line)] py-[2rem] ${
                          i === PRINCIPLES.length - 1
                            ? "border-b border-[var(--line)]"
                            : ""
                        }`}
                      >
                        <span className="font-sans text-h3 font-semibold tabular-nums text-[var(--accent)]">
                          {item.index}
                        </span>
                        <div>
                          <h3 className="font-sans text-h3 font-semibold tracking-[-0.01em] text-[var(--foreground)]">
                            {item.title}
                          </h3>
                          <p className="mt-[0.75rem] max-w-[44ch] text-body text-[var(--muted)]">
                            {item.body}
                          </p>
                        </div>
                      </div>
                    </RevealBlock>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ─── 4. PROJECTS (Interactive filter + case study modal) ──────────── */}
        <CinematicProjects />

        {/* ─── 5. IMPACT (By The Numbers) ───────────────────────────────────── */}
        <section
          id="impact"
          className="px-[var(--gutter)] py-[var(--section)]"
        >
          <Eyebrow>By The Numbers</Eyebrow>
          <RevealLines
            as="h2"
            lines={["The journey, measured."]}
            className="mt-[1.5rem] font-display text-h2 uppercase leading-none tracking-[-0.01em] text-[var(--foreground)]"
          />

          <dl className="mt-[4rem] grid grid-cols-1 border-t border-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`border-b border-[var(--line)] py-[2.5rem] lg:py-[3rem] ${
                  i % 2 === 1 ? "sm:border-l sm:border-[var(--line)] sm:pl-[2rem]" : ""
                } ${
                  i > 0
                    ? "lg:border-l lg:border-[var(--line)] lg:pl-[2rem]"
                    : "lg:border-l-0 lg:pl-0"
                }`}
              >
                <RevealBlock delay={i * 110}>
                  <div
                    data-parallax-stat
                    className="group flex flex-col gap-[1rem] will-change-transform"
                  >
                    <dd className="font-display text-display leading-none tracking-[-0.01em] text-[var(--foreground)] transition-colors duration-[340ms] ease-out group-hover:text-[var(--accent)]">
                      {stat.value}
                    </dd>
                    <dt className="max-w-[20ch] text-body uppercase tracking-[0.14em] text-[var(--muted)]">
                      {stat.label}
                    </dt>
                  </div>
                </RevealBlock>
              </div>
            ))}
          </dl>
        </section>

        {/* ─── 6. EXPERIENCE (3D Flipping Credit Cards) ────────────────────── */}
        <CreditCardExperience />

        {/* ─── 7. SKILLS ────────────────────────────────────────────────────── */}
        <section
          id="skills"
          className="px-[var(--gutter)] py-[var(--section)]"
        >
          <Eyebrow>My Toolkit</Eyebrow>
          <RevealLines
            as="h2"
            lines={["Built with", "the right tools."]}
            className="mt-[1.5rem] font-display text-h2 uppercase leading-[0.95] tracking-[-0.01em] text-[var(--foreground)] sm:text-h1"
          />

          <div className="mt-[4rem] grid grid-cols-1 gap-x-[var(--gutter)] md:grid-cols-2">
            {techStackCategories.map((category, i) => (
              <RevealBlock key={category.label} delay={i * 70}>
                <div className="border-t border-[var(--line)] py-[2rem]">
                  <h3 className="font-sans text-h3 font-semibold tracking-[-0.01em] text-[var(--foreground)]">
                    {category.label}
                  </h3>
                  <p className="mt-[0.75rem] text-body text-[var(--muted)]">
                    {category.items.join(" · ")}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </section>

        {/* ─── 8. CONTACT & FOOTER ──────────────────────────────────────────── */}
        <CinematicContactFooter />
      </main>
    </div>
  );
}
