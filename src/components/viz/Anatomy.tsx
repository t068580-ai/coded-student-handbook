"use client";

import { useReducer } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Heart, House, Image as ImageIcon, Search, ShoppingBag, User } from "lucide-react";
import type { L, Lang } from "@/content/types";
import { cn } from "@/lib/utils";
import { Confetti } from "@/components/motion/Confetti";
import { VizFrame, ease } from "./Frame";

type Id = "search" | "carousel" | "dots" | "list" | "card" | "tabs";

// Names and definitions: the lesson's "Find & choose" pieces, numbered from the top of the screen down.
const pieces: { id: Id; name: string; ar: string; def: L }[] = [
  { id: "search", name: "Search input", ar: "خانة البحث", def: { ar: "خانة تكتب فيها لتبحث عن الأشياء.", en: "A box you type in to find things." } },
  { id: "carousel", name: "Carousel", ar: "شريط متحرّك", def: { ar: "صفّ من الشرائح أو البطاقات تسحبه.", en: "A row of slides or cards you swipe through." } },
  { id: "dots", name: "Carousel dots", ar: "نقاط الشرائح", def: { ar: "توضّح الشريحة التي أنت عليها.", en: "Show which slide you’re on." } },
  { id: "list", name: "List", ar: "قائمة", def: { ar: "بطاقات كثيرة متتالية.", en: "Many cards in a row." } },
  { id: "card", name: "Card", ar: "بطاقة", def: { ar: "صندوق معلومات يُبنى مرة ويُملأ مرات عديدة.", en: "One box of information, built once and filled many times." } },
  { id: "tabs", name: "Bottom tab bar", ar: "شريط التنقل السفلي", def: { ar: "التنقّل الرئيسي أسفل التطبيق.", en: "Main navigation at the bottom of an app." } },
];
const slides = ["bg-teal-500/35", "bg-amber-400/30", "bg-sky-400/30"];
const tabIcons = [House, Search, ShoppingBag, User];
const spring = { type: "spring", stiffness: 340, damping: 28 } as const;

type State = { sel: Id | null; found: Id[]; slide: number; tab: number };
const initial: State = { sel: null, found: [], slide: 0, tab: 0 };

function reducer(s: State, a: { type: "pick"; id: Id } | { type: "reset" }): State {
  if (a.type === "reset") return initial;
  return {
    sel: a.id,
    found: s.found.includes(a.id) ? s.found : [...s.found, a.id],
    // the mock reacts: the carousel moves to its next slide, the tab bar to its next tab
    slide: a.id === "carousel" || a.id === "dots" ? (s.slide + 1) % slides.length : s.slide,
    tab: a.id === "tabs" ? (s.tab + 1) % tabIcons.length : s.tab,
  };
}

export default function Anatomy({ lang }: { lang: Lang }) {
  const [s, dispatch] = useReducer(reducer, initial);
  const piece = pieces.find((p) => p.id === s.sel);
  const all = s.found.length === pieces.length;
  const dim = (...lit: Id[]) => cn("transition-opacity duration-300", s.sel && !lit.includes(s.sel) && "opacity-35");

  /** One piece of the mock: its content, a numbered pin and a name tag. Hover shows the name; a tap picks it (ring, panel, progress). */
  const region = (id: Id, cls: string, pin: string, children: React.ReactNode) => {
    const n = pieces.findIndex((p) => p.id === id) + 1;
    const active = s.sel === id;
    const done = s.found.includes(id);
    return (
      <div
        data-region
        onClick={(e) => { e.stopPropagation(); dispatch({ type: "pick", id }); }}
        className={cn("relative cursor-pointer rounded-xl outline-1 outline-offset-4 outline-transparent transition-[outline-color] hover:[&:not(:has([data-region]:hover))]:outline-teal-300/50", cls)}
      >
        <button
          type="button"
          data-pin
          aria-pressed={active}
          aria-label={done ? pieces[n - 1].name : lang === "ar" ? `القطعة ${n}` : `Piece ${n}`}
          className={cn("absolute z-20 grid size-7 place-items-center rounded-full font-mono text-[0.8rem] font-bold text-ink-950 shadow-lg transition-[background-color,scale] duration-300 after:absolute after:-inset-2 focus-visible:rounded-full!", pin, done ? "bg-teal-300" : "bg-amber-300", active && "scale-115")}
        >
          {!done && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-amber-300/60 motion-reduce:hidden" />}
          <span className="relative">{n}</span>
        </button>
        {children}
        {active && <motion.span layoutId="anatomy-ring" transition={spring} style={{ borderRadius: 14 }} className="pointer-events-none absolute -inset-1 z-10 border-2 border-teal-300 bg-teal-300/10" />}
        {/* name tag: shown for the picked piece, and while the mouse is over this piece (not over a piece inside it) */}
        <span aria-hidden className={cn("pointer-events-none absolute start-2 z-20 rounded-md bg-teal-300 px-1.5 py-0.5 font-mono text-[0.7rem] leading-tight font-bold whitespace-nowrap text-ink-950 opacity-0 shadow-lg transition-opacity duration-200 [[data-region]:hover:not(:has([data-region]:hover))>&]:opacity-100", id === "tabs" ? "bottom-full mb-2" : "top-full mt-2", active && "opacity-100")}>
          {pieces[n - 1].name}
        </span>
      </div>
    );
  };
  const card = (cls: string, wide: string, key?: string) => (
    <div key={key} className={cn("flex items-center gap-2.5 rounded-xl bg-white/[0.07] p-2", cls)}>
      <span className="size-10 shrink-0 rounded-lg bg-white/15" />
      <span className="grid flex-1 gap-1.5">
        <span className={cn("h-2 rounded-full bg-white/30", wide)} />
        <span className="h-2 w-2/5 rounded-full bg-white/15" />
      </span>
      <Heart className="size-3.5 shrink-0 text-white/30" />
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <VizFrame
        lang={lang}
        title={{ ar: "سمِّ كل قطعة", en: "Name every piece" }}
        hint={{ ar: "اضغط على أي رقم في الشاشة لتعرف اسم القطعة.", en: "Tap any number on the screen to learn the name of the piece." }}
        onReplay={() => dispatch({ type: "reset" })}
        footer={
          all
            ? lang === "ar" ? "🎉 سمّيت كل قطعة. الآن تستطيع أن تطلبها من Claude بدقة." : "🎉 You named every piece. Now you can ask Claude for each one exactly."
            : lang === "ar" ? "بطاقة واحدة. 2,000 مطعم. تبنيها مرة وتستخدمها مرات عديدة = مكوّن (component)." : "One card. 2,000 restaurants. Build once, reuse = component."
        }
      >
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="mx-auto w-full max-w-[268px] rounded-[2rem] border border-white/15 bg-ink-950 p-3.5 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.9)]">
            <div className="mx-auto mb-3.5 h-1.5 w-14 rounded-full bg-white/15" aria-hidden />
            {region("search", "", "end-1.5 top-1/2 -translate-y-1/2",
              <div className={cn("flex items-center gap-2 rounded-full bg-white/10 px-3 py-2.5", dim("search"))}>
                <Search className="size-4 text-teal-100/70" />
                <span className="h-2 w-24 rounded-full bg-white/20" />
              </div>,
            )}
            {region("carousel", "mt-4", "end-2 top-2",
              <div className={cn("overflow-hidden rounded-xl", dim("carousel"))}>
                <motion.div className="flex" animate={{ x: `${(lang === "ar" ? 100 : -100) * s.slide}%` }} transition={spring}>
                  {slides.map((bg) => (
                    <div key={bg} className={cn("grid h-[84px] w-full shrink-0 place-items-center", bg)}>
                      <ImageIcon className="size-6 text-white/70" />
                    </div>
                  ))}
                </motion.div>
              </div>,
            )}
            {region("dots", "mx-auto mt-2.5 w-fit p-1", "-end-10 top-1/2 -translate-y-1/2",
              <div className={cn("flex items-center gap-1.5", dim("dots"))}>
                {slides.map((bg, i) => (
                  <motion.span key={bg} layout transition={spring} className={cn("h-1.5 rounded-full", i === s.slide ? "w-4 bg-teal-300" : "w-1.5 bg-white/30")} />
                ))}
              </div>,
            )}
            {region("list", "mt-6 grid gap-2", "-top-4 start-2",
              <>
                {region("card", "", "end-2 top-1/2 -translate-y-1/2", card(dim("card", "list"), "w-3/4"))}
                {card(dim("list"), "w-3/5", "b")}
                {card(dim("list"), "w-2/3", "c")}
              </>,
            )}
            {region("tabs", "mt-5", "-top-3.5 end-4",
              <div className={cn("flex items-center justify-around rounded-2xl bg-white/[0.07] py-2.5", dim("tabs"))}>
                {tabIcons.map((Icon, i) => (
                  <span key={i} className="relative grid place-items-center">
                    <Icon className={cn("size-[18px] transition-colors duration-300", i === s.tab ? "text-teal-300" : "text-white/40")} />
                    {i === s.tab && <motion.span layoutId="anatomy-tab" transition={spring} className="absolute -bottom-1.5 size-1 rounded-full bg-teal-300" />}
                  </span>
                ))}
              </div>,
            )}
          </div>

          <div className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            {all && <Confetti />}
            <p className="text-[0.88rem] font-semibold text-white tabular">
              {lang === "ar" ? `وجدت ${s.found.length} من ${pieces.length}` : `Found ${s.found.length} of ${pieces.length}`}
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div className="h-full rounded-full bg-teal-300" initial={false} animate={{ width: `${(s.found.length / pieces.length) * 100}%` }} transition={spring} />
            </div>
            <div className="mt-4 min-h-[190px]" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                {piece ? (
                  <motion.div key={piece.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25, ease }}>
                    <p className="flex items-center gap-2.5">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-teal-300 font-mono text-[0.8rem] font-bold text-ink-950">{pieces.indexOf(piece) + 1}</span>
                      <span dir="ltr" className="font-display text-[1.35rem] font-semibold text-white">{piece.name}</span>
                    </p>
                    {lang === "ar" && <p className="mt-1 font-semibold text-teal-200">{piece.ar}</p>}
                    <p className="mt-2 text-[0.95rem] text-teal-50">{piece.def[lang]}</p>
                    {piece.id === "card" && (
                      <p className="mt-3 rounded-xl bg-teal-400/10 px-3 py-2 text-[0.88rem] text-teal-50">
                        💬 {lang === "ar" ? "في طلبك: «أضف بطاقة» بدل «اجعله جميلًا»." : "In your prompt: “add a card” instead of “make it nice”."}
                      </p>
                    )}
                  </motion.div>
                ) : (
                  <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid min-h-[190px] place-items-center rounded-xl border border-dashed border-white/15 px-4 text-center text-[0.92rem] text-teal-100/60">
                    {lang === "ar" ? "👆 في هذه الشاشة 6 قطع. اضغط على رقم لتعرف اسم قطعته." : "👆 This screen has 6 pieces. Tap a number to learn what its piece is called."}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </VizFrame>
    </MotionConfig>
  );
}
