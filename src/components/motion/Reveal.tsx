"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Scroll reveal that never hides content it can't bring back.
 *
 * The server HTML is fully visible. After hydration, an element that is still below the fold is marked
 * `data-reveal="out"` (hidden) and switches to `"in"` when it scrolls into view. Elements already on screen,
 * reduced-motion visitors and no-JS visitors are never touched. Styles live in globals.css (`.reveal`).
 */

let observer: IntersectionObserver | null = null;

function show(el: Element) {
  (el as HTMLElement).dataset.reveal = "in";
  observer?.unobserve(el);
}

function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) show(e.target);
      // A jump (TOC link, End key, #hash) can skip past elements: never leave those hidden above the viewport.
      document.querySelectorAll('[data-reveal="out"]').forEach((el) => {
        if (el.getBoundingClientRect().bottom < 0) show(el);
      });
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  return observer;
}

type Tag = "div" | "section" | "aside" | "ol" | "ul" | "li" | "figure" | "blockquote";

export function Reveal({
  as = "div",
  stagger = false,
  delay = 0,
  className,
  children,
  ...rest
}: {
  /** Element to render. */
  as?: Tag;
  /** Reveal the direct children one after another instead of the element as a whole. */
  stagger?: boolean;
  /** Extra delay in ms (for a few items in a row). */
  delay?: number;
  className?: string;
  children: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "className" | "children">) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.94) return; // already in view: leave it alone
    el.dataset.reveal = "out";
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  const Comp = as as "div";
  return (
    <Comp
      ref={ref as React.Ref<HTMLDivElement>}
      className={cn(stagger ? "reveal-stagger" : "reveal", className)}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
      {...rest}
    >
      {children}
    </Comp>
  );
}
