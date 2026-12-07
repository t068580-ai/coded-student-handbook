"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import type { L, Lang } from "@/content/types";
import { VizFrame, ease } from "./Frame";

const stages: { emoji: string; title: L; text: L }[] = [
  { emoji: "🔔", title: { ar: "Sentry", en: "Sentry" }, text: { ar: "العطل الأكثر تكرارًا وسببه: كم مستخدم، أي ملف وسطر، وماذا فعل قبله (Breadcrumbs).", en: "The top issue and its cause: how many users, which file and line, and what they did just before (breadcrumbs)." } },
  { emoji: "📋", title: { ar: "GitHub issue", en: "GitHub issue" }, text: { ar: "Claude يكتب مسودة المهمة مع رابط Sentry: مهمة ظاهرة للجميع وسجل لسبب التغيير.", en: "Claude drafts it with the Sentry link: a visible to-do and a record of why the change happened." } },
  { emoji: "🩹", title: { ar: "أصغر إصلاح", en: "Smallest fix" }, text: { ar: "اطلب الـ diff أولًا واقرأه قبل الموافقة.", en: "Ask for the diff first — you read it before approving." } },
  { emoji: "🧪", title: { ar: "جرّب على الرابط الحي", en: "Test live" }, text: { ar: "كرّر ما فعله المستخدم على الرابط الحي. إصلاح Claude متّهم أيضًا!", en: "Do what the user did, on the live link. Claude’s fix is a suspect too!" } },
  { emoji: "✅", title: { ar: "أغلقه", en: "Resolve" }, text: { ar: "إذا اختفى العطل: commit فيه «closes #12» يغلق الـ issue تلقائيًا.", en: "If the crash is gone: a commit with “closes #12” closes the issue automatically." } },
];

export default function SentryLoop({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-60px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!auto || !inView || reduce) return;
    const id = setInterval(() => setActive((a) => (a + 1) % stages.length), 2400);
    return () => clearInterval(id);
  }, [auto, inView, reduce]);

  const R = 120;
  const pos = (i: number) => {
    const a = (i / stages.length) * Math.PI * 2 - Math.PI / 2;
    return { x: 150 + Math.cos(a) * R, y: 150 + Math.sin(a) * R };
  };

  return (
    <VizFrame
      lang={lang}
      title={{ ar: "Claude + Sentry: حلقة الإصلاح", en: "Claude + Sentry: the fix loop" }}
      hint={{ ar: "اضغط على أي مرحلة لتقرأ تفاصيلها.", en: "Tap any stage to read it." }}
    >
      <div ref={ref} className="grid items-center gap-4 md:grid-cols-[320px_1fr]">
        <div className="relative mx-auto aspect-square w-full max-w-[300px]" dir="ltr">
          <svg viewBox="0 0 300 300" className="absolute inset-0 h-full w-full" aria-hidden>
            <circle cx="150" cy="150" r={R} fill="none" stroke="rgb(47 220 200 / 0.25)" strokeWidth="1.5" strokeDasharray="4 6" />
            <motion.circle
              r="6"
              fill="#2fdcc8"
              animate={{ cx: pos(active).x, cy: pos(active).y }}
              transition={{ duration: reduce ? 0 : 0.8, ease }}
              style={{ filter: "drop-shadow(0 0 8px #2fdcc8)" }}
            />
          </svg>
          {stages.map((s, i) => {
            const p = pos(i);
            const on = i === active;
            return (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setActive(i);
                  setAuto(false);
                }}
                aria-pressed={on}
                aria-label={s.title[lang]}
                className={`absolute grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border text-2xl transition-[background,border-color,transform] duration-300 ${
                  on ? "scale-110 border-teal-300 bg-teal-400/25" : "border-border bg-ink-900 hover:border-teal-300/50"
                }`}
                style={{ left: `${(p.x / 300) * 100}%`, top: `${(p.y / 300) * 100}%` }}
              >
                {s.emoji}
              </button>
            );
          })}
          <div className="absolute inset-0 grid place-items-center text-center">
            <span className="font-mono text-[0.75rem] text-muted-foreground">
              {active + 1} / {stages.length}
            </span>
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease }}
            className="rounded-2xl border border-border bg-white/[0.04] p-5"
          >
            <p className="text-3xl">{stages[active].emoji}</p>
            <p className="mt-2 font-heading text-[1.2rem] font-semibold text-white">{stages[active].title[lang]}</p>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-teal-50/90">{stages[active].text[lang]}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </VizFrame>
  );
}
