"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { MessageCircleQuestion } from "lucide-react";
import type { Lang } from "@/content/types";
import { ui } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useSearch } from "../search/SearchProvider";

/** Sticky "on this page" list that highlights the section you're reading, plus an ask button scoped to the lesson. */
export function LessonAside({ toc, lang, askAbout }: { toc: { id: string; label: string }[]; lang: Lang; askAbout: string }) {
  const [active, setActive] = useState(toc[0]?.id);
  const { open } = useSearch();

  useEffect(() => {
    const els = toc.map((t) => document.getElementById(t.id)).filter((e): e is HTMLElement => !!e);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-90px 0px -65% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [toc]);

  return (
    <div className="sticky top-[calc(var(--header-h)+24px)] space-y-6">
      {toc.length > 0 && (
        <nav aria-label={ui.onThisPage[lang]}>
          <p className="mb-2 text-[0.8rem] font-semibold text-muted-foreground">{ui.onThisPage[lang]}</p>
          <ul className="grid gap-0.5 border-s border-border">
            {toc.map((t) => (
              <li key={t.id}>
                <a
                  href={`#${t.id}`}
                  aria-current={active === t.id ? "location" : undefined}
                  className={cn(
                    "relative block py-1.5 ps-3 text-[0.88rem] leading-snug transition-colors",
                    active === t.id ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active === t.id && (
                    <motion.span
                      layoutId="toc-marker"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-y-0 -start-px w-0.5 rounded-full bg-primary"
                      aria-hidden
                    />
                  )}
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div className="rounded-2xl border border-border bg-card p-4">
        <p className="text-[0.9rem] font-semibold text-foreground">{lang === "ar" ? "عندك سؤال؟" : "Got a question?"}</p>
        <p className="mt-1 text-[0.84rem] text-muted-foreground">{lang === "ar" ? "ابحث في الدليل كله بالعربي أو الإنجليزي." : "Search the whole handbook in Arabic or English."}</p>
        <Button variant="outline" className="mt-3 w-full" onClick={() => open(askAbout)}>
          <MessageCircleQuestion data-icon="inline-start" />
          {ui.ask[lang]}
        </Button>
      </div>
    </div>
  );
}
