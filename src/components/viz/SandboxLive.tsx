"use client";

import { useEffect, useId, useReducer } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { L, Lang } from "@/content/types";
import { Switch } from "@/components/ui/switch";
import { ActionButton, VizFrame, ease } from "./Frame";

// step: 0 idle · 1–3 the token goes from the secrets, through the edge function, to MyFatoorah · 4 answered
type State = { live: boolean; flips: number; step: number };
type Action = { type: "flip" } | { type: "pay" } | { type: "next" } | { type: "reset" };
const initial: State = { live: false, flips: 0, step: 0 };

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case "flip":
      return { live: !s.live, flips: s.flips + 1, step: 0 };
    case "pay":
      return { ...s, step: 1 };
    case "next":
      return s.step > 0 && s.step < 4 ? { ...s, step: s.step + 1 } : s;
    case "reset":
      return initial;
  }
}

// Every pair is [sandbox, production], straight from the lesson's table.
const mode: L[] = [{ ar: "التجريبي", en: "Sandbox" }, { ar: "الحقيقي", en: "Production" }];
const moneyOf: L[] = [{ ar: "مال وهمي", en: "Fake money" }, { ar: "مال حقيقي", en: "Real money" }];
const lead: L[] = [
  { ar: "مال وهمي ومسار حقيقي: كل شيء يتصرف مثل النظام الحقيقي، لكن لا ينتقل أي مال فعلي.", en: "Fake money, real flow: everything behaves like the live system, but no real money moves." },
  { ar: "مال حقيقي: الطلبات تذهب إلى خوادم ماي فاتورة الحقيقية.", en: "Real money: requests go to MyFatoorah live servers." },
];
const url = ["apitest.myfatoorah.com", "api.myfatoorah.com"];
const token: L[] = [{ ar: "توكن التجربة", en: "Test token" }, { ar: "التوكن الحقيقي", en: "Live token" }];
const tokenFrom: L[] = [{ ar: "من المدرب أو من حسابك التجريبي", en: "Instructor or your demo account" }, { ar: "من لوحتك الحقيقية", en: "Your live dashboard" }];
const servers: L[] = [{ ar: "خوادم التجربة في ماي فاتورة", en: "MyFatoorah test servers" }, { ar: "خوادم ماي فاتورة الحقيقية", en: "MyFatoorah live servers" }];
const money: L[] = [{ ar: "وهمي", en: "Fake" }, { ar: "حقيقي", en: "Real" }];
const cards: L[] = [{ ar: "تعمل", en: "Work" }, { ar: "لا تعمل", en: "Don’t work" }];
const result: L[] = [
  { ar: "✅ بطاقة التجربة تعمل، وتصل إلى صفحة النجاح في تطبيقك. لا ينتقل أي مال فعلي.", en: "✅ The test card works and you land on your success page. No real money moves." },
  { ar: "❌ بطاقات التجربة لا تعمل في الوضع الحقيقي: المال هنا حقيقي.", en: "❌ Test cards don’t work in production: the money here is real." },
];

const box = "relative mt-2 overflow-hidden rounded-xl border border-white/10 bg-ink-950/35 px-3 py-2";
const small = "text-[0.76rem] leading-snug text-muted-foreground";

export default function SandboxLive({ lang }: { lang: Lang }) {
  const [s, dispatch] = useReducer(reducer, initial);
  const reduce = useReducedMotion();
  const hop = useId();
  const m = s.live ? 1 : 0;
  const ar = lang === "ar";

  useEffect(() => {
    if (s.step < 1 || s.step > 3) return;
    const id = setTimeout(() => dispatch({ type: "next" }), reduce ? 200 : 600);
    return () => clearTimeout(id);
  }, [s.step, reduce]);

  /** A value that swaps with a small vertical flip when the mode changes. */
  const flip = (node: React.ReactNode, delay = 0) => (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={m}
        initial={{ opacity: 0, y: reduce ? 0 : 12 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease, delay } }}
        exit={{ opacity: 0, y: reduce ? 0 : -12, transition: { duration: 0.14 } }}
        className="block"
      >
        {node}
      </motion.span>
    </AnimatePresence>
  );
  /** The two secrets flash when they change — and only they do. */
  const flash = (delay: number) =>
    s.flips > 0 && (
      <motion.span
        key={s.flips}
        aria-hidden
        className="pointer-events-none absolute inset-0"
        initial={{ backgroundColor: "rgba(252,211,77,0.5)" }}
        animate={{ backgroundColor: "rgba(252,211,77,0)" }}
        transition={{ duration: 1.4, ease: "easeIn", delay }}
      />
    );
  /** One box of the flow. While paying, the token hops from where it lives to where it is sent. */
  const stage = (i: number, tone: string, children: React.ReactNode) => (
    <div className={`relative flex min-w-0 flex-col rounded-2xl border p-4 transition-[box-shadow,border-color,background-color] duration-300 ${tone} ${s.step === i + 1 ? "shadow-[0_0_0_3px_rgba(47,220,200,0.6)]" : ""}`}>
      {s.step === i + 1 && (
        <motion.span
          layoutId={hop}
          aria-hidden
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 26 }}
          className="absolute -top-3 end-4 z-10 grid size-9 place-items-center rounded-full bg-teal-300 text-lg shadow-lg"
        >
          🔑
        </motion.span>
      )}
      {children}
    </div>
  );
  const arrow = (i: number) => (
    <div aria-hidden className={`grid place-items-center transition-colors duration-300 ${s.step > i + 1 && s.step < 4 ? "text-teal-200" : "text-teal-200/40"}`}>
      <ArrowDown className="size-5 md:hidden" />
      <ArrowRight className="hidden size-5 md:block rtl:rotate-180" />
    </div>
  );

  return (
    <VizFrame
      lang={lang}
      title={{ ar: "تجريبي أم حقيقي؟", en: "Sandbox or production?" }}
      hint={{ ar: "بدّل بين الوضعين وشاهد ما يتغير، ثم جرّب الدفع ببطاقة التجربة في كل وضع.", en: "Flip the switch and watch what changes, then try paying with the test card in each mode." }}
      onReplay={() => dispatch({ type: "reset" })}
      footer={ar ? "الانتقال إلى الحقيقي مجرد قيمتين: العنوان الأساسي والتوكن. غيّر هاتين القيمتين، ولن يتغير أي شيء آخر." : "Going live is just two values: the base URL and the token. Change those two, and nothing else changes."}
    >
      <label className="mx-auto grid w-full max-w-md cursor-pointer grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 rounded-2xl border border-border bg-white/[0.03] p-3 transition-colors hover:border-white/25">
        {[0, 1].map((i) => (
          <span key={i} className={`min-w-0 transition-colors duration-300 ${i === 0 ? "order-1 text-end" : "order-3 text-start"} ${i === m ? "text-white" : "text-muted-foreground"}`}>
            <span className="block text-[1.02rem] font-semibold">{mode[i][lang]}</span>
            <span className="block text-[0.78rem]">{moneyOf[i][lang]}</span>
          </span>
        ))}
        <span className="order-2 grid h-11 w-20 place-items-center">
          <Switch
            checked={s.live}
            onCheckedChange={() => dispatch({ type: "flip" })}
            aria-label={ar ? "الوضع الحقيقي (Production)" : "Production mode"}
            className="scale-[2.1] data-checked:bg-green-400/80 data-unchecked:bg-sky-400/60 dark:data-unchecked:bg-sky-400/60"
          />
        </span>
      </label>
      <div aria-live="polite" className="mx-auto mt-3 max-w-xl text-center text-[0.92rem] leading-relaxed text-teal-50 sm:min-h-[3.4rem]">
        {flip(lead[m][lang])}
      </div>

      <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-2 md:grid-cols-[minmax(0,1.15fr)_auto_minmax(0,1.15fr)_auto_minmax(0,1fr)]">
        {stage(0, "border-amber-300/30 bg-amber-400/[0.06]", (
          <>
            <p className="font-semibold text-white">🔐 {ar ? "أسرار Supabase" : "Supabase secrets"}</p>
            <p className={small}>{ar ? "القيمتان تعيشان هنا، لا في الكود." : "The two values live here, never in your code."}</p>
            <div className={box}>
              {flash(0)}
              <p className={small}>{ar ? "العنوان الأساسي (Base URL)" : "Base URL"}</p>
              {flip(<span className="chip-code text-[0.8rem]">{url[m]}</span>, 0.05)}
            </div>
            <div className={box}>
              {flash(0.15)}
              <p className={small}>{ar ? "توكن الـ API" : "API token"}</p>
              {flip(
                <>
                  <span className="font-semibold text-white">🔑 {token[m][lang]}</span>
                  <span className={`block ${small}`}>{tokenFrom[m][lang]}</span>
                </>,
                0.2,
              )}
            </div>
          </>
        ))}
        {arrow(0)}
        {stage(1, "border-border bg-white/[0.03]", (
          <>
            <p className="font-semibold text-white">⚙️ {ar ? "الدالة (edge function)" : "Edge function"}</p>
            <p className={small}>{ar ? "ترسل التوكن في هذه الترويسة:" : "It sends the token in this header:"}</p>
            <p className="mt-2 text-[0.8rem]"><span className="chip-code">{"Authorization: Bearer <token>"}</span></p>
            <p className="mt-auto pt-3">
              <span className="inline-block rounded-full bg-white/[0.07] px-2.5 py-1 text-[0.78rem] text-teal-100">🔒 {ar ? "لا يتغير شيء هنا" : "Nothing changes here"}</span>
            </p>
          </>
        ))}
        {arrow(1)}
        {stage(2, s.live ? "border-green-300/40 bg-green-400/[0.07]" : "border-sky-300/40 bg-sky-400/[0.07]", (
          <>
            <p className="font-semibold text-white">🏦 {ar ? "ماي فاتورة" : "MyFatoorah"}</p>
            <p className={small}>{ar ? "الطلبات تذهب إلى:" : "Requests go to:"}</p>
            <div className={`${box} text-[0.9rem] font-semibold text-white`}>{flip(servers[m][lang], 0.3)}</div>
            <div className={`${box} flex items-center justify-between gap-2`}>
              <p className={small}>{ar ? "المال" : "Money"}</p>
              {flip(<span className={`text-[1.05rem] font-bold ${s.live ? "text-green-200" : "text-sky-200"}`}>{money[m][lang]}</span>, 0.4)}
            </div>
            <div className={`${box} flex items-center justify-between gap-2`}>
              <p className={small}>{ar ? "بطاقات التجربة" : "Test cards"}</p>
              {flip(<span className={`font-semibold ${s.live ? "text-rose-200" : "text-green-200"}`}>{s.live ? "✗" : "✓"} {cards[m][lang]}</span>, 0.5)}
            </div>
          </>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <ActionButton onClick={() => dispatch({ type: "pay" })} disabled={s.step > 0 && s.step < 4}>
          💳 {ar ? "ادفع ببطاقة التجربة" : "Pay with the test card"}
        </ActionButton>
        <div aria-live="polite" className="min-w-0 flex-1 basis-64">
          <AnimatePresence mode="wait">
            {s.step === 4 && (
              <motion.p
                key={m}
                initial={{ opacity: 0, y: reduce ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease }}
                className={`rounded-xl px-3 py-2 text-[0.9rem] ${s.live ? "bg-rose-500/15 text-rose-100" : "bg-green-500/15 text-green-100"}`}
              >
                {result[m][lang]}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </VizFrame>
  );
}
