"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, SlidersHorizontal, Target, History, ArrowRight } from "lucide-react";
import { loadHistory } from "@/lib/storage";
import type { TestResult } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatTime } from "@/lib/utils";

export default function HomePage() {
  const [history, setHistory] = useState<TestResult[]>([]);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  const last = history[0];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <header className="border-b border-bb-line">
        <div className="mx-auto max-w-5xl px-4 py-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-bb-blue/10 px-3 py-1 text-xs font-bold text-bb-blue">
            <BookOpen size={14} /> BLUEBOOK-STYLE PRACTICE
          </div>
          <h1 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">
            Practice the SAT the way you&apos;ll take it.
          </h1>
          <p className="mt-3 max-w-xl text-lg text-bb-slate">
            A faithful testing interface, an instant score report, and drills that target
            exactly the domains you miss.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/test">
              <Button size="lg">
                Start Full Practice Test <ArrowRight size={18} />
              </Button>
            </Link>
            <Link href="/practice">
              <Button size="lg" variant="outline">
                Custom Practice
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Feature cards */}
      <section className="mx-auto max-w-5xl px-4 py-12">
        <div className="grid gap-4 md:grid-cols-3">
          <FeatureCard
            icon={<BookOpen className="text-bb-blue" />}
            title="Realistic Interface"
            body="Split-panel questions, mark-for-review, strikethrough, calculator, and a question navigator."
          />
          <FeatureCard
            icon={<Target className="text-bb-blue" />}
            title="Smart Drills"
            body="After each test, generate a short quiz aimed squarely at your weakest domains."
          />
          <FeatureCard
            icon={<SlidersHorizontal className="text-bb-blue" />}
            title="Custom Setup"
            body="Choose difficulty, subject focus, timing, and length to fit the time you have."
          />
        </div>
      </section>

      {/* Recent results */}
      {last && (
        <section className="mx-auto max-w-5xl px-4 pb-16">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-bb-slate">
            <History size={16} /> MOST RECENT RESULT
          </div>
          <Card>
            <CardContent className="flex flex-wrap items-center justify-between gap-4 py-6">
              <div>
                <p className="text-sm text-bb-slate">{last.label}</p>
                <p className="text-3xl font-black tabular-nums">
                  {last.total}
                  <span className="ml-2 text-base font-semibold text-bb-slate">
                    RW {last.rwScaled} · Math {last.mathScaled}
                  </span>
                </p>
                <p className="text-xs text-bb-slate">
                  {new Date(last.takenAt).toLocaleString()} · {formatTime(last.durationSec)}
                </p>
              </div>
              <div className="flex gap-3">
                <Link href={`/results?id=${last.id}`}>
                  <Button variant="outline">View Report</Button>
                </Link>
                <Link href={`/drill?from=${last.id}`}>
                  <Button>
                    <Target size={16} /> Drill Weak Areas
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      )}
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <Card>
      <CardContent className="py-6">
        <div className="mb-3">{icon}</div>
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="mt-1 text-sm text-bb-slate">{body}</p>
      </CardContent>
    </Card>
  );
}
