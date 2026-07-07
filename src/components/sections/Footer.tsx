"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { footerMarquee, footerSocials } from "@/data/portfolio";
import {
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
  InstagramIcon,
  WhatsappIcon,
} from "@/components/ui/SocialIcons";

const socialIcons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  twitter: TwitterIcon,
  instagram: InstagramIcon,
  whatsapp: WhatsappIcon,
};

function FooterMarquee({
  text,
  reverse = false,
  muted = false,
  duration,
}: {
  text: string | string[];
  reverse?: boolean;
  muted?: boolean;
  duration?: string;
}) {
  const unit = Array.isArray(text)
    ? text.map((part) => `${part} | `).join("")
    : `${text} | `;
  const track = unit.repeat(8);
  const animationDuration = duration ?? (reverse ? "38s" : "32s");

  return (
    <div className="w-full overflow-hidden py-1">
      <div
        className={`flex w-max whitespace-nowrap ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
        style={{ animationDuration }}
      >
        <span
          className={`px-4 font-bold tracking-tight md:px-6 ${
            muted
              ? "text-3xl text-[var(--text-muted)]/50 md:text-5xl lg:text-6xl"
              : "text-4xl text-[var(--text-primary)] md:text-6xl lg:text-7xl"
          }`}
        >
          {track}
        </span>
        <span
          aria-hidden
          className={`px-4 font-bold tracking-tight md:px-6 ${
            muted
              ? "text-3xl text-[var(--text-muted)]/50 md:text-5xl lg:text-6xl"
              : "text-4xl text-[var(--text-primary)] md:text-6xl lg:text-7xl"
          }`}
        >
          {track}
        </span>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--border)] bg-[var(--bg-primary)] pb-32 pt-14 md:pt-20">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-sm text-[var(--text-muted)] md:text-base"
        >
          Connect with me on:
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-5 flex flex-wrap items-center justify-center gap-3 md:mt-6 md:gap-4"
        >
          {footerSocials.map((social, i) => {
            const Icon = socialIcons[social.icon];
            return (
              <motion.div
                key={social.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.06 }}
              >
                <Link
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-all duration-300 hover:border-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)] md:h-12 md:w-12"
                >
                  <Icon className="h-[18px] w-[18px] md:h-5 md:w-5" />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-14 w-full space-y-2 md:mt-20"
      >
        <FooterMarquee text={footerMarquee.line1} duration="85s" />
        <FooterMarquee text={footerMarquee.line2} reverse muted duration="60s" />
      </motion.div>
    </footer>
  );
}
