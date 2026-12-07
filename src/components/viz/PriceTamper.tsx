"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Lang } from "@/content/types";
import { Input } from "@/components/ui/input";
import { ActionButton, Choice, VizFrame, ease } from "./Frame";

type Server = "trusts" | "looks-up";
const REAL = 1;

export default function PriceTamper({ lang }: { lang: Lang }) {
  const [server, setServer] = useState<Server>("trusts");
  const [amount, setAmount] = useState("1.000");
  const [charged, setCharged] = useState<number | null>(null);

  const parsed = Number.parseFloat(amount);
  const valid = Number.isFinite(parsed);
  const send = () => setCharged(server === "trusts" ? (valid ? parsed : NaN) : REAL);
  const tampered = valid && parsed !== REAL;
  const lost = charged !== null && charged !== REAL;

  return (
    <VizFrame
      lang={lang}
      title={{ ar: "التلاعب بالسعر", en: "Price manipulation" }}
      hint={{ ar: "غيّر المبلغ في طلب DevTools كما يفعل المهاجم، ثم أعد الإرسال.", en: "Change the amount in the DevTools request like an attacker would, then resend." }}
      footer={lang === "ar" ? "الواجهة ترسل اسم المنتج فقط، والخادم يبحث عن سعره. لا تثق بقيمة من المتصفح تمسّ المال أو الصلاحية أو الهوية." : "The frontend sends only the item name; the server looks up the price. Never trust a browser value that touches money, permission or identity."}
    >
      <Choice
        label={lang === "ar" ? "الخادم" : "Server"}
        value={server}
        onChange={(v) => { setServer(v); setCharged(null); }}
        items={[
          { value: "trusts", tone: "rose", label: lang === "ar" ? "❌ الخادم يثق بالمتصفح" : "❌ Server trusts the browser" },
          { value: "looks-up", label: lang === "ar" ? "✅ الخادم يبحث عن السعر" : "✅ Server looks up the price" },
        ]}
      />
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-white/[0.03] p-4">
          <p className="text-3xl">🧴</p>
          <p className="mt-1 font-semibold text-white">{lang === "ar" ? "عطر · السعر الحقيقي" : "Perfume · real price"}</p>
          <p className="font-mono text-[1.3rem] text-teal-200 tabular" dir="ltr">KD 1.000</p>
        </div>
        <div className="rounded-2xl border border-border bg-ink-950/70 p-4 font-mono text-[0.8rem]" dir="ltr">
          <p className="text-muted-foreground">DevTools · Network · Edit and resend</p>
          <p className="mt-2 text-teal-300">POST /functions/v1/create-payment</p>
          <label className="mt-2 flex items-center gap-2">
            <span>{server === "trusts" ? '{ "item": "perfume", "amount":' : '{ "item": "perfume" }'}</span>
            {server === "trusts" && (
              <>
                <Input
                  value={amount}
                  onChange={(e) => { setAmount(e.target.value); setCharged(null); }}
                  aria-label={lang === "ar" ? "المبلغ" : "Amount"}
                  aria-invalid={!valid}
                  className={`h-8 w-24 font-mono ${tampered ? "border-rose-300/60 text-rose-200" : ""}`}
                  inputMode="decimal"
                />
                <span>{"}"}</span>
              </>
            )}
          </label>
          <div className="mt-3">
            <ActionButton onClick={send} disabled={server === "trusts" && !valid}>
              ↻ {lang === "ar" ? "أعد الإرسال" : "Resend"}
            </ActionButton>
          </div>
        </div>
      </div>
      <AnimatePresence mode="wait">
        {charged !== null && (
          <motion.p
            key={`${server}-${charged}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease }}
            className={`mt-3 rounded-xl px-3 py-2 text-[0.92rem] ${lost ? "bg-rose-500/15 text-rose-100" : "bg-green-500/15 text-green-100"}`}
          >
            {lost
              ? lang === "ar"
                ? `🚨 تم الدفع: KD ${charged.toFixed(3)}. الخادم وثق بالواجهة — عطر بفلس واحد!`
                : `🚨 Charged: KD ${charged.toFixed(3)}. The server trusted the frontend — perfume for one fils!`
              : lang === "ar"
                ? "✅ تم الدفع: KD 1.000. السعر الصحيح ما زال يُخصم، فدالتك تجاهلت المتصفح."
                : "✅ Charged: KD 1.000. The correct price is still charged — your function ignored the browser."}
          </motion.p>
        )}
      </AnimatePresence>
    </VizFrame>
  );
}
