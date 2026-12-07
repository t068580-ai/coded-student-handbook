"use client";

import dynamic from "next/dynamic";
import type { Lang } from "@/content/types";
import { useLocationSearch } from "@/lib/useLocationSearch";
import { ErrorBoundary } from "../ErrorBoundary";
import { SearchFallback, SearchLoading } from "./SearchStates";

const SearchPanel = dynamic(() => import("./SearchPanel").then((m) => m.SearchPanel), { ssr: false, loading: () => <SearchLoading /> });

/** The Ask page: same engine as the dialog, inline, with the query read from ?q= so answers can be shared. */
export function AskPage({ lang }: { lang: Lang }) {
  const search = useLocationSearch();
  if (search === null) return <SearchLoading />;
  const q = new URLSearchParams(search).get("q") ?? "";
  return (
    <ErrorBoundary fallback={(retry) => <SearchFallback lang={lang} onRetry={retry} />}>
      <SearchPanel lang={lang} variant="page" initialQuery={q} />
    </ErrorBoundary>
  );
}
