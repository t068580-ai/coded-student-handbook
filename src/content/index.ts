import type { Block, Faq, L, Lesson, Term, Week, WeekNumber } from "./types";
import { week1, week1Faqs, week1Terms } from "./week1";
import { week2, week2Faqs, week2Terms } from "./week2";
import { week3, week3Faqs, week3Terms } from "./week3";
import { week4, week4Faqs, week4Terms } from "./week4";

export const weeks: Week[] = [week1, week2, week3, week4];
export const terms: Term[] = [...week1Terms, ...week2Terms, ...week3Terms, ...week4Terms];
export const faqs: Faq[] = [...week1Faqs, ...week2Faqs, ...week3Faqs, ...week4Faqs];

export const weekNumbers: WeekNumber[] = [1, 2, 3, 4];

export function getWeek(n: number): Week | undefined {
  return weeks.find((w) => w.n === n);
}

export function getLesson(n: number, slug: string): { week: Week; lesson: Lesson; index: number } | undefined {
  const week = getWeek(n);
  if (!week) return undefined;
  const index = week.lessons.findIndex((l) => l.slug === slug);
  if (index < 0) return undefined;
  return { week, lesson: week.lessons[index], index };
}

export type LessonRef = { week: WeekNumber; slug: string; title: L; emoji: string };

/** Lessons in reading order across all weeks. */
export const lessonOrder: LessonRef[] = weeks.flatMap((w) =>
  w.lessons.map((l) => ({ week: w.n, slug: l.slug, title: l.title, emoji: l.emoji })),
);

export function neighbours(n: number, slug: string) {
  const i = lessonOrder.findIndex((r) => r.week === n && r.slug === slug);
  return { prev: i > 0 ? lessonOrder[i - 1] : undefined, next: i >= 0 ? lessonOrder[i + 1] : undefined };
}

/** Stable anchor id for an in-lesson heading. */
export function headingId(text: L, index: number) {
  const base = text.en
    .toLowerCase()
    .replace(/[`*]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
  return base || `part-${index}`;
}

export type PromptEntry = {
  id: string;
  week: WeekNumber;
  lessonSlug: string;
  lessonTitle: L;
  title: L;
  text: string;
  note?: L;
};

/** Every copy-ready prompt in the handbook, in order. */
export const allPrompts: PromptEntry[] = weeks.flatMap((w) =>
  w.lessons.flatMap((l) => {
    const out: PromptEntry[] = [];
    l.blocks.forEach((b: Block, bi) => {
      if (b.kind === "prompt") {
        out.push({ id: `${w.n}-${l.slug}-${bi}`, week: w.n, lessonSlug: l.slug, lessonTitle: l.title, title: b.title, text: b.text, note: b.note });
      } else if (b.kind === "steps") {
        b.items.forEach((s, si) => {
          if (s.prompt) {
            out.push({ id: `${w.n}-${l.slug}-${bi}-${si}`, week: w.n, lessonSlug: l.slug, lessonTitle: l.title, title: s.title, text: s.prompt });
          }
        });
      }
    });
    return out;
  }),
);

export const stats = {
  lessons: lessonOrder.length,
  terms: terms.length,
  prompts: allPrompts.length,
  faqs: faqs.length,
};
