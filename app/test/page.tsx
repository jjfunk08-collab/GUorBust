"use client";

import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { TestProvider } from "@/context/TestContext";
import { TestRunner } from "@/components/test/TestRunner";
import { buildFullTest, buildCustomQuiz } from "@/lib/generator";
import type { Difficulty, PracticeConfig } from "@/lib/types";

function TestInner() {
  const params = useSearchParams();

  const { questions, minutes, title, label } = useMemo(() => {
    const focus = params.get("focus");
    // Custom practice mode when a focus param is present; otherwise full test.
    if (focus) {
      const config: PracticeConfig = {
        difficulty: (params.get("difficulty") as Difficulty | "adaptive") ?? "medium",
        focus: (focus as PracticeConfig["focus"]) ?? "mixed",
        timed: params.get("timed") !== "false",
        minutes: Number(params.get("minutes") ?? 15),
        count: Number(params.get("count") ?? 8),
      };
      return {
        questions: buildCustomQuiz(config),
        minutes: config.timed ? config.minutes : null,
        title: "Custom Practice",
        label: `Custom · ${config.focus} · ${config.difficulty}`,
      };
    }
    return {
      questions: buildFullTest(),
      minutes: 35,
      title: "Full Practice Test",
      label: "Full Practice Test",
    };
  }, [params]);

  if (questions.length === 0) {
    return (
      <div className="p-10 text-center text-bb-slate">
        No questions matched those settings. Try a different combination.
      </div>
    );
  }

  return (
    <TestProvider>
      <TestRunner questions={questions} minutes={minutes} title={title} label={label} />
    </TestProvider>
  );
}

export default function TestPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-bb-slate">Loading…</div>}>
      <TestInner />
    </Suspense>
  );
}
