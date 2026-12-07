"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { L, Lang } from "@/content/types";
import { Choice, VizFrame, ease } from "./Frame";

type Part = { key: string; value: string; type: "text" | "number" | "boolean" | "array" | "object"; note: L };

const person: Part[] = [
  { key: "name", value: '"Hawraa"', type: "text", note: { ar: "نص: يكون دائمًا بين علامتي تنصيص.", en: "Text: always inside quotes." } },
  { key: "age", value: "26", type: "number", note: { ar: "رقم: بدون علامات تنصيص، ويمكن جمعه وترتيبه.", en: "Number: no quotes, you can add and sort it." } },
  { key: "favColor", value: '"Pink"', type: "text", note: { ar: "نص آخر. كل سطر زوج مفتاح : قيمة.", en: "More text. Every line is a key : value pair." } },
  { key: "isStudent", value: "false", type: "boolean", note: { ar: "منطقي (Boolean): صح true أو خطأ false فقط.", en: "Boolean: only true or false." } },
];

const trivia: Part[] = [
  { key: "category", value: '"Sports"', type: "text", note: { ar: "التصنيف.", en: "The category." } },
  { key: "question", value: '"Which English football club is nicknamed &quot;The Red Devils&quot;?"', type: "text", note: { ar: "السؤال. لاحظ &quot; — رمز غريب يجب أن يتحول إلى علامة تنصيص \".", en: "The question. Notice &quot; — a strange symbol that should become a quote mark \"." } },
  { key: "correct_answer", value: '"Manchester United"', type: "text", note: { ar: "الإجابة الصحيحة.", en: "The right answer." } },
  { key: "incorrect_answers", value: '["Liverpool", "Arsenal", "Chelsea"]', type: "array", note: { ar: "قائمة [ ] فيها 3 إجابات خاطئة.", en: "A list [ ] of the 3 wrong answers." } },
];

const typeColor: Record<Part["type"], string> = {
  text: "text-amber-200",
  number: "text-sky-300",
  boolean: "text-rose-300",
  array: "text-teal-200",
  object: "text-teal-200",
};
const typeName: Record<Part["type"], L> = {
  text: { ar: "نص", en: "Text" },
  number: { ar: "رقم", en: "Number" },
  boolean: { ar: "صح / خطأ", en: "Boolean" },
  array: { ar: "قائمة [ ]", en: "Array [ ]" },
  object: { ar: "عنصر { }", en: "Object { }" },
};

export default function JsonViz({ lang }: { lang: Lang }) {
  const [tab, setTab] = useState<"object" | "response">("object");
  const parts = tab === "object" ? person : trivia;
  const [sel, setSel] = useState(0);
  const p = parts[Math.min(sel, parts.length - 1)];

  return (
    <VizFrame
      lang={lang}
      title={{ ar: "اقرأ شكل JSON", en: "Read the shape of JSON" }}
      hint={{ ar: "اضغط على أي سطر لتعرف نوعه ومعناه.", en: "Tap any line to see its type and meaning." }}
      footer={lang === "ar" ? "{ } = شيء واحد. [ ] = قائمة من الأشياء. واجهة الأسئلة ترسل قائمة من الأسئلة." : "Curly { } = one thing. Square [ ] = a list of things. The trivia API sends a list of questions."}
    >
      <Choice
        className="mb-3"
        label={lang === "ar" ? "المثال" : "Example"}
        value={tab}
        onChange={(v) => { setTab(v); setSel(0); }}
        items={[
          { value: "object", label: lang === "ar" ? "عنصر واحد { }" : "One object { }" },
          { value: "response", label: lang === "ar" ? "رد opentdb" : "opentdb response" },
        ]}
      />
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-ink-950/70 p-4 font-mono text-[0.84rem] leading-[1.9]" dir="ltr">
          {tab === "response" && (
            <>
              <div className="text-teal-100/50">{"{"}</div>
              <div className="ps-4"><span className="text-teal-300">&quot;response_code&quot;</span><span className="text-teal-100/50">: </span><span className="text-sky-300">0</span>,</div>
              <div className="ps-4"><span className="text-teal-300">&quot;results&quot;</span><span className="text-teal-100/50">: [</span></div>
            </>
          )}
          <div className={tab === "response" ? "ps-8" : ""}>
            <div className="text-teal-100/50">{"{"}</div>
            {parts.map((x, i) => (
              <button
                key={x.key}
                type="button"
                onClick={() => setSel(i)}
                className={`block w-full rounded-md ps-4 text-start transition-colors ${sel === i ? "bg-teal-400/15 outline-1 outline-teal-300/50" : "hover:bg-white/5"}`}
              >
                <span className="text-teal-300">&quot;{x.key}&quot;</span>
                <span className="text-teal-100/50"> : </span>
                <span className={typeColor[x.type]}>{x.value}</span>
                {i < parts.length - 1 && <span className="text-teal-100/50">,</span>}
              </button>
            ))}
            <div className="text-teal-100/50">{"}"}</div>
          </div>
          {tab === "response" && (
            <>
              <div className="ps-4 text-teal-100/50">]</div>
              <div className="text-teal-100/50">{"}"}</div>
            </>
          )}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={`${tab}-${sel}`}
            initial={{ opacity: 0, x: lang === "ar" ? -12 : 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            className="rounded-2xl border border-teal-300/25 bg-teal-400/[0.07] p-4"
          >
            <p className="text-[0.78rem] text-teal-100/60">{lang === "ar" ? "المفتاح" : "Key"}</p>
            <p className="font-mono text-[1.05rem] text-teal-200" dir="ltr">{p.key}</p>
            <p className="mt-3 text-[0.78rem] text-teal-100/60">{lang === "ar" ? "نوع القيمة" : "Value type"}</p>
            <p className={`font-semibold ${typeColor[p.type]}`}>{typeName[p.type][lang]}</p>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-teal-50">{p.note[lang]}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </VizFrame>
  );
}
