"use client";

import { useEffect, useState } from "react";
import { terminalLines } from "@/data/portfolio";

export default function Terminal() {
  const [visibleCount, setVisibleCount] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [currentLine, setCurrentLine] = useState("");

  useEffect(() => {
    if (visibleCount >= terminalLines.length) return;

    const line = terminalLines[visibleCount];

    if (charIndex < line.text.length) {
      const timeout = setTimeout(() => {
        setCurrentLine(line.text.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, line.type === "prompt" ? 35 : 20);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setVisibleCount((v) => v + 1);
        setCharIndex(0);
        setCurrentLine("");
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [visibleCount, charIndex]);

  const completedLines = terminalLines.slice(0, visibleCount);
  const activeLine = visibleCount < terminalLines.length ? terminalLines[visibleCount] : null;

  return (
    <div className="overflow-hidden rounded-xl card-shadow" style={{ background: "var(--terminal-bg)" }}>
      {/* Header */}
      <div
        className="flex items-center gap-2 px-4 py-3"
        style={{ background: "var(--terminal-header)" }}
      >
        <div className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <div className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <div className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-xs text-gray-400">Terminal</span>
      </div>

      {/* Body */}
      <div className="min-h-[220px] p-4 font-mono text-sm leading-relaxed md:min-h-[260px] md:p-5">
        {completedLines.map((line, i) => (
          <div
            key={i}
            className={
              line.type === "system"
                ? "text-gray-500"
                : line.type === "prompt"
                  ? "text-[#7dd3fc]"
                  : "text-gray-300"
            }
          >
            {line.text}
          </div>
        ))}
        {activeLine && (
          <div
            className={
              activeLine.type === "prompt"
                ? "text-[#7dd3fc]"
                : activeLine.type === "system"
                  ? "text-gray-500"
                  : "text-gray-300"
            }
          >
            {currentLine}
            <span className="cursor-blink inline-block h-4 w-2 bg-[#7dd3fc]" />
          </div>
        )}
      </div>
    </div>
  );
}
