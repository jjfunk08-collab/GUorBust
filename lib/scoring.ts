import type { AnswerRecord, Domain, Question, Section, TestResult } from "@/lib/types";

/**
 * These are *estimation* helpers for a practice tool, not the official College Board
 * equating tables. We map percent-correct in each section to the 200-800 scale.
 */
function scaleScore(correct: number, total: number): number {
  if (total === 0) return 200;
  const pct = correct / total;
  // Linear map: 0% -> 200, 100% -> 800.
  return Math.round((200 + pct * 600) / 10) * 10;
}

export function buildAnswerRecords(
  questions: Question[],
  selections: Record<string, number | null>,
  flags: Record<string, boolean>
): AnswerRecord[] {
  return questions.map((q) => {
    const selectedIndex = selections[q.id] ?? null;
    return {
      questionId: q.id,
      selectedIndex,
      correctIndex: q.correctIndex,
      isCorrect: selectedIndex === q.correctIndex,
      flagged: !!flags[q.id],
      domain: q.domain,
      subtopic: q.subtopic,
      section: q.section,
      difficulty: q.difficulty,
    };
  });
}

export function scoreResult(
  answers: AnswerRecord[],
  durationSec: number,
  label: string
): TestResult {
  const rw = answers.filter((a) => a.section === "reading-writing");
  const math = answers.filter((a) => a.section === "math");

  const rwCorrect = rw.filter((a) => a.isCorrect).length;
  const mathCorrect = math.filter((a) => a.isCorrect).length;

  const rwScaled = scaleScore(rwCorrect, rw.length);
  const mathScaled = scaleScore(mathCorrect, math.length);

  return {
    id: `res_${Date.now()}`,
    takenAt: Date.now(),
    label,
    answers,
    rwScaled,
    mathScaled,
    total: rwScaled + mathScaled,
    durationSec,
  };
}

export interface DomainStat {
  domain: Domain;
  section: Section;
  correct: number;
  total: number;
  accuracy: number; // 0-1
}

export function domainBreakdown(answers: AnswerRecord[]): DomainStat[] {
  const map = new Map<string, DomainStat>();
  for (const a of answers) {
    const key = a.domain;
    const existing = map.get(key);
    if (existing) {
      existing.total += 1;
      if (a.isCorrect) existing.correct += 1;
    } else {
      map.set(key, {
        domain: a.domain,
        section: a.section,
        correct: a.isCorrect ? 1 : 0,
        total: 1,
        accuracy: 0,
      });
    }
  }
  const stats = Array.from(map.values());
  for (const s of stats) s.accuracy = s.total ? s.correct / s.total : 0;
  return stats.sort((a, b) => a.accuracy - b.accuracy);
}

/** Domains where the student got at least one wrong and accuracy is below 70%. */
export function weakestDomains(answers: AnswerRecord[], limit = 3): DomainStat[] {
  return domainBreakdown(answers)
    .filter((s) => s.accuracy < 0.7 && s.correct < s.total)
    .slice(0, limit);
}
