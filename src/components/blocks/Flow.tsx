"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import type { L, Lang } from "@/content/types";
import { Rich } from "../Rich";

type Node = { emoji?: string; title: L; sub?: L };

/** A chain of steps with a pulse travelling along each connector. Horizontal on wide screens, vertical on phones. */
export function Flow({ nodes, title, caption, lang }: { nodes: Node[]; title?: L; caption?: L; lang: Lang }) {
  const reduce = usePrefersReducedMotion();
  return (
    <figure className="rounded-2xl border border-line bg-card p-4 sm:p-6">
      {title && <figcaption className="mb-4 font-display text-[1.02rem] font-semibold text-text">{title[lang]}</figcaption>}
      <ol className="flex flex-col items-stretch gap-0 md:flex-row md:items-stretch">
        {nodes.map((n, i) => (
          <li key={i} className="flex flex-col items-stretch md:flex-1 md:flex-row">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-1 items-center gap-3 rounded-xl border border-teal-500/20 bg-linear-to-b from-teal-500/[0.06] to-teal-500/[0.02] px-3 py-3 md:flex-col md:justify-center md:px-2 md:py-4 md:text-center"
            >
              {n.emoji && (
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-card text-[1.3rem] shadow-[0_4px_12px_-6px_rgba(9,122,112,0.5)]">
                  {n.emoji}
                </span>
              )}
              <span className="min-w-0">
                <span className="block font-semibold leading-snug text-text">
                  <Rich text={n.title[lang]} />
                </span>
                {n.sub && (
                  <span className="mt-0.5 block text-[0.84rem] leading-snug text-muted-foreground">
                    <Rich text={n.sub[lang]} />
                  </span>
                )}
              </span>
            </motion.div>
            {i < nodes.length - 1 && (
              <div className="relative flex h-7 items-center justify-center md:h-auto md:w-7" aria-hidden>
                <span className="absolute inset-y-0 start-1/2 w-px bg-teal-500/30 md:inset-x-0 md:inset-y-auto md:top-1/2 md:h-px md:w-auto" />
                {!reduce && (
                  <span
                    className="flow-pulse absolute h-2 w-2 rounded-full bg-teal-500 shadow-[0_0_10px_2px_rgba(20,193,174,0.6)]"
                    style={{ animationDelay: `${i * 0.35}s` }}
                  />
                )}
              </div>
            )}
          </li>
        ))}
      </ol>
      {caption && (
        <p className="mt-4 text-[0.9rem] text-muted-foreground">
          <Rich text={caption[lang]} />
        </p>
      )}
    </figure>
  );
}
