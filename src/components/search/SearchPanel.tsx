"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, BookOpenText, CornerDownLeft, FileText, Search, Sparkles, X } from "lucide-react";
import type { Lang } from "@/content/types";
import { ui } from "@/lib/i18n";
import { highlight, popularQuestions, search, type Hit } from "@/lib/search";
import { cn } from "@/lib/utils";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";
import { Rich } from "../Rich";
import { CopyButton } from "../CopyButton";
import { WeekBadge } from "../WeekBadge";

function Marked({ text, matched }: { text: string; matched: string[] }) {
  return (
    <>
      {highlight(text.replace(/\*\*|`/g, ""), matched).map((s, i) =>
        s.hit ? (
          <mark key={i} className="rounded-[3px] bg-teal-400/25 px-0.5 text-inherit">
            {s.t}
          </mark>
        ) : (
          <span key={i}>{s.t}</span>
        ),
      )}
    </>
  );
}

export function SearchPanel({
  lang,
  initialQuery = "",
  variant,
  onClose,
}: {
  lang: Lang;
  initialQuery?: string;
  variant: "dialog" | "page";
  onClose?: () => void;
}) {
  const [q, setQ] = useState(initialQuery);
  const dq = useDeferredValue(q);
  const inputRef = useRef<HTMLInputElement>(null);
  const bestRef = useRef<HTMLAnchorElement>(null);
  const result = useMemo(() => search(dq), [dq]);
  const popular = useMemo(() => popularQuestions(), []);
  const stale = q !== dq;

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // keep the Ask page URL shareable (?q=…)
  useEffect(() => {
    if (variant !== "page") return;
    const url = new URL(window.location.href);
    if (dq.trim()) url.searchParams.set("q", dq.trim());
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  }, [dq, variant]);

  const href = (h: Hit) => `/${lang}${h.doc.href}`;
  const best = result.best;
  const hasQuery = dq.trim().length > 0;
  const nothing = hasQuery && result.total === 0;
  const sections = result.sections.filter((h) => h.doc.id !== best?.doc.id).slice(0, 5);
  const faqsRest = result.faqs.filter((h) => h.doc.id !== best?.doc.id).slice(0, 4);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          bestRef.current?.click();
        }}
        className={cn(variant === "dialog" ? "border-b border-border p-2" : "")}
      >
        <InputGroup className={cn("h-14 rounded-xl bg-card", variant === "dialog" && "border-0 shadow-none")}>
          <InputGroupAddon>
            <Search className="size-5 text-primary" />
          </InputGroupAddon>
          <InputGroupInput
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={ui.searchPlaceholder[lang]}
            className="text-[1.05rem]"
            aria-label={ui.ask[lang]}
            autoComplete="off"
            enterKeyHint="search"
          />
          <InputGroupAddon align="inline-end">
            {q && (
              <InputGroupButton size="icon-sm" onClick={() => setQ("")} aria-label={lang === "ar" ? "امسح" : "Clear"}>
                <X />
              </InputGroupButton>
            )}
            {variant === "dialog" && (
              <InputGroupButton size="sm" variant="outline" onClick={onClose} className="font-mono text-[0.7rem]" aria-label={ui.close[lang]}>
                Esc
              </InputGroupButton>
            )}
          </InputGroupAddon>
        </InputGroup>
      </form>

      <div className={cn("min-h-0 flex-1 overflow-y-auto", variant === "page" ? "pt-6" : "p-4", stale && "opacity-70 transition-opacity")} aria-live="polite" aria-busy={stale}>
        {!hasQuery || nothing ? (
          <div>
            {nothing && <p className="mb-5 rounded-xl bg-amber-soft px-4 py-3 text-[0.95rem] text-foreground">{ui.noResults[lang]}</p>}
            <h3 className="mb-3 text-[0.85rem] font-semibold text-muted-foreground">{ui.popular[lang]}</h3>
            <div className="flex flex-wrap gap-2">
              {popular.map((f) => (
                <Button
                  key={f.id}
                  variant="outline"
                  onClick={() => {
                    setQ(f.q[lang]);
                    inputRef.current?.focus();
                  }}
                  className="h-auto max-w-full shrink rounded-full px-3.5 py-2 text-start text-[0.9rem] font-normal whitespace-normal hover:border-primary/60 hover:bg-accent"
                >
                  {f.q[lang]}
                </Button>
              ))}
            </div>
          </div>
        ) : (
          <motion.div key={dq} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }} className="space-y-6">
            {best && (
              <Card className="gap-0 rounded-2xl border border-primary/30 bg-linear-to-b from-teal-500/[0.07] to-card p-5 shadow-none ring-0" aria-label={ui.bestAnswer[lang]}>
                <div className="mb-2 flex flex-wrap items-center gap-2 text-[0.8rem] text-accent-foreground">
                  <Sparkles className="size-4" />
                  <span className="font-semibold">{ui.bestAnswer[lang]}</span>
                  <WeekBadge n={best.doc.week} lang={lang} />
                </div>
                <h3 className="font-heading text-[1.2rem] font-semibold leading-snug text-foreground">
                  {best.doc.emoji && best.doc.kind !== "faq" ? <span className="me-2">{best.doc.emoji}</span> : null}
                  {best.doc.title[lang]}
                </h3>
                <p className="mt-2 text-[1rem] text-foreground/90">
                  <Rich text={best.doc.snippet[lang]} />
                </p>
                {best.doc.prompt && best.doc.kind !== "prompt" && (
                  <div className="dark mt-4 rounded-xl border border-border bg-ink-900 p-3" dir="ltr">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="font-mono text-[0.72rem] uppercase tracking-wider text-primary">Prompt</span>
                      <CopyButton text={best.doc.prompt} lang={lang} />
                    </div>
                    <p className="font-mono text-[0.85rem] leading-relaxed text-teal-50">{best.doc.prompt}</p>
                  </div>
                )}
                {best.doc.kind === "prompt" && best.doc.prompt && (
                  <div className="mt-3">
                    <CopyButton text={best.doc.prompt} lang={lang} />
                  </div>
                )}
                <div className="mt-4">
                  <Button asChild className="h-auto min-h-9 rounded-lg px-3.5 py-2 whitespace-normal">
                    <Link ref={bestRef} href={href(best)} onClick={onClose}>
                      {ui.readLesson[lang]}
                      {best.doc.context ? <span className="opacity-75">· {best.doc.context[lang]}</span> : null}
                      <ArrowRight data-icon="inline-end" className="rtl:rotate-180" />
                    </Link>
                  </Button>
                </div>
              </Card>
            )}

            {faqsRest.length > 0 && (
              <section>
                <h3 className="mb-2 text-[0.85rem] font-semibold text-muted-foreground">{ui.faq[lang]}</h3>
                <Accordion type="single" collapsible className="overflow-hidden rounded-xl border border-border bg-card">
                  {faqsRest.map((h) => (
                    <AccordionItem key={h.doc.id} value={h.doc.id}>
                      <AccordionTrigger className="gap-3 px-4 py-3 text-start text-[0.95rem] hover:no-underline">
                        <span className="flex flex-1 items-start justify-between gap-3">
                          <span className="font-medium text-foreground">
                            <Marked text={h.doc.title[lang]} matched={h.matched} />
                          </span>
                          <WeekBadge n={h.doc.week} lang={lang} />
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="px-4 pb-4 text-[0.95rem] text-foreground/85">
                        <p>
                          <Rich text={h.doc.snippet[lang]} />
                        </p>
                        <Button asChild variant="link" className="mt-1 h-auto px-0">
                          <Link href={href(h)} onClick={onClose}>
                            {ui.readLesson[lang]} <ArrowRight data-icon="inline-end" className="rtl:rotate-180" />
                          </Link>
                        </Button>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>
            )}

            {sections.length > 0 && (
              <section>
                <h3 className="mb-2 text-[0.85rem] font-semibold text-muted-foreground">{ui.relatedLessons[lang]}</h3>
                <ul className="grid gap-2">
                  {sections.map((h) => (
                    <li key={h.doc.id}>
                      <Link
                        href={href(h)}
                        onClick={onClose}
                        className="group flex items-start gap-3 rounded-xl border border-border bg-card px-4 py-3 transition-colors hover:border-primary/50 hover:bg-accent/50"
                      >
                        {h.doc.kind === "lesson" ? <span className="mt-0.5 text-lg leading-none">{h.doc.emoji}</span> : <FileText className="mt-1 size-4 shrink-0 text-primary" />}
                        <span className="min-w-0 flex-1">
                          <span className="block font-medium text-foreground">
                            <Marked text={h.doc.title[lang]} matched={h.matched} />
                          </span>
                          {h.doc.context && h.doc.kind === "section" && <span className="block text-[0.8rem] text-faint">{h.doc.context[lang]}</span>}
                          <span className="mt-0.5 line-clamp-2 block text-[0.88rem] text-muted-foreground">{h.doc.snippet[lang].replace(/\*\*|`/g, "")}</span>
                        </span>
                        <WeekBadge n={h.doc.week} lang={lang} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div className="grid gap-6 md:grid-cols-2">
              {result.terms.length > 0 && (
                <section>
                  <h3 className="mb-2 text-[0.85rem] font-semibold text-muted-foreground">{ui.relatedTerms[lang]}</h3>
                  <ul className="space-y-2">
                    {result.terms.slice(0, 4).map((h) => (
                      <li key={h.doc.id} className="rounded-xl border border-border bg-card px-4 py-3">
                        <Link href={href(h)} onClick={onClose} className="flex flex-wrap items-center gap-x-2 font-medium text-foreground hover:text-primary">
                          <BookOpenText className="size-4 text-primary" />
                          <span dir="auto">{h.doc.term?.term}</span>
                          <span className="text-faint">·</span>
                          <span className="text-muted-foreground">{h.doc.term?.ar}</span>
                        </Link>
                        <p className="mt-1 text-[0.88rem] text-muted-foreground">
                          <Rich text={h.doc.snippet[lang]} />
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {result.prompts.length > 0 && (
                <section>
                  <h3 className="mb-2 text-[0.85rem] font-semibold text-muted-foreground">{ui.relatedPrompts[lang]}</h3>
                  <ul className="space-y-2">
                    {result.prompts.slice(0, 3).map((h) => (
                      <li key={h.doc.id} className="rounded-xl border border-border bg-card px-4 py-3">
                        <div className="flex items-start justify-between gap-2">
                          <Link href={href(h)} onClick={onClose} className="font-medium text-foreground hover:text-primary">
                            {h.doc.title[lang]}
                          </Link>
                          {h.doc.prompt && <CopyButton text={h.doc.prompt} lang={lang} />}
                        </div>
                        <p className="mt-1 line-clamp-3 font-mono text-[0.78rem] leading-relaxed text-muted-foreground" dir="ltr">
                          {h.doc.prompt}
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </motion.div>
        )}
      </div>

      {variant === "dialog" && (
        <div className="flex items-center justify-between gap-3 border-t border-border bg-muted/60 px-4 py-2.5 text-[0.78rem] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Kbd>
              <CornerDownLeft />
            </Kbd>
            {lang === "ar" ? "افتح أفضل إجابة" : "open the best answer"}
          </span>
          <Link href={`/${lang}/ask${q ? `?q=${encodeURIComponent(q)}` : ""}`} onClick={onClose} className="font-medium text-primary hover:underline">
            {lang === "ar" ? "افتح صفحة الأسئلة" : "Open the Ask page"}
          </Link>
        </div>
      )}
    </div>
  );
}
