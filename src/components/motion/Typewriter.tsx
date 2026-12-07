"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type State = { item: number; chars: number; phase: "typing" | "holding" | "deleting" };

/**
 * Types each phrase, holds it, deletes it, then moves to the next. Shows `fallback` on the server, before it starts,
 * and always under reduced motion. Decorative: give the parent an accessible name.
 */
export function Typewriter({ phrases, fallback, startAfter = 2200 }: { phrases: string[]; fallback: string; startAfter?: number }) {
  const reduce = usePrefersReducedMotion();
  const [state, setState] = useState<State | null>(null);
  const active = !reduce && phrases.length > 0;

  useEffect(() => {
    if (!active) return;
    let delay: number;
    if (!state) delay = startAfter;
    else if (state.phase === "holding") delay = 1900;
    else if (state.phase === "deleting") delay = 16;
    else delay = 42;

    const id = window.setTimeout(() => {
      setState((s) => {
        if (!s) return { item: 0, chars: 1, phase: "typing" };
        const length = Array.from(phrases[s.item]).length;
        if (s.phase === "typing") return s.chars >= length ? { ...s, phase: "holding" } : { ...s, chars: s.chars + 1 };
        if (s.phase === "holding") return { ...s, phase: "deleting" };
        return s.chars <= 0 ? { item: (s.item + 1) % phrases.length, chars: 1, phase: "typing" } : { ...s, chars: s.chars - 1 };
      });
    }, delay);
    return () => window.clearTimeout(id);
  }, [active, state, phrases, startAfter]);

  if (!active || !state) return <>{fallback}</>;
  return (
    <>
      {Array.from(phrases[state.item]).slice(0, state.chars).join("")}
      <span aria-hidden className="caret ms-0.5 inline-block h-[1.1em] w-px translate-y-[0.2em] bg-teal-300" />
    </>
  );
}
