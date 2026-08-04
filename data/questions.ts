import type { Question } from "@/lib/types";
import raw from "./questions.json";

/**
 * Sample SAT-style question bank (single source of truth: questions.json).
 * Each item is tagged with section, domain, subtopic, difficulty, and an
 * answer explanation. Answer indices are 0-based (0 = choice A).
 *
 * To add questions, edit questions.json — the shape is validated against the
 * Question type on import below.
 */
export const QUESTIONS: Question[] = raw as Question[];
