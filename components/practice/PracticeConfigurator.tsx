"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import type { PracticeConfig } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function OptionRow<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div>
      <p className="mb-2 text-sm font-bold">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={String(o.value)}
            onClick={() => onChange(o.value)}
            className={cn(
              "rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors",
              value === o.value
                ? "border-bb-blue bg-bb-blue text-white"
                : "border-bb-line text-bb-slate hover:border-bb-slate"
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function PracticeConfigurator() {
  const router = useRouter();
  const [config, setConfig] = useState<PracticeConfig>({
    difficulty: "medium",
    focus: "mixed",
    timed: true,
    minutes: 15,
    count: 8,
  });

  function launch() {
    const params = new URLSearchParams({
      difficulty: config.difficulty,
      focus: config.focus,
      timed: String(config.timed),
      minutes: String(config.minutes),
      count: String(config.count),
    });
    router.push(`/test?${params.toString()}`);
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-black tracking-tight">Custom Practice</h1>
      <p className="mt-1 text-bb-slate">
        Build a practice set tuned to how you want to study today.
      </p>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Setup</CardTitle>
        </CardHeader>
        <CardContent className="space-y-7">
          <OptionRow
            label="Difficulty"
            value={config.difficulty}
            onChange={(v) => setConfig((c) => ({ ...c, difficulty: v }))}
            options={[
              { value: "easy", label: "Easy" },
              { value: "medium", label: "Medium" },
              { value: "hard", label: "Hard" },
              { value: "adaptive", label: "Adaptive" },
            ]}
          />

          <OptionRow
            label="Subject Focus"
            value={config.focus}
            onChange={(v) => setConfig((c) => ({ ...c, focus: v }))}
            options={[
              { value: "math", label: "Math Only" },
              { value: "reading-writing", label: "Reading / Writing Only" },
              { value: "mixed", label: "Mixed" },
            ]}
          />

          <OptionRow
            label="Timing"
            value={config.timed ? "timed" : "untimed"}
            onChange={(v) => setConfig((c) => ({ ...c, timed: v === "timed" }))}
            options={[
              { value: "timed", label: "Timed" },
              { value: "untimed", label: "Untimed" },
            ]}
          />

          {config.timed && (
            <OptionRow
              label="Time Limit"
              value={config.minutes}
              onChange={(v) => setConfig((c) => ({ ...c, minutes: v }))}
              options={[
                { value: 5, label: "5 min" },
                { value: 10, label: "10 min" },
                { value: 15, label: "15 min" },
                { value: 30, label: "30 min" },
              ]}
            />
          )}

          <OptionRow
            label="Number of Questions"
            value={config.count}
            onChange={(v) => setConfig((c) => ({ ...c, count: v }))}
            options={[
              { value: 5, label: "5" },
              { value: 8, label: "8" },
              { value: 10, label: "10" },
              { value: 20, label: "20 (all)" },
            ]}
          />

          <Button size="lg" className="w-full" onClick={launch}>
            Start Practice
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
