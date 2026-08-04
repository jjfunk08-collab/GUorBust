import { QUESTIONS } from "@/data/questions";
import type { AnswerRecord, Difficulty, PracticeConfig, Question } from "@/lib/types";
import { weakestDomains } from "@/lib/scoring";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Build a full-length-style set: everything, RW first then Math (Bluebook order). */
export function buildFullTest(): Question[] {
  const rw = QUESTIONS.filter((q) => q.section === "reading-writing");
  const math = QUESTIONS.filter((q) => q.section === "math");
  return [...rw, ...math];
}

/** Build a custom quiz from the practice configurator. */
export function buildCustomQuiz(config: PracticeConfig): Question[] {
  let pool = QUESTIONS;

  if (config.focus === "math") pool = pool.filter((q) => q.section === "math");
  else if (config.focus === "reading-writing")
    pool = pool.filter((q) => q.section === "reading-writing");

  if (config.difficulty !== "adaptive") {
    const wanted = config.difficulty as Difficulty;
    const filtered = pool.filter((q) => q.difficulty === wanted);
    // Fall back to the full pool if a difficulty is too sparse to fill the quiz.
    if (filtered.length >= config.count) pool = filtered;
  }

  return shuffle(pool).slice(0, config.count);
}

/**
 * Smart Drill: pull questions from the domains the student was weakest in.
 * Falls back to any missed question, then to random, so it always returns items.
 */
export function buildSmartDrill(answers: AnswerRecord[], count = 8): Question[] {
  const weak = weakestDomains(answers, 3).map((d) => d.domain);

  const fromWeak = QUESTIONS.filter((q) => weak.includes(q.domain));
  const missedIds = new Set(
    answers.filter((a) => !a.isCorrect).map((a) => a.questionId)
  );
  const missed = QUESTIONS.filter((q) => missedIds.has(q.id));

  const combined: Question[] = [];
  const seen = new Set<string>();
  for (const q of [...fromWeak, ...missed, ...shuffle(QUESTIONS)]) {
    if (!seen.has(q.id)) {
      seen.add(q.id);
      combined.push(q);
    }
    if (combined.length >= count) break;
  }
  return combined.slice(0, count);
}
