"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Lang } from "@/content/types";
import { ActionButton, VizFrame, ease } from "./Frame";

const notes = [
  { ar: "Swim club from Week 1", en: "Swim club from Week 1" },
  { ar: "Changed the heading", en: "Changed the heading" },
  { ar: "Added the FAQ", en: "Added the FAQ" },
  { ar: "Fixed the price badge", en: "Fixed the price badge" },
  { ar: "Season 2 heading", en: "Season 2 heading" },
];

export default function GitFlow({ lang }: { lang: Lang }) {
  const [commits, setCommits] = useState(0);
  const [pushed, setPushed] = useState(0);
  const [build, setBuild] = useState<"idle" | "building" | "ready">("idle");
  const [live, setLive] = useState(0);

  useEffect(() => {
    if (build !== "building") return;
    const id = setTimeout(() => {
      setBuild("ready");
      setLive(pushed);
    }, 1600);
    return () => clearTimeout(id);
  }, [build, pushed]);

  const commit = () => setCommits((c) => Math.min(c + 1, notes.length));
  const push = () => {
    if (commits === pushed) return;
    setPushed(commits);
    setBuild("building");
  };
  const reset = () => {
    setCommits(0);
    setPushed(0);
    setBuild("idle");
    setLive(0);
  };

  const unpushed = commits - pushed;
  const col = "rounded-2xl border border-white/10 bg-white/[0.03] p-3 min-h-[170px] flex flex-col";

  return (
    <VizFrame
      lang={lang}
      title={{ ar: "احفظ، خزّن، انشر", en: "Save. Store. Publish." }}
      hint={{ ar: "اضغط Commit لتأخذ نقطة حفظ، ثم Push لترفعها. شاهد Vercel ينشر كل Push.", en: "Commit takes a save point, Push sends it up. Watch Vercel publish every push." }}
      onReplay={reset}
      footer={lang === "ar" ? "📸 Git هو الكاميرا. GitHub هو الألبوم المشترك. Vercel هو واجهة المتجر." : "📸 Git is the camera. GitHub is the shared album. Vercel is the shop window."}
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className={col}>
          <p className="font-semibold text-white">💻 {lang === "ar" ? "جهازك + Git" : "Laptop + Git"}</p>
          <p className="text-[0.78rem] text-teal-100/55">{lang === "ar" ? "نقاط الحفظ (commits)" : "save points (commits)"}</p>
          <ul className="mt-2 space-y-1.5" dir="ltr">
            <AnimatePresence initial={false}>
              {notes.slice(0, commits).map((n, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, scale: 0.9, y: -6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease }}
                  className={`truncate rounded-md px-2 py-1 font-mono text-[0.72rem] ${i < pushed ? "bg-white/5 text-teal-100/50" : "bg-amber-300/15 text-amber-100"}`}
                >
                  📸 {n.en}
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          {unpushed > 0 && <p className="mt-auto pt-2 text-[0.78rem] text-amber-200">{lang === "ar" ? `${unpushed} لم تُرفع بعد` : `${unpushed} not pushed yet`}</p>}
        </div>

        <div className={col}>
          <p className="font-semibold text-white">🗂️ GitHub</p>
          <p className="text-[0.78rem] text-teal-100/55">{lang === "ar" ? "الألبوم على الإنترنت" : "the album, online"}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {Array.from({ length: pushed }, (_, i) => (
              <motion.span key={i} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.05, ease }} className="grid h-9 w-9 place-items-center rounded-lg bg-teal-400/15 text-sm">
                📸
              </motion.span>
            ))}
          </div>
          {pushed === 0 && <p className="mt-auto text-[0.8rem] text-teal-100/50">{lang === "ar" ? "لا شيء هنا حتى تعمل Push" : "Nothing here until you push"}</p>}
        </div>

        <div className={col}>
          <p className="font-semibold text-white">▲ Vercel</p>
          <p className="text-[0.78rem] text-teal-100/55">Deployments</p>
          <div className="mt-3">
            {build === "idle" && <p className="text-[0.85rem] text-teal-100/50">{lang === "ar" ? "ينتظر Push…" : "Waiting for a push…"}</p>}
            {build === "building" && (
              <div>
                <p className="text-[0.85rem] text-amber-200">⏳ Building…</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div className="h-full bg-amber-300" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 1.6, ease: "easeInOut" }} />
                </div>
              </div>
            )}
            {build === "ready" && <p className="text-[0.85rem] text-green-300">✅ Ready</p>}
          </div>
        </div>

        <div className={col}>
          <p className="font-semibold text-white">🔗 {lang === "ar" ? "الرابط الحي" : "Live link"}</p>
          <p className="truncate font-mono text-[0.72rem] text-teal-100/55" dir="ltr">swim-club.vercel.app</p>
          <motion.div key={live} initial={{ opacity: 0.4, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease }} className="mt-3 rounded-xl border border-white/10 bg-ink-950/70 p-3">
            <p className="text-[0.75rem] text-teal-100/50">{lang === "ar" ? "النسخة المنشورة" : "Live version"}</p>
            <p className="font-display text-[1.4rem] font-semibold text-white tabular">v{live}</p>
            <p className="truncate font-mono text-[0.7rem] text-teal-200" dir="ltr">{live > 0 ? notes[live - 1].en : "—"}</p>
          </motion.div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <ActionButton onClick={commit} disabled={commits >= notes.length}>
          📸 Commit
        </ActionButton>
        <ActionButton onClick={push} disabled={unpushed === 0 || build === "building"}>
          ⬆️ Push
        </ActionButton>
      </div>
    </VizFrame>
  );
}
