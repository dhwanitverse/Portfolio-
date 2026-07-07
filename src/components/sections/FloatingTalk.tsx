"use client";

import { motion } from "framer-motion";
import { useLenis, scrollToSection } from "@/components/providers/SmoothScroll";

function TalkButton({ className, size = "md" }: { className?: string; size?: "md" | "sm" }) {
  const lenis = useLenis();

  const handleClick = () => {
    scrollToSection(lenis, "connect", -96);
  };

  const isSmall = size === "sm";

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 2, type: "spring" }}
      whileHover={isSmall ? undefined : { scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className={className}
      aria-label="Scroll to contact section"
    >
      <motion.span
        animate={
          isSmall
            ? undefined
            : {
                boxShadow: [
                  "0 4px 20px rgba(0,0,0,0.15)",
                  "0 8px 30px rgba(0,0,0,0.2)",
                  "0 4px 20px rgba(0,0,0,0.15)",
                ],
              }
        }
        transition={isSmall ? undefined : { duration: 2, repeat: Infinity }}
        className={`flex items-center gap-2 rounded-full bg-[var(--text-primary)] font-semibold text-white ${
          isSmall ? "px-4 py-2.5 text-xs shadow-lg" : "gap-2.5 px-6 py-3.5 text-sm"
        }`}
      >
        <span className={`relative flex ${isSmall ? "h-1.5 w-1.5" : "h-2 w-2"}`}>
          {!isSmall && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
          )}
          <span
            className={`relative inline-flex rounded-full bg-green-400 ${
              isSmall ? "h-1.5 w-1.5" : "h-2 w-2"
            }`}
          />
        </span>
        Let&apos;s talk
      </motion.span>
    </motion.button>
  );
}

export default function FloatingTalk() {
  return (
    <>
      <div className="fixed right-6 bottom-8 z-50 hidden md:block">
        <TalkButton />
      </div>

      <div className="fixed right-4 bottom-[4.5rem] z-50 md:hidden">
        <TalkButton size="sm" />
      </div>
    </>
  );
}
