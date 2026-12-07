"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Lang } from "@/content/types";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SearchFallback, SearchLoading } from "./SearchStates";
import { ErrorBoundary } from "../ErrorBoundary";

/** The search engine + content index load only when someone opens search. */
const SearchPanel = dynamic(() => import("./SearchPanel").then((m) => m.SearchPanel), {
  ssr: false,
  loading: () => <SearchLoading />,
});

type Ctx = { open: (q?: string) => void; close: () => void };
const SearchCtx = createContext<Ctx>({ open: () => {}, close: () => {} });
export const useSearch = () => useContext(SearchCtx);

export function SearchProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const open = useCallback((q = "") => {
    setQuery(q);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);

  // Ctrl/⌘+K anywhere, "/" when not typing
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
      if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "/" && !typing) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(() => ({ open, close }), [open, close]);

  return (
    <SearchCtx.Provider value={value}>
      {children}
      <Dialog open={isOpen} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          className="top-[8vh] flex max-h-[84vh] w-full max-w-[calc(100%-1.5rem)] translate-y-0 flex-col gap-0 overflow-hidden rounded-2xl p-0 sm:top-[10vh] sm:max-w-[760px]"
        >
          <DialogTitle className="sr-only">{lang === "ar" ? "اسأل الدليل" : "Ask the handbook"}</DialogTitle>
          <DialogDescription className="sr-only">
            {lang === "ar" ? "ابحث في الدروس والأسئلة الشائعة والمصطلحات والطلبات الجاهزة." : "Search lessons, common questions, terms and ready prompts."}
          </DialogDescription>
          <ErrorBoundary fallback={(retry) => <SearchFallback lang={lang} onRetry={retry} />}>
            <SearchPanel lang={lang} initialQuery={query} variant="dialog" onClose={close} />
          </ErrorBoundary>
        </DialogContent>
      </Dialog>
    </SearchCtx.Provider>
  );
}
