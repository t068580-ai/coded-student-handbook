"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, CircleCheck, CircleX, RotateCcw } from "lucide-react";
import type { L, Lang } from "@/content/types";
import { ui } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Rich } from "../Rich";
import { Confetti } from "../motion/Confetti";

const LETTERS = {
  ar: ["أ", "ب", "ج", "د", "هـ"],
  en: ["A", "B", "C", "D", "E"],
};

type OptionState = "idle" | "right" | "wrong" | "dim";

export function Quiz({ question, options, answer, explain, lang }: { question: L; options: L[]; answer: number; explain: L; lang: Lang }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [tries, setTries] = useState(0);
  const qid = useId();
  const pick = (i: number) => {
    setPicked(i);
    setTries((n) => n + 1);
  };
  const done = picked !== null;
  const right = picked === answer;
  const stateOf = (i: number): OptionState => (!done ? "idle" : i === answer ? "right" : i === picked ? "wrong" : "dim");

  return (
    <Card className="gap-0 rounded-2xl py-0 shadow-none ring-border">
      <CardContent className="p-5 sm:p-6">
        <Badge variant="secondary" className="mb-3 gap-1.5 rounded-full bg-accent px-3 py-1 text-[0.8rem] text-accent-foreground">
          <CircleCheck />
          {ui.checkYourself[lang]}
        </Badge>
        <p id={qid} className="font-heading text-[1.12rem] font-semibold leading-snug text-foreground">
          <Rich text={question[lang]} />
        </p>
        <div role="group" aria-labelledby={qid} className="mt-4 grid gap-2">
          {options.map((o, i) => {
            const st = stateOf(i);
            return (
              <span key={i} className="relative block">
                <Button
                  variant="outline"
                  disabled={done}
                  onClick={() => pick(i)}
                  aria-pressed={i === picked}
                  className={cn(
                    "h-auto w-full justify-start gap-3 rounded-xl px-4 py-3 text-start text-[0.97rem] font-normal whitespace-normal transition-[background-color,border-color,opacity,translate] disabled:opacity-100",
                    st === "idle" && "bg-background hover:translate-x-1 hover:border-primary/60 hover:bg-accent rtl:hover:-translate-x-1",
                    st === "right" && "border-green/50 bg-green-soft",
                    st === "right" && right && "animate-pop",
                    st === "wrong" && "animate-shake border-rose/40 bg-rose-soft",
                    st === "dim" && "opacity-55 disabled:opacity-55",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-6 shrink-0 place-items-center rounded-full border text-[0.75rem] font-semibold",
                      st === "right" ? "border-green bg-green text-white" : st === "wrong" ? "border-rose bg-rose text-white" : "border-input text-muted-foreground",
                    )}
                  >
                    {st === "right" ? <Check className="size-3.5" /> : st === "wrong" ? <CircleX className="size-3.5" /> : LETTERS[lang][i]}
                  </span>
                  <span className="text-foreground">
                    <Rich text={o[lang]} />
                  </span>
                </Button>
                {/* only ever mounted by a click on the right answer */}
                {st === "right" && right && <Confetti key={tries} count={18} spread={90} />}
              </span>
            );
          })}
        </div>
        <AnimatePresence>
          {done && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
              aria-live="polite"
            >
              <div className={cn("mt-4 rounded-xl px-4 py-3 text-[0.95rem] text-foreground", right ? "bg-green-soft" : "bg-amber-soft")}>
                <p className="mb-1 font-semibold">{right ? `✓ ${ui.correct[lang]}` : ui.wrong[lang]}</p>
                <Rich text={explain[lang]} />
              </div>
              <Button variant="link" size="sm" onClick={() => setPicked(null)} className="mt-2 px-0">
                <RotateCcw data-icon="inline-start" />
                {ui.tryAgain[lang]}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}

export function Checklist({ items, lang }: { items: L[]; lang: Lang }) {
  const [done, setDone] = useState<ReadonlySet<number>>(new Set());
  const base = useId();
  const all = done.size === items.length && items.length > 0;
  const toggle = (i: number) =>
    setDone((d) => {
      const next = new Set(d);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  return (
    <>
      <ul className="grid gap-1">
        {items.map((it, i) => (
          <li key={i} className="flex items-start gap-3 rounded-xl px-2 py-1.5 transition-colors hover:bg-accent/60">
            <Checkbox id={`${base}-${i}`} checked={done.has(i)} onCheckedChange={() => toggle(i)} className="mt-1.5" />
            <label
              htmlFor={`${base}-${i}`}
              className={cn(
                "cursor-pointer transition-colors duration-300",
                done.has(i) ? "text-muted-foreground line-through decoration-primary/50" : "text-foreground",
              )}
            >
              <Rich text={it[lang]} />
            </label>
          </li>
        ))}
      </ul>
      {/* progress of this list; the bar fills as boxes are ticked */}
      <div className="relative mt-3 flex items-center gap-3 px-2">
        <Progress value={items.length ? (done.size / items.length) * 100 : 0} className="h-1.5 flex-1" aria-label={lang === "ar" ? "ما أنجزته من القائمة" : "Checklist progress"} />
        <span className={cn("tabular text-[0.82rem] transition-colors", all ? "font-semibold text-green" : "text-muted-foreground")} aria-live="polite">
          {all ? (lang === "ar" ? "كلها جاهزة ✓" : "All done ✓") : `${done.size}/${items.length}`}
        </span>
        {all && <Confetti count={16} spread={80} />}
      </div>
    </>
  );
}
