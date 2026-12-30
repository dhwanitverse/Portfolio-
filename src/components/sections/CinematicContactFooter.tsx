"use client";

import React, { useState } from "react";
import { AlertCircle, ArrowUpRight, Check, CheckCircle, Copy, Loader2, Send } from "lucide-react";
import { footerSocials, personalInfo } from "@/data/portfolio";
import { Eyebrow, RevealBlock, RevealLines } from "@/components/ui/RevealPrimitives";

type FormStatus = "idle" | "loading" | "success" | "fallback" | "error";

function buildWhatsAppLink(name: string, email: string, message: string) {
  const text = encodeURIComponent(
    `Hi Dhwanit, I'm ${name} (${email}).\n\n${message}`
  );
  return `${personalInfo.whatsapp}?text=${text}`;
}

export default function CinematicContactFooter() {
  const [formOpen, setFormOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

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
      className="px-[var(--gutter)] pt-[var(--section)]"
    >
      <Eyebrow>Let&apos;s Build</Eyebrow>

      <RevealLines
        as="h2"
        lines={["Have something worth", "building together?"]}
        className="mt-[1.5rem] max-w-[18ch] font-display text-h1 uppercase leading-[0.95] tracking-[-0.01em] text-[var(--foreground)] sm:text-display"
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
              className="inline-flex items-center gap-[0.75rem] border border-[var(--line-strong)] px-[1.5rem] py-[0.875rem] text-eyebrow font-medium uppercase tracking-[0.18em] text-[var(--foreground)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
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

      {/* Footer bar */}
      <div className="mt-[var(--section)] grid grid-cols-1 gap-[2.5rem] border-t border-[var(--line)] py-[3rem] lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-display text-h2 uppercase leading-none tracking-[-0.01em] text-[var(--foreground)]">
            {personalInfo.name}
          </p>
          <p className="mt-[1rem] text-eyebrow uppercase tracking-[0.22em] text-[var(--muted)]">
            Designed &amp; built in {personalInfo.location}.
          </p>
        </div>

        <nav aria-label="Social links" className="lg:col-span-3">
          <ul className="flex flex-col gap-[0.75rem]">
            {footerSocials.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center text-body text-[var(--muted)] transition-colors duration-300 hover:text-[var(--foreground)]"
                >
                  <span
                    aria-hidden="true"
                    className="mr-0 inline-block h-px w-0 bg-[var(--accent)] transition-all duration-300 ease-out group-hover:mr-[0.75rem] group-hover:w-[1.5rem]"
                  />
                  <span>{social.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3 lg:text-right">
          <p className="text-eyebrow uppercase tracking-[0.18em] text-[var(--muted)]">
            © 2026 {personalInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
