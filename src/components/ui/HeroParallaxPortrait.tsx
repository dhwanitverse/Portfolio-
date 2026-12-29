"use client";

import React, { useEffect, useRef } from "react";

interface HeroParallaxPortraitProps {
  src: string;
  alt: string;
  ready: boolean;
}

export default function HeroParallaxPortrait({
  src,
  alt,
  ready,
}: HeroParallaxPortraitProps) {
  const innerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const targetRef = useRef({ x: 0, y: 0, rx: 0, ry: 0, scale: 1 });
  const currentRef = useRef({ x: 0, y: 0, rx: 0, ry: 0, scale: 1 });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop =
      window.innerWidth > 768 && window.matchMedia("(hover: hover)").matches;
    if (reduced || !isDesktop) return;

    const animate = () => {
      const c = currentRef.current;
      const t = targetRef.current;
      const ease = 0.08;

      c.x += (t.x - c.x) * ease;
      c.y += (t.y - c.y) * ease;
      c.rx += (t.rx - c.rx) * ease;
      c.ry += (t.ry - c.ry) * ease;
      c.scale += (t.scale - c.scale) * ease;

      if (innerRef.current) {
        innerRef.current.style.transform = `perspective(1200px) translate3d(${c.x.toFixed(
          2
        )}px, ${c.y.toFixed(2)}px, 0) rotateX(${c.rx.toFixed(
          2
        )}deg) rotateY(${c.ry.toFixed(2)}deg) scale(${c.scale.toFixed(4)})`;
      }

      const settled =
        Math.abs(t.x - c.x) < 0.05 &&
        Math.abs(t.y - c.y) < 0.05 &&
        Math.abs(t.rx - c.rx) < 0.02 &&
        Math.abs(t.ry - c.ry) < 0.02 &&
        Math.abs(t.scale - c.scale) < 0.001;

      if (!settled) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        rafRef.current = null;
      }
    };

    const kick = () => {
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;

      targetRef.current = {
        x: nx * 16,
        y: ny * 10,
        rx: -ny * 3.5,
        ry: nx * 4.5,
        scale: 1.02,
      };
      kick();
    };

    const handleLeave = () => {
      targetRef.current = { x: 0, y: 0, rx: 0, ry: 0, scale: 1 };
      kick();
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto h-[83vh] w-[89vw] sm:w-[57vw] lg:w-[40vw]"
      style={{
        opacity: ready ? 1 : 0,
        transitionProperty: "opacity",
        transitionDuration: "720ms",
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
        transitionDelay: ready ? "220ms" : "0ms",
      }}
    >
      <div
        ref={innerRef}
        className="h-full w-full will-change-transform"
        style={{ transformOrigin: "center bottom" }}
      >
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-contain object-bottom drop-shadow-[0_18px_48px_rgba(0,0,0,0.65)]"
        />
      </div>
    </div>
  );
}
