"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HorizontalScrollProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  showArrows?: boolean;
  /** Wheel scroll speed (default 1.6) */
  wheelMultiplier?: number;
  /** How smoothly position catches up, 0.05–0.2 (default 0.11) */
  smoothness?: number;
  /** Momentum decay per frame, 0.85–0.96 (default 0.92) */
  friction?: number;
}

export default function HorizontalScroll({
  children,
  className = "",
  style,
  showArrows = true,
  wheelMultiplier = 1.6,
  smoothness = 0.11,
  friction = 0.92,
}: HorizontalScrollProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragScrollLeft = useRef(0);
  const targetScroll = useRef(0);
  const velocity = useRef(0);
  const rafRef = useRef(0);
  const wheelMultiplierRef = useRef(wheelMultiplier);
  const smoothnessRef = useRef(smoothness);
  const frictionRef = useRef(friction);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  wheelMultiplierRef.current = wheelMultiplier;
  smoothnessRef.current = smoothness;
  frictionRef.current = friction;

  const getMaxScroll = (el: HTMLDivElement) =>
    Math.max(0, el.scrollWidth - el.clientWidth);

  const clampScroll = (value: number, el: HTMLDivElement) => {
    const max = getMaxScroll(el);
    return Math.max(0, Math.min(max, value));
  };

  const isAtStart = (el: HTMLDivElement) => el.scrollLeft <= 2;
  const isAtEnd = (el: HTMLDivElement) =>
    el.scrollLeft >= getMaxScroll(el) - 2;

  const syncTarget = () => {
    const el = scrollRef.current;
    if (!el) return;
    targetScroll.current = el.scrollLeft;
    velocity.current = 0;
  };

  const stopMomentum = () => {
    velocity.current = 0;
  };

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 6);
    setCanScrollRight(!isAtEnd(el));
  };

  const scrollByAmount = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = Math.min(el.clientWidth * 0.9, 400);
    stopMomentum();
    targetScroll.current = clampScroll(
      targetScroll.current + (direction === "left" ? -amount : amount),
      el
    );
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    syncTarget();

    const tick = () => {
      const max = getMaxScroll(el);

      if (Math.abs(velocity.current) > 0.15) {
        targetScroll.current = clampScroll(
          targetScroll.current + velocity.current,
          el
        );
        velocity.current *= frictionRef.current;

        if (targetScroll.current <= 0 || targetScroll.current >= max) {
          velocity.current = 0;
        }
      } else {
        velocity.current = 0;
      }

      const diff = targetScroll.current - el.scrollLeft;
      if (Math.abs(diff) > 0.3) {
        const ease = Math.min(
          smoothnessRef.current * 2.2,
          smoothnessRef.current + Math.abs(diff) * 0.0018
        );
        el.scrollLeft += diff * ease;
      } else if (Math.abs(diff) > 0) {
        el.scrollLeft = targetScroll.current;
      }

      updateScrollState();
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    const onWheel = (e: WheelEvent) => {
      if (el.scrollWidth <= el.clientWidth) return;

      const atStart = isAtStart(el);
      const atEnd = isAtEnd(el);

      const deltaX = e.deltaX;
      const deltaY = e.deltaY;
      const absX = Math.abs(deltaX);
      const absY = Math.abs(deltaY);
      const isMostlyVertical = absY > absX;

      // Let normal page scrolling flow vertically.
      // Only hijack wheel when the intent is clearly horizontal
      // (trackpad horizontal gesture or Shift+wheel).
      if (isMostlyVertical && !e.shiftKey) {
        return;
      }

      // At horizontal edges, let the page scroll vertically (Lenis)
      if (isMostlyVertical) {
        if ((deltaY > 0 && atEnd) || (deltaY < 0 && atStart)) {
          stopMomentum();
          targetScroll.current = el.scrollLeft;
          return;
        }
      }

      const raw = isMostlyVertical ? deltaY : deltaX;
      if (raw === 0) return;

      const scrollingBack = raw < 0;
      const scrollingForward = raw > 0;

      if ((scrollingBack && atStart) || (scrollingForward && atEnd)) {
        stopMomentum();
        return;
      }

      e.preventDefault();

      const impulse = raw * wheelMultiplierRef.current;
      velocity.current += impulse * 0.18;
      targetScroll.current = clampScroll(
        targetScroll.current + impulse * 0.65,
        el
      );
    };

    const onMouseDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      isDragging.current = true;
      stopMomentum();
      dragStartX.current = e.pageX;
      dragScrollLeft.current = el.scrollLeft;
      targetScroll.current = el.scrollLeft;
      el.style.cursor = "grabbing";
      el.style.userSelect = "none";
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      e.preventDefault();
      const next = clampScroll(
        dragScrollLeft.current - (e.pageX - dragStartX.current),
        el
      );
      el.scrollLeft = next;
      targetScroll.current = next;
    };

    const endDrag = () => {
      if (!isDragging.current) return;
      isDragging.current = false;
      el.style.cursor = "grab";
      el.style.userSelect = "";
    };

    const onMouseLeave = () => {
      endDrag();
      stopMomentum();
    };
    const onResize = () => {
      syncTarget();
      updateScrollState();
    };

    el.style.cursor = "grab";
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", endDrag);
    el.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("resize", onResize);

    updateScrollState();
    const resizeObserver = new ResizeObserver(() => {
      syncTarget();
      updateScrollState();
    });
    resizeObserver.observe(el);

    return () => {
      cancelAnimationFrame(rafRef.current);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", endDrag);
      el.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", onResize);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div className="relative">
      {showArrows && canScrollLeft && (
        <button
          type="button"
          onClick={() => scrollByAmount("left")}
          aria-label="Scroll left"
          className="absolute top-1/2 left-2 z-20 hidden -translate-y-1/2 rounded-full border border-[var(--border-light)] bg-white p-2.5 shadow-md transition hover:border-[var(--accent-yellow-dark)] md:flex"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      )}
      {showArrows && canScrollRight && (
        <button
          type="button"
          onClick={() => scrollByAmount("right")}
          aria-label="Scroll right"
          className="absolute top-1/2 right-2 z-20 hidden -translate-y-1/2 rounded-full border border-[var(--border-light)] bg-white p-2.5 shadow-md transition hover:border-[var(--accent-yellow-dark)] md:flex"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      )}

      <div
        ref={scrollRef}
        role="region"
        aria-label="Horizontal scroll area"
        className={`hide-scrollbar flex w-full max-w-full touch-pan-x flex-row flex-nowrap overflow-x-auto overscroll-x-auto ${className}`}
        style={{ WebkitOverflowScrolling: "touch", ...style }}
      >
        {children}
      </div>
    </div>
  );
}
