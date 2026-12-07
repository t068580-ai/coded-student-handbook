"use client";

import Link from "next/link";
import type { PromptEntry } from "@/content";
import type { Lang } from "@/content/types";
import { PromptCard } from "../blocks/Code";
import { WeekBadge } from "../WeekBadge";
import { EmptyFilter, FilterBar } from "./FilterBar";
import { useFilter } from "./useFilter";

export function PromptList({ prompts, lang }: { prompts: PromptEntry[]; lang: Lang }) {
  const f = useFilter(
    prompts,
    (p) => p.week,
    (p) => `${p.text} ${p.title.ar} ${p.title.en} ${p.lessonTitle.ar} ${p.lessonTitle.en}`,
  );
  return (
    <div>
      <FilterBar lang={lang} week={f.week} onWeek={f.setWeek} query={f.query} onQuery={f.setQuery} placeholder={lang === "ar" ? "ابحث في الطلبات…" : "Search prompts…"} count={f.filtered.length} />
      <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[repeat(2,minmax(0,1fr))]">
        {f.filtered.length === 0 && (
          <div className="lg:col-span-2">
            <EmptyFilter lang={lang} />
          </div>
        )}
        {f.filtered.map((p) => (
          <div key={p.id} className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2 text-[0.85rem]">
              <WeekBadge n={p.week} lang={lang} />
              <Link href={`/${lang}/week/${p.week}/${p.lessonSlug}`} className="text-muted-foreground hover:text-primary hover:underline">
                {p.lessonTitle[lang]}
              </Link>
            </div>
            <PromptCard text={p.text} title={p.title[lang]} note={p.note?.[lang]} uiLang={lang} />
          </div>
        ))}
      </div>
    </div>
  );
}
