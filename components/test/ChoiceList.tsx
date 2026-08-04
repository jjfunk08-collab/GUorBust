"use client";

import { Slash } from "lucide-react";
import { useTest } from "@/context/TestContext";
import { cn } from "@/lib/utils";

const LETTERS = ["A", "B", "C", "D"];

export function ChoiceList() {
  const { current, selections, strikes, select, toggleStrike } = useTest();
  if (!current) return null;

  const selected = selections[current.id];
  const struck = strikes[current.id] ?? [];

  return (
    <ul className="space-y-3">
      {current.choices.map((choice, i) => {
        const isSelected = selected === i;
        const isStruck = struck.includes(i);
        return (
          <li key={i} className={cn("group flex items-stretch gap-2")}>
            <button
              onClick={() => !isStruck && select(i)}
              aria-pressed={isSelected}
              className={cn(
                "choice flex flex-1 items-center gap-3 rounded-lg border-2 px-4 py-3 text-left transition-colors",
                isStruck && "choice-struck cursor-default",
                isSelected
                  ? "border-bb-blue bg-bb-blue/5"
                  : "border-bb-line hover:border-bb-slate"
              )}
            >
              <span
                className={cn(
                  "flex h-7 w-7 flex-none items-center justify-center rounded-full border-2 text-sm font-bold",
                  isSelected ? "border-bb-blue bg-bb-blue text-white" : "border-bb-slate text-bb-slate"
                )}
              >
                {LETTERS[i]}
              </span>
              <span className="choice-text text-[15px] leading-snug">{choice}</span>
            </button>

            {/* Strikethrough toggle */}
            <button
              onClick={() => toggleStrike(i)}
              title={isStruck ? "Undo strikethrough" : "Strike out this choice"}
              aria-label={`Strike out choice ${LETTERS[i]}`}
              className={cn(
                "flex w-10 flex-none items-center justify-center rounded-lg border-2 border-transparent text-bb-slate transition-colors hover:border-bb-line",
                isStruck && "text-bb-flag"
              )}
            >
              <span className="relative flex items-center text-xs font-bold">
                {LETTERS[i]}
                <Slash size={16} className="absolute -left-0.5" />
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
