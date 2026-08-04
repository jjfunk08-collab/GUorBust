"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { getResult, latestResult } from "@/lib/storage";
import { buildSmartDrill } from "@/lib/generator";
import type { Question } from "@/lib/types";
import { TestProvider } from "@/context/TestContext";
import { TestRunner } from "@/components/test/TestRunner";
import { Button } from "@/components/ui/button";

function DrillInner() {
  const params = useSearchParams();
  const from = params.get("from");
  const [questions, setQuestions] = useState<Question[] | null>(null);

  useEffect(() => {
    const source = from ? getResult(from) : latestResult();
    if (source) setQuestions(buildSmartDrill(source.answers, 8));
    else setQuestions([]);
  }, [from]);

  if (questions === null) {
    return <div className="p-10 text-center text-bb-slate">Building your drill…</div>;
  }

  if (questions.length === 0) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <h1 className="text-2xl font-black">Nothing to drill yet</h1>
        <p className="mt-2 text-bb-slate">
          Take a practice test first, then we&apos;ll target your weak spots.
        </p>
        <Link href="/test" className="mt-6 inline-block">
          <Button>Start a Practice Test</Button>
        </Link>
      </div>
    );
  }

  return (
    <TestProvider>
      <TestRunner
        questions={questions}
        minutes={null}
        title="Smart Drill · Weak Areas"
        label="Smart Drill"
      />
    </TestProvider>
  );
}

export default function DrillPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-bb-slate">Loading…</div>}>
      <DrillInner />
    </Suspense>
  );
}
