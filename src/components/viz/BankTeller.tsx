"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Lang } from "@/content/types";
import { Choice, VizFrame, ease } from "./Frame";

type Mode = "browser" | "edge";

export default function BankTeller({ lang }: { lang: Lang }) {
  const [mode, setMode] = useState<Mode>("browser");
  const leak = mode === "browser";

  return (
    <VizFrame
      lang={lang}
      title={{ ar: "أين يعيش المفتاح؟", en: "Where does the key live?" }}
      hint={{ ar: "بدّل بين الطريقتين وشاهد ما يظهر في DevTools → Network.", en: "Switch between the two and watch what shows in DevTools → Network." }}
      footer={lang === "ar" ? "الكود على الخادم يستطيع حفظ السر، أما الكود في المتصفح فلا يستطيع." : "Code on a server can keep a secret. Code in a browser can’t."}
    >
      <Choice
        label={lang === "ar" ? "الطريقة" : "Approach"}
        value={mode}
        onChange={setMode}
        items={[
          { value: "browser", tone: "rose", label: lang === "ar" ? "🔓 الموقع يتصل بـ OpenRouter مباشرة" : "🔓 Website calls OpenRouter itself" },
          { value: "edge", tone: "teal", label: lang === "ar" ? "🏦 عبر edge function" : "🏦 Through an edge function" },
        ]}
      />

      <div className="mt-4 grid gap-3 lg:grid-cols-[1fr_1.2fr]">
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2 rounded-2xl border border-border bg-white/[0.03] p-4 text-center" dir="ltr">
          <div>
            <div className="text-3xl">🌐</div>
            <p className="mt-1 text-[0.78rem] text-muted-foreground">{lang === "ar" ? "موقعك" : "Website"}</p>
          </div>
          <div className="relative h-16">
            <div className="absolute inset-x-0 top-1/2 h-px bg-teal-300/25" />
            <AnimatePresence mode="wait">
              <motion.div key={mode} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex items-center justify-center gap-2">
                {leak ? (
                  <span className="rounded-md bg-rose-500/25 px-2 py-1 font-mono text-[0.7rem] text-rose-200">question + 🔑</span>
                ) : (
                  <span className="rounded-md bg-teal-400/20 px-2 py-1 font-mono text-[0.7rem] text-teal-100">question only</span>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          <div>
            <div className="text-3xl">{leak ? "🤖" : "🏦"}</div>
            <p className="mt-1 text-[0.78rem] text-muted-foreground">{leak ? "openrouter.ai" : lang === "ar" ? "الموظف (الخادم)" : "The teller (server)"}</p>
          </div>
          {!leak && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }} className="col-span-3 mt-2 flex items-center justify-center gap-2 rounded-xl border border-amber-300/30 bg-amber-400/10 px-3 py-2 text-[0.8rem] text-amber-100">
              🔒 Secrets · <span className="font-mono">OPENROUTER_API_KEY</span> → 🤖 OpenRouter
            </motion.div>
          )}
        </div>

        <div className="rounded-2xl border border-border bg-ink-950/70 p-4 font-mono text-[0.78rem]" dir="ltr">
          <p className="text-muted-foreground">DevTools · Network · Headers</p>
          <div className="mt-2 space-y-1 text-teal-50">
            <p>
              <span className="text-muted-foreground">Request URL:</span> {leak ? "https://openrouter.ai/api/v1/chat/completions" : "https://xyz.supabase.co/functions/v1/write-with-ai"}
            </p>
            <p>
              <span className="text-muted-foreground">Method:</span> POST
            </p>
            <AnimatePresence mode="wait">
              {leak ? (
                <motion.p key="leak" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="rounded-md bg-rose-500/20 px-2 py-1 text-rose-200">
                  Authorization: Bearer sk-or-v1-9f2c…a71e 🚨
                </motion.p>
              ) : (
                <motion.p key="safe" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="rounded-md bg-green-500/15 px-2 py-1 text-green-200">
                  {lang === "ar" ? "ابحث عن sk-or → لا شيء ✅" : "Search sk-or → nothing found ✅"}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          <p className="mt-3 font-sans text-[0.85rem] text-teal-50" dir={lang === "ar" ? "rtl" : "ltr"}>
            {leak
              ? lang === "ar"
                ? "أي شخص يفتح موقعك يستطيع نسخ المفتاح وإنفاق رصيدك."
                : "Anyone who opens your site can copy this key and spend your credit."
              : lang === "ar"
                ? "تسأل الموظف، والموظف يفتح الخزنة. لا ترى الخزنة أبدًا — تعود الإجابة فقط."
                : "You ask the teller. The teller opens the safe. You never see the safe — only the answer comes back."}
          </p>
        </div>
      </div>
    </VizFrame>
  );
}
