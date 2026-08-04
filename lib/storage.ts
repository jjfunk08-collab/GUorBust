import type { TestResult } from "@/lib/types";

const KEY = "bluebook_sat_history";

export function loadHistory(): TestResult[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as TestResult[]) : [];
  } catch {
    return [];
  }
}

export function saveResult(result: TestResult): void {
  if (typeof window === "undefined") return;
  const history = loadHistory();
  history.unshift(result);
  // Keep the most recent 25 results.
  window.localStorage.setItem(KEY, JSON.stringify(history.slice(0, 25)));
}

export function latestResult(): TestResult | null {
  return loadHistory()[0] ?? null;
}

export function getResult(id: string): TestResult | null {
  return loadHistory().find((r) => r.id === id) ?? null;
}

export function clearHistory(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
}
