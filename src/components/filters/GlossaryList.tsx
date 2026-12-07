"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Lang, Term } from "@/content/types";
import { termAnchor } from "@/lib/text";
import { Rich } from "../Rich";
import { WeekBadge } from "../WeekBadge";
import { EmptyFilter, FilterBar } from "./FilterBar";
import { useFilter } from "./useFilter";

export function GlossaryList({ terms, lang }: { terms: Term[]; lang: Lang }) {
  const f = useFilter(
    terms,
    (t) => t.week,
    (t) => `${t.term} ${t.ar} ${t.def.ar} ${t.def.en} ${t.group.ar} ${t.group.en}`,
  );

  // group by week + glossary heading, keeping handbook order
  const groups: { key: string; week: number; title: string; items: Term[] }[] = [];
  for (const t of f.filtered) {
    const key = `${t.week}:${t.group.en}`;
    let g = groups.find((x) => x.key === key);
    if (!g) {
      g = { key, week: t.week, title: t.group[lang], items: [] };
      groups.push(g);
    }
    g.items.push(t);
  }

  return (
    <div>
      <FilterBar lang={lang} week={f.week} onWeek={f.setWeek} query={f.query} onQuery={f.setQuery} placeholder={lang === "ar" ? "ابحث في المصطلحات…" : "Search terms…"} count={f.filtered.length} />
      <div className="mt-8 space-y-10">
        {groups.length === 0 && <EmptyFilter lang={lang} />}
        {groups.map((g) => (
          <section key={g.key} aria-label={g.title}>
            <h2 className="flex items-center gap-3 font-heading text-[1.2rem] font-semibold text-foreground">
              {g.title}
              <WeekBadge n={g.week} lang={lang} />
            </h2>
            <dl className="mt-4 grid gap-3 md:grid-cols-2">
              {g.items.map((t) => (
                <div key={t.term} id={termAnchor(t)} className="scroll-mt-40 rounded-2xl border border-border bg-card p-4 target:ring-2 target:ring-primary">
                  <dt className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-heading text-[1.05rem] font-semibold text-foreground" dir="auto">
                      {t.term}
                    </span>
                    <span className="text-[0.92rem] text-primary">{t.ar}</span>
                  </dt>
                  <dd className="mt-1.5 text-[0.95rem] text-foreground/85">
                    <Rich text={t.def[lang]} />
                    {t.lesson && (
                      <Link href={`/${lang}/week/${t.week}/${t.lesson}`} className="mt-2 flex w-fit items-center gap-1 text-[0.85rem] font-medium text-primary hover:underline">
                        {lang === "ar" ? "اقرأ الشرح" : "Read the lesson"}
                        <ArrowRight className="size-3.5 rtl:rotate-180" />
                      </Link>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}
