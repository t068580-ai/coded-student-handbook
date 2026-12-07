"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Lang } from "@/content/types";
import { ActionButton, VizFrame, ease } from "./Frame";

// 0 idle · 1 file → bucket · 2 link → row · 3 page follows the link
export default function CoatCheck({ lang }: { lang: Lang }) {
  const [step, setStep] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (step === 0 || step >= 3) return;
    const id = setTimeout(() => setStep((s) => s + 1), reduce ? 300 : 1100);
    return () => clearTimeout(id);
  }, [step, reduce]);

  const box = "rounded-2xl border border-border bg-white/[0.03] p-4 min-h-[180px]";
  const url = "…/storage/v1/object/public/receipts/lunch.jpg";

  return (
    <VizFrame
      lang={lang}
      title={{ ar: "التخزين مثل غرفة المعاطف", en: "Storage is a coat check" }}
      hint={{ ar: "Storage يحفظ المعطف (الملف)، والجدول يحفظ التذكرة (الرابط).", en: "Storage keeps the coat (the file). Your table keeps the ticket (the link)." }}
      onReplay={() => setStep(0)}
      footer={lang === "ar" ? "العمود لا يحفظ صورة: يحفظ نصًا وأرقامًا وتواريخ فقط. الصورة تذهب إلى bucket." : "A column can’t hold a photo — only text, numbers and dates. The photo goes to a bucket."}
    >
      <div className="grid gap-3 md:grid-cols-3">
        <div className={box}>
          <p className="font-semibold text-white">🧾 {lang === "ar" ? "موقعك" : "Your website"}</p>
          <p className="text-[0.8rem] text-muted-foreground">{lang === "ar" ? "الشخص يختار صورة" : "the person picks a photo"}</p>
          <div className="mt-3 grid h-24 place-items-center rounded-xl border border-dashed border-white/20">
            <AnimatePresence mode="wait">
              {step >= 3 ? (
                <motion.span key="img" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease }} className="text-5xl">
                  🥗
                </motion.span>
              ) : step === 0 ? (
                <motion.span key="pick" className="text-4xl">🖼️</motion.span>
              ) : (
                <motion.span key="wait" className="text-[0.8rem] text-muted-foreground">{lang === "ar" ? "يُرفع…" : "Uploading…"}</motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className={box}>
          <p className="font-semibold text-white">🧥 Storage bucket · <span className="font-mono text-[0.85rem]">receipts</span></p>
          <p className="text-[0.8rem] text-muted-foreground">{lang === "ar" ? "يحفظ المعطف: الملف نفسه" : "keeps the coat: the file itself"}</p>
          <div className="mt-3 flex h-24 items-center gap-2 rounded-xl bg-ink-950/50 px-3">
            {step >= 1 && (
              <motion.span initial={{ opacity: 0, y: -24, rotate: -12 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.6, ease }} className="grid h-14 w-12 place-items-center rounded-lg bg-white/10 text-2xl">
                🥗
              </motion.span>
            )}
            <span className="text-[0.8rem] text-muted-foreground" dir="ltr">{step >= 1 ? "lunch.jpg · 412 KB" : "empty"}</span>
          </div>
        </div>
        <div className={box}>
          <p className="font-semibold text-white">🎫 {lang === "ar" ? "جدولك" : "Your table"}</p>
          <p className="text-[0.8rem] text-muted-foreground">{lang === "ar" ? "يحفظ التذكرة: الرابط" : "keeps the ticket: the link"}</p>
          <div className="mt-3 overflow-hidden rounded-xl border border-border text-[0.75rem]" dir="ltr">
            <div className="grid grid-cols-[1fr_2fr] bg-white/5 px-2 py-1 font-mono text-muted-foreground">
              <span>title</span>
              <span>receipt_url</span>
            </div>
            <div className="grid grid-cols-[1fr_2fr] px-2 py-2 font-mono">
              <span>Lunch</span>
              {step >= 2 ? (
                <motion.span initial={{ opacity: 0, backgroundColor: "rgba(47,220,200,0.4)" }} animate={{ opacity: 1, backgroundColor: "rgba(47,220,200,0)" }} transition={{ duration: 1.2 }} className="truncate text-teal-200">
                  {url}
                </motion.span>
              ) : (
                <span className="text-muted-foreground">null</span>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <ActionButton onClick={() => setStep(1)} disabled={step > 0 && step < 3}>
          ⬆️ {lang === "ar" ? "ارفع صورة" : "Upload a photo"}
        </ActionButton>
        <span className="text-[0.85rem] text-muted-foreground">
          {[
            "",
            lang === "ar" ? "1) الملف يدخل الـ bucket" : "1) The file goes into the bucket",
            lang === "ar" ? "2) الرابط يُحفظ في الصف" : "2) The link is saved in the row",
            lang === "ar" ? "3) الصفحة تتبع الرابط وتعرض الصورة ✅" : "3) The page follows the link and shows the picture ✅",
          ][step]}
        </span>
      </div>
    </VizFrame>
  );
}
