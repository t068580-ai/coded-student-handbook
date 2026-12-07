/**
 * Content schema for the interactive student handbook.
 *
 * Every visible string is bilingual: `{ ar, en }`.
 * Inline formatting allowed inside any L string:
 *   **bold**      -> strong text
 *   `code`        -> inline code chip (use for commands, file names, keys, URLs)
 * Prompts (the text students paste into Claude) stay in English, exactly as in the handbook.
 */

export type Lang = "ar" | "en";

/** A bilingual string. */
export type L = { ar: string; en: string };

/** Custom animated diagrams. Only these ids exist — each is a hand-built component. */
export type VizId =
  | "restaurant" // front end = dining room, API = waiter, back end = kitchen, database = fridge
  | "request" // request travels: method -> API -> server -> response + status code (interactive)
  | "json" // interactive JSON explorer (object, array, key:value, types)
  | "git-flow" // project -> Git -> GitHub -> Vercel -> live link
  | "data-places" // page vs local storage vs server, refresh demo
  | "coat-check" // storage bucket keeps the file, table keeps the link
  | "bank-teller" // edge function holds the key in Secrets
  | "rls" // pick Ali / Ahmad and see only their rows
  | "payment" // app -> edge function -> MyFatoorah -> KNET -> success/error + order status
  | "price-tamper" // change the price in "DevTools": trusting vs safe server
  | "prompt-injection" // chat demo: with and without a refusal line
  | "sentry-loop" // Sentry -> GitHub issue -> smallest fix -> test live -> resolve
  | "crafts" // build a prompt letter by letter (C·R·A·F·T·S) and watch Claude stop guessing
  | "model-picker" // Haiku / Sonnet / Opus: which one for which job
  | "anatomy" // tap a piece of a mock screen to learn its name
  | "deploy" // from your laptop to a live Vercel link
  | "ui-states" // one screen, its loading / empty / error / success states
  | "sandbox-live"; // sandbox vs production: which key, which card, real money?

export type Tone = "tip" | "warn" | "danger" | "success" | "info";

export type Block =
  /** Large intro paragraph at the top of a lesson. One per lesson, first block. */
  | { kind: "lead"; text: L }
  /** Normal paragraph. */
  | { kind: "text"; text: L }
  /** Section heading inside a lesson (h3). Use to split a long lesson into parts. */
  | { kind: "heading"; text: L }
  /** One of the handbook's metaphors (waiter, fridge, lunchbox, coat check, bank teller, cashier, smoke alarm...). */
  | { kind: "analogy"; emoji: string; title: L; text: L }
  /** Numbered steps. A step may carry a prompt (English, copyable) or a code line (copyable). */
  | {
      kind: "steps";
      title?: L;
      items: { title: L; text?: L; prompt?: string; code?: string }[];
    }
  /** A copy-ready prompt to paste into Claude / Claude Code. `text` is English, verbatim from the handbook. */
  | { kind: "prompt"; title: L; text: string; note?: L }
  /** A code / terminal / JSON / SQL sample (copyable). */
  | {
      kind: "code";
      title?: L;
      lang: "json" | "sql" | "bash" | "text" | "html" | "js";
      text: string;
    }
  /** A left-to-right chain of nodes with animated arrows (e.g. Design -> Claude Code -> Node.js -> Vercel -> Live link). 3–6 nodes. */
  | {
      kind: "flow";
      title?: L;
      nodes: { emoji?: string; title: L; sub?: L }[];
      caption?: L;
    }
  /** Grid of small cards (2–6). */
  | {
      kind: "cards";
      title?: L;
      items: { emoji: string; title: L; text: L }[];
    }
  /** A table. Every cell is bilingual (repeat the same value in ar/en for code-like cells such as `GET` or `401`). */
  | { kind: "table"; title?: L; columns: L[]; rows: L[][] }
  /** Two-sided comparison (vague vs clear, lunchbox vs fridge, sandbox vs production...). */
  | {
      kind: "compare";
      title?: L;
      left: CompareSide;
      right: CompareSide;
    }
  /** Highlighted note. tip = 💡 advice, warn = ⚠️ careful, danger = 🚨 never do this, success = ✅ how to know it worked, info = ℹ️ context. */
  | { kind: "callout"; tone: Tone; emoji?: string; text: L }
  /** A tick-list (e.g. "Ready when…", "What you should see"). */
  | { kind: "checklist"; title?: L; items: L[] }
  /** Small vocabulary list inside a lesson ("Four words Claude will use"). */
  | {
      kind: "terms";
      title?: L;
      items: { term: string; text: L; example?: L }[];
    }
  /** Interactive self-check question. `answer` is the index of the correct option. */
  | {
      kind: "quiz";
      question: L;
      options: L[];
      answer: number;
      explain: L;
    }
  /** Custom animated diagram (see VizId). */
  | { kind: "viz"; id: VizId };

export type CompareSide = {
  label: L;
  emoji?: string;
  tone?: "bad" | "good" | "neutral";
  points: L[];
};

export type Lesson = {
  /** url segment, kebab-case, unique inside the week (e.g. "supabase"). */
  slug: string;
  emoji: string;
  title: L;
  /** 1–2 sentences. Shown on cards and in search results. */
  summary: L;
  /** Handbook PDF page range [from, to] (the real PDF page numbers). */
  pages: [number, number];
  /** Extra search words: synonyms, Gulf colloquial words, English + Arabic, tool names. 8–20 items. */
  keywords: string[];
  blocks: Block[];
};

export type WeekNumber = 1 | 2 | 3 | 4;

export type Week = {
  n: WeekNumber;
  /** url segment, e.g. "ui-architect" */
  slug: string;
  emoji: string;
  title: L;
  /** short tagline, e.g. "Build your first app. Think like a product builder." */
  tagline: L;
  /** "By the end of this week…" */
  goal: L;
  /** skill chips from the week cover page */
  skills: L[];
  pages: [number, number];
  lessons: Lesson[];
};

export type Term = {
  /** The term as written in the handbook (usually English, e.g. "Edge function"). */
  term: string;
  /** The Arabic name used in the handbook (e.g. "دالة الخادم"). */
  ar: string;
  def: L;
  week: WeekNumber;
  /** Glossary group, e.g. { en: "Payments", ar: "الدفع" } */
  group: L;
  /** lesson slug (same week) where this term is explained, if any */
  lesson?: string;
};

export type Faq = {
  id: string;
  week: WeekNumber;
  /** The question as a student would ask it. */
  q: L;
  /** A clear, direct answer (2–6 sentences). May use **bold** and `code`. */
  a: L;
  /** Other ways students might phrase it: Arabic (MSA + Gulf colloquial: شلون، وش، شنو، ليش، ابي…) and English. 4–8 items. */
  variants: string[];
  /** lesson slug (same week) to read more */
  lesson: string;
  /** optional copy-ready prompt that solves it */
  prompt?: string;
};
