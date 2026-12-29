"use client";

import React, { useEffect, useId, useRef, useState } from "react";

interface LiquidImageProps {
  src?: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  objectFit?: "cover" | "contain";
  maxScale?: number;
  bare?: boolean;
  placeholderLabel?: string;
  placeholderSub?: string;
  placeholderTags?: string;
}

export default function LiquidImage({
  src,
  alt,
  className = "",
  objectPosition = "center center",
  objectFit = "cover",
  maxScale = 28,
  bare = false,
  placeholderLabel,
  placeholderSub,
  placeholderTags,
}: LiquidImageProps) {
  const reactId = useId();
  const filterId = `liquid-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const turbRef = useRef<SVGFETurbulenceElement | null>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const stateRef = useRef({
    scale: 1,
    scaleVel: 0,
    freq: 0.009,
    freqVel: 0,
    targetScale: 1,
    targetFreq: 0.009,
  });

  const [hovered, setHovered] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const stopLoop = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const runSpring = () => {
    const stiffness = 140;
    const damping = 13;
    const dt = 1 / 60;

    const tick = () => {
      const s = stateRef.current;

      const scaleForce = (s.targetScale - s.scale) * stiffness;
      s.scaleVel = (s.scaleVel + scaleForce * dt) * Math.exp(-damping * dt);
      s.scale += s.scaleVel * dt;

      const freqForce = (s.targetFreq - s.freq) * stiffness;
      s.freqVel = (s.freqVel + freqForce * dt) * Math.exp(-damping * dt);
      s.freq += s.freqVel * dt;

      if (dispRef.current) {
        dispRef.current.setAttribute("scale", Math.max(0.5, s.scale).toFixed(2));
      }
      if (turbRef.current) {
        const freqVal = Math.max(0.005, s.freq).toFixed(4);
        turbRef.current.setAttribute("baseFrequency", `${freqVal} ${freqVal}`);
      }

      const settled =
        Math.abs(s.targetScale - s.scale) < 0.05 &&
        Math.abs(s.scaleVel) < 0.05 &&
        Math.abs(s.targetFreq - s.freq) < 0.0002 &&
        Math.abs(s.freqVel) < 0.0002;

      if (!settled) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(tick);
    }
  };

  const isDesktopPointer = () => {
    if (typeof window === "undefined") return false;
    return (
      window.innerWidth > 768 &&
      window.matchMedia("(hover: hover)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  };

  const handleEnter = () => {
    setHovered(true);
    if (!isDesktopPointer()) return;
    stateRef.current.targetScale = maxScale;
    stateRef.current.targetFreq = 0.022;
    runSpring();
  };

  const handleLeave = () => {
    setHovered(false);
    if (!isDesktopPointer()) return;
    stateRef.current.targetScale = 1;
    stateRef.current.targetFreq = 0.009;
    runSpring();
  };

  useEffect(() => {
    return () => stopLoop();
  }, []);

  const showImage = Boolean(src) && !imgFailed;

  return (
    <figure
      role="img"
      aria-label={alt}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={`relative overflow-hidden ${bare ? "" : "bg-[var(--surface)]"} ${className}`}
    >
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        className="pointer-events-none absolute"
      >
        <defs>
          <filter id={filterId} x="-15%" y="-15%" width="130%" height="130%">
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.009 0.009"
              numOctaves={2}
              result="noise"
            />
            <feDisplacementMap
              ref={dispRef}
              in="SourceGraphic"
              in2="noise"
              scale={1}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {showImage ? (
        <img
          src={src}
          alt={alt}
          onError={() => setImgFailed(true)}
          style={{
            filter: `url(#${filterId})`,
            objectPosition,
          }}
          className={`absolute inset-0 h-full w-full ${
            objectFit === "contain" ? "object-contain" : "object-cover"
          } transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
        />
      ) : (
        <div
          style={{
            background:
              "radial-gradient(130% 130% at 30% 15%, var(--surface-2), var(--background))",
            filter: hovered && isDesktopPointer() ? `url(#${filterId})` : undefined,
          }}
          className="absolute inset-0 flex flex-col justify-between border border-[var(--line)] p-[2rem]"
        >
          <span className="text-eyebrow font-medium uppercase tracking-[0.22em] text-[var(--muted)]">
            {placeholderSub ?? "Selected Build"}
          </span>
          <strong className="font-display text-h1 uppercase tracking-[-0.01em] text-[var(--accent)]">
            {placeholderLabel ?? alt}
          </strong>
          <span className="text-eyebrow uppercase tracking-[0.18em] text-[var(--muted)]">
            {placeholderTags ?? ""}
          </span>
        </div>
      )}

      {!bare && (
        <>
          {/* Grayscale -> color veil (mix-blend-mode: color) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[var(--background)] transition-opacity duration-[380ms] ease-out"
            style={{
              mixBlendMode: "color",
              opacity: hovered ? 0 : showImage ? 0.88 : 0.25,
            }}
          />

          {/* Accent glow sweep */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-[340ms] ease-out"
            style={{
              opacity: hovered ? 1 : 0,
              background:
                "linear-gradient(120deg, transparent 30%, color-mix(in srgb, var(--accent) 35%, transparent) 50%, transparent 70%)",
            }}
          />

          {/* Persistent radial vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 120% at 50% 120%, color-mix(in srgb, #08080a 70%, transparent), transparent 60%)",
            }}
          />
        </>
      )}
    </figure>
  );
}
