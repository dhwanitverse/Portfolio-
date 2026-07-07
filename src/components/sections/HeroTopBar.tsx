"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { socialLinks } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon, TwitterIcon, InstagramIcon } from "@/components/ui/SocialIcons";

const icons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  twitter: TwitterIcon,
  instagram: InstagramIcon,
};

const headerSocials = socialLinks.filter((s) => s.icon !== "mail");

export default function HeroTopBar() {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
      setDate(
        now.toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
        })
      );
    };
    update();
    const interval = setInterval(update, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative z-20 flex items-start justify-between gap-3 px-4 pt-5 sm:px-6 sm:pt-6 md:px-10 md:pt-8 lg:px-16">
      <p className="shrink-0 text-sm font-semibold sm:text-base md:text-lg">
        <span className="mr-1.5 inline-block">👋</span>
        <span className="text-[var(--accent-yellow)]">Hello!</span>
      </p>

      <div className="flex min-w-0 items-start gap-2 sm:gap-4 md:gap-5">
        <div className="flex items-center gap-1 sm:gap-1.5 md:gap-2">
          {headerSocials.map((social) => {
            const Icon = icons[social.icon as keyof typeof icons];
            if (!Icon) return null;
            return (
              <Link
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-muted)] transition-all hover:bg-white/5 hover:text-[var(--accent-yellow)] sm:h-8 sm:w-8"
                aria-label={social.name}
              >
                <Icon className="h-[15px] w-[15px] md:h-4 md:w-4" />
              </Link>
            );
          })}
        </div>

        {time && (
          <div
            className="hidden border-l border-[var(--border)] pl-4 text-right sm:block"
            suppressHydrationWarning
          >
            <p className="font-mono text-xs font-medium text-[var(--text-primary)] md:text-sm">
              {time}
            </p>
            <p className="font-mono text-[10px] text-[var(--text-muted)] md:text-xs">
              {date}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
