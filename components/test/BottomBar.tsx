"use client";

import { useTest } from "@/context/TestContext";
import { Button } from "@/components/ui/button";
import { QuestionNavigator } from "./QuestionNavigator";

export function BottomBar({ onSubmit }: { onSubmit: () => void }) {
  const { index, questions, back, next } = useTest();
  const isLast = index === questions.length - 1;

  return (
    <footer className="border-t border-bb-navylight bg-bb-navy">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <div className="w-32">
          <Button variant="navy" size="md" onClick={back} disabled={index === 0}>
            Back
          </Button>
        </div>

        <QuestionNavigator />

        <div className="flex w-32 justify-end">
          {isLast ? (
            <Button size="md" onClick={onSubmit}>
              Submit
            </Button>
          ) : (
            <Button size="md" onClick={next}>
              Next
            </Button>
          )}
        </div>
      </div>
    </footer>
  );
}
