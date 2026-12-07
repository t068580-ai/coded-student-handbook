"use client";

import { RotateCcw, SearchX } from "lucide-react";
import type { Lang } from "@/content/types";
import { Button } from "@/components/ui/button";

/** Loading state while the search index downloads. */
export function SearchLoading() {
  return (
    <div className="space-y-3 p-4" aria-busy="true" aria-live="polite">
      <div className="h-12 animate-pulse rounded-xl bg-muted" />
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-9 animate-pulse rounded-full bg-muted" style={{ width: `${110 + ((i * 37) % 90)}px` }} />
        ))}
      </div>
    </div>
  );
}

/** Error state with a retry. */
export function SearchFallback({ lang, onRetry }: { lang: Lang; onRetry: () => void }) {
  return (
    <div className="grid place-items-center gap-3 px-6 py-12 text-center" role="alert">
      <SearchX className="size-8 text-destructive" />
      <p className="font-heading font-semibold text-foreground">{lang === "ar" ? "تعذّر تشغيل البحث" : "Search couldn’t start"}</p>
      <p className="max-w-sm text-[0.92rem] text-muted-foreground">
        {lang === "ar" ? "حدث خطأ أثناء تحميل الفهرس. جرّب مرة أخرى، أو تصفّح الأسابيع من القائمة." : "Something went wrong loading the index. Try again, or browse the weeks from the menu."}
      </p>
      <Button variant="outline" onClick={onRetry}>
        <RotateCcw data-icon="inline-start" />
        {lang === "ar" ? "حاول مرة أخرى" : "Try again"}
      </Button>
    </div>
  );
}
