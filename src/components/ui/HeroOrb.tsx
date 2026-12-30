"use client";

import React, { useEffect, useRef } from "react";

interface HeroOrbProps {
  ready: boolean;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

function rotatePoint(p: Vec3, rx: number, ry: number): Vec3 {
  // Rotate around Y axis
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  // Rotate around X axis
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

export default function HeroOrb({ ready }: HeroOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    // Precompute sphere wireframe nodes (Fibonacci distribution) + orbital rings
    const NODE_COUNT = 180;
    const nodes: { p: Vec3; accent: boolean; size: number }[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < NODE_COUNT; i++) {
      const y = 1 - (i / (NODE_COUNT - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      nodes.push({
        p: { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r },
        accent: i % 9 === 0,
        size: i % 9 === 0 ? 2.6 : 1.4,
      });
    }

    // Build latitude & longitude meridian rings
    const rings: Vec3[][] = [];
    const SEGMENTS = 64;
    const latitudes = [-0.6, -0.3, 0, 0.3, 0.6];
    for (const lat of latitudes) {
      const r = Math.sqrt(1 - lat * lat);
      const ring: Vec3[] = [];
      for (let i = 0; i <= SEGMENTS; i++) {
        const a = (i / SEGMENTS) * Math.PI * 2;
        ring.push({ x: Math.cos(a) * r, y: lat, z: Math.sin(a) * r });
      }
      rings.push(ring);
    }
    const longitudes = 6;
    for (let l = 0; l < longitudes; l++) {
      const phi = (l / longitudes) * Math.PI;
      const ring: Vec3[] = [];
      for (let i = 0; i <= SEGMENTS; i++) {
        const a = (i / SEGMENTS) * Math.PI * 2;
        const x = Math.cos(a) * Math.cos(phi);
        const y = Math.sin(a);
        const z = Math.cos(a) * Math.sin(phi);
        ring.push({ x, y, z });
      }
      rings.push(ring);
    }

    // Outer tilted orbital rings
    const buildOrbit = (radius: number, tiltX: number, tiltZ: number) => {
      const pts: Vec3[] = [];
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const cosZ = Math.cos(tiltZ);
      const sinZ = Math.sin(tiltZ);
      for (let i = 0; i <= 96; i++) {
        const a = (i / 96) * Math.PI * 2;
        let x = Math.cos(a) * radius;
        let y = 0;
        let z = Math.sin(a) * radius;
        // Tilt X
        const y1 = y * cosX - z * sinX;
        const z1 = y * sinX + z * cosX;
        y = y1;
        z = z1;
        // Tilt Z
        const x2 = x * cosZ - y * sinZ;
        const y2 = x * sinZ + y * cosZ;
        pts.push({ x: x2, y: y2, z });
      }
      return pts;
    };

    const orbits = [
      { pts: buildOrbit(1.24, 0.55, -0.35), color: "255, 59, 29", width: 1.25 },
      { pts: buildOrbit(1.38, -0.45, 0.42), color: "243, 241, 234", width: 0.75 },
    ];

    let rotX = 0.25;
    let rotY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      if (!reduced) {
        rotY += 0.0045 + mouseX * 0.003;
      }
      rotX = 0.28 + mouseY * 0.35;

      const cx = width * 0.5;
      const cy = height * 0.52;
      const radius = Math.min(width, height) * 0.34;
      const fov = 3.2;

      const project = (p: Vec3) => {
        const rp = rotatePoint(p, rotX, rotY);
        const scale = fov / (fov - rp.z);
        return {
          x: cx + rp.x * radius * scale,
          y: cy + rp.y * radius * scale,
          z: rp.z,
          scale,
        };
      };

      // Subtle translucent dark-glass sphere core
      const coreGrad = ctx.createRadialGradient(
        cx - radius * 0.28,
        cy - radius * 0.28,
        radius * 0.08,
        cx,
        cy,
        radius * 1.05
      );
      coreGrad.addColorStop(0, "rgba(255, 59, 29, 0.14)");
      coreGrad.addColorStop(0.38, "rgba(18, 16, 20, 0.72)");
      coreGrad.addColorStop(0.82, "rgba(8, 8, 10, 0.9)");
      coreGrad.addColorStop(1, "rgba(255, 59, 29, 0.22)");

      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.01, 0, Math.PI * 2);
      ctx.fillStyle = coreGrad;
      ctx.fill();

      // Delicate inner rim light
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.01, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(243, 241, 234, 0.18)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Draw latitude / longitude wireframe rings
      for (const ring of rings) {
        for (let i = 0; i < ring.length - 1; i++) {
          const p1 = project(ring[i]);
          const p2 = project(ring[i + 1]);
          const depth = (p1.z + p2.z) * 0.5;
          const alpha = Math.max(0.05, Math.min(0.42, (depth + 1.1) * 0.2));
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(243, 241, 234, ${alpha.toFixed(3)})`;
          ctx.lineWidth = depth > 0.2 ? 0.9 : 0.5;
          ctx.stroke();
        }
      }

      // Draw outer tilted orbital rings
      for (const orbit of orbits) {
        for (let i = 0; i < orbit.pts.length - 1; i++) {
          const p1 = project(orbit.pts[i]);
          const p2 = project(orbit.pts[i + 1]);
          const depth = (p1.z + p2.z) * 0.5;
          const alpha = Math.max(0.08, Math.min(0.75, (depth + 1.3) * 0.3));
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(${orbit.color}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = orbit.width;
          ctx.stroke();
        }
      }

      // Draw depth-sorted surface nodes
      const projectedNodes = nodes
        .map((n) => ({ ...project(n.p), accent: n.accent, size: n.size }))
        .sort((a, b) => a.z - b.z);

      for (const n of projectedNodes) {
        const depthAlpha = Math.max(0.18, Math.min(0.95, (n.z + 1.15) * 0.45));
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.size * n.scale * 0.85, 0, Math.PI * 2);
        if (n.accent) {
          ctx.fillStyle = `rgba(255, 59, 29, ${depthAlpha.toFixed(3)})`;
          ctx.shadowColor = "rgba(255, 59, 29, 0.7)";
          ctx.shadowBlur = n.z > 0 ? 10 : 3;
        } else {
          ctx.fillStyle = `rgba(243, 241, 234, ${(depthAlpha * 0.75).toFixed(3)})`;
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      if (!reduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto flex h-[78vh] w-[92vw] items-center justify-center sm:h-[82vh] sm:w-[68vw] lg:w-[48vw]"
      style={{
        opacity: ready ? 1 : 0,
        transitionProperty: "opacity",
        transitionDuration: "820ms",
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
        transitionDelay: ready ? "240ms" : "0ms",
      }}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
