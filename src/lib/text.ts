import type { Block, L, Term } from "@/content/types";

/** Strip the content mini-markup (**bold**, `code`). */
export function plain(text: string) {
  return text.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1");
}

/** Arabic-aware normalisation used by search: folds letter variants, removes diacritics, unifies digits. */
export function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/[ً-ٰٟۖ-ۭ]/g, "")
    .replace(/ـ/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x6f0))
    .replace(/[‎‏‌‍]/g, "");
}

const ARABIC = /[؀-ۿ]/;

/** Very light Arabic stemmer: strips the article/prefix combos and a few plural/pronoun suffixes. */
export function stem(tok: string): string {
  if (!ARABIC.test(tok)) {
    if (tok.length > 4 && tok.endsWith("ies")) return tok.slice(0, -3) + "y";
    if (tok.length > 3 && tok.endsWith("s") && !tok.endsWith("ss")) return tok.slice(0, -1);
    if (tok.length > 5 && tok.endsWith("ing")) return tok.slice(0, -3);
    if (tok.length > 4 && tok.endsWith("ed")) return tok.slice(0, -2);
    return tok;
  }
  let t = tok;
  for (const p of ["وبال", "وال", "بال", "كال", "فال", "لل", "ال"]) {
    if (t.startsWith(p) && t.length - p.length >= 2) {
      t = t.slice(p.length);
      break;
    }
  }
  for (const s of ["ات", "ون", "ين", "ها", "هم", "كم", "نا", "يه"]) {
    if (t.endsWith(s) && t.length - s.length >= 3) {
      t = t.slice(0, -s.length);
      break;
    }
  }
  if (t.length >= 4 && t.endsWith("ه")) t = t.slice(0, -1);
  return t;
}

/** Split normalised text into tokens. Keeps tech tokens like `next.js`, `.env`, `user_id`, `sk-or` and also adds their parts. */
export function tokenize(s: string): string[] {
  const n = normalize(s).replace(/[^\p{L}\p{N}._\-#/]+/gu, " ");
  const out: string[] = [];
  for (let raw of n.split(/\s+/)) {
    raw = raw.replace(/^[_\-/#]+|[._\-/#]+$/g, "");
    if (!raw) continue;
    out.push(raw);
    if (/[._\-/]/.test(raw)) {
      for (const part of raw.split(/[._\-/]+/)) if (part && part !== raw) out.push(part);
    }
  }
  return out;
}

/** All searchable text of a block, in one language. */
export function blockText(b: Block, lang: "ar" | "en"): string {
  const p = (l?: L) => (l ? plain(l[lang]) : "");
  switch (b.kind) {
    case "lead":
    case "text":
    case "heading":
      return p(b.text);
    case "analogy":
      return `${p(b.title)} ${p(b.text)}`;
    case "steps":
      return `${p(b.title)} ${b.items.map((i) => `${p(i.title)} ${p(i.text)} ${i.prompt ?? ""} ${i.code ?? ""}`).join(" ")}`;
    case "prompt":
      return `${p(b.title)} ${b.text} ${p(b.note)}`;
    case "code":
      return `${p(b.title)} ${b.text}`;
    case "flow":
      return `${p(b.title)} ${b.nodes.map((n) => `${p(n.title)} ${p(n.sub)}`).join(" ")} ${p(b.caption)}`;
    case "cards":
      return `${p(b.title)} ${b.items.map((i) => `${p(i.title)} ${p(i.text)}`).join(" ")}`;
    case "table":
      return `${p(b.title)} ${b.columns.map(p).join(" ")} ${b.rows.map((r) => r.map(p).join(" ")).join(" ")}`;
    case "compare":
      return `${p(b.title)} ${p(b.left.label)} ${b.left.points.map(p).join(" ")} ${p(b.right.label)} ${b.right.points.map(p).join(" ")}`;
    case "callout":
      return p(b.text);
    case "checklist":
      return `${p(b.title)} ${b.items.map(p).join(" ")}`;
    case "terms":
      return `${p(b.title)} ${b.items.map((i) => `${i.term} ${p(i.text)} ${p(i.example)}`).join(" ")}`;
    case "quiz":
      return `${p(b.question)} ${p(b.explain)}`;
    case "viz":
      return "";
  }
}

/** Rough reading time in minutes for a set of blocks. */
export function readingMinutes(blocks: Block[], lang: "ar" | "en") {
  const words = blocks.map((b) => blockText(b, lang)).join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / (lang === "ar" ? 150 : 200)));
}

/** Stable anchor id for a glossary term (used by the glossary page and search results). */
export function termAnchor(term: Pick<Term, "week" | "term">) {
  return `t-${term.week}-${normalize(term.term).replace(/[^a-z0-9؀-ۿ]+/g, "-").replace(/^-|-$/g, "")}`;
}
