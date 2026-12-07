"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Check } from "lucide-react";
import type { L, Lang } from "@/content/types";
import { cn } from "@/lib/utils";
import { VizFrame, ease } from "./Frame";

type Id = "haiku" | "sonnet" | "opus";

// `use` and `job` are the lesson's own words for each model; the order on the track is speed → hardest tasks.
const models: { id: Id; emoji: string; name: string; use: L; job: L; on: string; dot: string; text: string; loop: Record<string, number[]>; secs: number }[] = [
  { id: "haiku", emoji: "⚡", name: "Haiku", use: { ar: "للسرعة.", en: "Fast." }, job: { ar: "السرعة", en: "Speed" }, on: "border-amber-300/70 bg-amber-400/15", dot: "bg-amber-300", text: "text-amber-200", loop: { y: [0, -5, 0], scale: [1, 1.15, 1] }, secs: 0.7 },
  { id: "sonnet", emoji: "🛠️", name: "Sonnet", use: { ar: "لمعظم المهام، ولأغلب البناء.", en: "Most work, and most building." }, job: { ar: "معظم المهام", en: "Most work" }, on: "border-teal-300/70 bg-teal-400/15", dot: "bg-teal-300", text: "text-teal-200", loop: { rotate: [-9, 9, -9] }, secs: 1.6 },
  { id: "opus", emoji: "🧠", name: "Opus", use: { ar: "للمهام الأصعب.", en: "The hardest tasks." }, job: { ar: "المهام الأصعب", en: "The hardest tasks" }, on: "border-sky-300/70 bg-sky-400/15", dot: "bg-sky-300", text: "text-sky-200", loop: { scale: [1, 1.14, 1] }, secs: 2.6 },
];

const spring = { type: "spring", stiffness: 320, damping: 24 } as const;

export default function ModelPicker({ lang }: { lang: Lang }) {
  const [sel, setSel] = useState<Id | null>(null);
  const picked = models.find((m) => m.id === sel);

  return (
    <MotionConfig reducedMotion="user">
      <VizFrame
        lang={lang}
        title={{ ar: "أي نموذج لأي مهمة؟", en: "Which model for which job?" }}
        hint={{ ar: "اضغط على نموذج لترى لماذا يُستخدم.", en: "Tap a model to see what it is for." }}
        onReplay={() => setSel(null)}
        footer={lang === "ar" ? "النماذج الثلاثة هي «عقل» Claude. تختار بينها من Model picker." : "The three models are Claude’s “brain”. You choose between them in the Model picker."}
      >
        <div className="mx-auto max-w-[660px]">
          <p className="mb-2 text-[0.8rem] text-teal-100/60">
            <span dir="ltr">Model picker</span>
            {lang === "ar" && " · اختيار النموذج"}
          </p>
          <div role="group" aria-label="Model picker" className="grid grid-cols-3 gap-2 sm:gap-3">
            {models.map((m) => {
              const active = sel === m.id;
              return (
                <motion.button
                  key={m.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSel(m.id)}
                  animate={{ y: active ? -4 : 0 }}
                  whileTap={{ scale: 0.96 }}
                  transition={spring}
                  className={cn("relative flex min-w-0 flex-col items-center gap-1.5 rounded-2xl border px-2 py-4 transition-colors duration-300", active ? m.on : "border-border bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]")}
                >
                  <motion.span
                    className="text-[2rem] leading-none"
                    animate={active ? m.loop : { y: 0, scale: 1, rotate: 0 }}
                    transition={active ? { duration: m.secs, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
                  >
                    {m.emoji}
                  </motion.span>
                  <span dir="ltr" className="font-display text-[1.02rem] font-semibold text-white">{m.name}</span>
                  <span className={cn("absolute end-2 top-2 grid size-4 place-items-center rounded-full border transition-colors duration-300", active ? `${m.dot} border-transparent text-ink-950` : "border-white/25 text-transparent")}>
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* speed → hardest tasks: the marker springs to the model you picked */}
          <div className="relative mt-5 h-2 rounded-full bg-linear-to-r from-amber-300/70 via-teal-300/70 to-sky-300/70 rtl:bg-linear-to-l" aria-hidden>
            <div className="absolute inset-0 grid grid-cols-3 gap-2 sm:gap-3">
              {models.map((m) => (
                <span key={m.id} className="grid place-items-center">
                  {sel === m.id ? (
                    <motion.span layoutId="model-marker" transition={spring} className={cn("size-6 rounded-full border-4 border-ink-900 shadow-[0_0_18px_2px_rgba(124,239,224,0.45)]", m.dot)} />
                  ) : (
                    <span className="size-2 rounded-full bg-ink-900/70" />
                  )}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[0.8rem] leading-snug sm:gap-3 sm:text-[0.86rem]">
            {models.map((m) => (
              <motion.span key={m.id} animate={{ opacity: !sel || sel === m.id ? 1 : 0.4, scale: sel === m.id ? 1.08 : 1 }} transition={spring} className={cn("font-semibold", sel === m.id ? m.text : "text-teal-100/70")}>
                {m.job[lang]}
              </motion.span>
            ))}
          </div>

          <div className="mt-4 min-h-[124px]" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {picked ? (
                <motion.div key={picked.id} initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3, ease }} className={cn("flex items-center gap-4 rounded-2xl border p-4", picked.on)}>
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-ink-950/60 text-[1.9rem]">{picked.emoji}</span>
                  <div className="min-w-0">
                    <p dir="ltr" className={cn("font-display text-[0.95rem] font-semibold rtl:text-end", picked.text)}>{picked.name}</p>
                    <p className="font-display text-[1.25rem] leading-snug font-semibold text-white">{picked.use[lang]}</p>
                    {picked.id === "sonnet" && (
                      <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ease }} className="mt-2 inline-block rounded-lg bg-ink-950/60 px-2.5 py-1 text-[0.84rem] text-teal-50">
                        💻 {lang === "ar" ? "في Claude Code: اختر Sonnet لمعظم البناء." : "In Claude Code: Sonnet for most building."}
                      </motion.p>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.p key="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid min-h-[124px] place-items-center rounded-2xl border border-dashed border-white/15 px-4 text-center text-[0.92rem] text-teal-100/60">
                  {lang === "ar" ? "👆 اختر نموذجًا: Haiku أو Sonnet أو Opus." : "👆 Choose the model: Haiku · Sonnet · Opus."}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </VizFrame>
    </MotionConfig>
  );
}
