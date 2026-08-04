"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { getResult, latestResult } from "@/lib/storage";
import type { TestResult } from "@/lib/types";
import { ResultsDashboard } from "@/components/results/ResultsDashboard";
import { Button } from "@/components/ui/button";

function ResultsInner() {
  const params = useSearchParams();
  const id = params.get("id");
  const [result, setResult] = useState<TestResult | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setResult(id ? getResult(id) : latestResult());
    setReady(true);
  }, [id]);

  if (!ready) {
    return <div className="p-10 text-center text-bb-slate">Loading your report…</div>;
  }

  if (!result) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <h1 className="text-2xl font-black">No report found</h1>
        <p className="mt-2 text-bb-slate">
          Take a practice test first and your score report will appear here.
        </p>
        <Link href="/test" className="mt-6 inline-block">
          <Button>Start a Practice Test</Button>
        </Link>
      </div>
    );
  }

  return <ResultsDashboard result={result} />;
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-bb-slate">Loading…</div>}>
      <ResultsInner />
    </Suspense>
  );
}
