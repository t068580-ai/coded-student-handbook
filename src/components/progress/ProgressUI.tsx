"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, CircleCheckBig, PartyPopper } from "lucide-react";
import type { Lang } from "@/content/types";
import { lessonKey, useLessonDone, useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Confetti } from "../motion/Confetti";

/** Progress bar for a set of lessons (a week, or the whole course). */
export function LessonsProgress({ keys, lang, className, dark }: { keys: string[]; lang: Lang; className?: string; dark?: boolean }) {
  const done = useProgress();
  const count = keys.filter((k) => done.has(k)).length;
  const pct = keys.length ? Math.round((count / keys.length) * 100) : 0;
  return (
    <div className={cn("w-full", className)}>
      <div className={cn("mb-1.5 flex items-center justify-between text-[0.8rem]", dark ? "text-muted-foreground" : "text-muted-foreground")}>
        <span>{lang === "ar" ? "تقدّمك" : "Your progress"}</span>
        <span className="tabular">
          {count}/{keys.length}
        </span>
      </div>
      <Progress value={pct} className="h-1.5" aria-label={lang === "ar" ? `أنهيت ${count} من ${keys.length}` : `${count} of ${keys.length} done`} />
    </div>
  );
}

/** Small check shown next to a finished lesson in lists. */
export function DoneMark({ week, slug }: { week: number; slug: string }) {
  const done = useProgress().has(lessonKey(week, slug));
  if (!done) return null;
  return (
    <span className="animate-pop grid size-6 place-items-center rounded-full bg-green text-white" aria-label="done">
      <Check className="size-3.5" />
    </span>
  );
}

/**
 * "Mark as done" toggle at the end of a lesson. Marking it (never un-marking, never on page load) fires confetti;
 * if that was the last lesson of the week, the burst is bigger and a "week complete" line appears.
 */
export function MarkDone({ week, slug, lang, weekKeys = [] }: { week: number; slug: string; lang: Lang; weekKeys?: string[] }) {
  const { done, toggle } = useLessonDone(week, slug);
  const all = useProgress();
  const [celebrated, setCelebrated] = useState(0);
  const key = lessonKey(week, slug);
  const weekComplete = done && weekKeys.length > 0 && weekKeys.every((k) => all.has(k));

  const onClick = () => {
    if (!done) setCelebrated((n) => n + 1);
    toggle();
  };

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <span className="relative inline-flex">
        <Button
          variant={done ? "secondary" : "default"}
          onClick={onClick}
          aria-pressed={done}
          className={cn("h-11 rounded-xl px-5 text-[0.95rem] transition-[background-color,color,scale] active:scale-[0.97]", done && "bg-green-soft text-green hover:bg-green-soft")}
        >
          <CircleCheckBig data-icon="inline-start" className={cn(done && celebrated > 0 && "animate-pop")} />
          {done ? (lang === "ar" ? "أنهيت هذا الدرس ✓" : "Lesson done ✓") : lang === "ar" ? "علّم الدرس كمنتهٍ" : "Mark lesson as done"}
        </Button>
        {done && celebrated > 0 && <Confetti key={`${key}-${celebrated}`} count={weekComplete ? 40 : 22} spread={weekComplete ? 170 : 110} />}
      </span>
      <AnimatePresence>
        {weekComplete && celebrated > 0 && (
          <motion.p
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ type: "spring", stiffness: 320, damping: 22, delay: 0.15 }}
            role="status"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 text-[0.9rem] font-semibold text-accent-foreground"
          >
            <PartyPopper className="size-4" />
            {lang === "ar" ? `أحسنت! أنهيت كل دروس الأسبوع ${week}` : `Well done! You finished every lesson in Week ${week}`}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
