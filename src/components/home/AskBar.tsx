"use client";

import { Search } from "lucide-react";
import type { Lang } from "@/content/types";
import { ui } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { useSearch } from "../search/SearchProvider";
import { Typewriter } from "../motion/Typewriter";

/** Big hero search field: opens the global "Ask the handbook" dialog, optionally pre-filled. */
export function AskBar({ lang, chips }: { lang: Lang; chips: string[] }) {
  const { open } = useSearch();
  return (
    <div className="w-full max-w-xl">
      <button
        type="button"
        onClick={() => open()}
        aria-label={ui.searchPlaceholder[lang]}
        className="group flex h-14 w-full items-center gap-3 rounded-2xl border border-teal-300/30 bg-ink-950/60 ps-4 pe-3 text-start text-[1rem] text-muted-foreground shadow-[0_20px_50px_-20px_rgba(20,193,174,0.45)] backdrop-blur-sm transition-colors hover:border-teal-300/60 hover:text-foreground"
      >
        <Search className="size-5 shrink-0 text-primary transition-transform duration-300 group-hover:scale-110" />
        <span className="flex-1 truncate" aria-hidden>
          <Typewriter phrases={chips} fallback={ui.searchPlaceholder[lang]} />
        </span>
        <Kbd className="hidden sm:inline-flex" dir="ltr">
          Ctrl K
        </Kbd>
      </button>
      <div className="mt-3 flex flex-wrap gap-2">
        {chips.map((c) => (
          <Button
            key={c}
            variant="outline"
            size="sm"
            onClick={() => open(c)}
            className="h-auto max-w-full shrink rounded-full border-border bg-white/[0.04] px-3 py-1.5 text-start text-[0.82rem] font-normal whitespace-normal text-muted-foreground hover:text-foreground"
          >
            {c}
          </Button>
        ))}
      </div>
    </div>
  );
}
