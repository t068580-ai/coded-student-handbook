"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { L, Lang } from "@/content/types";
import { ActionButton, Choice, VizFrame, ease } from "./Frame";

type Place = "page" | "local" | "server";
type Test = "refresh" | "phone" | "clear";

const places: { id: Place; emoji: string; name: L; desc: L }[] = [
  { id: "page", emoji: "📄", name: { ar: "في الصفحة", en: "In the page" }, desc: { ar: "تختفي عند التحديث", en: "Gone when you refresh" } },
  { id: "local", emoji: "🍱", name: { ar: "على الجهاز (localStorage)", en: "On this device (localStorage)" }, desc: { ar: "علبة غداء لهذا المتصفح فقط", en: "A lunchbox for this browser only" } },
  { id: "server", emoji: "🧊", name: { ar: "على خادم (قاعدة بيانات)", en: "On a server (database)" }, desc: { ar: "الثلاجة: تصل إليها كل الأجهزة", en: "The fridge: every device reaches it" } },
];

const tests: { id: Test; emoji: string; name: L }[] = [
  { id: "refresh", emoji: "🔄", name: { ar: "حدّث الصفحة", en: "Refresh" } },
  { id: "phone", emoji: "📱", name: { ar: "افتحه من هاتفك", en: "Open on your phone" } },
  { id: "clear", emoji: "🧹", name: { ar: "امسح بيانات الموقع", en: "Clear site data" } },
];

const survives = (place: Place, test: Test) => (place === "server" ? true : place === "local" ? test === "refresh" : false);

const items = ["🧴", "⌚", "🎧"];

export default function DataPlaces({ lang }: { lang: Lang }) {
  const [place, setPlace] = useState<Place>("page");
  const [cart, setCart] = useState<string[]>([]);
  const [last, setLast] = useState<Test | null>(null);

  const run = (t: Test) => {
    setLast(t);
    if (!survives(place, t)) setCart([]);
  };

  return (
    <VizFrame
      lang={lang}
      title={{ ar: "أين تعيش السلة؟", en: "Where does the cart live?" }}
      hint={{ ar: "اختر مكان الحفظ، أضف منتجات، ثم جرّب الاختبارات.", en: "Pick where the cart is saved, add products, then run the tests." }}
      onReplay={() => {
        setCart([]);
        setLast(null);
      }}
      footer={lang === "ar" ? "لا تثق بالجهاز: الأسعار والخصومات وصلاحيات المشرف لا تُحفظ عند العميل أبدًا." : "Never trust the device: prices, discounts and admin rights never live on the customer’s side."}
    >
      <Choice
        label={lang === "ar" ? "مكان الحفظ" : "Where it is saved"}
        value={place}
        onChange={(v) => { setPlace(v); setCart([]); setLast(null); }}
        items={places.map((p) => ({ value: p.id, label: `${p.emoji} ${p.name[lang]}` }))}
      />
      <p className="mt-2 text-[0.85rem] text-teal-100/65">{places.find((p) => p.id === place)!.desc[lang]}</p>

      <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1fr]">
        <div className="rounded-2xl border border-white/10 bg-ink-950/60 p-4">
          <div className="flex items-center justify-between">
            <p className="font-semibold text-white">🛒 {lang === "ar" ? "السلة" : "Cart"}</p>
            <span className="font-mono text-[0.8rem] text-teal-100/60 tabular">{cart.length}</span>
          </div>
          <div className="mt-3 flex min-h-[56px] flex-wrap gap-2">
            <AnimatePresence>
              {cart.map((c, i) => (
                <motion.span
                  key={`${c}-${i}`}
                  initial={{ scale: 0.4, opacity: 0, y: -10 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.4, opacity: 0, filter: "blur(4px)" }}
                  transition={{ duration: 0.35, ease }}
                  className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-2xl"
                >
                  {c}
                </motion.span>
              ))}
            </AnimatePresence>
            {cart.length === 0 && <span className="self-center text-[0.85rem] text-teal-100/45">{lang === "ar" ? "السلة فارغة" : "The cart is empty"}</span>}
          </div>
          <div className="mt-3">
            <ActionButton onClick={() => setCart((c) => [...c, items[c.length % items.length]].slice(0, 6))}>
              ➕ {lang === "ar" ? "أضف منتجًا" : "Add a product"}
            </ActionButton>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <p className="font-semibold text-white">🧪 {lang === "ar" ? "اختبر حدود المكان" : "Test the limits"}</p>
          <div className="mt-3 grid gap-2">
            {tests.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => run(t.id)}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-start text-[0.9rem] text-teal-50 transition-colors hover:border-teal-300/40 hover:bg-teal-400/10"
              >
                <span>
                  {t.emoji} {t.name[lang]}
                </span>
                <span className={`text-[0.8rem] ${survives(place, t.id) ? "text-green-300" : "text-rose-300"}`}>
                  {last === t.id ? (survives(place, t.id) ? (lang === "ar" ? "✓ السلة باقية" : "✓ cart stays") : lang === "ar" ? "✗ السلة اختفت" : "✗ cart gone") : ""}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </VizFrame>
  );
}
