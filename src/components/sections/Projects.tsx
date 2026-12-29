"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Sprout,
  ShieldAlert,
  ShoppingBasket,
  Ticket,
  SearchCheck,
  Users,
} from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────
type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  accentColor: string;
  glowColor: string;
  featured?: boolean;
  liveUrl?: string;
  previewImage?: string;
  previewPosition?: "top" | "center";
};

export const projects: Project[] = [
  {
    id: "bhumi",
    title: "Bhumi",
    subtitle: "AgriTech Application",
    description:
      "Farmer-focused app that helps farmers manage their crops and identify crop damage through a crop detection system. Built for TetraTHON 2026 — reached the Top 10 finalists.",
    tech: ["Flutter", "Python", "Supabase"],
    accentColor: "#10b981",
    glowColor: "rgba(16,185,129,0.25)",
    featured: true,
  },
  {
    id: "venuza",
    title: "VENUZA",
    subtitle: "Full-Stack Event Booking Platform",
    description:
      "Modern event discovery and digital ticketing platform for concerts, conferences, sports, and theatre events with live seat availability, wishlist management, digital QR/barcode passes, and membership tiers.",
    tech: ["React", "Vite", "REST API", "MongoDB"],
    accentColor: "#ef4444",
    glowColor: "rgba(239,68,68,0.25)",
    liveUrl: "https://event-booking-hazel.vercel.app/",
    previewImage: "/projects/venuza/hero.png",
  },
  {
    id: "huddle",
    title: "Huddle",
    subtitle: "Full-Stack Social Community Platform",
    description:
      "Modern social community platform where ideas meet people. Share thoughts, photos, videos, and PDF slides, discover topics, bookmark posts, and connect via DMs with Google Sign-In and JWT auth.",
    tech: ["React", "Vite", "Material UI", "REST API", "JWT Auth"],
    accentColor: "#3b82f6",
    glowColor: "rgba(59,130,246,0.25)",
    liveUrl: "https://huddle-social-seven.vercel.app/",
    previewImage: "/projects/huddle/hero.png",
    previewPosition: "center",
  },
  {
    id: "storepilot",
    title: "StorePilot",
    subtitle: "Store Management System",
    description:
      "Business and inventory management app for grocery shopkeepers. Features inventory management, monthly sales analytics, expiry tracking, invoice generation, Khata management, and a Store Copilot assistant.",
    tech: ["MongoDB"],
    accentColor: "#f59e0b",
    glowColor: "rgba(245,158,11,0.25)",
  },
  {
    id: "durga",
    title: "DURGA",
    subtitle: "Women Safety Application",
    description:
      "Flutter mobile app for a women-safety and emergency-assistance solution, built for Smart India Hackathon (SIH).",
    tech: ["Flutter"],
    accentColor: "#a855f7",
    glowColor: "rgba(168,85,247,0.25)",
  },
  {
    id: "foundit",
    title: "FoundIt",
    subtitle: "AI Lost & Found Platform",
    description:
      "Responsive frontend for a lost-and-found platform that helps students recover lost belongings on campus using an AI-based matching approach.",
    tech: ["React", "TypeScript", "TailwindCSS", "REST API"],
    accentColor: "#06b6d4",
    glowColor: "rgba(6,182,212,0.25)",
  },
];

const projectIcons: Record<
  string,
  React.ComponentType<{ className?: string; style?: React.CSSProperties }>
> = {
  bhumi: Sprout,
  venuza: Ticket,
  huddle: Users,
  storepilot: ShoppingBasket,
  durga: ShieldAlert,
  foundit: SearchCheck,
};

// ─── Per-project SVG background patterns ─────────────────────────────────────
function BhumiPattern({ color }: { color: string }) {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 330 300" preserveAspectRatio="xMidYMid slice" fill="none">
      {[160, 180, 200, 220, 240, 260].map((y, i) => (
        <line key={i} x1="0" y1={y} x2="330" y2={y} stroke={color} strokeWidth="1" strokeDasharray="6 10" opacity={0.1 - i * 0.01} />
      ))}
      {[55, 105, 160, 215, 270].map((x, i) => (
        <g key={i} opacity={0.12}>
          <line x1={x} y1="245" x2={x} y2={195 - i * 4} stroke={color} strokeWidth="1.5" />
          <path d={`M${x} ${215 - i * 2} Q${x - 16} ${203 - i * 2} ${x - 7} ${193 - i * 2}`} stroke={color} strokeWidth="1" />
          <path d={`M${x} ${208 - i * 2} Q${x + 16} ${196 - i * 2} ${x + 7} ${186 - i * 2}`} stroke={color} strokeWidth="1" />
        </g>
      ))}
      <circle cx="280" cy="55" r="36" stroke={color} strokeWidth="1" opacity={0.08} />
      <circle cx="280" cy="55" r="20" stroke={color} strokeWidth="1.5" opacity={0.11} />
    </svg>
  );
}

function DurgaPattern({ color }: { color: string }) {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 330 300" preserveAspectRatio="xMidYMid slice" fill="none">
      {[28, 56, 84, 114, 148].map((r, i) => (
        <circle key={i} cx="275" cy="145" r={r} stroke={color} strokeWidth="1" opacity={0.09 - i * 0.012} />
      ))}
      <line x1="275" y1="145" x2="175" y2="55" stroke={color} strokeWidth="1" opacity={0.13} strokeLinecap="round" />
      <path d="M230 70 L268 70 L268 115 Q268 142 249 156 Q230 142 230 115 Z" stroke={color} strokeWidth="1.5" opacity={0.13} strokeLinejoin="round" />
      <circle cx="249" cy="108" r="4" stroke={color} strokeWidth="1.5" opacity={0.18} />
    </svg>
  );
}

function StorePilotPattern({ color }: { color: string }) {
  const bars = [
    { x: 35, h: 55 }, { x: 70, h: 90 }, { x: 105, h: 68 },
    { x: 140, h: 110 }, { x: 175, h: 82 }, { x: 210, h: 128 },
  ];
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 330 300" preserveAspectRatio="xMidYMid slice" fill="none">
      {[220, 195, 170, 145, 120].map((y, i) => (
        <line key={i} x1="25" y1={y} x2="260" y2={y} stroke={color} strokeWidth="0.6" opacity={0.08} />
      ))}
      {bars.map(({ x, h }, i) => (
        <rect key={i} x={x} y={220 - h} width="20" height={h} rx="3" stroke={color} strokeWidth="1" fill={color} fillOpacity={0.06} opacity={0.13} />
      ))}
      <polyline points={bars.map(({ x, h }) => `${x + 10},${220 - h}`).join(" ")} stroke={color} strokeWidth="1.5" opacity={0.16} strokeLinecap="round" strokeLinejoin="round" />
      {[100, 140, 180].map((y, i) => (
        <line key={i} x1="268" y1={y} x2="315" y2={y} stroke={color} strokeWidth="2" opacity={0.11} strokeLinecap="round" />
      ))}
    </svg>
  );
}

function VenuzaPattern({ color }: { color: string }) {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 330 300" preserveAspectRatio="xMidYMid slice" fill="none">
      <rect x="35" y="135" width="160" height="92" rx="10" stroke={color} strokeWidth="1.2" fill={color} fillOpacity={0.04} opacity={0.14} />
      <line x1="145" y1="135" x2="145" y2="227" stroke={color} strokeWidth="1" strokeDasharray="4 4" opacity={0.14} />
      {[150, 162, 174, 186, 198].map((y, i) => (
        <line key={i} x1="50" y1={y} x2={125 - (i % 2) * 20} y2={y} stroke={color} strokeWidth="1.5" opacity={0.12} strokeLinecap="round" />
      ))}
      {[155, 161, 167, 173, 179, 185, 191].map((y, i) => (
        <line key={i} x1="157" y1={y} x2="182" y2={y} stroke={color} strokeWidth={i % 2 === 0 ? "2" : "1"} opacity={0.14} />
      ))}
      <circle cx="265" cy="75" r="28" stroke={color} strokeWidth="1" opacity={0.1} />
      <circle cx="265" cy="75" r="14" stroke={color} strokeWidth="1.2" opacity={0.14} />
    </svg>
  );
}

function FoundItPattern({ color }: { color: string }) {
  const nodes = [
    { cx: 180, cy: 75 }, { cx: 270, cy: 58 }, { cx: 288, cy: 135 },
    { cx: 225, cy: 170 }, { cx: 145, cy: 150 }, { cx: 295, cy: 215 },
  ];
  const edges = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 4], [2, 5], [3, 5]];
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 330 300" preserveAspectRatio="xMidYMid slice" fill="none">
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a].cx} y1={nodes[a].cy} x2={nodes[b].cx} y2={nodes[b].cy} stroke={color} strokeWidth="0.9" opacity={0.1} strokeDasharray="4 5" />
      ))}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.cx} cy={n.cy} r="4" stroke={color} strokeWidth="1.2" fill={color} fillOpacity={0.08} opacity={0.15} />
      ))}
      <circle cx="80" cy="185" r="46" stroke={color} strokeWidth="1.5" opacity={0.12} />
      <circle cx="80" cy="185" r="30" stroke={color} strokeWidth="1" opacity={0.09} />
      <line x1="114" y1="219" x2="140" y2="245" stroke={color} strokeWidth="2.5" opacity={0.14} strokeLinecap="round" />
    </svg>
  );
}

function HuddlePattern({ color }: { color: string }) {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 330 300" preserveAspectRatio="xMidYMid slice" fill="none">
      <rect x="38" y="132" width="128" height="62" rx="14" stroke={color} strokeWidth="1.2" fill={color} fillOpacity={0.05} opacity={0.14} />
      <path d="M62 194 L54 210 L78 194" stroke={color} strokeWidth="1.2" fill={color} fillOpacity={0.05} opacity={0.14} strokeLinejoin="round" />
      {[152, 166, 178].map((y, i) => (
        <line key={i} x1="56" y1={y} x2={146 - i * 18} y2={y} stroke={color} strokeWidth="1.4" opacity={0.12} strokeLinecap="round" />
      ))}
      <rect x="158" y="190" width="132" height="58" rx="14" stroke={color} strokeWidth="1.2" fill={color} fillOpacity={0.04} opacity={0.12} />
      <path d="M262 248 L272 262 L248 248" stroke={color} strokeWidth="1.2" fill={color} fillOpacity={0.04} opacity={0.12} strokeLinejoin="round" />
      <circle cx="255" cy="72" r="26" stroke={color} strokeWidth="1" opacity={0.1} />
      <circle cx="232" cy="84" r="14" stroke={color} strokeWidth="1.1" opacity={0.12} />
      <circle cx="278" cy="86" r="12" stroke={color} strokeWidth="1.1" opacity={0.12} />
    </svg>
  );
}

const patternMap: Record<string, React.ComponentType<{ color: string }>> = {
  bhumi: BhumiPattern,
  venuza: VenuzaPattern,
  huddle: HuddlePattern,
  storepilot: StorePilotPattern,
  durga: DurgaPattern,
  foundit: FoundItPattern,
};

// ─── Expanded detail overlay ───────────────────────────────────────────────────
function ProjectDetail({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 z-50 flex flex-col overflow-hidden rounded-b-2xl rounded-tr-2xl"
      style={{
        background: `linear-gradient(160deg, #0f0f18 0%, #090910 60%, #060608 100%)`,
        borderTop: `2px solid ${project.accentColor}`,
      }}
      onClick={(e) => e.stopPropagation()}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background: `radial-gradient(ellipse 100% 55% at 50% 100%, ${project.glowColor}, transparent 70%)`,
        }}
        aria-hidden
      />
      <div className="relative z-10 flex h-full min-h-0 flex-col p-4">
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-white/[0.08] pb-3">
          <div>
            <p className="text-[14px] font-bold text-white">{project.title}</p>
            <p
              className="mt-0.5 font-mono text-[9px] uppercase tracking-widest"
              style={{ color: project.accentColor }}
            >
              {project.subtitle}
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/50 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Close details"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
        {project.previewImage && (
          <div className="mt-2.5 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-black/40">
            <img
              src={project.previewImage}
              alt={`${project.title} preview`}
              className={`h-[92px] w-full object-cover ${
                project.previewPosition === "center" ? "object-center" : "object-top"
              }`}
            />
          </div>
        )}
        <p className="hide-scrollbar mt-2.5 min-h-0 flex-1 overflow-y-auto text-[11px] leading-relaxed text-white/65">
          {project.description}
        </p>
        {project.tech.length > 0 && (
          <div className="mt-2.5 shrink-0">
            <p
              className="mb-1.5 font-mono text-[8px] font-medium uppercase tracking-[0.15em]"
              style={{ color: project.accentColor + "aa" }}
            >
              Stack
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full px-2 py-0.5 font-mono text-[8.5px] font-medium"
                  style={{
                    background: project.accentColor + "15",
                    border: `1px solid ${project.accentColor}30`,
                    color: project.accentColor + "dd",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
        {project.liveUrl && (
          <div className="mt-2.5 shrink-0 border-t border-white/[0.08] pt-2.5">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-medium text-white transition-opacity hover:opacity-90"
              style={{
                background: project.accentColor + "25",
                border: `1px solid ${project.accentColor}55`,
              }}
            >
              Live Demo
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ─── Folder-shaped Project Card ───────────────────────────────────────────────
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useCallback(() => setOpen((v) => !v), []);
  const Icon = projectIcons[project.id] ?? Sprout;
  const Pattern = patternMap[project.id];

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group/card relative shrink-0 w-[300px] sm:w-[330px]"
      style={{ height: 390 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Ambient glow behind folder on hover */}
      <div
        className="pointer-events-none absolute -inset-1 top-6 rounded-2xl opacity-0 transition-opacity duration-500"
        style={{
          opacity: hovered ? 0.9 : 0,
          boxShadow: `0 18px 50px ${project.glowColor}`,
        }}
        aria-hidden
      />

      {/* ── Folder Backplate + Tab ── */}
      <div className="relative flex h-full flex-col">
        {/* Top-left folder tab */}
        <div className="relative z-10 flex items-end">
          <div
            className="flex items-center gap-2 rounded-t-xl border border-b-0 px-4 py-2 transition-colors duration-300"
            style={{
              background: "linear-gradient(180deg, #161622 0%, #11111a 100%)",
              borderColor: hovered ? `${project.accentColor}66` : "rgba(255,255,255,0.09)",
            }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{
                background: project.accentColor,
                boxShadow: hovered ? `0 0 8px ${project.accentColor}` : "none",
              }}
            />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/70">
              {String(index + 1).padStart(2, "0")} / {project.id}
            </span>
          </div>
        </div>

        {/* Peeking inner "file" sheet (slides up slightly on hover) */}
        <motion.div
          className="pointer-events-none absolute inset-x-3 top-6 h-10 rounded-t-xl border"
          style={{
            background: `linear-gradient(180deg, ${project.accentColor}22 0%, #141420 100%)`,
            borderColor: `${project.accentColor}35`,
          }}
          animate={{ y: hovered ? -7 : 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden
        />

        {/* ── Main Folder Body ── */}
        <motion.div
          className="relative z-20 flex flex-1 cursor-pointer flex-col overflow-hidden rounded-b-2xl rounded-tr-2xl border"
          style={{
            background: "linear-gradient(160deg, #12121b 0%, #0a0a11 58%, #07070d 100%)",
            borderColor: hovered ? `${project.accentColor}55` : "rgba(255,255,255,0.09)",
            boxShadow: hovered
              ? `0 20px 50px rgba(0,0,0,0.65), inset 0 1px 0 ${project.accentColor}40`
              : "0 10px 30px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06)",
          }}
          animate={{ y: hovered ? -4 : 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          onClick={toggle}
          role="button"
          tabIndex={0}
          aria-expanded={open}
          aria-label={`${project.title} — ${open ? "Close" : "Open"} details`}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggle();
            }
          }}
        >
          {/* Content-related SVG background */}
          {Pattern && (
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-500"
              style={{ opacity: hovered ? 1 : 0.7 }}
              aria-hidden
            >
              <Pattern color={project.accentColor} />
            </div>
          )}

          {/* Subtle accent glow inside folder */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              opacity: hovered ? 0.85 : 0.25,
              background: `radial-gradient(ellipse 85% 55% at 50% 115%, ${project.glowColor}, transparent 70%)`,
            }}
            aria-hidden
          />

          {/* Folder crease line */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
            style={{
              background: `linear-gradient(90deg, ${project.accentColor}99 0%, ${project.accentColor}30 45%, transparent 100%)`,
            }}
            aria-hidden
          />

          {/* Content */}
          <div className="relative z-10 flex h-full flex-col p-6">
            {/* Top row: icon + featured badge */}
            <div className="flex items-start justify-between gap-3">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300"
                style={{
                  background: `linear-gradient(135deg, ${project.accentColor}22 0%, ${project.accentColor}0a 100%)`,
                  borderColor: `${project.accentColor}38`,
                  boxShadow: hovered ? `0 0 20px ${project.accentColor}30` : "none",
                }}
              >
                <Icon className="h-5 w-5" style={{ color: project.accentColor }} />
              </div>

              {project.featured && (
                <span
                  className="flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[8.5px] font-semibold uppercase tracking-wider"
                  style={{
                    background: `${project.accentColor}18`,
                    border: `1px solid ${project.accentColor}40`,
                    color: project.accentColor,
                  }}
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: project.accentColor }} />
                  Top 10
                </span>
              )}
            </div>

            {/* Title + subtitle */}
            <div className="mt-4">
              <h3 className="text-[20px] font-bold leading-tight tracking-tight text-white">
                {project.title}
              </h3>
              <p
                className="mt-1 font-mono text-[9px] font-medium uppercase tracking-[0.16em]"
                style={{ color: project.accentColor + "bb" }}
              >
                {project.subtitle}
              </p>
            </div>

            {/* Description */}
            <p className="mt-3 flex-1 text-[11.5px] leading-relaxed text-white/45 line-clamp-3">
              {project.description}
            </p>

            {/* Tech pills */}
            {project.tech.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tech.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full px-2.5 py-0.5 font-mono text-[9px]"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.09)",
                      color: "rgba(255,255,255,0.38)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
                {project.tech.length > 3 && (
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono text-[9px]"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      color: "rgba(255,255,255,0.26)",
                    }}
                  >
                    +{project.tech.length - 3}
                  </span>
                )}
              </div>
            )}

            {/* Bottom CTA */}
            <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3.5">
              <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-white/25">
                Open folder
              </span>
              <div
                className="flex h-6 w-6 items-center justify-center rounded-full border transition-all duration-300"
                style={{
                  borderColor: `${project.accentColor}${hovered ? "80" : "35"}`,
                  color: `${project.accentColor}${hovered ? "ff" : "70"}`,
                  transform: hovered ? "scale(1.15)" : "scale(1)",
                }}
              >
                <ArrowUpRight className="h-3 w-3" />
              </div>
            </div>
          </div>

          {/* Detail overlay */}
          <AnimatePresence>
            {open && (
              <ProjectDetail project={project} onClose={() => setOpen(false)} />
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.article>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────
export default function Projects() {
  const trackRef = useRef<HTMLDivElement>(null);

  const slide = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -360 : 360, behavior: "smooth" });
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-[var(--border)] py-20 md:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(180deg, #06060A 0%, #08080f 50%, #06060A 100%)" }}
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-30" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle 360px at 8% 30%, rgba(139,92,246,0.07), transparent 70%), radial-gradient(circle 320px at 92% 55%, rgba(6,182,212,0.07), transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10"
        >
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-yellow)] shadow-[0_0_10px_rgba(255,222,89,0.5)]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Projects
              </span>
            </div>
            <h2 className="text-[clamp(2.5rem,8vw,4.5rem)] font-bold leading-[0.95] tracking-tight text-[var(--text-primary)]">
              Things I&apos;ve built
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] md:text-base">
              Use the arrows to slide through projects.{" "}
              <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]/60">
                Click any card to explore →
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => slide("left")}
              aria-label="Previous projects"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-yellow)] hover:text-[var(--accent-yellow)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => slide("right")}
              aria-label="Next projects"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-yellow)] hover:text-[var(--accent-yellow)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scrollable track — extra bottom padding so stacked layers aren't clipped */}
      <div
        ref={trackRef}
        className="hide-scrollbar relative z-10 flex w-full flex-row flex-nowrap items-start gap-6 overflow-x-auto px-6 pb-10 pt-4 md:px-12 lg:px-20"
      >
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
