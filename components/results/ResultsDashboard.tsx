"use client";

import Link from "next/link";
import { AlertTriangle, CheckCircle2, XCircle, Target, RotateCcw } from "lucide-react";
import type { TestResult } from "@/lib/types";
import { domainBreakdown, weakestDomains } from "@/lib/scoring";
import { QUESTIONS } from "@/data/questions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatTime, cn } from "@/lib/utils";

export function ResultsDashboard({ result }: { result: TestResult }) {
  const stats = domainBreakdown(result.answers);
  const weak = weakestDomains(result.answers, 3);
  const totalCorrect = result.answers.filter((a) => a.isCorrect).length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-bb-slate">
            {result.label}
          </p>
          <h1 className="text-3xl font-black tracking-tight">Your Score Report</h1>
        </div>
        <div className="flex gap-3">
          <Link href="/practice">
            <Button variant="outline">New Custom Practice</Button>
          </Link>
          <Link href={`/drill?from=${result.id}`}>
            <Button>
              <Target size={16} /> Generate Practice for Weak Areas
            </Button>
          </Link>
        </div>
      </div>

      {/* Score summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-bb-navy text-white">
          <CardContent className="flex flex-col items-center py-8">
            <span className="text-sm font-semibold uppercase tracking-wide text-white/70">
              Total (estimated)
            </span>
            <span className="mt-1 text-5xl font-black tabular-nums">{result.total}</span>
            <span className="mt-1 text-xs text-white/60">out of 1600</span>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col items-center py-8">
            <span className="text-sm font-semibold uppercase tracking-wide text-bb-slate">
              Reading &amp; Writing
            </span>
            <span className="mt-1 text-4xl font-black tabular-nums text-bb-blue">
              {result.rwScaled}
            </span>
            <span className="mt-1 text-xs text-bb-slate">200–800</span>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col items-center py-8">
            <span className="text-sm font-semibold uppercase tracking-wide text-bb-slate">
              Math
            </span>
            <span className="mt-1 text-4xl font-black tabular-nums text-bb-blue">
              {result.mathScaled}
            </span>
            <span className="mt-1 text-xs text-bb-slate">200–800</span>
          </CardContent>
        </Card>
      </div>

      <p className="mt-3 text-center text-xs text-bb-slate">
        {totalCorrect} of {result.answers.length} correct · {formatTime(result.durationSec)} elapsed
        · Estimates use a simple percent-to-scale mapping, not official College Board equating.
      </p>

      {/* Weakest subjects */}
      {weak.length > 0 && (
        <Card className="mt-8 border-bb-flag/40 bg-bb-flag/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-bb-flag">
              <AlertTriangle size={20} /> Weakest Subjects
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {weak.map((w) => (
              <div key={w.domain} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-bb-flag text-xs font-bold text-white">
                  {Math.round(w.accuracy * 100)}%
                </span>
                <p className="text-sm">
                  <span className="font-bold">{w.domain}</span> —{" "}
                  {w.correct} of {w.total} correct. Prioritize this domain; a focused drill below
                  targets exactly these questions.
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Domain breakdown */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Performance by Domain</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {stats.map((s) => {
            const pct = Math.round(s.accuracy * 100);
            const color =
              s.accuracy >= 0.7 ? "bg-bb-correct" : s.accuracy >= 0.4 ? "bg-amber-500" : "bg-bb-flag";
            return (
              <div key={s.domain}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-semibold">{s.domain}</span>
                  <span className="tabular-nums text-bb-slate">
                    {s.correct}/{s.total} · {pct}%
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-bb-panel">
                  <div className={cn("h-full rounded-full transition-all", color)} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Question review */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Question Review</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {result.answers.map((a, i) => {
            const q = QUESTIONS.find((qq) => qq.id === a.questionId);
            if (!q) return null;
            return (
              <div key={a.questionId} className="border-b border-bb-line pb-5 last:border-0 last:pb-0">
                <div className="flex items-start gap-2">
                  {a.isCorrect ? (
                    <CheckCircle2 className="mt-0.5 flex-none text-bb-correct" size={18} />
                  ) : (
                    <XCircle className="mt-0.5 flex-none text-bb-flag" size={18} />
                  )}
                  <div>
                    <p className="text-sm font-semibold">
                      {i + 1}. {q.prompt.split("\n")[0]}
                    </p>
                    <p className="mt-1 text-sm">
                      <span className="text-bb-slate">Your answer: </span>
                      {a.selectedIndex === null
                        ? "— (skipped)"
                        : q.choices[a.selectedIndex]}
                      {!a.isCorrect && (
                        <>
                          <br />
                          <span className="text-bb-slate">Correct answer: </span>
                          <span className="font-semibold text-bb-correct">
                            {q.choices[q.correctIndex]}
                          </span>
                        </>
                      )}
                    </p>
                    <p className="mt-2 rounded-lg bg-bb-panel px-3 py-2 text-sm text-bb-ink">
                      {q.explanation}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <div className="mt-8 flex justify-center">
        <Link href="/">
          <Button variant="ghost">
            <RotateCcw size={16} /> Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
