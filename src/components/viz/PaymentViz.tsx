"use client";

import { useEffect, useReducer } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Lang } from "@/content/types";
import { Button } from "@/components/ui/button";
import { ActionButton, VizFrame, ease } from "./Frame";

type Stage = "idle" | "creating" | "knet" | "success" | "error" | "fake-success";
type Order = "none" | "pending" | "paid" | "failed";
type State = { stage: Stage; order: Order };
type Action = { type: "pay" } | { type: "link" } | { type: "approve" } | { type: "cancel" } | { type: "confirm" } | { type: "fake" } | { type: "reset" };

const initial: State = { stage: "idle", order: "none" };

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case "pay":
      return { stage: "creating", order: "pending" };
    case "link":
      return s.stage === "creating" ? { ...s, stage: "knet" } : s;
    case "approve":
      return { ...s, stage: "success" };
    case "cancel":
      return { ...s, stage: "error" };
    case "confirm":
      // MyFatoorah tells the server the real result
      return { ...s, order: s.stage === "success" ? "paid" : s.stage === "error" ? "failed" : s.order };
    case "fake":
      // someone opens the success URL directly, without paying
      return { stage: "fake-success", order: "pending" };
    case "reset":
      return initial;
  }
}

const steps = [
  { id: "app", emoji: "🛒", ar: "تطبيقك", en: "Your app", subAr: "المستخدم يضغط ادفع", subEn: "user taps Pay" },
  { id: "edge", emoji: "⚙️", ar: "Edge function", en: "Edge function", subAr: "تنادي ماي فاتورة وتخفي المفتاح", subEn: "calls MyFatoorah, hides the key" },
  { id: "mf", emoji: "🏦", ar: "ماي فاتورة", en: "MyFatoorah", subAr: "ترجع رابط الدفع", subEn: "returns a pay link" },
  { id: "knet", emoji: "💳", ar: "صفحة كي نت", en: "KNET page", subAr: "البنك يأخذ البطاقة", subEn: "the bank takes the card" },
];

const activeIndex = (st: Stage) => ({ idle: -1, creating: 1, knet: 3, success: 0, error: 0, "fake-success": 0 })[st];

export default function PaymentViz({ lang }: { lang: Lang }) {
  const [s, dispatch] = useReducer(reducer, initial);

  useEffect(() => {
    if (s.stage === "creating") {
      const id = setTimeout(() => dispatch({ type: "link" }), 1400);
      return () => clearTimeout(id);
    }
    if (s.stage === "success" || s.stage === "error") {
      const id = setTimeout(() => dispatch({ type: "confirm" }), 1200);
      return () => clearTimeout(id);
    }
  }, [s.stage]);

  const ai = activeIndex(s.stage);
  const orderStyle = { none: "bg-white/5 text-muted-foreground", pending: "bg-amber-400/20 text-amber-100", paid: "bg-green-500/20 text-green-100", failed: "bg-rose-500/20 text-rose-100" }[s.order];

  return (
    <VizFrame
      lang={lang}
      title={{ ar: "رحلة الدفع مع ماي فاتورة (وضع التجربة)", en: "The MyFatoorah payment journey (sandbox)" }}
      hint={{ ar: "ادفع ببطاقة التجربة، أو ألغِ، أو جرّب فتح صفحة النجاح مباشرة.", en: "Pay with the test card, cancel, or try opening the success page directly." }}
      onReplay={() => dispatch({ type: "reset" })}
      footer={lang === "ar" ? "ثق بالخادم لا بالصفحة: الطلب يصبح paid فقط عندما تبلّغ ماي فاتورة خادمك." : "Trust the server, not the page: an order is paid only when MyFatoorah tells your server so."}
    >
      <ol className="grid gap-2 sm:grid-cols-4">
        {steps.map((st, i) => (
          <li
            key={st.id}
            className={`rounded-xl border p-3 transition-colors duration-500 ${ai === i ? "border-teal-300/70 bg-teal-400/15" : "border-border bg-white/[0.03]"}`}
          >
            <span className="text-2xl">{st.emoji}</span>
            <p className="mt-1 font-semibold text-white">{lang === "ar" ? st.ar : st.en}</p>
            <p className="text-[0.78rem] leading-snug text-muted-foreground">{lang === "ar" ? st.subAr : st.subEn}</p>
          </li>
        ))}
      </ol>

      <div className="mt-4 grid gap-3 lg:grid-cols-[1.3fr_1fr]">
        <div className="min-h-[190px] rounded-2xl border border-border bg-ink-950/60 p-4">
          <AnimatePresence mode="wait">
            {s.stage === "idle" && (
              <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex h-full flex-col items-start justify-center gap-3">
                <p className="text-[0.9rem] text-muted-foreground">{lang === "ar" ? "تذكرة الفعالية · KD 122.000" : "Event ticket · KD 122.000"}</p>
                <div className="flex flex-wrap gap-2">
                  <ActionButton onClick={() => dispatch({ type: "pay" })}>💳 {lang === "ar" ? "ادفع عبر ماي فاتورة" : "Pay with MyFatoorah"}</ActionButton>
                  <Button variant="outline" className="h-10 rounded-xl" onClick={() => dispatch({ type: "fake" })}>
                    🕵️ {lang === "ar" ? "افتح /success مباشرة" : "Open /success directly"}
                  </Button>
                </div>
              </motion.div>
            )}
            {s.stage === "creating" && (
              <motion.div key="creating" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2 font-mono text-[0.78rem]" dir="ltr">
                <p className="text-teal-300">POST functions/v1/create-payment</p>
                <p className="text-muted-foreground">→ apitest.myfatoorah.com · Authorization: Bearer ••••• (secret)</p>
                <p className="text-muted-foreground">amount: 122.000 · currency: KWD · customer · success & error URLs</p>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="text-amber-200">
                  ← PaymentURL: https://demo.myfatoorah.com/…
                </motion.p>
              </motion.div>
            )}
            {s.stage === "knet" && (
              <motion.div key="knet" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease }}>
                <p className="text-[0.8rem] text-muted-foreground">{lang === "ar" ? "صفحة البنك الآمنة · بطاقة التجربة" : "The bank’s secure page · test card"}</p>
                <div className="mt-2 grid gap-1 rounded-xl bg-white/5 p-3 font-mono text-[0.82rem]" dir="ltr">
                  <span>5123 4500 0000 0008</span>
                  <span className="text-muted-foreground">01/39 · CVV 100</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <ActionButton onClick={() => dispatch({ type: "approve" })}>✅ {lang === "ar" ? "ادفع" : "Pay"}</ActionButton>
                  <Button variant="outline" className="h-10 rounded-xl" onClick={() => dispatch({ type: "cancel" })}>
                    ✖ {lang === "ar" ? "إلغاء" : "Cancel"}
                  </Button>
                </div>
              </motion.div>
            )}
            {(s.stage === "success" || s.stage === "fake-success") && (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex h-full flex-col justify-center">
                <p className="text-3xl">🎉</p>
                <p className="mt-1 font-semibold text-white">{lang === "ar" ? "صفحة النجاح: شكرًا لك!" : "Success page: thank you!"}</p>
                {s.stage === "fake-success" && (
                  <p className="mt-2 rounded-lg bg-rose-500/15 px-3 py-2 text-[0.85rem] text-rose-100">
                    {lang === "ar" ? "لكن لم يُدفع شيء! صفحة النجاح وحدها لا تُثبت أي شيء." : "But nothing was paid! The success page alone proves nothing."}
                  </p>
                )}
              </motion.div>
            )}
            {s.stage === "error" && (
              <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex h-full flex-col justify-center">
                <p className="text-3xl">⚠️</p>
                <p className="mt-1 font-semibold text-white">{lang === "ar" ? "صفحة الخطأ: لم يكتمل الدفع" : "Error page: payment not completed"}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="rounded-2xl border border-border bg-white/[0.03] p-4">
          <p className="font-semibold text-white">🗂️ {lang === "ar" ? "جدول orders في Supabase" : "orders table in Supabase"}</p>
          <div className="mt-3 rounded-xl bg-ink-950/60 p-3 font-mono text-[0.78rem]" dir="ltr">
            <p className="text-muted-foreground">item: Event ticket · amount: 122.000</p>
            <p className="mt-2 flex items-center gap-2">
              status:
              <motion.span key={s.order} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.35, ease }} className={`rounded-md px-2 py-0.5 font-semibold ${orderStyle}`}>
                {s.order === "none" ? "—" : s.order}
              </motion.span>
            </p>
          </div>
          <p className="mt-3 text-[0.84rem] text-muted-foreground">
            {s.order === "paid"
              ? lang === "ar" ? "ماي فاتورة أكّدت الدفع لخادمك ✅" : "MyFatoorah confirmed the money to your server ✅"
              : s.order === "failed"
                ? lang === "ar" ? "أُلغي أو رُفض ❌" : "Cancelled or declined ❌"
                : s.order === "pending"
                  ? lang === "ar" ? "بدأ ولم يُدفع بعد ⏳" : "Started, not paid yet ⏳"
                  : lang === "ar" ? "لا يوجد طلب بعد" : "No order yet"}
          </p>
        </div>
      </div>
    </VizFrame>
  );
}
