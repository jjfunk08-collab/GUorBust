"use client";

import { Bookmark } from "lucide-react";
import { useTest } from "@/context/TestContext";
import { ChoiceList } from "./ChoiceList";
import { cn } from "@/lib/utils";

export function QuestionView() {
  const { current, index, flags } = useTest();
  if (!current) return null;

  const hasPassage = !!current.passage;
  const flagged = !!flags[current.id];

  return (
    <div
      className={cn(
        "mx-auto grid h-full max-w-7xl gap-0",
        hasPassage ? "md:grid-cols-2" : "md:grid-cols-1"
      )}
    >
      {/* Left: passage / stimulus */}
      {hasPassage && (
        <div className="overflow-y-auto border-bb-line px-6 py-8 md:border-r">
          <p className="whitespace-pre-line font-serif text-[17px] leading-relaxed text-bb-ink">
            {current.passage}
          </p>
        </div>
      )}

      {/* Right: question + choices */}
      <div className="overflow-y-auto px-6 py-8">
        <div className="mb-4 flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-bb-navy text-sm font-bold text-white">
            {index + 1}
          </span>
          {flagged && (
            <span className="flex items-center gap-1 text-xs font-semibold text-bb-flag">
              <Bookmark size={14} fill="currentColor" /> Marked for Review
            </span>
          )}
          <span className="ml-auto rounded-full bg-bb-panel px-3 py-1 text-xs font-semibold text-bb-slate">
            {current.domain}
          </span>
        </div>

        <p className="mb-6 whitespace-pre-line text-[17px] font-medium leading-relaxed">
          {current.prompt}
        </p>

        <ChoiceList />
      </div>
    </div>
  );
}
