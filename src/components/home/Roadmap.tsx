"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { ArrowRight } from "lucide-react";
import type { Lang } from "@/content/types";
import { ui } from "@/lib/i18n";
import { FORWARD } from "@/lib/transitions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LessonsProgress } from "../progress/ProgressUI";

export type RoadmapWeek = {
  n: number;
  emoji: string;
  title: string;
  tagline: string;
  goal: string;
  skills: string[];
  cover: string;
  lessonKeys: string[];
};

/** The four weeks on a path that draws itself as you scroll. */
export function Roadmap({ weeks, lang }: { weeks: RoadmapWeek[]; lang: Lang }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <ol ref={ref} className="relative grid gap-14 md:gap-20">
      {/* the path */}
      <span aria-hidden className="absolute inset-y-2 start-[19px] w-px bg-border md:start-1/2" />
      <motion.span
        aria-hidden
        style={{ scaleY: reduce ? 1 : scaleY }}
        className="absolute inset-y-2 start-[19px] w-[3px] origin-top -translate-x-px rounded-full bg-linear-to-b from-teal-400 via-teal-500 to-teal-700 shadow-[0_0_16px_rgba(47,220,200,0.6)] rtl:translate-x-px md:start-1/2"
      />
      {weeks.map((w, i) => {
        const flip = i % 2 === 1;
        return (
          <li key={w.n} className="relative grid gap-6 ps-14 md:grid-cols-2 md:gap-16 md:ps-0">
            {/* station dot */}
            <span aria-hidden className="absolute top-2 start-[8px] md:start-1/2 md:-translate-x-1/2 rtl:md:translate-x-1/2">
              <motion.span
                initial={reduce ? false : { scale: 0.4, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ type: "spring", stiffness: 380, damping: 16 }}
                className="grid size-[25px] place-items-center rounded-full border-2 border-teal-400 bg-background font-heading text-[0.75rem] font-bold text-teal-700 shadow-[0_0_0_6px_rgba(47,220,200,0.14)]"
              >
                {w.n}
              </motion.span>
            </span>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 30, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={flip ? "md:order-2" : ""}
            >
              <Link
                href={`/${lang}/week/${w.n}`}
                transitionTypes={FORWARD}
                data-tilt="4"
                data-spot
                className="group dark relative block overflow-hidden rounded-3xl border border-border bg-ink-900 shadow-[0_30px_60px_-30px_rgba(2,13,21,0.7)]"
              >
                <Image
                  src={w.cover}
                  alt=""
                  width={1000}
                  height={750}
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="parallax aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </Link>
            </motion.div>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-center"
            >
              <p className="text-[0.9rem] font-semibold text-primary">
                {w.emoji} {ui.week[lang]} {w.n}
              </p>
              <h3 className="display mt-1 text-[2rem] text-foreground sm:text-[2.4rem]">{w.title}</h3>
              <p className="mt-2 text-[1.05rem] text-muted-foreground">{w.tagline}</p>
              <p className="prose-measure mt-4 text-[0.98rem] text-foreground/85">{w.goal}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {w.skills.map((s) => (
                  <Badge key={s} variant="outline" className="h-auto rounded-full border-border bg-card px-2.5 py-1 text-[0.78rem] font-normal text-foreground/80">
                    {s}
                  </Badge>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Button asChild className="h-11 rounded-xl px-5 text-[0.95rem]">
                  <Link href={`/${lang}/week/${w.n}`} transitionTypes={FORWARD}>
                    {ui.startWeek[lang]} {w.n}
                    <ArrowRight data-icon="inline-end" className="rtl:rotate-180" />
                  </Link>
                </Button>
                <span className="text-[0.88rem] text-muted-foreground">
                  {w.lessonKeys.length} {ui.lessonsCount[lang]}
                </span>
              </div>
              <LessonsProgress keys={w.lessonKeys} lang={lang} className="mt-5 max-w-xs" />
            </motion.div>
          </li>
        );
      })}
    </ol>
  );
}
