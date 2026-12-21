"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { personalInfo, rotatingWords, heroIntro } from "@/data/portfolio";
import Terminal from "@/components/sections/Terminal";
import WaveName from "@/components/ui/WaveName";
import HeroWaveMarquee from "@/components/sections/HeroWaveMarquee";
import HeroTopBar from "@/components/sections/HeroTopBar";
import { useLenis, scrollToSection } from "@/components/providers/SmoothScroll";

export default function Hero() {
  const lenis = useLenis();
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = rotatingWords[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText.length < word.length) {
      timeout = setTimeout(() => {
        setDisplayText(word.slice(0, displayText.length + 1));
      }, 70);
    } else if (!isDeleting && displayText.length === word.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayText(word.slice(0, displayText.length - 1));
      }, 40);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, wordIndex]);

  return (
    <>
      <section className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-[var(--bg-primary)] pb-24 sm:pb-28 md:pb-[120px]">
        <HeroTopBar />
        <HeroWaveMarquee />

        <div className="relative z-20 flex flex-1 flex-col items-center justify-center px-4 py-6 pt-2 sm:px-6 sm:py-8 md:px-8 md:py-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="relative z-10 w-full max-w-6xl"
          >
            <WaveName
              line1={personalInfo.firstName}
              line2={personalInfo.lastName}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="relative z-20 mt-4 max-w-[90%] px-2 text-center text-sm text-[var(--text-muted)] sm:mt-6 sm:max-w-xl sm:px-0 md:text-base"
          >
            {personalInfo.tagline}
          </motion.p>
        </div>
      </section>

      <motion.button
        type="button"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, duration: 0.4 }}
        onClick={() => scrollToSection(lenis, "hero-intro")}
        aria-label="Scroll to introduction"
        className="hero-scroll-fab fixed bottom-24 left-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#1a1a1a]/90 text-white/70 shadow-[0_8px_24px_rgba(0,0,0,0.4)] backdrop-blur-md transition-colors hover:border-white/20 hover:text-white sm:bottom-20 sm:left-5 sm:h-11 sm:w-11 md:bottom-6 md:left-6"
      >
        <motion.span
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center justify-center"
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.button>

      <section
        id="hero-intro"
        className="content-wrap border-t border-[var(--border)] bg-[var(--bg-primary)] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-lg leading-relaxed text-[var(--text-secondary)] sm:text-xl md:text-2xl lg:text-[1.65rem] lg:leading-snug">
              <span className="mr-1">👋</span>
              {heroIntro}
            </p>

            <div className="mt-6 border-l-2 border-[var(--accent-yellow)] pl-4 sm:mt-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-base font-semibold tracking-tight text-white sm:text-lg">
                {personalInfo.title.split(" | ").map((role, i, arr) => (
                  <span key={role} className="inline-flex items-center gap-3">
                    <span>{role}</span>
                    {i < arr.length - 1 && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-yellow)] shadow-[0_0_8px_rgba(255,222,89,0.7)]" />
                    )}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-6 text-lg leading-relaxed text-[var(--text-secondary)] md:text-xl">
              Specialized in building intelligent, scalable products
              <br className="hidden sm:block" />
              {" "}that prioritize{" "}
              <span className="highlight-yellow inline-block min-w-[150px] font-semibold">
                {displayText}
                <span className="cursor-blink ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-[#0a0a0b]" />
              </span>
              .
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <Terminal />
          </motion.div>
        </div>
      </section>
    </>
  );
}
