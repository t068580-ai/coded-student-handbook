"use client";

import { useEffect, useReducer } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LoaderCircle } from "lucide-react";
import type { L, Lang } from "@/content/types";
import { Button } from "@/components/ui/button";
import { Choice, VizFrame, ease, type ChoiceTone } from "./Frame";

type Face = "ok" | "loading" | "error" | "empty";
type State = { face: Face; last: number };
type Action = { type: "show"; face: Face; at: number } | { type: "ask"; at: number; force?: boolean } | { type: "arrive" } | { type: "reset" };

const LIMIT = 5; // Open Trivia DB: one request every 5 seconds
const initial: State = { face: "ok", last: 0 };

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case "show": // the student picks a face to look at (the Error face starts its 5-second wait)
      return { face: a.face, last: a.face === "error" ? a.at : s.last };
    case "ask": // a request leaves the phone; asking again before 5 seconds pass is "too fast"
      return { face: !a.force && a.at - s.last < LIMIT * 1000 ? "error" : "loading", last: a.at };
    case "arrive":
      return s.face === "loading" ? { ...s, face: "ok" } : s;
    case "reset":
      return initial;
  }
}

const faces: { id: Face; emoji: string; tone?: ChoiceTone; box: string; short: L; name: L; why: L; codes?: { code: string; text: L }[] }[] = [
  {
    id: "ok", emoji: "✅", box: "border-teal-300/25 bg-teal-400/[0.07]", short: { ar: "نجح", en: "It worked" }, name: { ar: "الأسئلة على الشاشة", en: "Questions on screen" },
    why: { ar: "اضغط `Get new questions` مرتين بسرعة، وشاهد ما يحدث.", en: "Tap `Get new questions` twice in a row and watch what happens." },
    codes: [{ code: "2xx", text: { ar: "نجح.", en: "It worked." } }],
  },
  {
    id: "loading", emoji: "⏳", box: "border-sky-300/25 bg-sky-400/[0.07]", short: { ar: "التحميل", en: "Loading" }, name: { ar: "التحميل (Loading)", en: "Loading" },
    why: { ar: "شيء يظهر على الشاشة بينما الأسئلة في الطريق.", en: "Something on screen while the questions are on the way." },
  },
  {
    id: "error", emoji: "⚠️", tone: "amber", box: "border-amber-300/30 bg-amber-400/[0.08]", short: { ar: "الخطأ", en: "Error" }, name: { ar: "الخطأ (Error)", en: "Error" },
    why: { ar: "رسالة لطيفة وزر `Try again` (حاول مرة أخرى). طلبات كثيرة جدًا؟ ينتظر ثم يعيد المحاولة وحده.", en: "A friendly message and `Try again`. Too many requests? Wait, then retry by itself." },
    codes: [
      { code: "4xx", text: { ar: "التطبيق طلب بشكل خاطئ، أو بسرعة كبيرة.", en: "The app asked wrong, or too fast." } },
      { code: "5xx", text: { ar: "الخادم تعطّل، والخطأ ليس منك.", en: "The server broke. Not you." } },
    ],
  },
  {
    id: "empty", emoji: "📭", box: "border-white/15 bg-white/[0.04]", short: { ar: "فارغ", en: "Empty" }, name: { ar: "فارغ (Empty)", en: "Empty" },
    why: { ar: "`No questions found` (لا توجد أسئلة)، مع خيار بديل.", en: "`No questions found`, and another choice." },
  },
];

const shimmer = "linear-gradient(90deg, transparent, rgba(255,255,255,0.16), transparent)";

/** `code` → an LTR chip, so English terms sit correctly inside Arabic. */
const rich = (t: string) => t.split("`").map((p, i) => (i % 2 ? <span key={i} className="chip-code">{p}</span> : p));

export default function UiStates({ lang }: { lang: Lang }) {
  const [s, dispatch] = useReducer(reducer, initial);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (s.face === "loading") {
      const id = setTimeout(() => dispatch({ type: "arrive" }), 2200);
      return () => clearTimeout(id);
    }
    if (s.face === "error") { // waits, then retries by itself
      const id = setTimeout(() => dispatch({ type: "ask", at: Date.now(), force: true }), LIMIT * 1000);
      return () => clearTimeout(id);
    }
  }, [s.face]);

  const f = faces.find((x) => x.id === s.face)!;
  const ask = () => dispatch({ type: "ask", at: Date.now() });
  const centered = s.face === "error" || s.face === "empty";

  return (
    <VizFrame
      lang={lang}
      title={{ ar: "شاشة واحدة، كل الحالات", en: "One screen, every face" }}
      hint={{ ar: "بدّل بين حالات الشاشة، أو اضغط الأزرار داخل الهاتف.", en: "Switch the screen between its faces, or press the buttons inside the phone." }}
      onReplay={() => dispatch({ type: "reset" })}
      footer={lang === "ar" ? "التطبيق الجيد يتوقّع المشاكل، ويعرض للمستخدم شيئًا لطيفًا بدل أن يتعطّل." : "A good app expects problems and shows the user something friendly instead of breaking."}
    >
      <Choice
        label={lang === "ar" ? "حالة الشاشة" : "Screen face"}
        value={s.face}
        onChange={(face) => dispatch({ type: "show", face, at: Date.now() })}
        items={faces.map((x) => ({ value: x.id, tone: x.tone, label: `${x.emoji} ${x.short[lang]}` }))}
      />

      <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-[17rem_minmax(0,1fr)]">
        {/* The student's app is in English, so the phone is an LTR island in both languages. */}
        <div dir="ltr" className="mx-auto w-full max-w-[17rem] rounded-[2.2rem] border border-white/15 bg-ink-950 p-2 shadow-[0_24px_50px_-24px_rgba(47,220,200,0.5)]">
          <div className="flex h-[24rem] flex-col overflow-hidden rounded-[1.75rem] border border-white/5 bg-ink-850 leading-normal">
            <div className="flex h-11 shrink-0 items-center justify-between px-4 text-[0.72rem] text-muted-foreground">
              <span>Open Trivia DB</span>
              {s.face === "loading" && <LoaderCircle className="size-4 animate-spin text-sky-300 motion-reduce:animate-none" aria-hidden />}
              {f.codes && s.face !== "loading" && (
                <motion.span key={s.face} initial={{ opacity: 0, scale: reduce ? 1 : 0.6 }} animate={{ opacity: 1, scale: 1 }} className={`rounded-full px-2 py-0.5 font-mono font-semibold ${s.face === "ok" ? "bg-green-400/20 text-green-200" : "bg-amber-400/20 text-amber-200"}`}>
                  {f.codes[0].code}
                </motion.span>
              )}
            </div>
            <div className="min-h-0 flex-1 px-3 pb-3">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={s.face}
                  initial={{ opacity: 0, y: reduce ? 0 : 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduce ? 0 : -8 }}
                  transition={{ duration: 0.22, ease }}
                  className={`flex h-full flex-col gap-2 ${centered ? "items-center justify-center text-center" : ""}`}
                >
                  {s.face === "ok" && (
                    <>
                      {[1, 2, 3].map((n, i) => (
                        <motion.div
                          key={n}
                          initial={reduce ? false : { opacity: 0, y: 18, scale: 0.94 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ type: "spring", stiffness: 380, damping: 24, delay: 0.08 + i * 0.1 }}
                          className="rounded-xl border border-teal-300/20 bg-teal-400/[0.08] p-2.5"
                        >
                          <p className="text-[0.8rem] leading-5 font-semibold text-white">Question {n}</p>
                          <div className="mt-2 grid grid-cols-4 gap-1.5">
                            {["A", "B", "C", "D"].map((c) => (
                              <span key={c} className="rounded-md bg-white/10 py-1 text-center font-mono text-[0.7rem] leading-4 text-teal-100">{c}</span>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                      <Button onClick={ask} className="mt-auto h-9 w-full rounded-xl font-semibold">Get new questions</Button>
                    </>
                  )}
                  {s.face === "loading" && (
                    <>
                      {[0, 1, 2].map((i) => (
                        <div key={i} className="relative overflow-hidden rounded-xl border border-transparent bg-white/[0.06] p-2.5">
                          <div className="flex h-5 items-center"><div className="h-3 w-1/2 rounded bg-white/10" /></div>
                          <div className="mt-2 grid grid-cols-4 gap-1.5">
                            {[0, 1, 2, 3].map((j) => <div key={j} className="h-6 rounded-md bg-white/10" />)}
                          </div>
                          {!reduce && (
                            <motion.div aria-hidden className="absolute inset-y-0 start-0 w-2/3" style={{ background: shimmer }} initial={{ x: "-110%" }} animate={{ x: "160%" }} transition={{ duration: 1.15, repeat: Infinity, ease: "linear", delay: i * 0.14 }} />
                          )}
                        </div>
                      ))}
                      <div className="mt-auto h-9 rounded-xl bg-white/[0.06]" role="status" aria-label="Loading" />
                    </>
                  )}
                  {s.face === "error" && (
                    <>
                      <div className="relative grid size-20 place-items-center">
                        <svg viewBox="0 0 80 80" className="absolute inset-0 -rotate-90" aria-hidden>
                          <circle cx="40" cy="40" r="36" fill="none" strokeWidth="4" className="stroke-white/10" />
                          <motion.circle cx="40" cy="40" r="36" fill="none" strokeWidth="4" strokeLinecap="round" className="stroke-amber-300" initial={{ pathLength: 1 }} animate={{ pathLength: 0 }} transition={{ duration: LIMIT, ease: "linear" }} />
                        </svg>
                        <motion.span animate={reduce ? {} : { rotate: [0, -12, 12, -7, 7, 0] }} transition={{ duration: 0.6, delay: 0.2 }} className="text-3xl">⚠️</motion.span>
                      </div>
                      <p className="font-semibold text-white">Too many requests</p>
                      <p className="text-[0.78rem] text-muted-foreground">Waiting {LIMIT} seconds, then retrying by itself</p>
                      <Button onClick={() => dispatch({ type: "ask", at: Date.now(), force: true })} className="mt-2 h-9 rounded-xl px-5 font-semibold">Try again</Button>
                    </>
                  )}
                  {s.face === "empty" && (
                    <>
                      <motion.span animate={reduce ? {} : { y: [0, -7, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }} className="text-5xl">📭</motion.span>
                      <p className="font-semibold text-white">No questions found</p>
                      <Button variant="outline" onClick={ask} className="mt-2 h-9 rounded-xl px-4">Get new questions</Button>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="grid min-w-0 content-between gap-3">
          <div aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={s.face} initial={{ opacity: 0, x: reduce ? 0 : lang === "ar" ? -12 : 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.28, ease }} className={`rounded-2xl border p-4 ${f.box}`}>
                <p className="font-semibold text-white">{f.emoji} {f.name[lang]}</p>
                <p className="mt-1.5 text-[0.92rem] leading-relaxed text-teal-50">{rich(f.why[lang])}</p>
                {f.codes?.map((c) => (
                  <p key={c.code} className="mt-2 flex items-baseline gap-2 text-[0.85rem] text-teal-100/75">
                    <span className="chip-code shrink-0">{c.code}</span>
                    <span className="min-w-0">{c.text[lang]}</span>
                  </p>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="rounded-2xl border border-border bg-white/[0.03] p-4">
            <p className="text-[0.86rem] leading-relaxed text-teal-50">
              📶 {lang === "ar" ? "Open Trivia DB يسمح بطلب واحد كل 5 ثوانٍ، لكل اتصال إنترنت. والفصل كله يُعدّ اتصالًا واحدًا." : "Open Trivia DB allows one request every 5 seconds, per internet connection. A whole classroom is one connection."}
            </p>
            {/* Fills over 5 seconds after each request: asking again before it is full is "too fast". */}
            <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-white/10" aria-hidden>
              <motion.div
                key={s.last}
                className="h-full rounded-full"
                initial={{ width: s.last ? "0%" : "100%", backgroundColor: s.last ? "#fcd34d" : "#2fdcc8" }}
                animate={{ width: "100%", backgroundColor: s.last ? ["#fcd34d", "#fcd34d", "#2fdcc8"] : "#2fdcc8" }}
                transition={{ duration: s.last ? LIMIT : 0, ease: "linear", times: s.last ? [0, 0.97, 1] : undefined }}
              />
            </div>
          </div>
        </div>
      </div>
    </VizFrame>
  );
}
