import { CircleAlert, CircleCheck, Info, Lightbulb, Siren } from "lucide-react";
import type { Block, Lang, Tone } from "@/content/types";
import { headingId } from "@/content";
import { Rich } from "../Rich";
import { CodeView, PromptCard } from "./Code";
import { Flow } from "./Flow";
import { Checklist, Quiz } from "./Interactive";
import { VizBlock } from "../viz/VizBlock";
import { Reveal } from "../motion/Reveal";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const toneStyle: Record<Tone, { box: string; icon: React.ReactNode }> = {
  tip: { box: "border-teal-500/25 bg-teal-500/[0.06]", icon: <Lightbulb className="h-5 w-5 text-teal-700" /> },
  warn: { box: "border-amber/30 bg-amber-soft", icon: <CircleAlert className="h-5 w-5 text-amber" /> },
  danger: { box: "border-rose/30 bg-rose-soft", icon: <Siren className="h-5 w-5 text-rose" /> },
  success: { box: "border-green/30 bg-green-soft", icon: <CircleCheck className="h-5 w-5 text-green" /> },
  info: { box: "border-sky/25 bg-sky-soft", icon: <Info className="h-5 w-5 text-sky" /> },
};

const sideTone = {
  bad: { box: "border-rose/30 bg-rose-soft/60", label: "text-rose", dot: "bg-rose" },
  good: { box: "border-green/30 bg-green-soft/70", label: "text-green", dot: "bg-green" },
  neutral: { box: "border-border bg-card", label: "text-teal-800", dot: "bg-teal-600" },
};

function BlockView({ b, i, lang }: { b: Block; i: number; lang: Lang }) {
  switch (b.kind) {
    case "lead":
      return (
        <p className="prose-measure text-[1.15rem] leading-[1.85] text-foreground sm:text-[1.22rem]">
          <Rich text={b.text[lang]} />
        </p>
      );
    case "text":
      return (
        <p className="prose-measure text-[1.02rem] text-foreground/90">
          <Rich text={b.text[lang]} />
        </p>
      );
    case "heading":
      return (
        <h2 id={headingId(b.text, i)} className="display scroll-mt-28 pt-6 text-[1.45rem] text-foreground sm:text-[1.65rem]">
          <Rich text={b.text[lang]} />
        </h2>
      );
    case "analogy":
      return (
        <aside className="relative overflow-hidden rounded-2xl border border-teal-500/25 bg-linear-to-br from-teal-500/[0.09] via-card to-card p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-card text-[1.9rem] shadow-[0_8px_20px_-10px_rgba(9,122,112,0.55)]">
              <span className="animate-bob">{b.emoji}</span>
            </span>
            <div className="min-w-0">
              <p className="font-display text-[1.12rem] font-semibold text-teal-800">
                <Rich text={b.title[lang]} />
              </p>
              <p className="mt-1.5 text-[1rem] text-foreground/90">
                <Rich text={b.text[lang]} />
              </p>
            </div>
          </div>
        </aside>
      );
    case "steps":
      return (
        <div>
          {b.title && <h3 className="mb-3 font-display text-[1.08rem] font-semibold text-foreground">{b.title[lang]}</h3>}
          <Reveal as="ol" stagger className="relative grid gap-3">
            {b.items.map((s, si) => (
              <li key={si} className="group/step relative flex gap-4">
                <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink-900 font-display text-[0.9rem] font-semibold text-teal-300 tabular transition-[scale,box-shadow] duration-300 group-hover/step:scale-110 group-hover/step:shadow-[0_0_0_4px_rgba(47,220,200,0.25)]">
                  {si + 1}
                </span>
                {si < b.items.length - 1 && <span className="absolute top-8 bottom-[-12px] start-4 w-px bg-line-2" aria-hidden />}
                <div className="min-w-0 flex-1 pb-1">
                  <p className="pt-1 font-semibold leading-snug text-foreground">
                    <Rich text={s.title[lang]} />
                  </p>
                  {s.text && (
                    <p className="mt-1 text-[0.97rem] text-foreground/80">
                      <Rich text={s.text[lang]} />
                    </p>
                  )}
                  {s.prompt && (
                    <div className="mt-3">
                      <PromptCard text={s.prompt} uiLang={lang} />
                    </div>
                  )}
                  {s.code && (
                    <div className="mt-3">
                      <CodeView text={s.code} lang="bash" uiLang={lang} title={lang === "ar" ? "أمر" : "Command"} />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      );
    case "prompt":
      return <PromptCard text={b.text} title={b.title[lang]} note={b.note?.[lang]} uiLang={lang} />;
    case "code":
      return <CodeView text={b.text} lang={b.lang} uiLang={lang} title={b.title?.[lang]} />;
    case "flow":
      return <Flow nodes={b.nodes} title={b.title} caption={b.caption} lang={lang} />;
    case "cards":
      return (
        <div>
          {b.title && <h3 className="mb-3 font-display text-[1.08rem] font-semibold text-foreground">{b.title[lang]}</h3>}
          <Reveal as="ul" stagger className={`grid gap-3 ${b.items.length === 4 ? "sm:grid-cols-2" : b.items.length >= 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"}`}>
            {b.items.map((c, ci) => (
              <li key={ci}>
                <Card
                  data-spot
                  className="group/card relative h-full gap-0 overflow-hidden rounded-2xl py-0 shadow-none ring-border transition-[box-shadow,translate] duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_-18px_rgba(2,13,21,0.35)]"
                >
                  <CardContent className="p-4">
                    <span className="inline-block text-[1.5rem] leading-none transition-transform duration-300 ease-out group-hover/card:scale-125 group-hover/card:-rotate-6">{c.emoji}</span>
                    <p className="mt-2 font-semibold text-foreground">
                      <Rich text={c.title[lang]} />
                    </p>
                    <p className="mt-1 text-[0.93rem] text-muted-foreground">
                      <Rich text={c.text[lang]} />
                    </p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </Reveal>
        </div>
      );
    case "table":
      return (
        <figure>
          {b.title && <figcaption className="mb-3 font-display text-[1.08rem] font-semibold text-foreground">{b.title[lang]}</figcaption>}
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <Table className="min-w-[520px] text-[0.94rem]">
              <TableHeader>
                <TableRow className="border-0 bg-ink-900 hover:bg-ink-900">
                  {b.columns.map((c, ci) => (
                    <TableHead key={ci} className="h-auto px-4 py-3 text-start text-[0.82rem] font-semibold text-teal-100">
                      <Rich text={c[lang]} />
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {b.rows.map((r, ri) => (
                  <TableRow key={ri} className="even:bg-muted/40">
                    {r.map((cell, ci) => (
                      <TableCell key={ci} className={`px-4 py-3 align-top whitespace-normal ${ci === 0 ? "font-medium text-foreground" : "text-foreground/85"}`}>
                        <Rich text={cell[lang]} />
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </figure>
      );
    case "compare":
      return (
        <figure>
          {b.title && <figcaption className="mb-3 font-display text-[1.08rem] font-semibold text-foreground">{b.title[lang]}</figcaption>}
          <div className="grid gap-3 sm:grid-cols-2">
            {[b.left, b.right].map((side, si) => {
              const st = sideTone[side.tone ?? "neutral"];
              return (
                <div key={si} className={`rounded-2xl border p-4 sm:p-5 ${st.box}`}>
                  <p className={`flex items-center gap-2 font-display font-semibold ${st.label}`}>
                    {side.emoji && <span className="text-[1.25rem]">{side.emoji}</span>}
                    <Rich text={side.label[lang]} />
                  </p>
                  <ul className="mt-3 grid gap-2">
                    {side.points.map((p, pi) => (
                      <li key={pi} className="flex gap-2.5 text-[0.96rem] text-foreground/90">
                        <span className={`mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full ${st.dot}`} />
                        <span>
                          <Rich text={p[lang]} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </figure>
      );
    case "callout": {
      const st = toneStyle[b.tone];
      return (
        <div className={`flex gap-3 rounded-2xl border px-4 py-3.5 ${st.box}`}>
          <span className="mt-0.5 shrink-0">{b.emoji ? <span className="text-[1.2rem] leading-none">{b.emoji}</span> : st.icon}</span>
          <p className="text-[0.98rem] text-foreground">
            <Rich text={b.text[lang]} />
          </p>
        </div>
      );
    }
    case "checklist":
      return (
        <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
          {b.title && <p className="mb-2 font-display font-semibold text-foreground">{b.title[lang]}</p>}
          <Checklist items={b.items} lang={lang} />
        </div>
      );
    case "terms":
      return (
        <div>
          {b.title && <h3 className="mb-3 font-display text-[1.08rem] font-semibold text-foreground">{b.title[lang]}</h3>}
          <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-border bg-card">
            {b.items.map((t, ti) => (
              <div key={ti} className="grid gap-1 px-4 py-3 sm:grid-cols-[minmax(120px,180px)_1fr] sm:gap-4">
                <dt className="font-semibold text-teal-800" dir="auto">
                  {t.term}
                </dt>
                <dd className="text-[0.96rem] text-foreground/90">
                  <Rich text={t.text[lang]} />
                  {t.example && (
                    <span className="mt-1 block text-[0.88rem] text-muted-foreground">
                      <Rich text={t.example[lang]} />
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      );
    case "quiz":
      return <Quiz question={b.question} options={b.options} answer={b.answer} explain={b.explain} lang={lang} />;
    case "viz":
      return <VizBlock id={b.id} lang={lang} />;
  }
}

/** These reveal their own items one by one, so they don't also fade in as a whole. */
const SELF_REVEALING: ReadonlySet<Block["kind"]> = new Set(["steps", "cards"]);

export function Blocks({ blocks, lang }: { blocks: Block[]; lang: Lang }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      {blocks.map((b, i) =>
        SELF_REVEALING.has(b.kind) ? (
          <BlockView key={i} b={b} i={i} lang={lang} />
        ) : (
          <Reveal key={i}>
            <BlockView b={b} i={i} lang={lang} />
          </Reveal>
        ),
      )}
    </div>
  );
}
