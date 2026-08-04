"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTest } from "@/context/TestContext";
import type { Question } from "@/lib/types";
import { buildAnswerRecords, scoreResult } from "@/lib/scoring";
import { saveResult } from "@/lib/storage";
import { TopBar } from "./TopBar";
import { QuestionView } from "./QuestionView";
import { BottomBar } from "./BottomBar";
import { Button } from "@/components/ui/button";

interface TestRunnerProps {
  questions: Question[];
  minutes: number | null; // null = untimed
  title: string;
  label: string; // saved history label
}

export function TestRunner({ questions, minutes, title, label }: TestRunnerProps) {
  const router = useRouter();
  const test = useTest();
  const { start, finished, elapsedSec, selections, flags, answeredCount } = test;
  const [confirm, setConfirm] = useState(false);
  const started = useRef(false);
  const saved = useRef(false);

  // Kick off the session once.
  useEffect(() => {
    if (!started.current) {
      started.current = true;
      start(questions, minutes);
    }
  }, [start, questions, minutes]);

  // When finished (submit or timer expiry), score, save, and route to results.
  useEffect(() => {
    if (finished && !saved.current) {
      saved.current = true;
      const records = buildAnswerRecords(questions, selections, flags);
      const result = scoreResult(records, elapsedSec, label);
      saveResult(result);
      router.push(`/results?id=${result.id}`);
    }
  }, [finished, questions, selections, flags, elapsedSec, label, router]);

  if (test.questions.length === 0) {
    return <div className="p-10 text-center text-bb-slate">Preparing your test…</div>;
  }

  return (
    <div className="flex h-screen flex-col">
      <TopBar title={title} />
      <main className="flex-1 overflow-hidden">
        <QuestionView />
      </main>
      <BottomBar onSubmit={() => setConfirm(true)} />

      {confirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-pop">
            <h2 className="text-lg font-bold">Submit your test?</h2>
            <p className="mt-2 text-sm text-bb-slate">
              You answered {answeredCount} of {questions.length} questions. Unanswered
              questions are scored as incorrect. You can&apos;t return after submitting.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setConfirm(false)}>
                Keep working
              </Button>
              <Button onClick={() => test.finish()}>Submit test</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
