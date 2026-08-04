"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { Question } from "@/lib/types";

type StrikeMap = Record<string, number[]>; // questionId -> struck choice indices

interface SessionState {
  questions: Question[];
  index: number;
  selections: Record<string, number | null>;
  flags: Record<string, boolean>;
  strikes: StrikeMap;
  elapsedSec: number;
  remainingSec: number | null; // null = untimed
  timerHidden: boolean;
  finished: boolean;
}

interface TestContextValue extends SessionState {
  current: Question | undefined;
  answeredCount: number;
  start: (questions: Question[], minutes: number | null) => void;
  select: (choiceIndex: number) => void;
  toggleFlag: () => void;
  toggleStrike: (choiceIndex: number) => void;
  goTo: (i: number) => void;
  next: () => void;
  back: () => void;
  toggleTimer: () => void;
  finish: () => void;
  reset: () => void;
}

const TestContext = createContext<TestContextValue | null>(null);

const EMPTY: SessionState = {
  questions: [],
  index: 0,
  selections: {},
  flags: {},
  strikes: {},
  elapsedSec: 0,
  remainingSec: null,
  timerHidden: false,
  finished: false,
};

export function TestProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<SessionState>(EMPTY);
  const tick = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTick = () => {
    if (tick.current) {
      clearInterval(tick.current);
      tick.current = null;
    }
  };

  const start = useCallback((questions: Question[], minutes: number | null) => {
    clearTick();
    setState({
      ...EMPTY,
      questions,
      remainingSec: minutes === null ? null : minutes * 60,
    });
  }, []);

  const finish = useCallback(() => {
    clearTick();
    setState((s) => ({ ...s, finished: true }));
  }, []);

  // Timer loop
  useEffect(() => {
    if (state.questions.length === 0 || state.finished) return;
    clearTick();
    tick.current = setInterval(() => {
      setState((s) => {
        if (s.finished) return s;
        const elapsedSec = s.elapsedSec + 1;
        if (s.remainingSec !== null) {
          const remainingSec = s.remainingSec - 1;
          if (remainingSec <= 0) {
            clearTick();
            return { ...s, elapsedSec, remainingSec: 0, finished: true };
          }
          return { ...s, elapsedSec, remainingSec };
        }
        return { ...s, elapsedSec };
      });
    }, 1000);
    return clearTick;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.questions.length, state.finished]);

  const current = state.questions[state.index];

  const select = useCallback((choiceIndex: number) => {
    setState((s) => {
      const q = s.questions[s.index];
      if (!q) return s;
      return { ...s, selections: { ...s.selections, [q.id]: choiceIndex } };
    });
  }, []);

  const toggleFlag = useCallback(() => {
    setState((s) => {
      const q = s.questions[s.index];
      if (!q) return s;
      return { ...s, flags: { ...s.flags, [q.id]: !s.flags[q.id] } };
    });
  }, []);

  const toggleStrike = useCallback((choiceIndex: number) => {
    setState((s) => {
      const q = s.questions[s.index];
      if (!q) return s;
      const cur = s.strikes[q.id] ?? [];
      const nextArr = cur.includes(choiceIndex)
        ? cur.filter((i) => i !== choiceIndex)
        : [...cur, choiceIndex];
      return { ...s, strikes: { ...s.strikes, [q.id]: nextArr } };
    });
  }, []);

  const goTo = useCallback((i: number) => {
    setState((s) => ({
      ...s,
      index: Math.max(0, Math.min(i, s.questions.length - 1)),
    }));
  }, []);

  const next = useCallback(
    () => setState((s) => ({ ...s, index: Math.min(s.index + 1, s.questions.length - 1) })),
    []
  );
  const back = useCallback(
    () => setState((s) => ({ ...s, index: Math.max(s.index - 1, 0) })),
    []
  );
  const toggleTimer = useCallback(
    () => setState((s) => ({ ...s, timerHidden: !s.timerHidden })),
    []
  );
  const reset = useCallback(() => {
    clearTick();
    setState(EMPTY);
  }, []);

  const answeredCount = useMemo(
    () =>
      state.questions.filter((q) => state.selections[q.id] != null).length,
    [state.questions, state.selections]
  );

  const value: TestContextValue = {
    ...state,
    current,
    answeredCount,
    start,
    select,
    toggleFlag,
    toggleStrike,
    goTo,
    next,
    back,
    toggleTimer,
    finish,
    reset,
  };

  return <TestContext.Provider value={value}>{children}</TestContext.Provider>;
}

export function useTest() {
  const ctx = useContext(TestContext);
  if (!ctx) throw new Error("useTest must be used within a TestProvider");
  return ctx;
}
