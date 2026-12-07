"use client";

import { RotateCcw, Sparkle } from "lucide-react";
import type { L, Lang } from "@/content/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

/** Shared shell for every interactive diagram: dark stage, title, hint, optional replay. */
export function VizFrame({
  lang,
  title,
  hint,
  onReplay,
  children,
  footer,
}: {
  lang: Lang;
  title: L;
  hint?: L;
  onReplay?: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <figure className="dark dark-surface cover-bg relative overflow-hidden rounded-3xl border border-border text-foreground shadow-[0_30px_60px_-30px_rgba(2,13,21,0.85)]">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <figcaption className="relative flex flex-wrap items-start justify-between gap-3 px-5 pt-5 sm:px-6">
        <div className="min-w-0">
          <p className="flex items-center gap-2 font-heading text-[1.08rem] font-semibold text-white">
            <Sparkle className="size-4 text-primary" />
            {title[lang]}
          </p>
          {hint && <p className="mt-1 text-[0.88rem] text-muted-foreground">{hint[lang]}</p>}
        </div>
        {onReplay && (
          <Button variant="outline" size="sm" onClick={onReplay}>
            <RotateCcw data-icon="inline-start" />
            {lang === "ar" ? "أعد التشغيل" : "Replay"}
          </Button>
        )}
      </figcaption>
      <div className="relative px-4 pt-4 pb-5 sm:px-6 sm:pb-6">{children}</div>
      {footer && <div className="relative border-t border-border px-5 py-3 text-[0.88rem] text-muted-foreground sm:px-6">{footer}</div>}
    </figure>
  );
}

export type ChoiceTone = "teal" | "amber" | "rose";
const toneOn: Record<ChoiceTone, string> = {
  teal: "data-[state=on]:border-teal-300 data-[state=on]:bg-teal-400/20",
  amber: "data-[state=on]:border-amber-300/70 data-[state=on]:bg-amber-400/20",
  rose: "data-[state=on]:border-rose-300/70 data-[state=on]:bg-rose-500/20",
};

/** Single-choice selector (keyboard friendly, roving focus) built on shadcn ToggleGroup. */
export function Choice<T extends string>({
  value,
  onChange,
  items,
  label,
  className,
  ltr,
}: {
  value: T;
  onChange: (v: T) => void;
  items: { value: T; label: React.ReactNode; tone?: ChoiceTone }[];
  label: string;
  className?: string;
  ltr?: boolean;
}) {
  return (
    <ToggleGroup
      type="single"
      value={value}
      onValueChange={(v) => v && onChange(v as T)}
      aria-label={label}
      spacing={2}
      dir={ltr ? "ltr" : undefined}
      className={cn("flex-wrap", className)}
    >
      {items.map((it) => (
        <ToggleGroupItem
          key={it.value}
          value={it.value}
          variant="outline"
          className={cn(
            "h-auto rounded-full border-border bg-white/[0.03] px-3.5 py-1.5 text-[0.86rem] text-muted-foreground hover:text-white data-[state=on]:text-white",
            toneOn[it.tone ?? "teal"],
          )}
        >
          {it.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

export function ActionButton({ onClick, children, disabled }: { onClick: () => void; children: React.ReactNode; disabled?: boolean }) {
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      className="h-10 rounded-xl px-4 text-[0.9rem] font-semibold shadow-[0_8px_20px_-8px_rgba(47,220,200,0.7)] hover:bg-teal-300"
    >
      {children}
    </Button>
  );
}

export const ease = [0.16, 1, 0.3, 1] as const;
