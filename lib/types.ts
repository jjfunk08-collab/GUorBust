export type Section = "reading-writing" | "math";

export type Difficulty = "easy" | "medium" | "hard";

// SAT reporting domains
export type RWDomain =
  | "Information and Ideas"
  | "Craft and Structure"
  | "Expression of Ideas"
  | "Standard English Conventions";

export type MathDomain =
  | "Algebra"
  | "Advanced Math"
  | "Problem-Solving and Data Analysis"
  | "Geometry and Trigonometry";

export type Domain = RWDomain | MathDomain;

export interface Question {
  id: string;
  section: Section;
  domain: Domain;
  subtopic: string;
  difficulty: Difficulty;
  /** Optional passage / stimulus shown in the left panel. */
  passage?: string;
  prompt: string;
  choices: string[]; // length 4, index 0..3
  correctIndex: number;
  explanation: string;
}

export interface AnswerRecord {
  questionId: string;
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
  flagged: boolean;
  domain: Domain;
  subtopic: string;
  section: Section;
  difficulty: Difficulty;
}

export interface TestResult {
  id: string;
  takenAt: number; // epoch ms
  label: string;
  answers: AnswerRecord[];
  rwScaled: number;   // 200-800
  mathScaled: number; // 200-800
  total: number;      // 400-1600
  durationSec: number;
}

export interface PracticeConfig {
  difficulty: Difficulty | "adaptive";
  focus: "math" | "reading-writing" | "mixed";
  timed: boolean;
  minutes: number;
  count: number;
}
