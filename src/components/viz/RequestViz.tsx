"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Lang } from "@/content/types";
import { ActionButton, Choice, VizFrame, ease } from "./Frame";

const methods = [
  { m: "GET", crud: "Read", what: { ar: "يجلب البيانات: حمّل الأسئلة", en: "Retrieve: load the questions" }, path: "/api.php?amount=5&category=21" },
  { m: "POST", crud: "Create", what: { ar: "يضيف عنصرًا جديدًا: سجّل مستخدمًا", en: "Create: register a new user" }, path: "/users" },
  { m: "PUT", crud: "Update", what: { ar: "يعدّل: غيّر ملفك الشخصي", en: "Update: change your profile" }, path: "/users/42" },
  { m: "DELETE", crud: "Delete", what: { ar: "يحذف: احذف تعليقًا", en: "Delete: delete a comment" }, path: "/comments/7" },
];

const outcomes = [
  { code: 200, label: { ar: "نجح", en: "It worked" }, tone: "ok" },
  { code: 201, label: { ar: "أُضيف عنصر جديد (بعد POST)", en: "Created (after POST)" }, tone: "ok" },
  { code: 401, label: { ar: "لا يوجد مفتاح أو المفتاح خاطئ", en: "No key, or a wrong key" }, tone: "you" },
  { code: 404, label: { ar: "العنوان خاطئ", en: "Wrong address" }, tone: "you" },
  { code: 429, label: { ar: "طلبات كثيرة، تمهّل", en: "Too many requests, slow down" }, tone: "you" },
  { code: 500, label: { ar: "تعطّل الخادم، والخطأ ليس منك", en: "The server broke. Not you" }, tone: "server" },
] as const;

const whose = {
  ok: { ar: "2xx · نجح ✅", en: "2xx · it worked ✅" },
  you: { ar: "4xx · التطبيق طلب بشكل خاطئ أو بسرعة كبيرة 🙋", en: "4xx · the app asked wrong, or too fast 🙋" },
  server: { ar: "5xx · الخادم معطّل، وليس الخطأ منك 🔥", en: "5xx · the server broke, not you 🔥" },
};

export default function RequestViz({ lang }: { lang: Lang }) {
  const [mi, setMi] = useState(0);
  const [oi, setOi] = useState(0);
  const [phase, setPhase] = useState<"idle" | "going" | "back">("idle");
  const reduce = useReducedMotion();

  useEffect(() => {
    if (phase === "going") {
      const id = setTimeout(() => setPhase("back"), reduce ? 200 : 1100);
      return () => clearTimeout(id);
    }
  }, [phase, reduce]);

  const send = () => setPhase("going");
  const o = outcomes[oi];
  const color = o.tone === "ok" ? "text-green-300 border-green-300/40 bg-green-400/10" : o.tone === "you" ? "text-amber-200 border-amber-300/40 bg-amber-400/10" : "text-rose-300 border-rose-300/40 bg-rose-500/10";

  return (
    <VizFrame
      lang={lang}
      title={{ ar: "رحلة الطلب ورمز الحالة", en: "How a request travels" }}
      hint={{ ar: "اختر الطريقة والنتيجة، ثم أرسل الطلب وشاهد الرد.", en: "Pick a method and an outcome, send the request and read the response." }}
    >
      <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-[0.8rem] text-teal-100/60">{lang === "ar" ? "الطريقة (CRUD)" : "Method (CRUD)"}</p>
            <Choice
              ltr
              label={lang === "ar" ? "الطريقة" : "Method"}
              value={String(mi)}
              onChange={(v) => { setMi(Number(v)); setPhase("idle"); }}
              items={methods.map((m, i) => ({ value: String(i), label: <span className="font-mono">{m.m}</span> }))}
            />
            <p className="mt-2 text-[0.88rem] text-teal-100/80">
              <span className="font-mono text-teal-300">{methods[mi].crud}</span> · {methods[mi].what[lang]}
            </p>
          </div>
          <div>
            <p className="mb-2 text-[0.8rem] text-teal-100/60">{lang === "ar" ? "ماذا سيحدث؟" : "What happens?"}</p>
            <Choice
              label={lang === "ar" ? "النتيجة" : "Outcome"}
              value={String(oi)}
              onChange={(v) => { setOi(Number(v)); setPhase("idle"); }}
              items={outcomes.map((x, i) => ({
                value: String(i),
                tone: x.tone === "ok" ? "teal" : x.tone === "you" ? "amber" : "rose",
                label: <span className="font-mono">{x.code}</span>,
              }))}
            />
          </div>
          <ActionButton onClick={send} disabled={phase === "going"}>
            {lang === "ar" ? "أرسل الطلب" : "Send request"}
          </ActionButton>
        </div>

        <div className="rounded-2xl border border-white/10 bg-ink-950/60 p-4" dir="ltr">
          <div className="flex items-center justify-between text-[0.75rem] text-teal-100/50">
            <span>Network</span>
            <span>Front end ⇄ API ⇄ Server</span>
          </div>
          <div className="relative mt-3 h-12">
            <div className="absolute inset-x-6 top-1/2 h-px bg-teal-300/25" />
            <span className="absolute left-0 top-1/2 -translate-y-1/2 text-xl">📱</span>
            <span className="absolute right-0 top-1/2 -translate-y-1/2 text-xl">🗄️</span>
            <AnimatePresence>
              {phase !== "idle" && (
                <motion.span
                  key={phase}
                  initial={{ left: phase === "going" ? "8%" : "86%", opacity: 0 }}
                  animate={{ left: phase === "going" ? "86%" : "8%", opacity: 1 }}
                  transition={{ duration: reduce ? 0 : 1, ease }}
                  className={`absolute top-1/2 -translate-y-1/2 rounded-md px-2 py-0.5 font-mono text-[0.72rem] font-semibold ${phase === "going" ? "bg-teal-300 text-ink-950" : "bg-amber-300 text-ink-950"}`}
                >
                  {phase === "going" ? methods[mi].m : o.code}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-black/30 p-3 font-mono text-[0.78rem] leading-relaxed text-teal-50">
            <span className="text-teal-300">{methods[mi].m}</span> {methods[mi].path}
            {"\n"}Host: opentdb.com
          </pre>
          <AnimatePresence mode="wait">
            {phase === "back" && (
              <motion.div key={`${mi}-${oi}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease }} className="mt-3 space-y-2">
                <div className={`flex items-center gap-3 rounded-lg border px-3 py-2 ${color}`}>
                  <span className="font-mono text-[1.4rem] font-bold">{o.code}</span>
                  <span className="text-[0.9rem]" dir={lang === "ar" ? "rtl" : "ltr"}>{o.label[lang]}</span>
                </div>
                <p className="text-[0.82rem] text-teal-100/70" dir={lang === "ar" ? "rtl" : "ltr"}>
                  {lang === "ar" ? "الرقم الأول يخبرك ممّن المشكلة: " : "The first digit tells you whose problem it is: "}
                  {whose[o.tone][lang]}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </VizFrame>
  );
}
