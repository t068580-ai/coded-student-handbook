"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Lang } from "@/content/types";
import { Choice, VizFrame, ease } from "./Frame";

type Who = "ali" | "ahmad" | "anon";
const rows = [
  { id: 1, date: "2026-06-14", category: "Food", amount: "12.500", owner: "ali" as const, uid: "abc-123 · Ali" },
  { id: 2, date: "2026-06-14", category: "Transport", amount: "3.000", owner: "ahmad" as const, uid: "xyz-456 · Ahmad" },
  { id: 3, date: "2026-06-15", category: "Health", amount: "25.000", owner: "ali" as const, uid: "abc-123 · Ali" },
  { id: 4, date: "2026-06-16", category: "Food", amount: "4.250", owner: "ahmad" as const, uid: "xyz-456 · Ahmad" },
];

export default function RlsViz({ lang }: { lang: Lang }) {
  const [who, setWho] = useState<Who>("ali");
  const [rls, setRls] = useState<"on" | "off">("on");
  const visible = rows.filter((r) => rls === "off" || r.owner === who);

  const msg =
    rls === "off"
      ? lang === "ar"
        ? "⚠️ بدون RLS: قاعدة البيانات تُرجع كل الصفوف لأي أحد يسأل — حتى لو سجّل الدخول."
        : "⚠️ No RLS: the database returns every row to anyone who asks — even after login."
      : who === "anon"
        ? lang === "ar"
          ? "🚫 لا ترخيص، لا بيانات. الزائر لا يرى أي صف."
          : "🚫 No pass, no rows. A guest sees nothing."
        : lang === "ar"
          ? `✅ قاعدة SELECT: user_id يجب أن يساوي رقمك. ${who === "ali" ? "علي" : "أحمد"} يرى صفوفه فقط.`
          : `✅ SELECT policy: user_id must equal your ID. ${who === "ali" ? "Ali" : "Ahmad"} sees only their rows.`;

  return (
    <VizFrame
      lang={lang}
      title={{ ar: "كل صف له صاحب", en: "Give every row an owner" }}
      hint={{ ar: "اختر مَن يسأل، وشغّل أو أطفئ RLS.", en: "Pick who is asking, and switch RLS on or off." }}
      footer={lang === "ar" ? "Auth يمنح المستخدم ترخيصًا. RLS يقرأ الترخيص مع كل طلب." : "Auth gives the user a pass. RLS reads the pass on every request."}
    >
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Choice
          label={lang === "ar" ? "مَن يسأل؟" : "Who is asking?"}
          value={who}
          onChange={setWho}
          items={[
            { value: "ali", label: lang === "ar" ? "🙋‍♂️ علي" : "🙋‍♂️ Ali" },
            { value: "ahmad", label: lang === "ar" ? "🙋 أحمد" : "🙋 Ahmad" },
            { value: "anon", label: lang === "ar" ? "👤 زائر (anon)" : "👤 Guest (anon)" },
          ]}
        />
        <Choice
          label="RLS"
          value={rls}
          onChange={setRls}
          items={[
            { value: "on", label: "🔒 RLS on" },
            { value: "off", tone: "rose", label: "🔓 RLS off" },
          ]}
        />
      </div>

      <div className="mt-4 overflow-x-auto rounded-2xl border border-border bg-ink-950/60" dir="ltr">
        <table className="w-full min-w-[480px] text-[0.82rem]">
          <thead>
            <tr className="bg-white/5 text-start font-mono text-muted-foreground">
              {["id", "date", "category", "amount", "user_id"].map((h) => (
                <th key={h} className="px-3 py-2 text-start font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {visible.map((r) => (
                <motion.tr
                  key={r.id}
                  layout
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.35, ease }}
                  className="border-t border-border"
                >
                  <td className="px-3 py-2 font-mono">{r.id}</td>
                  <td className="px-3 py-2 font-mono">{r.date}</td>
                  <td className="px-3 py-2">{r.category}</td>
                  <td className="px-3 py-2 font-mono tabular">{r.amount}</td>
                  <td className={`px-3 py-2 font-mono ${r.owner === "ali" ? "text-sky-300" : "text-amber-200"}`}>{r.uid}</td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
        {visible.length === 0 && <p className="px-3 py-6 text-center text-[0.85rem] text-muted-foreground">0 rows</p>}
      </div>
      <p className={`mt-3 rounded-xl px-3 py-2 text-[0.9rem] ${rls === "off" ? "bg-rose-500/15 text-rose-100" : "bg-teal-400/10 text-teal-50"}`}>{msg}</p>
    </VizFrame>
  );
}
