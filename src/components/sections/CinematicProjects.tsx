"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Layers, Sparkles, X } from "lucide-react";
import { projects } from "@/components/sections/Projects";
import LiquidImage from "@/components/ui/LiquidImage";
import { Eyebrow, RevealBlock, RevealLines } from "@/components/ui/RevealPrimitives";

type FilterCategory = "All" | "Full-Stack" | "AI / ML" | "Mobile";

const FILTERS: FilterCategory[] = ["All", "Full-Stack", "AI / ML", "Mobile"];

interface ProjectDetails {
  year: string;
  outcome: string;
  category: Exclude<FilterCategory, "All">;
  image: string;
  gallery?: string[];
  role: string;
  highlights: string[];
}

const PROJECT_DETAILS: Record<string, ProjectDetails> = {
  bhumi: {
    year: "2026",
    outcome: "Top 10 — TetraTHON",
    category: "AI / ML",
    image: "/projects/bhumi/hero.jpg",
    role: "Mobile & AI Engineering",
    highlights: [
      "Built during a 36-hour Indo-French AI Innovation Sprint (Navrachana University × ISEN Méditerranée, France).",
      "Helps farmers track crop health and detect crop damage using an AI-assisted detection workflow.",
      "Ranked among the Top 10 finalist teams out of all participating squads.",
    ],
  },
  venuza: {
    year: "2025",
    outcome: "Live Platform",
    category: "Full-Stack",
    image: "/projects/venuza/hero.png",
    gallery: [
      "/projects/venuza/hero.png",
      "/projects/venuza/discovery.png",
      "/projects/venuza/booking.png",
    ],
    role: "Full-Stack Development",
    highlights: [
      "Discover concerts, conferences, sports, and theatre events with live seat availability.",
      "End-to-end digital booking flow with wishlist management, membership tiers, and QR/barcode passes.",
      "Deployed live on Vercel with a responsive, fast React + REST API + MongoDB stack.",
    ],
  },
  huddle: {
    year: "2025",
    outcome: "Live Platform",
    category: "Full-Stack",
    image: "/projects/huddle/hero.png",
    role: "Full-Stack Development",
    highlights: [
      "Community platform for sharing posts, photos, videos, and PDF slides across curated topics.",
      "Includes bookmarking, topic discovery, direct messages, Google Sign-In, and JWT authentication.",
      "Live and publicly accessible on Vercel.",
    ],
  },
  storepilot: {
    year: "2025",
    outcome: "Inventory & Copilot",
    category: "Full-Stack",
    image: "/logos/storepilot.png",
    role: "Product & Backend Engineering",
    highlights: [
      "Designed for grocery shopkeepers to streamline stock, expiry alerts, and monthly sales analytics.",
      "Includes invoice generation, customer Khata tracking, and an embedded Store Copilot assistant.",
      "Backed by MongoDB for flexible product and ledger data modeling.",
    ],
  },
  durga: {
    year: "2024",
    outcome: "SIH Project",
    category: "Mobile",
    image: "/projects/durga/hero.jpg",
    role: "Flutter Mobile Development",
    highlights: [
      "Built for Smart India Hackathon (SIH) focused on rapid women-safety and emergency assistance.",
      "Cross-platform Flutter architecture designed for quick, low-friction SOS triggers.",
      "Clean, high-contrast interface tailored for stressful real-world scenarios.",
    ],
  },
  foundit: {
    year: "2024",
    outcome: "AI Matching",
    category: "AI / ML",
    image: "/logos/foundit.png",
    role: "Frontend & AI Workflow",
    highlights: [
      "Campus lost-and-found platform helping students report and recover belongings quickly.",
      "Designed around an AI-assisted matching flow connecting lost and found reports.",
      "Built with React, TypeScript, Tailwind CSS, and REST APIs.",
    ],
  },
};

export default function CinematicProjects() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeShot, setActiveShot] = useState(0);

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === "All") return true;
    return PROJECT_DETAILS[project.id]?.category === activeFilter;
  });

  const selectedIndex = projects.findIndex((p) => p.id === selectedId);
  const selectedProject = selectedIndex >= 0 ? projects[selectedIndex] : null;
  const selectedDetails = selectedProject ? PROJECT_DETAILS[selectedProject.id] : null;
  const galleryImages = selectedDetails?.gallery ?? (selectedDetails ? [selectedDetails.image] : []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null);
    };
    if (selectedId) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedId]);

  const openProject = (id: string) => {
    setSelectedId(id);
    setActiveShot(0);
  };

  const openNextProject = () => {
    if (selectedIndex < 0) return;
    const next = projects[(selectedIndex + 1) % projects.length];
    openProject(next.id);
  };

  return (
    <>
      <section id="projects" className="px-[var(--gutter)] py-[var(--section)]">
        {/* Header + interactive filter tabs */}
        <div className="flex flex-col gap-[2rem] lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Selected Projects</Eyebrow>
            <RevealLines
              as="h2"
              lines={["Ideas turned", "into reality."]}
              className="mt-[1.5rem] max-w-[14ch] font-display text-h2 uppercase leading-[0.95] tracking-[-0.01em] text-[var(--foreground)] sm:text-h1"
            />
          </div>

          <div className="flex flex-col items-start gap-[1.25rem] lg:items-end">
            <p className="text-eyebrow uppercase tabular-nums tracking-[0.22em] text-[var(--muted)]">
              {String(filteredProjects.length).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")} Projects
            </p>

            {/* Filter tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-[0.5rem] border border-[var(--line)] bg-[var(--surface)] p-[0.35rem]"
            >
              {FILTERS.map((tab) => {
                const isActive = tab === activeFilter;
                return (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab)}
                    className={`px-[1rem] py-[0.55rem] text-eyebrow font-medium uppercase tracking-[0.16em] transition-all duration-300 ${
                      isActive
                        ? "bg-[var(--accent)] text-[var(--background)]"
                        : "text-[var(--muted)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Staggered editorial 2-col grid with scroll parallax */}
        <ul className="mt-[4rem] grid grid-cols-1 gap-x-[var(--gutter)] gap-y-[4.5rem] md:grid-cols-2">
          {filteredProjects.map((project, i) => {
            const details = PROJECT_DETAILS[project.id];
            const isOdd = i % 2 === 1;
            const globalIndex = projects.findIndex((p) => p.id === project.id) + 1;

            return (
              <li
                key={project.id}
                data-parallax-card={isOdd ? "odd" : "even"}
                className={`will-change-transform ${isOdd ? "md:mt-[6rem]" : ""}`}
              >
                <RevealBlock delay={isOdd ? 120 : 0}>
                  <article className="group relative flex flex-col">
                    {/* Clickable visual frame */}
                    <button
                      type="button"
                      onClick={() => openProject(project.id)}
                      aria-label={`Open case study for ${project.title}`}
                      className="relative block w-full cursor-pointer overflow-hidden rounded-[0.25rem] border border-[var(--line)] bg-[var(--surface)] text-left transition-colors duration-300 hover:border-[var(--accent)]/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                    >
                      <LiquidImage
                        src={details?.image}
                        alt={`${project.title} preview`}
                        objectPosition={project.previewPosition ?? "center top"}
                        maxScale={26}
                        placeholderLabel={project.title}
                        placeholderSub={project.subtitle}
                        placeholderTags={project.tech.join(" · ")}
                        className="aspect-[16/11] w-full"
                      />

                      {/* Floating top metadata bar */}
                      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between p-[1.15rem]">
                        <span className="border border-white/15 bg-black/60 px-[0.65rem] py-[0.3rem] font-display text-[1rem] leading-none tracking-[0.04em] text-[var(--foreground)] backdrop-blur-sm">
                          0{globalIndex}
                        </span>
                        <span className="border border-[var(--accent)]/40 bg-black/65 px-[0.7rem] py-[0.35rem] text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[var(--accent)] backdrop-blur-sm">
                          {details?.outcome ?? "Shipped"}
                        </span>
                      </div>

                      {/* Bottom hover cue */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/40 to-transparent px-[1.25rem] pb-[1.1rem] pt-[2.5rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <span className="text-eyebrow font-medium uppercase tracking-[0.2em] text-[var(--foreground)]">
                          View Case Study
                        </span>
                        <span className="grid h-[2.25rem] w-[2.25rem] place-items-center rounded-full bg-[var(--accent)] text-[var(--background)]">
                          <ArrowUpRight className="h-[1.05rem] w-[1.05rem]" strokeWidth={2.25} />
                        </span>
                      </div>
                    </button>

                    {/* Editorial metadata row */}
                    <div className="mt-[1.4rem] flex items-start justify-between gap-[1.25rem] border-t border-[var(--line)] pt-[1.2rem]">
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => openProject(project.id)}
                          className="inline-flex cursor-pointer items-center gap-[0.45rem] text-left font-sans text-h3 font-semibold tracking-[-0.01em] text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--accent)]"
                        >
                          <span>{project.title}</span>
                          <ArrowUpRight className="h-[0.85em] w-[0.85em] text-[var(--accent)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </button>
                        <p className="mt-[0.45rem] max-w-[44ch] text-body text-[var(--muted)]">
                          {project.description}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="text-eyebrow uppercase tabular-nums tracking-[0.18em] text-[var(--muted)]">
                          {details?.year ?? "2025"}
                        </p>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="mt-[0.55rem] inline-flex items-center gap-[0.25rem] text-[0.75rem] font-medium uppercase tracking-[0.16em] text-[var(--foreground)] underline decoration-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent)]"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="h-[0.85em] w-[0.85em]" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Tech pills */}
                    <div className="mt-[1rem] flex flex-wrap gap-[0.45rem]">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[var(--line)] bg-[var(--surface)] px-[0.65rem] py-[0.28rem] text-[0.72rem] uppercase tracking-[0.14em] text-[var(--muted)] transition-colors duration-300 group-hover:border-[var(--line-strong)] group-hover:text-[var(--foreground)]/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </RevealBlock>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Case Study Modal */}
      {selectedProject && selectedDetails && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-[1rem] backdrop-blur-md sm:p-[2rem]"
          onClick={() => setSelectedId(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="hide-scrollbar relative max-h-[92vh] w-full max-w-[60rem] overflow-y-auto border border-[var(--line-strong)] bg-[#0b0b0e] shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Top close bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[var(--line)] bg-[#0b0b0e]/90 px-[1.5rem] py-[1rem] backdrop-blur-md sm:px-[2rem]">
              <div className="flex items-center gap-[0.75rem]">
                <span className="h-[0.45rem] w-[0.45rem] rounded-full bg-[var(--accent)]" />
                <span className="text-eyebrow uppercase tracking-[0.22em] text-[var(--muted)]">
                  Case Study · 0{selectedIndex + 1}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close case study"
                className="grid h-[2.25rem] w-[2.25rem] cursor-pointer place-items-center rounded-full border border-[var(--line-strong)] text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--background)]"
              >
                <X className="h-[1.05rem] w-[1.05rem]" />
              </button>
            </div>

            {/* Hero image / Gallery */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--surface)]">
              <img
                src={galleryImages[activeShot] ?? selectedDetails.image}
                alt={`${selectedProject.title} screenshot ${activeShot + 1}`}
                className="h-full w-full object-cover object-top"
              />
            </div>

            {galleryImages.length > 1 && (
              <div className="flex gap-[0.65rem] border-b border-[var(--line)] px-[1.5rem] py-[0.85rem] sm:px-[2rem]">
                {galleryImages.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveShot(idx)}
                    className={`h-[3.25rem] w-[5.25rem] cursor-pointer overflow-hidden border transition-all ${
                      idx === activeShot
                        ? "border-[var(--accent)] opacity-100"
                        : "border-[var(--line)] opacity-55 hover:opacity-90"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${selectedProject.title} thumbnail ${idx + 1}`}
                      className="h-full w-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Case study details */}
            <div className="p-[1.5rem] sm:p-[2.5rem]">
              <div className="flex flex-wrap items-end justify-between gap-[1.25rem]">
                <div>
                  <p className="text-eyebrow uppercase tracking-[0.22em] text-[var(--accent)]">
                    {selectedProject.subtitle}
                  </p>
                  <h3
                    id="case-study-title"
                    className="mt-[0.5rem] font-display text-h2 uppercase leading-none tracking-[-0.01em] text-[var(--foreground)] sm:text-h1"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-eyebrow uppercase tracking-[0.18em] text-[var(--muted)]">
                    {selectedDetails.year} · {selectedDetails.role}
                  </p>
                  <p className="mt-[0.35rem] text-eyebrow font-medium uppercase tracking-[0.18em] text-[var(--accent)]">
                    {selectedDetails.outcome}
                  </p>
                </div>
              </div>

              <p className="mt-[1.75rem] max-w-[60ch] text-lead text-[var(--foreground)]/85">
                {selectedProject.description}
              </p>

              {/* Highlights */}
              <div className="mt-[2.25rem] border-t border-[var(--line)] pt-[1.75rem]">
                <p className="flex items-center gap-[0.5rem] text-eyebrow font-medium uppercase tracking-[0.2em] text-[var(--muted)]">
                  <Sparkles className="h-[0.9rem] w-[0.9rem] text-[var(--accent)]" />
                  <span>Key Highlights</span>
                </p>
                <ul className="mt-[1rem] space-y-[0.75rem]">
                  {selectedDetails.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-[0.75rem] text-body text-[var(--foreground)]/85"
                    >
                      <span className="mt-[0.55rem] h-[0.38rem] w-[0.38rem] shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech stack */}
              <div className="mt-[2rem] border-t border-[var(--line)] pt-[1.5rem]">
                <p className="flex items-center gap-[0.5rem] text-eyebrow font-medium uppercase tracking-[0.2em] text-[var(--muted)]">
                  <Layers className="h-[0.9rem] w-[0.9rem] text-[var(--accent)]" />
                  <span>Built With</span>
                </p>
                <div className="mt-[0.85rem] flex flex-wrap gap-[0.5rem]">
                  {selectedProject.tech.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[var(--accent)]/35 bg-[var(--accent)]/12 px-[0.85rem] py-[0.35rem] text-eyebrow uppercase tracking-[0.14em] text-[var(--foreground)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-[2.5rem] flex flex-wrap items-center justify-between gap-[1rem] border-t border-[var(--line)] pt-[1.75rem]">
                <div className="flex flex-wrap gap-[0.85rem]">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-[0.5rem] bg-[var(--accent)] px-[1.5rem] py-[0.8rem] text-eyebrow font-medium uppercase tracking-[0.18em] text-[var(--background)] transition-colors hover:bg-[var(--accent-2)]"
                    >
                      <span>Visit Live Site</span>
                      <ArrowUpRight className="h-[1rem] w-[1rem]" />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={openNextProject}
                  className="inline-flex cursor-pointer items-center gap-[0.5rem] border border-[var(--line-strong)] px-[1.35rem] py-[0.8rem] text-eyebrow font-medium uppercase tracking-[0.18em] text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span>Next Project</span>
                  <ArrowRight className="h-[0.95rem] w-[0.95rem]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
