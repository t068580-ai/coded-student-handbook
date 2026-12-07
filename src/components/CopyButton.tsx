"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/content/types";
import { ui } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type Status = "idle" | "copied" | "error";

/** Copies text with a visible confirmation. Works on dark surfaces automatically (shadcn tokens under `.dark`). */
export function CopyButton({ text, lang, className }: { text: string; lang: Lang; className?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), 1800);
  };

  return (
    <Button variant="outline" size="sm" onClick={onCopy} className={cn("shrink-0", className)} aria-live="polite">
      {status === "copied" ? <Check data-icon="inline-start" /> : <Copy data-icon="inline-start" />}
      {status === "copied" ? ui.copied[lang] : status === "error" ? (lang === "ar" ? "انسخه يدويًا" : "Copy manually") : ui.copy[lang]}
    </Button>
  );
}
