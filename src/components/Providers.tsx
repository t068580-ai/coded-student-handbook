"use client";

import { Direction } from "radix-ui";
import type { Lang } from "@/content/types";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SearchProvider } from "@/components/search/SearchProvider";
import { PointerFx } from "@/components/motion/PointerFx";

/** App-wide client providers: text direction for Radix/shadcn, tooltips, the global search, and cursor effects. */
export function Providers({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <Direction.Provider dir={lang === "ar" ? "rtl" : "ltr"}>
      <TooltipProvider delayDuration={250}>
        <SearchProvider lang={lang}>{children}</SearchProvider>
        <PointerFx />
      </TooltipProvider>
    </Direction.Provider>
  );
}
