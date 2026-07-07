"use client";

import { useRef, useEffect, useCallback } from "react";

interface WaveNameProps {
  line1: string;
  line2: string;
}

const POINTER_TIMEOUT_MS = 80;
const SNAP_THRESHOLD = 0.35;

function isInsideViewport(x: number, y: number) {
  return (
    x > 0 &&
    y > 0 &&
    x < window.innerWidth &&
    y < window.innerHeight
  );
}

export default function WaveName({ line1, line2 }: WaveNameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const targetOffsets = useRef<number[]>([]);
  const targetRotations = useRef<number[]>([]);
  const currentOffsets = useRef<number[]>([]);
  const currentRotations = useRef<number[]>([]);
  const targetPullX = useRef<number[]>([]);
  const currentPullX = useRef<number[]>([]);
  const targetBlockX = useRef(0);
  const targetBlockY = useRef(0);
  const currentBlockX = useRef(0);
  const currentBlockY = useRef(0);
  const rafRef = useRef<number>(0);
  const pointerActive = useRef(false);
  const lastPointerTime = useRef(0);

  const totalLetters = line1.length + line2.length;

  const initArrays = useCallback(() => {
    targetOffsets.current = new Array(totalLetters).fill(0);
    targetRotations.current = new Array(totalLetters).fill(0);
    currentOffsets.current = new Array(totalLetters).fill(0);
    currentRotations.current = new Array(totalLetters).fill(0);
    targetPullX.current = new Array(totalLetters).fill(0);
    currentPullX.current = new Array(totalLetters).fill(0);
    targetBlockX.current = 0;
    targetBlockY.current = 0;
    currentBlockX.current = 0;
    currentBlockY.current = 0;
  }, [totalLetters]);

  useEffect(() => {
    initArrays();
  }, [initArrays]);

  const resetWave = useCallback(() => {
    pointerActive.current = false;
    lastPointerTime.current = 0;
    targetOffsets.current = new Array(totalLetters).fill(0);
    targetRotations.current = new Array(totalLetters).fill(0);
    targetPullX.current = new Array(totalLetters).fill(0);
    targetBlockX.current = 0;
    targetBlockY.current = 0;
  }, [totalLetters]);

  const applyPointer = useCallback((clientX: number, clientY: number) => {
    const container = containerRef.current;
    if (!container) return;

    if (!isInsideViewport(clientX, clientY)) {
      resetWave();
      return;
    }

    pointerActive.current = true;
    lastPointerTime.current = Date.now();

    const mouseX = clientX;
    const mouseY = clientY;

    const containerRect = container.getBoundingClientRect();
    const centerX = containerRect.left + containerRect.width / 2;
    const centerY = containerRect.top + containerRect.height / 2;

    targetBlockX.current = ((mouseX - centerX) / containerRect.width) * 32;
    targetBlockY.current = ((mouseY - centerY) / containerRect.height) * 22;

    const letters = container.querySelectorAll<HTMLElement>("[data-wave-letter]");

    letters.forEach((el, i) => {
      const rect = el.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const dx = mouseX - x;
      const dy = mouseY - y;
      const dist = Math.hypot(dx, dy);
      const maxDist = 460;
      const force = Math.max(0, 1 - dist / maxDist);
      const ripple = Math.cos(dist * 0.016) * force * 72;
      const tilt = (dx / (dist || 1)) * force * 14;
      const pullX = (dx / (dist || 1)) * force * 10;
      targetOffsets.current[i] = -ripple;
      targetRotations.current[i] = tilt;
      targetPullX.current[i] = pullX;
    });
  }, [resetWave]);

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        applyPointer(e.clientX, e.clientY);
      }
    },
    [applyPointer]
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      applyPointer(e.clientX, e.clientY);
    },
    [applyPointer]
  );

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) applyPointer(touch.clientX, touch.clientY);
    },
    [applyPointer]
  );

  useEffect(() => {
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner) return;

    const animate = () => {
      if (
        pointerActive.current &&
        lastPointerTime.current > 0 &&
        Date.now() - lastPointerTime.current > POINTER_TIMEOUT_MS
      ) {
        resetWave();
      }

      const letters = container.querySelectorAll<HTMLElement>("[data-wave-letter]");
      const letterEase = pointerActive.current ? 0.14 : 0.22;
      const blockEase = pointerActive.current ? 0.08 : 0.2;

      letters.forEach((el, i) => {
        const tY = targetOffsets.current[i] ?? 0;
        const tR = targetRotations.current[i] ?? 0;
        const tX = targetPullX.current[i] ?? 0;
        let cY = currentOffsets.current[i] ?? 0;
        let cR = currentRotations.current[i] ?? 0;
        let cX = currentPullX.current[i] ?? 0;

        if (!pointerActive.current) {
          if (Math.abs(cY) < SNAP_THRESHOLD && Math.abs(tY) < SNAP_THRESHOLD) cY = 0;
          if (Math.abs(cR) < SNAP_THRESHOLD && Math.abs(tR) < SNAP_THRESHOLD) cR = 0;
          if (Math.abs(cX) < SNAP_THRESHOLD && Math.abs(tX) < SNAP_THRESHOLD) cX = 0;
        }

        const nY = cY + (tY - cY) * letterEase;
        const nR = cR + (tR - cR) * letterEase;
        const nX = cX + (tX - cX) * letterEase;

        currentOffsets.current[i] = nY;
        currentRotations.current[i] = nR;
        currentPullX.current[i] = nX;

        if (!pointerActive.current && nY === 0 && nR === 0 && nX === 0) {
          el.style.transform = "";
        } else {
          el.style.transform = `translate(${nX}px, ${nY}px) rotate(${nR}deg)`;
        }
      });

      let bx = currentBlockX.current;
      let by = currentBlockY.current;

      bx += (targetBlockX.current - bx) * blockEase;
      by += (targetBlockY.current - by) * blockEase;

      if (!pointerActive.current) {
        if (Math.abs(bx) < SNAP_THRESHOLD) bx = 0;
        if (Math.abs(by) < SNAP_THRESHOLD) by = 0;
      }

      currentBlockX.current = bx;
      currentBlockY.current = by;

      if (!pointerActive.current && bx === 0 && by === 0) {
        inner.style.transform = "";
      } else {
        inner.style.transform = `translate(${bx}px, ${by}px)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    const handleLeaveWindow = (e: MouseEvent) => {
      const related = e.relatedTarget as Node | null;
      if (!related || !document.documentElement.contains(related)) {
        resetWave();
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("mousemove", handleMouseMove);
    document.documentElement.addEventListener("mouseleave", resetWave);
    document.body.addEventListener("mouseleave", resetWave);
    document.addEventListener("mouseout", handleLeaveWindow);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") resetWave();
    });
    window.addEventListener("blur", resetWave);

    container.addEventListener("touchmove", handleTouchMove, { passive: true });
    container.addEventListener("mouseleave", resetWave);
    container.addEventListener("pointerleave", resetWave);
    container.addEventListener("touchend", resetWave);
    container.addEventListener("touchcancel", resetWave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener("mouseleave", resetWave);
      document.body.removeEventListener("mouseleave", resetWave);
      document.removeEventListener("mouseout", handleLeaveWindow);
      window.removeEventListener("blur", resetWave);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("mouseleave", resetWave);
      container.removeEventListener("pointerleave", resetWave);
      container.removeEventListener("touchend", resetWave);
      container.removeEventListener("touchcancel", resetWave);
      cancelAnimationFrame(rafRef.current);
    };
  }, [
    handlePointerMove,
    handleMouseMove,
    handleTouchMove,
    resetWave,
  ]);

  const renderLine = (text: string, startIndex: number, colorClass: string) => (
    <div className={`flex justify-center ${colorClass}`}>
      {text.split("").map((char, i) => (
        <span
          key={`${startIndex}-${char}-${i}`}
          data-wave-letter
          className="inline-block origin-bottom will-change-transform"
          style={{ marginInline: "-0.01em" }}
        >
          {char}
        </span>
      ))}
    </div>
  );

  return (
    <div
      ref={containerRef}
      className="relative z-10 w-full cursor-default select-none text-center"
    >
      <div ref={innerRef} className="will-change-transform">
        <div
          className="font-extrabold uppercase leading-[0.88] tracking-[-0.04em]"
          style={{ fontSize: "clamp(2.4rem, 11.5vw, 10.5rem)" }}
        >
          {renderLine(line1, 0, "text-[#fafafa]")}
          <div className="mt-[-0.05em]">
            {renderLine(line2, line1.length, "text-[#71717a]")}
          </div>
        </div>
      </div>
    </div>
  );
}
