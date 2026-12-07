"use client";

import { useEffect, useMemo, useState } from "react";
import { normalize } from "@/lib/text";
import { useLocationSearch } from "@/lib/useLocationSearch";

export type WeekFilter = "all" | "1" | "2" | "3" | "4";

const parseWeek = (search: string | null): WeekFilter => {
  const w = search ? new URLSearchParams(search).get("week") : null;
  return w && ["1", "2", "3", "4"].includes(w) ? (w as WeekFilter) : "all";
};
const parseQuery = (search: string | null) => (search ? (new URLSearchParams(search).get("q") ?? "") : "");

/**
 * Shared filter state for the reference pages (glossary, prompts): a week tab + a text query.
 * Starts from the URL (?week=&q=) and keeps the URL in sync, so a filtered view can be shared.
 */
export function useFilter<T>(items: T[], getWeek: (t: T) => number, getText: (t: T) => string) {
  const search = useLocationSearch();
  // null = the user hasn't touched it yet → follow the URL
  const [weekState, setWeek] = useState<WeekFilter | null>(null);
  const [queryState, setQuery] = useState<string | null>(null);
  const week = weekState ?? parseWeek(search);
  const query = queryState ?? parseQuery(search);

  // write-only sync to the URL (no state is set here)
  useEffect(() => {
    if (weekState === null && queryState === null) return;
    const url = new URL(window.location.href);
    if (week === "all") url.searchParams.delete("week");
    else url.searchParams.set("week", week);
    if (query.trim()) url.searchParams.set("q", query.trim());
    else url.searchParams.delete("q");
    window.history.replaceState(window.history.state, "", url);
  }, [week, query, weekState, queryState]);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return items.filter((it) => (week === "all" || String(getWeek(it)) === week) && (!q || normalize(getText(it)).includes(q)));
    // getWeek/getText are inline selectors defined once per page
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, week, query]);

  return { week, setWeek, query, setQuery, filtered };
}
