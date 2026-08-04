"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Lightweight Desmos-like calculator placeholder. It evaluates a single
 * arithmetic expression safely (no eval) using the Function constructor guarded
 * to a numeric character set. This is a UI placeholder, not a graphing engine.
 */
export function CalculatorPanel({ onClose }: { onClose: () => void }) {
  const [expr, setExpr] = useState("");
  const [result, setResult] = useState<string>("");

  function compute() {
    const clean = expr.replace(/\s+/g, "");
    if (!/^[-+*/().0-9]*$/.test(clean) || clean === "") {
      setResult("—");
      return;
    }
    try {
      // eslint-disable-next-line no-new-func
      const val = Function(`"use strict"; return (${clean});`)();
      setResult(Number.isFinite(val) ? String(val) : "—");
    } catch {
      setResult("Error");
    }
  }

  const keys = ["7","8","9","/","4","5","6","*","1","2","3","-","0",".","(",")"];

  return (
    <div className="w-72 rounded-xl border border-bb-line bg-white shadow-pop">
      <div className="flex items-center justify-between border-b border-bb-line px-4 py-2">
        <span className="text-sm font-bold">Calculator</span>
        <button onClick={onClose} aria-label="Close calculator" className="text-bb-slate hover:text-bb-ink">
          <X size={16} />
        </button>
      </div>
      <div className="p-3">
        <input
          value={expr}
          onChange={(e) => setExpr(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && compute()}
          placeholder="e.g. (12 + 8) / 5"
          className="w-full rounded-lg border border-bb-line px-3 py-2 text-right font-mono focus:border-bb-blue focus:outline-none"
        />
        <div className="mt-2 h-8 rounded-lg bg-bb-panel px-3 py-1 text-right font-mono text-lg">
          {result}
        </div>
        <div className="mt-3 grid grid-cols-4 gap-1">
          {keys.map((k) => (
            <button
              key={k}
              onClick={() => setExpr((s) => s + k)}
              className="rounded-md border border-bb-line py-2 font-mono hover:bg-bb-panel"
            >
              {k}
            </button>
          ))}
          <button
            onClick={() => setExpr("")}
            className="col-span-2 rounded-md border border-bb-line py-2 font-semibold text-bb-flag hover:bg-bb-panel"
          >
            Clear
          </button>
          <Button size="sm" className="col-span-2" onClick={compute}>
            =
          </Button>
        </div>
      </div>
    </div>
  );
}

const REFERENCE = [
  { label: "Area of a circle", formula: "A = πr²" },
  { label: "Circumference", formula: "C = 2πr" },
  { label: "Area of a triangle", formula: "A = ½bh" },
  { label: "Pythagorean theorem", formula: "a² + b² = c²" },
  { label: "Special right triangle", formula: "30-60-90 → x, x√3, 2x" },
  { label: "Special right triangle", formula: "45-45-90 → s, s, s√2" },
  { label: "Volume of a box", formula: "V = lwh" },
  { label: "Volume of a cylinder", formula: "V = πr²h" },
];

export function ReferencePanel({ onClose }: { onClose: () => void }) {
  return (
    <div className="w-72 rounded-xl border border-bb-line bg-white shadow-pop">
      <div className="flex items-center justify-between border-b border-bb-line px-4 py-2">
        <span className="text-sm font-bold">Reference</span>
        <button onClick={onClose} aria-label="Close reference" className="text-bb-slate hover:text-bb-ink">
          <X size={16} />
        </button>
      </div>
      <ul className="max-h-80 overflow-y-auto p-2">
        {REFERENCE.map((r, i) => (
          <li key={i} className="flex items-center justify-between rounded-md px-3 py-2 hover:bg-bb-panel">
            <span className="text-xs text-bb-slate">{r.label}</span>
            <span className="font-serif text-sm">{r.formula}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
