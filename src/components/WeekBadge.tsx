import type { Lang } from "@/content/types";
import { ui } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

/** One colour per week, used everywhere a result or term is tagged with its week. */
export const weekTone: Record<number, string> = {
  1: "bg-sky-soft text-sky",
  2: "bg-accent text-accent-foreground",
  3: "bg-amber-soft text-amber",
  4: "bg-rose-soft text-rose",
};

export function WeekBadge({ n, lang, className }: { n: number; lang: Lang; className?: string }) {
  return (
    <Badge variant="secondary" className={cn("shrink-0 rounded-md font-semibold", weekTone[n], className)}>
      {ui.week[lang]} {n}
    </Badge>
  );
}
