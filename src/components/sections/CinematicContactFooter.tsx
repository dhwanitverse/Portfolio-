"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowUp,
  ArrowUpRight,
  Check,
  CheckCircle,
  Copy,
  Loader2,
  MapPin,
  Send,
} from "lucide-react";
import { footerSocials, personalInfo } from "@/data/portfolio";
import { Eyebrow, RevealBlock, RevealLines } from "@/components/ui/RevealPrimitives";

type FormStatus = "idle" | "loading" | "success" | "fallback" | "error";

const FOOTER_NAV = [
  { label: "Story", href: "#story" },
  { label: "Projects", href: "#projects" },
  { label: "Impact", href: "#impact" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

function buildWhatsAppLink(name: string, email: string, message: string) {
  const text = encodeURIComponent(
    `Hi Dhwanit, I'm ${name} (${email}).\n\n${message}`
  );
  return `${personalInfo.whatsapp}?text=${text}`;
}

export default function CinematicContactFooter() {
  const [formOpen, setFormOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState("");
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(formatted.toUpperCase());
      } catch {
        setIstTime("");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    personalInfo.email
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable; leave silently
    }
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      const data = await response.json();

      if (!response.ok) {
        if (data.code === "MISSING_API_KEY" || response.status === 503) {
          window.open(
            buildWhatsAppLink(formState.name, formState.email, formState.message),
            "_blank",
            "noopener,noreferrer"
          );
          setStatus("fallback");
          setTimeout(() => setStatus("idle"), 7000);
          return;
        }
        setStatus("error");
        setErrorMessage(data.error ?? "Failed to send message.");
        return;
      }

      setStatus("success");
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 6000);
    } catch {
      setStatus("error");
      setErrorMessage("Could not send right now. Please try email or WhatsApp.");
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[var(--line)] px-[var(--gutter)] pt-[var(--section)]"
    >
      {/* Subtle bottom crimson glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[36vh]"
        style={{
          background:
            "radial-gradient(60% 80% at 50% 100%, rgba(255,59,29,0.12), transparent 72%)",
        }}
      />

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-[1rem]">
          <Eyebrow>Let&apos;s Build</Eyebrow>
          <span className="inline-flex items-center gap-[0.5rem] rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-[0.9rem] py-[0.4rem] text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[var(--foreground)]/85">
            <span
              aria-hidden="true"
              className="h-[0.45rem] w-[0.45rem] rounded-full bg-[var(--accent)]"
            />
            <span>Available for Internships &amp; Freelance</span>
          </span>
        </div>

        <RevealLines
          as="h2"
          lines={["Have something worth", "building together?"]}
          className="mt-[1.75rem] max-w-[18ch] font-display text-h1 uppercase leading-[0.95] tracking-[-0.01em] text-[var(--foreground)] sm:text-display"
        />

        <RevealBlock delay={90}>
          <p className="mt-[2rem] max-w-[44ch] text-lead text-[var(--muted)]">
            Open to internships, freelance projects, AI systems, and ambitious collaborations. I read every message I&apos;m sent.
          </p>
        </RevealBlock>

        <RevealBlock delay={160}>
          <div className="mt-[3rem] flex flex-col items-start gap-[2rem]">
            <a
              href={gmailComposeUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-baseline gap-[0.75rem] break-all font-sans text-h3 font-semibold tracking-[-0.01em] text-[var(--foreground)] transition-all duration-[340ms] ease-out hover:translate-x-[14px] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:gap-[1rem] sm:text-h1"
            >
              <span>{personalInfo.email}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="inline-block h-[0.8em] w-[0.8em] shrink-0 text-[var(--accent)] transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:translate-x-1"
                strokeWidth={2.25}
              />
            </a>

            <div className="flex flex-wrap items-center gap-[1rem]">
              <button
                type="button"
                onClick={() => setFormOpen((prev) => !prev)}
                className="inline-flex items-center gap-[0.75rem] border border-[var(--line-strong)] bg-[var(--surface)] px-[1.5rem] py-[0.875rem] text-eyebrow font-medium uppercase tracking-[0.18em] text-[var(--foreground)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Send className="h-[0.95rem] w-[0.95rem]" />
                <span>{formOpen ? "Hide Message Form" : "Send a Direct Message"}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-[0.65rem] border border-[var(--line)] px-[1.35rem] py-[0.875rem] text-eyebrow font-medium uppercase tracking-[0.18em] text-[var(--muted)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--foreground)]"
              >
                {copied ? (
                  <>
                    <Check className="h-[0.95rem] w-[0.95rem] text-[var(--accent)]" />
                    <span className="text-[var(--foreground)]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-[0.95rem] w-[0.95rem]" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {formOpen && (
              <form
                onSubmit={handleSubmit}
                className="mt-[0.5rem] w-full max-w-[42rem] border border-[var(--line)] bg-[var(--surface)] p-[2rem]"
              >
                <div className="grid grid-cols-1 gap-[1.25rem] sm:grid-cols-2">
                  <label className="flex flex-col gap-[0.5rem]">
                    <span className="text-eyebrow uppercase tracking-[0.18em] text-[var(--muted)]">
                      Name
                    </span>
                    <input
                      required
                      type="text"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      placeholder="Your name"
                      className="border border-[var(--line)] bg-[var(--background)] px-[1rem] py-[0.75rem] text-body text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-[0.5rem]">
                    <span className="text-eyebrow uppercase tracking-[0.18em] text-[var(--muted)]">
                      Email
                    </span>
                    <input
                      required
                      type="email"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                      className="border border-[var(--line)] bg-[var(--background)] px-[1rem] py-[0.75rem] text-body text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="mt-[1.25rem] flex flex-col gap-[0.5rem]">
                  <span className="text-eyebrow uppercase tracking-[0.18em] text-[var(--muted)]">
                    Message
                  </span>
                  <textarea
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                    placeholder="Tell me about your project, role, or idea..."
                    className="resize-none border border-[var(--line)] bg-[var(--background)] px-[1rem] py-[0.75rem] text-body text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </label>

                <div className="mt-[1.5rem] flex flex-wrap items-center gap-[1rem]">
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex items-center gap-[0.65rem] bg-[var(--accent)] px-[1.75rem] py-[0.875rem] text-eyebrow font-medium uppercase tracking-[0.18em] text-[var(--background)] transition-colors duration-300 hover:bg-[var(--accent-2)] disabled:opacity-60"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-[1rem] w-[1rem] animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-[0.95rem] w-[0.95rem]" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  {status === "success" && (
                    <span className="inline-flex items-center gap-[0.5rem] text-body text-emerald-400">
                      <CheckCircle className="h-[1rem] w-[1rem]" />
                      Message sent successfully.
                    </span>
                  )}

                  {status === "fallback" && (
                    <span className="text-body text-[var(--muted)]">
                      Opened WhatsApp so you can send your message directly.
                    </span>
                  )}

                  {status === "error" && (
                    <span className="inline-flex items-center gap-[0.5rem] text-body text-[var(--accent)]">
                      <AlertCircle className="h-[1rem] w-[1rem]" />
                      {errorMessage}
                    </span>
                  )}
                </div>
              </form>
            )}
          </div>
        </RevealBlock>

        {/* Structured 4-column editorial footer grid */}
        <div className="mt-[6rem] grid grid-cols-1 gap-[3rem] border-t border-[var(--line)] py-[3.5rem] sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Live Local Time */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-[0.85rem]">
              <span className="grid h-[2.5rem] w-[2.5rem] place-items-center rounded-full border border-[var(--line-strong)] font-sans text-eyebrow font-semibold text-[var(--foreground)]">
                DP
              </span>
              <p className="font-display text-h3 uppercase leading-none tracking-[-0.01em] text-[var(--foreground)]">
                {personalInfo.name}
              </p>
            </div>
            <p className="mt-[1.25rem] max-w-[34ch] text-body text-[var(--muted)]">
              CSE (Data Science) student building full-stack web &amp; mobile products, AI systems, and digital content.
            </p>
            <div className="mt-[1.5rem] inline-flex items-center gap-[0.5rem] text-eyebrow uppercase tracking-[0.18em] text-[var(--muted)]">
              <MapPin className="h-[0.9rem] w-[0.9rem] text-[var(--accent)]" />
              <span>{personalInfo.location}</span>
              {istTime && (
                <>
                  <span className="opacity-40">·</span>
                  <span className="tabular-nums text-[var(--foreground)]/80">
                    {istTime} IST
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Index navigation */}
          <nav aria-label="Footer navigation" className="lg:col-span-2">
            <p className="text-eyebrow font-medium uppercase tracking-[0.22em] text-[var(--foreground)]">
              Index
            </p>
            <ul className="mt-[1.25rem] flex flex-col gap-[0.65rem]">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleScrollTo(e, item.href)}
                    className="group inline-flex items-center text-body text-[var(--muted)] transition-colors duration-300 hover:text-[var(--foreground)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mr-0 inline-block h-px w-0 bg-[var(--accent)] transition-all duration-300 ease-out group-hover:mr-[0.65rem] group-hover:w-[1.15rem]"
                    />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect socials */}
          <nav aria-label="Social links" className="lg:col-span-3">
            <p className="text-eyebrow font-medium uppercase tracking-[0.22em] text-[var(--foreground)]">
              Connect
            </p>
            <ul className="mt-[1.25rem] flex flex-col gap-[0.65rem]">
              {footerSocials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-[0.4rem] text-body text-[var(--muted)] transition-colors duration-300 hover:text-[var(--foreground)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mr-0 inline-block h-px w-0 bg-[var(--accent)] transition-all duration-300 ease-out group-hover:mr-[0.45rem] group-hover:w-[1.15rem]"
                    />
                    <span>{social.name}</span>
                    <ArrowUpRight className="h-[0.85em] w-[0.85em] opacity-0 transition-all duration-300 group-hover:text-[var(--accent)] group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Back to top */}
          <div className="flex flex-col items-start gap-[0.85rem] lg:col-span-2 lg:items-end">
            <a
              href="#top"
              onClick={(e) => handleScrollTo(e, "#top")}
              aria-label="Back to top"
              className="group inline-flex h-[4rem] w-[4rem] items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--foreground)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--background)]"
            >
              <ArrowUp className="h-[1.25rem] w-[1.25rem] transition-transform duration-300 group-hover:-translate-y-0.5" />
            </a>
            <p className="text-eyebrow uppercase tracking-[0.2em] text-[var(--muted)] lg:text-right">
              Back to top
            </p>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="flex flex-col items-start justify-between gap-[0.75rem] border-t border-[var(--line)] py-[1.75rem] sm:flex-row sm:items-center">
          <p className="text-eyebrow uppercase tracking-[0.18em] text-[var(--muted)]">
            © 2026 {personalInfo.name}. All rights reserved.
          </p>
          <p className="text-eyebrow uppercase tracking-[0.18em] text-[var(--muted)]">
            Designed &amp; engineered in {personalInfo.location}
          </p>
        </div>

        {/* Oversized subtle display watermark */}
        <div
          data-parallax-watermark
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden whitespace-nowrap pb-[1.25rem] pt-[1rem] text-center font-display uppercase leading-[0.88] tracking-[-0.02em] text-[var(--foreground)]/[0.045] will-change-transform"
          style={{ fontSize: "clamp(2.8rem, 10.6vw, 12rem)" }}
        >
          {personalInfo.firstName} {personalInfo.lastName}
          <span className="text-[var(--accent)]/65">.</span>
        </div>
      </div>
    </footer>
  );
}
