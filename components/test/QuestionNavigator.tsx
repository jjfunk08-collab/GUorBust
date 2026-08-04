"use client";

import { Bookmark, ChevronUp } from "lucide-react";
import { useTest } from "@/context/TestContext";
import { Popover } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export function QuestionNavigator() {
  const { questions, index, selections, flags, goTo } = useTest();

  return (
    <Popover
      align="center"
      className="w-[340px]"
      trigger={
        <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-white hover:bg-white/20">
          Question {index + 1} of {questions.length}
          <ChevronUp size={16} />
        </span>
      }
    >
      <div className="mb-3 flex items-center gap-4 text-xs text-bb-slate">
        <span className="flex items-center gap-1">
          <span className="h-3 w-3 rounded border-2 border-bb-blue bg-bb-blue/10" /> Current
        </span>
        <span className="flex items-center gap-1">
          <span className="h-3 w-3 rounded bg-bb-navy" /> Answered
        </span>
        <span className="flex items-center gap-1">
          <Bookmark size={12} className="text-bb-flag" /> Marked
        </span>
      </div>
      <div className="grid grid-cols-6 gap-2">
        {questions.map((q, i) => {
          const answered = selections[q.id] != null;
          const isCurrent = i === index;
          const flagged = !!flags[q.id];
          return (
            <button
              key={q.id}
              onClick={() => goTo(i)}
              className={cn(
                "relative flex h-10 items-center justify-center rounded-md border-2 text-sm font-bold transition-colors",
                isCurrent
                  ? "border-bb-blue bg-bb-blue/10 text-bb-blue"
                  : answered
                  ? "border-bb-navy bg-bb-navy text-white"
                  : "border-bb-line bg-white text-bb-slate hover:border-bb-slate"
              )}
            >
              {i + 1}
              {flagged && (
                <Bookmark
                  size={10}
                  fill="currentColor"
                  className="absolute -right-1 -top-1 text-bb-flag"
                />
              )}
            </button>
          );
        })}
      </div>
    </Popover>
  );
}
