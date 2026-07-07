"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, CheckCircle, AlertCircle, Loader2, MessageCircle } from "lucide-react";
import Link from "next/link";
import { personalInfo, socialLinks } from "@/data/portfolio";
import SectionTitle from "@/components/ui/SectionTitle";
import SectionShell from "@/components/ui/SectionShell";
import { GithubIcon, LinkedinIcon, TwitterIcon, InstagramIcon } from "@/components/ui/SocialIcons";

const socialIcons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  twitter: TwitterIcon,
  instagram: InstagramIcon,
  mail: Mail,
};

type FormStatus = "idle" | "loading" | "success" | "fallback" | "error";

function buildMailtoLink(name: string, email: string, message: string) {
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  return `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
}

function buildWhatsAppLink(name: string, email: string, message: string) {
  const text = encodeURIComponent(
    `Hi Dhwanit, I'm ${name} (${email}).\n\n${message}`
  );
  return `${personalInfo.whatsapp}?text=${text}`;
}

function openExternal(url: string) {
  const opened = window.open(url, "_blank", "noopener,noreferrer");
  if (!opened) {
    window.location.href = url;
  }
}

const inputClass =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-yellow)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-yellow)]/30 disabled:opacity-60";

export default function LetsConnect() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const openFallbackChannels = () => {
    openExternal(buildWhatsAppLink(formState.name, formState.email, formState.message));
    setStatus("fallback");
    setTimeout(() => setStatus("idle"), 8000);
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
          openFallbackChannels();
          return;
        }

        setStatus("error");
        setErrorMessage(data.error ?? "Failed to send message.");
        return;
      }

      setStatus("success");
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      openFallbackChannels();
    }
  };

  return (
    <SectionShell id="connect" className="border-t border-[var(--border)] bg-[var(--bg-primary)]">
      <div className="mx-auto max-w-5xl">
        <SectionTitle label="Let's talk" />

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-[var(--text-primary)] md:text-3xl">
              Have a project in mind?
            </h3>
            <p className="mt-4 leading-relaxed text-[var(--text-secondary)]">
              I&apos;m always open to discussing AI products, full-stack collaborations,
              or freelance opportunities. Drop me a message and I&apos;ll get back to you soon.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="group flex items-center gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-yellow)] card-glow"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent-yellow)]">
                  <Mail className="h-5 w-5 text-[#0a0a0b]" />
                </div>
                <div>
                  <p className="font-mono text-xs text-[var(--text-muted)]">Email</p>
                  <p className="font-medium text-[var(--text-primary)]">{personalInfo.email}</p>
                </div>
              </a>

              <a
                href={personalInfo.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 transition-all hover:-translate-y-0.5 hover:border-[#25D366] card-glow"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#25D366]">
                  <MessageCircle className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-mono text-xs text-[var(--text-muted)]">WhatsApp</p>
                  <p className="font-medium text-[var(--text-primary)]">+91 90817 85154</p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--bg-elevated)]">
                  <MapPin className="h-5 w-5 text-[var(--text-primary)]" />
                </div>
                <div>
                  <p className="font-mono text-xs text-[var(--text-muted)]">Location</p>
                  <p className="font-medium text-[var(--text-primary)]">{personalInfo.location}</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <p className="mb-3 text-sm text-[var(--text-muted)]">Find me on</p>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => {
                  const Icon = socialIcons[social.icon];
                  return (
                    <Link
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] transition-all hover:border-[var(--accent-yellow)] hover:bg-[var(--accent-yellow)] hover:text-[#0a0a0b]"
                      aria-label={social.name}
                    >
                      <Icon className="h-4 w-4" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 md:p-8"
              autoComplete="off"
              data-lpignore="true"
              data-1p-ignore
            >
              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm text-[var(--text-secondary)]">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    autoComplete="name"
                    disabled={status === "loading"}
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm text-[var(--text-secondary)]">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    disabled={status === "loading"}
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm text-[var(--text-secondary)]">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    autoComplete="off"
                    disabled={status === "loading"}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Tell me about your project..."
                    className={`${inputClass} resize-none`}
                  />
                </div>
              </div>

              {status === "error" && errorMessage && (
                <div className="mt-4 space-y-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        openExternal(
                          buildWhatsAppLink(formState.name, formState.email, formState.message)
                        )
                      }
                      className="inline-flex items-center gap-2 font-medium text-red-100 underline underline-offset-2 hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send via WhatsApp
                    </button>
                    <a
                      href={buildMailtoLink(formState.name, formState.email, formState.message)}
                      className="inline-flex items-center gap-2 font-medium text-red-100 underline underline-offset-2 hover:text-white"
                    >
                      <Mail className="h-4 w-4" />
                      Email me directly
                    </a>
                  </div>
                </div>
              )}

              {status === "fallback" && (
                <div className="mt-4 space-y-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      WhatsApp opened with your message — tap <strong>Send</strong> to deliver it.
                      You can also email me directly.
                    </span>
                  </div>
                  <a
                    href={buildMailtoLink(formState.name, formState.email, formState.message)}
                    className="inline-flex items-center gap-2 font-medium text-amber-100 underline underline-offset-2 hover:text-white"
                  >
                    <Mail className="h-4 w-4" />
                    Open in email app instead
                  </a>
                </div>
              )}

              {status === "success" && (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-300">
                  <CheckCircle className="h-4 w-4 shrink-0" />
                  <span>Message sent! I&apos;ll get back to you soon.</span>
                </div>
              )}

              <motion.button
                type="submit"
                disabled={status === "loading"}
                whileHover={status !== "loading" ? { scale: 1.02 } : {}}
                whileTap={status !== "loading" ? { scale: 0.98 } : {}}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-yellow)] py-3.5 text-sm font-semibold text-[#0a0a0b] transition-shadow hover:shadow-[0_0_24px_rgba(255,222,89,0.35)] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : status === "success" ? (
                  <>
                    <CheckCircle className="h-4 w-4" />
                    Message Sent!
                  </>
                ) : status === "fallback" ? (
                  <>
                    <MessageCircle className="h-4 w-4" />
                    Check WhatsApp
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </SectionShell>
  );
}
