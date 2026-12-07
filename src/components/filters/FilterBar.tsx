"use client";

import { Search, X } from "lucide-react";
import type { Lang } from "@/content/types";
import { ui } from "@/lib/i18n";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { WeekFilter } from "./useFilter";

/** Week tabs + text filter, shared by the glossary and prompts pages. */
export function FilterBar({
  lang,
  week,
  onWeek,
  query,
  onQuery,
  placeholder,
  count,
}: {
  lang: Lang;
  week: WeekFilter;
  onWeek: (w: WeekFilter) => void;
  query: string;
  onQuery: (q: string) => void;
  placeholder: string;
  count: number;
}) {
  return (
    <div className="sticky top-[var(--header-h)] z-30 -mx-4 border-b border-border bg-background/95 px-4 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <Tabs value={week} onValueChange={(v) => onWeek(v as WeekFilter)}>
          <TabsList className="h-10 flex-wrap">
            <TabsTrigger value="all" className="px-3">
              {ui.all[lang]}
            </TabsTrigger>
            {(["1", "2", "3", "4"] as const).map((n) => (
              <TabsTrigger key={n} value={n} className="px-3">
                {ui.week[lang]} {n}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <InputGroup className="h-10 md:max-w-sm md:flex-1">
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput value={query} onChange={(e) => onQuery(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
          {query && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="icon-xs" onClick={() => onQuery("")} aria-label={lang === "ar" ? "امسح" : "Clear"}>
                <X />
              </InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>
        <span className="text-[0.85rem] text-muted-foreground tabular md:ms-auto" aria-live="polite">
          {count}
        </span>
      </div>
    </div>
  );
}

export function EmptyFilter({ lang }: { lang: Lang }) {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center">
      <p className="font-heading text-[1.1rem] font-semibold text-foreground">{lang === "ar" ? "لا توجد نتائج" : "No results"}</p>
      <p className="mt-1 max-w-sm text-[0.92rem] text-muted-foreground">
        {lang === "ar" ? "جرّب كلمة أخرى، أو اختر «الكل»." : "Try another word, or choose “All”."}
      </p>
    </div>
  );
}
