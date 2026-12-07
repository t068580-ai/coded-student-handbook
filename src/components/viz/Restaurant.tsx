"use client";

import { useEffect, useRef, useState } from "react";
import { LayoutGroup, motion, useInView, useReducedMotion } from "motion/react";
import type { Lang } from "@/content/types";
import { ActionButton, VizFrame, ease } from "./Frame";

const stations = [
  { emoji: "🍽️", name: { ar: "الواجهة الأمامية", en: "Front end" }, role: { ar: "صالة المطعم: كل ما تراه وتضغط عليه", en: "The dining room: everything you see and tap" } },
  { emoji: "🤵", name: { ar: "API", en: "API" }, role: { ar: "النادل: ينقل الطلب ويرجع بالرد", en: "The waiter: carries the order and brings the answer" } },
  { emoji: "👨‍🍳", name: { ar: "الخادم", en: "Back end" }, role: { ar: "المطبخ: يتحقق من القواعد والدفع", en: "The kitchen: checks the rules and payments" } },
  { emoji: "🧊", name: { ar: "قاعدة البيانات", en: "Database" }, role: { ar: "الثلاجة: تحفظ البيانات لاستخدامها لاحقًا", en: "The fridge: keeps data for later" } },
];

// where the order is at each tick, and what it says
const path = [0, 1, 2, 3, 2, 1, 0];
const label = (tick: number, lang: Lang) => {
  if (tick === 0) return lang === "ar" ? "📝 طلب: 5 أسئلة رياضة" : "📝 Request: 5 sports questions";
  if (tick <= 3) return lang === "ar" ? "📝 الطلب في الطريق" : "📝 Request on its way";
  if (tick < 6) return lang === "ar" ? "📦 الرد: JSON" : "📦 Response: JSON";
  return lang === "ar" ? "✅ 200 · أسئلة جديدة على الشاشة" : "✅ 200 · new questions on screen";
};

export default function Restaurant({ lang }: { lang: Lang }) {
  const [tick, setTick] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();

  // -1 = not started; it starts by itself the first time the diagram scrolls into view
  const current = tick === -1 ? (inView ? 0 : -1) : tick;

  useEffect(() => {
    if (current < 0 || current >= path.length - 1) return;
    const id = window.setTimeout(() => setTick(current + 1), reduce ? 400 : 1100);
    return () => window.clearTimeout(id);
  }, [current, reduce]);

  const at = current < 0 ? 0 : path[current];
  const returning = current > 3;

  return (
    <VizFrame
      lang={lang}
      title={{ ar: "كيف يُبنى التطبيق: المطعم", en: "How apps are built: the restaurant" }}
      hint={{ ar: "تابع الطلب وهو يسافر من الصالة إلى الثلاجة ثم يعود.", en: "Follow the order from the dining room to the fridge and back." }}
      onReplay={() => setTick(0)}
      footer={
        <span>
          {lang === "ar"
            ? "الطلب يذهب بطريقة (GET · POST · PUT · DELETE) ويعود الرد ومعه رمز حالة مثل 200."
            : "The request goes out with a method (GET · POST · PUT · DELETE); the response comes back with a status code like 200."}
        </span>
      }
    >
      <div ref={ref}>
        <LayoutGroup>
          <ol className="grid gap-3 md:grid-cols-4">
            {stations.map((s, i) => {
              const active = at === i && current >= 0;
              return (
                <li
                  key={i}
                  className={`relative flex min-h-[150px] flex-col rounded-2xl border p-4 transition-[border-color,background-color] duration-500 ${
                    active ? "border-teal-300/70 bg-teal-400/12" : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  <span className={`text-[2rem] leading-none transition-transform duration-500 ${active ? "scale-110" : ""}`}>{s.emoji}</span>
                  <span className="mt-2 font-display font-semibold text-white">{s.name[lang]}</span>
                  <span className="mt-1 text-[0.84rem] leading-snug text-teal-100/65">{s.role[lang]}</span>
                  <div className="mt-auto pt-3">
                    {active && (
                      <motion.div
                        layoutId="order"
                        transition={{ duration: reduce ? 0 : 0.8, ease }}
                        className={`inline-flex rounded-lg px-2.5 py-1 text-[0.8rem] font-semibold shadow-[0_6px_18px_-6px_rgba(47,220,200,0.7)] ${
                          returning ? "bg-amber-300 text-ink-950" : "bg-teal-300 text-ink-950"
                        }`}
                      >
                        {label(current, lang)}
                      </motion.div>
                    )}
                  </div>
                  {i < 3 && (
                    <span aria-hidden className="absolute -bottom-3 start-1/2 z-10 grid h-6 w-6 -translate-x-1/2 place-items-center rounded-full border border-white/15 bg-ink-900 text-[0.7rem] text-teal-300 rtl:translate-x-1/2 md:start-auto md:-end-3 md:bottom-auto md:top-1/2 md:translate-x-0 md:-translate-y-1/2 rtl:md:translate-x-0">
                      <span className="md:hidden">⇅</span>
                      <span className="hidden md:inline">⇄</span>
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </LayoutGroup>
        <div className="mt-4 flex items-center gap-3">
          <ActionButton onClick={() => setTick(0)} disabled={current >= 0 && current < path.length - 1}>
            {lang === "ar" ? "أرسل الطلب" : "Send the order"}
          </ActionButton>
          <span className="text-[0.85rem] text-teal-100/60">
            {current >= 0 && current < path.length - 1 ? (lang === "ar" ? `الخطوة ${current + 1} من ${path.length}` : `Step ${current + 1} of ${path.length}`) : ""}
          </span>
        </div>
      </div>
    </VizFrame>
  );
}
