"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Check, Dices, Plus, VolumeX } from "lucide-react";
import type { L, Lang } from "@/content/types";
import { Toggle } from "@/components/ui/toggle";
import { cn } from "@/lib/utils";
import { VizFrame, ease } from "./Frame";

type Id = "C" | "R" | "A" | "F" | "T" | "S";

// name / meaning / question: the lesson's six-letters table. `line` is what the letter adds to the prompt (English, like every prompt).
const letters: { id: Id; name: string; ar: string; q: L; line: string }[] = [
  { id: "C", name: "Context", ar: "السياق", q: { ar: "لمن هذا التطبيق؟", en: "Who is it for?" }, line: "It’s for my little brother." },
  { id: "R", name: "Request", ar: "الطلب", q: { ar: "ما الشيء الوحيد الذي تبنيه الآن؟", en: "What is the one thing to build now?" }, line: "Build one thing now: the game itself." },
  { id: "A", name: "Anatomy", ar: "القطع", q: { ar: "ما القطع التي يجب أن يحتويها؟", en: "What pieces must it have?" }, line: "A score, a game-over, a restart." },
  { id: "F", name: "Feel", ar: "الشكل", q: { ar: "كيف يبدو وما أسلوبه؟", en: "What does it look like?" }, line: "Dark board, green snake, red food." },
  { id: "T", name: "Tech", ar: "التقنية", q: { ar: "أين يعمل، وما الذي نؤجّله لاحقًا؟", en: "Where does it run, and what waits for later?" }, line: "Runs in the browser. No sound yet." },
  { id: "S", name: "Success", ar: "معيار النجاح", q: { ar: "متى نقول «انتهينا»؟ و Claude يتحقق منه.", en: "What does “done” mean? Claude checks it." }, line: "Arrows steer. Food +1. Wall ends it. Check each one." },
];

const checks: L[] = [
  { ar: "الأسهم تحرّك الثعبان", en: "Arrows steer" },
  { ar: "الطعام +1", en: "Food +1" },
  { ar: "الجدار ينهي اللعبة", en: "Wall ends it" },
];
const snake = [12, 13, 14, 15, 25];
const food = 28;

/** A piece Claude still has to guess. */
const Guess = () => (
  <span className="inline-grid h-5 min-w-5 place-items-center rounded-md border border-dashed border-amber-300/60 px-1 text-[0.7rem] font-semibold text-amber-200">?</span>
);

function Preview({ has, lang }: { has: (id: Id) => boolean; lang: Lang }) {
  const guesses = letters.filter((l) => !has(l.id)).length;
  const chip = "rounded-md bg-white/10 px-2 py-0.5 text-[0.72rem] text-teal-50";
  return (
    <div className="relative mx-auto w-full max-w-[300px] pt-2 pe-3">
      <AnimatePresence>
        {!has("R") && (
          <motion.div key="extra" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.9 }} aria-hidden className="absolute inset-0 ms-3 mb-2 grid place-items-start justify-items-end rounded-xl border border-dashed border-amber-300/40 p-1.5">
            <Guess />
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        animate={{ filter: `blur(${guesses * 0.2}px) saturate(${has("F") ? 1 : 0})` }}
        transition={{ duration: 0.5, ease }}
        className={cn("relative overflow-hidden rounded-xl border bg-ink-900 transition-colors duration-500", has("T") ? "border-white/25" : "border-dashed border-amber-300/40")}
      >
        <div className="flex h-7 items-center gap-1.5 border-b border-white/10 px-2.5">
          {has("T") ? (
            <>
              <span className="size-1.5 rounded-full bg-rose-400" /><span className="size-1.5 rounded-full bg-amber-300" /><span className="size-1.5 rounded-full bg-green-400" />
              <span className="ms-1 h-3 flex-1 rounded-full bg-white/10" />
              <VolumeX className="size-3.5 text-teal-100/60" />
            </>
          ) : <Guess />}
        </div>
        <div className="p-3">
          <div className="flex items-center justify-between">
            {has("C") ? <span className="text-lg leading-none">👦</span> : <Guess />}
            {has("A") ? <span className={`${chip} tabular`}>{lang === "ar" ? "النقاط" : "Score"} 0</span> : <Guess />}
          </div>
          <div className={cn("mt-2 grid grid-cols-10 gap-0.5 rounded-lg p-1.5 transition-colors duration-500", has("F") ? "bg-ink-950" : "bg-white/10")}>
            {Array.from({ length: 40 }, (_, i) => (
              <span key={i} className={cn("aspect-square rounded-[3px]", snake.includes(i) ? (has("F") ? "bg-green-400" : "bg-white/40") : i === food ? (has("F") ? "bg-rose-400" : "bg-white/40") : "bg-white/[0.03]")} />
            ))}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {has("A") ? (
              <>
                <span className={chip}>{lang === "ar" ? "نهاية اللعبة" : "Game over"}</span>
                <span className="rounded-md bg-teal-300 px-2 py-0.5 text-[0.72rem] font-semibold text-ink-950">↻ {lang === "ar" ? "إعادة اللعب" : "Restart"}</span>
              </>
            ) : <Guess />}
          </div>
          <AnimatePresence initial={false}>
            {has("S") && (
              <motion.ul key="checks" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                {checks.map((c, i) => (
                  <motion.li key={c.en} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.12, ease }} className="mt-1.5 flex items-center gap-1.5 text-[0.74rem] text-green-200">
                    <Check className="size-3.5" /> {c[lang]}
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

export default function Crafts({ lang }: { lang: Lang }) {
  const [on, setOn] = useState<Id[]>([]);
  const has = (id: Id) => on.includes(id);
  const guesses = letters.length - on.length;
  const box = "rounded-2xl border border-white/10 p-4";

  return (
    <MotionConfig reducedMotion="user">
      <VizFrame
        lang={lang}
        title={{ ar: "ابنِ الطلب حرفًا حرفًا", en: "Build the prompt letter by letter" }}
        hint={{ ar: "اضغط على كل حرف ليُضاف قراره إلى الطلب، وراقب تخمين Claude وهو ينخفض.", en: "Tap each letter to add its decision to the prompt, and watch Claude’s guessing drop." }}
        onReplay={() => setOn([])}
        footer={lang === "ar" ? "طلب غامض = تخمين. وعندما تحدد القرارات المهمة، تحصل على ما تريده بالضبط." : "Vague prompt = a guess. When you make the key decisions, you get exactly what you want."}
      >
        <div role="status" aria-live="polite" className={cn("flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border px-4 py-3 transition-colors duration-500", guesses ? "border-amber-300/30 bg-amber-400/10" : "border-teal-300/40 bg-teal-400/15")}>
          <p className="relative text-[0.95rem] text-white">
            {guesses ? <Dices className="me-2 inline size-5 align-[-0.2em] text-amber-200" /> : <Check className="me-2 inline size-5 align-[-0.2em] text-teal-300" />}
            {lang === "ar" ? "Claude يخمّن" : "Claude is guessing"}
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={guesses} initial={{ y: -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 14, opacity: 0 }} transition={{ type: "spring", stiffness: 420, damping: 26 }} className={cn("mx-2 inline-block min-w-[1.2ch] text-center font-display text-[1.7rem] leading-none font-bold tabular", guesses ? "text-amber-200" : "text-teal-300")}>
                {guesses}
              </motion.span>
            </AnimatePresence>
            {lang === "ar" ? "من 6 قرارات" : "of 6 decisions"}
          </p>
          <div className="flex gap-1" dir="ltr" aria-hidden>
            {letters.map((l) => (
              <motion.span key={l.id} animate={{ rotate: has(l.id) ? 0 : -8, scale: has(l.id) ? 1 : 0.92 }} transition={{ type: "spring", stiffness: 380, damping: 18 }} className={cn("grid size-7 place-items-center rounded-lg font-mono text-[0.78rem] font-bold transition-colors duration-300", has(l.id) ? "bg-teal-300 text-ink-950" : "border border-dashed border-amber-300/50 text-amber-200")}>
                {has(l.id) ? l.id : "?"}
              </motion.span>
            ))}
          </div>
          {(guesses === 6 || guesses === 0) && (
            <p className={cn("text-[0.86rem]", guesses ? "text-amber-100" : "text-teal-100")}>
              {guesses ? (lang === "ar" ? "Claude يخمّن كل شيء." : "Claude guesses everything.") : lang === "ar" ? "كل قرار منك أنت." : "Every decision is yours."}
            </p>
          )}
        </div>

        <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div className="grid content-start gap-2" role="group" aria-label="CRAFTS">
            {letters.map((l) => (
              <Toggle
                key={l.id}
                variant="outline"
                pressed={has(l.id)}
                onPressedChange={(p) => setOn((o) => (p ? [...o, l.id] : o.filter((x) => x !== l.id)))}
                className="h-auto w-full justify-start gap-3 rounded-xl border-border bg-white/[0.03] p-2.5 text-start whitespace-normal hover:bg-white/[0.07] aria-pressed:border-teal-300/60 aria-pressed:bg-teal-400/15 data-[state=on]:bg-teal-400/15"
              >
                <span className={cn("grid size-10 shrink-0 place-items-center rounded-lg font-display text-[1.25rem] font-bold transition-colors duration-300", has(l.id) ? "bg-teal-300 text-ink-950" : "bg-white/10 text-white")}>{l.id}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.92rem] font-semibold text-white">
                    <span dir="ltr">{l.name}</span>
                    {lang === "ar" && <span className="font-normal text-teal-100/70"> · {l.ar}</span>}
                  </span>
                  <span className="block text-[0.82rem] leading-snug font-normal text-muted-foreground">{l.q[lang]}</span>
                </span>
                <span className={cn("grid size-6 shrink-0 place-items-center rounded-full transition-colors duration-300", has(l.id) ? "bg-teal-300 text-ink-950" : "border border-white/20 text-teal-100/70")}>
                  {has(l.id) ? <Check className="size-3.5" /> : <Plus className="size-3.5" />}
                </span>
              </Toggle>
            ))}
          </div>

          <div className="grid content-start gap-3">
            <div className={`${box} bg-ink-950/70`}>
              <div className="flex items-center justify-between gap-2">
                <p className="text-[0.85rem] font-semibold text-white">✉️ {lang === "ar" ? "طلبك" : "Your prompt"}</p>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[0.74rem] text-teal-100/80">
                  {on.length === 0 ? (lang === "ar" ? "5 كلمات" : "5 words") : <><span dir="ltr">CRAFTS</span> · {on.length === 6 ? (lang === "ar" ? "6 قرارات" : "6 decisions") : <span dir="ltr">{on.length}/6</span>}</>}
                </span>
              </div>
              <ul className="mt-3 font-mono text-[0.82rem] leading-relaxed" dir="ltr">
                <li className="text-teal-50">make me a snake game</li>
                <AnimatePresence initial={false}>
                  {letters.filter((l) => has(l.id)).map((l) => (
                    <motion.li key={l.id} layout initial={{ opacity: 0, height: 0, x: -14 }} animate={{ opacity: 1, height: "auto", x: 0 }} exit={{ opacity: 0, height: 0, x: 14 }} transition={{ duration: 0.4, ease }} className="overflow-hidden">
                      <span className="flex items-start gap-2 pt-2 text-teal-100">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded bg-teal-300 text-[0.7rem] font-bold text-ink-950">{l.id}</span>
                        <span className="min-w-0">{l.line}</span>
                      </span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
              {on.length === 0 && <p className="mt-3 text-[0.8rem] text-teal-100/45">{lang === "ar" ? "اضغط حرفًا ليظهر سطره هنا." : "Tap a letter and its line appears here."}</p>}
            </div>
            <div className={`${box} bg-white/[0.03]`}>
              <p className="mb-2 text-[0.85rem] font-semibold text-white">🎮 {lang === "ar" ? "ما سيبنيه Claude" : "What Claude builds"}</p>
              <Preview has={has} lang={lang} />
            </div>
          </div>
        </div>
      </VizFrame>
    </MotionConfig>
  );
}
