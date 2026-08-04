"use client";

import { useState } from "react";
import { Bookmark, Calculator, Clock, Eye, EyeOff, BookOpen } from "lucide-react";
import { useTest } from "@/context/TestContext";
import { formatTime, cn } from "@/lib/utils";
import { CalculatorPanel, ReferencePanel } from "./ToolPanels";

export function TopBar({ title }: { title: string }) {
  const { current, flags, toggleFlag, remainingSec, elapsedSec, timerHidden, toggleTimer } =
    useTest();
  const [tool, setTool] = useState<"none" | "calc" | "ref">("none");

  const flagged = current ? !!flags[current.id] : false;
  const showMathTools = current?.section === "math";
  const clockValue = remainingSec === null ? elapsedSec : remainingSec;
  const lowTime = remainingSec !== null && remainingSec <= 60;

  return (
    <header className="relative border-b border-bb-line bg-white">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        {/* Left: section title */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-bb-ink">{title}</span>
        </div>

        {/* Center: timer */}
        <div className="flex flex-col items-center">
          {!timerHidden && (
            <span
              className={cn(
                "flex items-center gap-1 font-mono text-lg font-bold tabular-nums",
                lowTime ? "text-bb-flag" : "text-bb-ink"
              )}
            >
              <Clock size={16} />
              {formatTime(clockValue)}
            </span>
          )}
          <button
            onClick={toggleTimer}
            className="flex items-center gap-1 text-xs font-semibold text-bb-slate hover:text-bb-ink"
          >
            {timerHidden ? <Eye size={12} /> : <EyeOff size={12} />}
            {timerHidden ? "Show" : "Hide"}
          </button>
        </div>

        {/* Right: tools */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleFlag}
            disabled={!current}
            className={cn(
              "flex items-center gap-1 text-sm font-semibold transition-colors",
              flagged ? "text-bb-flag" : "text-bb-slate hover:text-bb-ink"
            )}
          >
            <Bookmark size={16} fill={flagged ? "currentColor" : "none"} />
            Mark for Review
          </button>

          {showMathTools && (
            <>
              <button
                onClick={() => setTool((t) => (t === "calc" ? "none" : "calc"))}
                className="flex items-center gap-1 text-sm font-semibold text-bb-slate hover:text-bb-ink"
              >
                <Calculator size={16} /> Calculator
              </button>
              <button
                onClick={() => setTool((t) => (t === "ref" ? "none" : "ref"))}
                className="flex items-center gap-1 text-sm font-semibold text-bb-slate hover:text-bb-ink"
              >
                <BookOpen size={16} /> Reference
              </button>
            </>
          )}
        </div>
      </div>

      {/* Floating tool panels */}
      {tool === "calc" && (
        <div className="absolute right-4 top-16 z-40">
          <CalculatorPanel onClose={() => setTool("none")} />
        </div>
      )}
      {tool === "ref" && (
        <div className="absolute right-4 top-16 z-40">
          <ReferencePanel onClose={() => setTool("none")} />
        </div>
      )}
    </header>
  );
}
