"use client";

import { useEffect, useReducer } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react";
import { ArrowDown, Check, EyeOff } from "lucide-react";
import type { L, Lang } from "@/content/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Confetti } from "@/components/motion/Confetti";
import { ActionButton, Choice, VizFrame, ease } from "./Frame";

type Route = "code" | "dash";
type Stage = { ms: number; icon: string; title: L; prompt?: string; chips?: string[]; note?: L; ticks?: L[]; wait?: boolean };

// The lesson's two ways to go live. Prompts are verbatim; the dashboard labels are Vercel's own buttons.
const routes: Record<Route, Stage[]> = {
  code: [
    { ms: 1900, icon: "💬", title: { ar: "الطلب 1: انشر", en: "Prompt 1: deploy" }, prompt: "Deploy this project to Vercel production. If I need to log in, tell me what to do." },
    { ms: 2300, icon: "⏳", title: { ar: "بعد دقيقة تقريبًا…", en: "In about a minute…" }, wait: true },
    { ms: 1900, icon: "💬", title: { ar: "الطلب 2: الرابط", en: "Prompt 2: the link" }, prompt: "Give me the production link anyone can open." },
  ],
  dash: [
    { ms: 1900, icon: "🖱️", title: { ar: "في لوحة Vercel", en: "In the Vercel dashboard" }, chips: ["Create New", "Project", "Folder"], note: { ar: "اختر مجلد مشروعك.", en: "Choose your project folder." } },
    {
      ms: 2300, icon: "🔎", title: { ar: "راجع: Vercel يقرأ مجلدك ويملأ الإعدادات تلقائيًا", en: "Check: Vercel reads your folder and fills in the settings" },
      ticks: [{ ar: "ملفاتك", en: "Your files" }, { ar: "الإطار: Next.js", en: "Framework: Next.js" }, { ar: "Team: Hobby (مجانية)", en: "Team: Hobby (free)" }, { ar: "اسم المشروع", en: "Project name" }],
    },
    { ms: 2300, icon: "⏳", title: { ar: "اضغط Deploy وانتظر دقيقة تقريبًا", en: "Press Deploy and wait about a minute" }, wait: true },
  ],
};
const stations: { emoji: string; title: L; code?: string; sub: L }[] = [
  { emoji: "💻", title: { ar: "جهازك", en: "Your computer" }, code: "localhost:3000", sub: { ar: "يعمل على جهازك فقط", en: "runs only on your computer" } },
  { emoji: "▲", title: { ar: "Vercel", en: "Vercel" }, sub: { ar: "ينشر تطبيقك على الإنترنت", en: "puts your app online" } },
  { emoji: "🔗", title: { ar: "الرابط العام", en: "Public link" }, sub: { ar: "يستطيع أي أحد فتحه", en: "anyone can open it" } },
];
const LINK = "swim-club.vercel.app";
const LIVE = 4;

type State = { route: Route; step: number; phone: boolean };
type Action = { type: "go" } | { type: "tick" } | { type: "route"; route: Route } | { type: "phone" } | { type: "reset" };

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case "go":
      return { ...s, step: 1, phone: false };
    case "tick":
      return s.step > 0 && s.step < LIVE ? { ...s, step: s.step + 1 } : s;
    case "route":
      return { route: a.route, step: 0, phone: false };
    case "phone":
      return s.step === LIVE ? { ...s, phone: true } : s;
    case "reset":
      return { ...s, step: 0, phone: false };
  }
}

export default function Deploy({ lang }: { lang: Lang }) {
  const [s, dispatch] = useReducer(reducer, { route: "code", step: 0, phone: false });
  const reduce = useReducedMotion();
  const stages = routes[s.route];
  const running = s.step > 0 && s.step < LIVE;
  const at = s.step <= 1 ? 0 : s.step < LIVE ? 1 : 2;

  useEffect(() => {
    if (s.step === 0 || s.step >= LIVE) return;
    const id = window.setTimeout(() => dispatch({ type: "tick" }), reduce ? 500 : routes[s.route][s.step - 1].ms);
    return () => window.clearTimeout(id);
  }, [s.step, s.route, reduce]);

  return (
    <MotionConfig reducedMotion="user">
      <VizFrame
        lang={lang}
        title={{ ar: "من جهازك إلى رابط حي", en: "From your laptop to a live link" }}
        hint={{ ar: "اختر طريقة النشر، ثم اضغط «انشر» وتابع الخطوات حتى يظهر الرابط.", en: "Pick a way to deploy, press Deploy, and follow the steps until the link appears." }}
        onReplay={() => dispatch({ type: "reset" })}
        footer={lang === "ar" ? "من فكرة إلى موقع حقيقي. افتحه من هاتفك، وأرسل الرابط إلى صديق." : "Idea to live website. Open it on your phone and send the link to a friend."}
      >
        <Choice
          label={lang === "ar" ? "طريقة النشر" : "How to deploy"}
          value={s.route}
          onChange={(route) => dispatch({ type: "route", route })}
          items={[
            { value: "code", label: lang === "ar" ? "💬 بطلبين في Claude Code" : "💬 Two prompts in Claude Code" },
            { value: "dash", label: lang === "ar" ? "🖱️ بالأزرار من لوحة Vercel" : "🖱️ Clicking in the Vercel dashboard" },
          ]}
        />

        <ol className="mt-4 grid grid-cols-[minmax(0,1fr)] items-stretch gap-1.5 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-2">
          {stations.flatMap((st, i) => [
            i > 0 && (
              <li key={`arrow-${i}`} aria-hidden className="grid place-items-center">
                <ArrowDown className={cn("size-4 transition-colors duration-500 sm:-rotate-90 rtl:sm:rotate-90", at >= i ? "text-teal-300" : "text-white/25")} />
              </li>
            ),
            <li key={i} className={cn("relative flex items-center gap-3 rounded-2xl border p-3 transition-colors duration-500", at === i ? "border-teal-300/70 bg-teal-400/15" : at > i ? "border-teal-300/25 bg-white/[0.03]" : "border-border bg-white/[0.03]")}>
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-ink-950/60 text-[1.3rem] leading-none text-white">{st.emoji}</span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-white">{st.title[lang]}</p>
                <p className="text-[0.78rem] leading-snug text-muted-foreground">
                  {st.code && <><span className="chip-code">{st.code}</span>{" "}</>}
                  {st.sub[lang]}
                </p>
              </div>
              {at === i && s.step > 0 && (
                <motion.span layoutId="deploy-rocket" transition={{ type: "spring", stiffness: 220, damping: 24 }} className="absolute -top-2.5 end-3 text-[1.15rem] leading-none">
                  {s.step === LIVE ? "🎉" : "🚀"}
                </motion.span>
              )}
            </li>,
          ])}
        </ol>

        <div className="mt-4 rounded-2xl border border-white/10 bg-ink-950/70 p-4">
          <p className="mb-3 flex items-center gap-2 text-[0.78rem] text-teal-100/60">
            <span className="size-1.5 rounded-full bg-rose-400" /><span className="size-1.5 rounded-full bg-amber-300" /><span className="size-1.5 rounded-full bg-green-400" />
            <span dir="ltr" className="font-mono">{s.route === "code" ? "Claude Code" : "vercel.com"}</span>
          </p>
          <div className="min-h-[150px]" aria-live="polite">
            {s.step === 0 ? (
              <motion.p key={s.route} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid min-h-[150px] place-items-center rounded-xl border border-dashed border-white/15 px-4 text-center text-[0.92rem] text-teal-100/70">
                {lang === "ar" ? "موقعك يعمل الآن على جهازك فقط. اضغط «انشر» ليحصل على رابط عام." : "Right now your site only runs on your own computer. Press Deploy to give it a public link."}
              </motion.p>
            ) : (
              <ul className="grid grid-cols-[minmax(0,1fr)] gap-3.5">
                {stages.slice(0, Math.min(s.step, stages.length)).map((st, i) => {
                  const current = s.step === i + 1;
                  return (
                    <motion.li key={`${s.route}-${i}`} layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
                      <span className={cn("grid size-8 place-items-center rounded-full text-[0.95rem] transition-colors duration-300", current ? "bg-white/10" : "bg-teal-300 text-ink-950")}>
                        {current ? st.icon : <Check className="size-4" strokeWidth={3} />}
                      </span>
                      <div className="min-w-0">
                        <p className="pt-1 text-[0.9rem] font-semibold text-white">{st.title[lang]}</p>
                        {st.prompt && <p dir="ltr" className="mt-1.5 w-fit max-w-full rounded-2xl rounded-es-md bg-teal-400/15 px-3 py-2 font-mono text-[0.8rem] leading-relaxed text-teal-50">{st.prompt}</p>}
                        {st.chips && (
                          <p dir="ltr" className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[0.8rem] rtl:justify-end">
                            {st.chips.map((c, j) => (
                              <motion.span key={c} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25 + j * 0.3, ease }} className="flex items-center gap-1.5">
                                {j > 0 && <span className="text-teal-100/50">→</span>}
                                <span className="rounded-lg border border-white/15 bg-white/[0.06] px-2 py-1 font-semibold text-white">{c}</span>
                              </motion.span>
                            ))}
                          </p>
                        )}
                        {st.note && <p className="mt-1.5 text-[0.84rem] text-muted-foreground">{st.note[lang]}</p>}
                        {st.ticks && (
                          <ul className="mt-1.5 grid grid-cols-[minmax(0,1fr)] gap-1 text-[0.84rem] text-teal-50 sm:grid-cols-2">
                            {st.ticks.map((t, j) => (
                              <motion.li key={t.en} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + j * 0.3, ease }} className="flex items-center gap-1.5">
                                <Check className="size-3.5 shrink-0 text-green-300" /> {t[lang]}
                              </motion.li>
                            ))}
                          </ul>
                        )}
                        {st.wait && (
                          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                            <motion.div className={cn("h-full rounded-full transition-colors duration-500", current ? "bg-amber-300" : "bg-teal-300")} initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: reduce ? 0.4 : st.ms / 1000, ease: "easeInOut" }} />
                          </div>
                        )}
                      </div>
                    </motion.li>
                  );
                })}
                {s.step === LIVE && (
                  <motion.li key="live" data-live layout initial={{ opacity: 0, y: 14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.45, ease }} className="relative grid grid-cols-[minmax(0,1fr)] items-center gap-4 rounded-2xl border border-teal-300/40 bg-teal-400/10 p-4 sm:grid-cols-[minmax(0,1fr)_auto]">
                    <Confetti />
                    <div className="min-w-0">
                      <p className="font-display text-[1.1rem] font-semibold text-white">🎉 {lang === "ar" ? "أصبح موقعك حقيقيًا!" : "It’s live!"}</p>
                      <p dir="ltr" className="mt-2 w-fit max-w-full rounded-xl bg-ink-950/70 px-3 py-2 font-mono text-[0.9rem] break-all text-teal-200">🔗 {LINK}</p>
                      <p className="mt-2 text-[0.86rem] text-teal-50">
                        {lang === "ar" ? "رابط عام يستطيع أي أحد فتحه. أما " : "A public link anyone can open. "}
                        <span className="chip-code">localhost:3000</span>
                        {lang === "ar" ? " فيعمل على جهازك فقط." : " only runs on your own computer."}
                      </p>
                      <Button data-phone variant="outline" className="mt-3 h-auto min-h-10 rounded-xl px-3 py-2 text-start whitespace-normal" onClick={() => dispatch({ type: "phone" })} disabled={s.phone}>
                        📱 {lang === "ar" ? "افتحه من هاتفك في نافذة خاصة" : "Open it on your phone in a private window"}
                      </Button>
                    </div>
                    <AnimatePresence>
                      {s.phone && (
                        <motion.div key="phone" initial={{ opacity: 0, y: 30, rotate: 4 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ type: "spring", stiffness: 220, damping: 20 }} className="mx-auto w-[168px]">
                          <div className="rounded-[1.4rem] border border-white/20 bg-ink-950 p-2">
                            <p className="flex items-center gap-1 rounded-full bg-white/10 px-2 py-1 text-[0.6rem] text-teal-100/80">
                              <EyeOff className="size-3 shrink-0" />
                              <span dir="ltr" className="truncate font-mono">{LINK}</span>
                            </p>
                            <div className="mt-2 grid h-14 place-items-center rounded-lg bg-teal-500/30 text-[1.2rem]">🏊</div>
                            <div className="mt-2 grid gap-1.5 pb-1"><span className="h-1.5 w-4/5 rounded-full bg-white/25" /><span className="h-1.5 w-3/5 rounded-full bg-white/15" /><span className="mt-1 h-5 w-20 rounded-md bg-teal-300" /></div>
                          </div>
                          <p className="mt-2 text-center text-[0.8rem] text-teal-50">
                            <span className="block text-[0.72rem] text-teal-100/60">{lang === "ar" ? "نافذة خاصة" : "Private window"}</span>
                            {lang === "ar" ? "هذا ما يراه أي زائر." : "That’s what a stranger sees."}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.li>
                )}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span data-go>
            <ActionButton onClick={() => dispatch({ type: s.step === LIVE ? "reset" : "go" })} disabled={running}>
              {s.step === LIVE ? (lang === "ar" ? "↻ من البداية" : "↻ Start over") : lang === "ar" ? "🚀 انشر" : "🚀 Deploy"}
            </ActionButton>
          </span>
          {running && <span className="text-[0.85rem] text-teal-100/60 tabular">{lang === "ar" ? `الخطوة ${s.step} من ${stages.length}` : `Step ${s.step} of ${stages.length}`}</span>}
        </div>
      </VizFrame>
    </MotionConfig>
  );
}
