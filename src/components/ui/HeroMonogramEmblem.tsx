"use client";

import React, { useEffect, useRef } from "react";

interface HeroMonogramEmblemProps {
  ready: boolean;
}

export default function HeroMonogramEmblem({ ready }: HeroMonogramEmblemProps) {
  const coinRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const targetRef = useRef({ rx: 0, ry: 0, tx: 0, ty: 0, sx: 50, sy: 50 });
  const currentRef = useRef({ rx: 0, ry: 0, tx: 0, ty: 0, sx: 50, sy: 50 });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop =
      window.innerWidth > 768 && window.matchMedia("(hover: hover)").matches;
    if (reduced || !isDesktop) return;

    const tick = () => {
      const c = currentRef.current;
      const t = targetRef.current;
      const ease = 0.08;

      c.rx += (t.rx - c.rx) * ease;
      c.ry += (t.ry - c.ry) * ease;
      c.tx += (t.tx - c.tx) * ease;
      c.ty += (t.ty - c.ty) * ease;
      c.sx += (t.sx - c.sx) * ease;
      c.sy += (t.sy - c.sy) * ease;

      if (coinRef.current) {
        coinRef.current.style.transform = `perspective(1000px) translate3d(${c.tx.toFixed(
          2
        )}px, ${c.ty.toFixed(2)}px, 0) rotateX(${c.rx.toFixed(
          2
        )}deg) rotateY(${c.ry.toFixed(2)}deg)`;
      }

      if (sheenRef.current) {
        sheenRef.current.style.background = `radial-gradient(circle at ${c.sx.toFixed(
          1
        )}% ${c.sy.toFixed(
          1
        )}%, rgba(255,255,255,0.22) 0%, rgba(255,59,29,0.16) 28%, transparent 62%)`;
      }

      const settled =
        Math.abs(t.rx - c.rx) < 0.03 &&
        Math.abs(t.ry - c.ry) < 0.03 &&
        Math.abs(t.tx - c.tx) < 0.05 &&
        Math.abs(t.ty - c.ty) < 0.05;

      if (!settled) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    const kick = () => {
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetRef.current = {
        rx: -ny * 16,
        ry: nx * 18,
        tx: nx * 14,
        ty: ny * 10,
        sx: 50 + nx * 38,
        sy: 50 + ny * 38,
      };
      kick();
    };

    const onLeave = () => {
      targetRef.current = { rx: 0, ry: 0, tx: 0, ty: 0, sx: 50, sy: 50 };
      kick();
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none z-20 flex items-center justify-center"
      style={{
        position: "absolute",
        left: "50%",
        top: "30%",
        transform: "translate(-50%, -50%)",
        width: "clamp(170px, 16vw, 240px)",
        height: "clamp(170px, 16vw, 240px)",
        opacity: ready ? 1 : 0,
        transitionProperty: "opacity",
        transitionDuration: "760ms",
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
        transitionDelay: ready ? "260ms" : "0ms",
      }}
    >
      <div
        ref={coinRef}
        className="relative flex h-full w-full items-center justify-center rounded-full will-change-transform"
        style={{
          boxShadow:
            "0 28px 80px rgba(0, 0, 0, 0.78), 0 0 65px rgba(255, 59, 29, 0.22)",
        }}
      >
        {/* Outer rotating typographic ring */}
        <svg
          viewBox="0 0 240 240"
          className="emblem-ring-spin absolute inset-0 h-full w-full"
        >
          <defs>
            <path
              id="dp-seal-ring"
              d="M 120, 120 m -98, 0 a 98,98 0 1,1 196,0 a 98,98 0 1,1 -196,0"
            />
          </defs>
          <circle
            cx="120"
            cy="120"
            r="116"
            fill="none"
            stroke="rgba(255,59,29,0.55)"
            strokeWidth="1"
          />
          <circle
            cx="120"
            cy="120"
            r="84"
            fill="none"
            stroke="rgba(243,241,234,0.16)"
            strokeWidth="0.75"
          />
          <text
            fill="rgba(243,241,234,0.72)"
            fontSize="9.2"
            fontWeight="500"
            letterSpacing="3.4"
            className="uppercase"
          >
            <textPath href="#dp-seal-ring" startOffset="0%">
              DHWANIT PRAJAPATI • FULL STACK • APPLIED AI •
            </textPath>
          </text>
        </svg>

        {/* Metallic obsidian inner medallion */}
        <div
          className="relative flex h-[70%] w-[70%] items-center justify-center overflow-hidden rounded-full border border-[var(--line-strong)]"
          style={{
            background:
              "radial-gradient(120% 120% at 28% 22%, #242126 0%, #100f13 52%, #070709 100%)",
            boxShadow:
              "inset 0 2px 18px rgba(255,255,255,0.08), inset 0 -10px 28px rgba(255,59,29,0.18)",
          }}
        >
          {/* Specular mouse-reactive sheen */}
          <div
            ref={sheenRef}
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.18) 0%, rgba(255,59,29,0.12) 28%, transparent 62%)",
            }}
          />

          {/* Bold DP monogram */}
          <div className="relative z-10 flex flex-col items-center">
            <span
              className="font-display leading-none tracking-[-0.02em] text-transparent"
              style={{
                fontSize: "clamp(3.2rem, 5vw, 4.8rem)",
                backgroundImage:
                  "linear-gradient(165deg, #f3f1ea 18%, #d2cec5 54%, #ff3b1d 98%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                filter: "drop-shadow(0 8px 18px rgba(0,0,0,0.65))",
              }}
            >
              DP
            </span>
            <span className="mt-[0.3rem] h-[2px] w-[2rem] bg-[var(--accent)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
