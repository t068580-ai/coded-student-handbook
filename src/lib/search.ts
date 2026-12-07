/**
 * Client-side "Ask the handbook" engine.
 * No AI, no network: an Arabic-aware ranked search over lessons, sections, FAQs, terms and prompts.
 *
 * - Normalises Arabic letter variants and diacritics, light stemming, Gulf colloquial stopwords.
 * - Bilingual: every document indexes both its Arabic and English text.
 * - Concept groups bridge Arabic ↔ English ↔ colloquial words (e.g. "انشر" ↔ deploy ↔ Vercel).
 * - Prefix + 1-typo fuzzy matching on longer words.
 */
import { allPrompts, faqs, headingId, terms, weeks } from "@/content";
import type { Faq, L, Term, WeekNumber } from "@/content/types";
import { blockText, normalize, plain, stem, termAnchor, tokenize } from "./text";

export type DocKind = "faq" | "lesson" | "section" | "term" | "prompt";

export type SearchDoc = {
  id: string;
  kind: DocKind;
  week: WeekNumber;
  title: L;
  snippet: L;
  /** path without the language prefix */
  href: string;
  emoji?: string;
  context?: L;
  faq?: Faq;
  term?: Term;
  prompt?: string;
};

type Indexed = {
  doc: SearchDoc;
  tf: Map<string, number>;
  titleNorm: string;
};

export type Hit = { doc: SearchDoc; score: number; matched: string[] };

export type SearchResult = {
  query: string;
  tokens: string[];
  best?: Hit;
  faqs: Hit[];
  sections: Hit[];
  terms: Hit[];
  prompts: Hit[];
  total: number;
};

const STOP_RAW = `في من على الى إلى عن ما ماذا هو هي هم انا أنا انت أنت انتي كيف شلون شلونه وش وشو شو شنو شنهي ليش ليه لماذا لما هل ان أن إن او أو ثم مع هذا هذه ذا ذي ذلك تلك التي الذي اللي يا عندي عندك ابي ابغى ابغي أبي أبغى اريد أريد ممكن لو كان يكون شي شيء ايش إيش اش وين أين متى مين من؟ قد لا لم لن يعني بس كذا ايه طيب يمكن أقدر اقدر اسوي أسوي سوي عشان علشان لين حق ال و ف ب ك ل معنى معني تعريف المقصود اشرح
the a an is are was to of in on at for and or how what why do does did i my me you your it its this that with can could when where which be got should would will there their them so if not no meaning mean means define definition explain`;

const STOP = new Set(STOP_RAW.split(/\s+/).map((w) => normalize(w)));

/** Words that mean the same thing for a student. Each group bridges Arabic, English and Gulf colloquial. */
const CONCEPTS_RAW: string[][] = [
  ["deploy", "نشر", "انشر", "أنشر", "انشره", "النشر", "publish", "live", "لايف", "production", "vercel", "فيرسل", "اونلاين"],
  ["key", "keys", "مفتاح", "مفاتيح", "token", "توكن", "secret", "secrets", "سر", "أسرار", "سري", "bearer"],
  ["database", "db", "داتابيس", "قاعدة", "بيانات", "fridge", "ثلاجة", "supabase", "سوبابيس", "postgres", "جدول", "table", "tables"],
  ["payment", "pay", "دفع", "ادفع", "الدفع", "myfatoorah", "فاتورة", "knet", "كي", "نت", "gateway", "بوابة", "فلوس", "مال", "money", "checkout"],
  ["error", "errors", "خطأ", "أخطاء", "غلط", "مشكلة", "مشكله", "bug", "عطل", "crash", "يشتغل", "مايشتغل", "broken", "fail", "failed", "fix", "أصلح", "اصلح"],
  ["login", "signin", "sign", "تسجيل", "دخول", "auth", "authentication", "signup", "حساب", "account", "password", "باسورد"],
  ["rls", "policy", "policies", "صلاحيات", "صلاحية", "authorization", "owner", "مالك", "user_id"],
  ["git", "github", "commit", "push", "repo", "repository", "مستودع", "جيت", "جيتهب", "حفظ", "save"],
  ["phone", "mobile", "جوال", "هاتف", "تلفون", "expo", "native", "ايفون", "آيفون", "اندرويد", "أندرويد", "iphone", "android", "qr"],
  ["api", "apis", "نادل", "waiter", "request", "response", "endpoint", "get", "post"],
  ["json", "object", "array", "key:value", "قائمة", "مصفوفة"],
  ["ai", "ذكاء", "اصطناعي", "llm", "model", "نموذج", "openrouter", "أوبن", "راوتر", "generate", "توليد"],
  ["design", "تصميم", "صمم", "ui", "ux", "شكل", "تجربة", "figma", "prototype"],
  ["prompt", "برومبت", "prompts", "crafts", "اكتب", "طلبي"],
  ["component", "components", "مكون", "مكونات", "قطعة", "قطع", "card", "بطاقة", "button", "زر"],
  ["storage", "bucket", "buckets", "file", "files", "ملف", "ملفات", "صورة", "صور", "photo", "image", "upload", "ارفع", "أرفع"],
  ["edge", "function", "دالة", "server", "خادم", "سيرفر", "backend", "باك"],
  ["security", "أمان", "امان", "حماية", "ثغرة", "ثغرات", "hack", "هاكر", "هكر", "اختراق", "owasp", "audit", "فحص"],
  ["xss", "script", "سكربت", "سكريبت", "dangerouslysetinnerhtml"],
  ["price", "سعر", "أسعار", "اسعار", "تلاعب", "manipulation", "amount", "مبلغ"],
  ["injection", "حقن", "ignore", "instructions", "تعليمات"],
  ["sentry", "monitoring", "مراقبة", "issue", "issues", "breadcrumbs", "dsn"],
  ["localstorage", "local", "محلي", "علبة", "lunchbox", "devtools", "inspect"],
  ["mcp", "connector", "connectors", "موصل", "ربط", "اربط"],
  ["node", "nodejs", "npm", "install", "تثبيت", "ثبت", "lts"],
  ["next.js", "nextjs", "next", "framework", "إطار"],
  ["skill", "skills", "مهارة", "مهارات", "impeccable", "app-planner", "plugin"],
  ["prd", "plan", "خطة", "تخطيط", "claude.md", "milestone", "مرحلة", "mvp"],
  ["sandbox", "تجريبي", "test", "تجربة", "demo"],
  ["order", "orders", "status", "حالة", "pending", "paid"],
  ["ssh", "ed25519", "public", "عام", "private", "خاص"],
  ["env", ".env", "environment", "variable", "متغير", "gitignore"],
  ["claude", "كلود", "code", "chat", "شات", "محادثة"],
];

type Concept = Set<string>;
let conceptIndex: Map<string, Concept[]> | null = null;

function concepts(): Map<string, Concept[]> {
  if (conceptIndex) return conceptIndex;
  conceptIndex = new Map();
  for (const group of CONCEPTS_RAW) {
    const set: Concept = new Set();
    for (const w of group) for (const t of tokenize(w)) set.add(stem(t));
    for (const t of set) {
      const arr = conceptIndex.get(t) ?? [];
      arr.push(set);
      conceptIndex.set(t, arr);
    }
  }
  return conceptIndex;
}

/* ---------------- index ---------------- */

let INDEX: { items: Indexed[]; df: Map<string, number>; vocab: string[] } | null = null;

function addField(tf: Map<string, number>, text: string, weight: number) {
  for (const tok of tokenize(text)) {
    if (STOP.has(tok) || tok.length < 2) continue;
    const s = stem(tok);
    tf.set(s, (tf.get(s) ?? 0) + weight);
    if (s !== tok) tf.set(tok, (tf.get(tok) ?? 0) + weight * 0.5);
  }
}

const both = (l?: L) => (l ? `${plain(l.ar)} ${plain(l.en)}` : "");

function buildDocs(): { doc: SearchDoc; fields: [string, number][] }[] {
  const out: { doc: SearchDoc; fields: [string, number][] }[] = [];

  for (const w of weeks) {
    for (const lesson of w.lessons) {
      const base = `/week/${w.n}/${lesson.slug}`;
      const allText = lesson.blocks.map((b) => `${blockText(b, "ar")} ${blockText(b, "en")}`).join(" ");
      out.push({
        doc: {
          id: `lesson:${w.n}:${lesson.slug}`,
          kind: "lesson",
          week: w.n,
          title: lesson.title,
          snippet: lesson.summary,
          href: base,
          emoji: lesson.emoji,
          context: w.title,
        },
        fields: [
          [both(lesson.title), 3.2],
          [both(lesson.summary), 1.6],
          [lesson.keywords.join(" "), 2.4],
          [allText, 0.35],
        ],
      });

      // sections: split the lesson at its headings
      let current: { title: L; index: number; texts: string[]; firstText?: L } | null = null;
      const flush = () => {
        if (!current) return;
        out.push({
          doc: {
            id: `section:${w.n}:${lesson.slug}:${current.index}`,
            kind: "section",
            week: w.n,
            title: current.title,
            snippet: current.firstText ?? lesson.summary,
            href: `${base}#${headingId(current.title, current.index)}`,
            emoji: lesson.emoji,
            context: lesson.title,
          },
          fields: [
            [both(current.title), 2.6],
            [current.texts.join(" "), 1],
            [both(lesson.title), 0.6],
          ],
        });
      };
      lesson.blocks.forEach((b, i) => {
        if (b.kind === "heading") {
          flush();
          current = { title: b.text, index: i, texts: [] };
          return;
        }
        if (!current) return;
        current.texts.push(`${blockText(b, "ar")} ${blockText(b, "en")}`);
        if (!current.firstText) {
          if (b.kind === "text" || b.kind === "callout") current.firstText = b.text;
          else if (b.kind === "analogy") current.firstText = b.text;
        }
      });
      flush();
    }
  }

  for (const f of faqs) {
    const w = weeks.find((x) => x.n === f.week);
    const lesson = w?.lessons.find((l) => l.slug === f.lesson);
    out.push({
      doc: {
        id: `faq:${f.id}`,
        kind: "faq",
        week: f.week,
        title: f.q,
        snippet: f.a,
        href: `/week/${f.week}/${f.lesson}`,
        emoji: lesson?.emoji,
        context: lesson?.title,
        faq: f,
        prompt: f.prompt,
      },
      fields: [
        [both(f.q), 3.4],
        [f.variants.join(" "), 3],
        [both(f.a), 1.1],
      ],
    });
  }

  terms.forEach((term, i) => {
    out.push({
      doc: {
        id: `term:${i}`,
        kind: "term",
        week: term.week,
        title: { ar: term.ar && term.ar !== term.term ? `${term.term} · ${term.ar}` : term.term, en: term.term },
        snippet: term.def,
        href: term.lesson ? `/week/${term.week}/${term.lesson}` : `/glossary#${termAnchor(term)}`,
        context: term.group,
        term,
      },
      fields: [
        [`${term.term} ${term.ar}`, 4],
        [both(term.def), 1.4],
        [both(term.group), 0.5],
      ],
    });
  });

  for (const p of allPrompts) {
    out.push({
      doc: {
        id: `prompt:${p.id}`,
        kind: "prompt",
        week: p.week,
        title: p.title,
        snippet: { ar: p.text, en: p.text },
        href: `/week/${p.week}/${p.lessonSlug}`,
        context: p.lessonTitle,
        prompt: p.text,
      },
      fields: [
        [both(p.title), 2],
        [p.text, 0.9],
        [both(p.lessonTitle), 0.7],
      ],
    });
  }
  return out;
}

export { termAnchor };

function index() {
  if (INDEX) return INDEX;
  const items: Indexed[] = [];
  const df = new Map<string, number>();
  for (const { doc, fields } of buildDocs()) {
    const tf = new Map<string, number>();
    for (const [text, w] of fields) addField(tf, text, w);
    for (const k of tf.keys()) df.set(k, (df.get(k) ?? 0) + 1);
    items.push({ doc, tf, titleNorm: normalize(`${plain(doc.title.ar)} ${plain(doc.title.en)}`) });
  }
  INDEX = { items, df, vocab: [...df.keys()] };
  return INDEX;
}

/* ---------------- matching ---------------- */

const DEFINE = /(^|\s)(وش|شنو|شو|ما|ماذا|ايش)\s+(هو|هي|يعني|معني|معنى)(\s|$)|(^|\s)(يعني|معني|تعريف|اشرح)(\s|$)|\bwhat\s+(is|are|does)\b|\bexplain\b|\bdefin|\bmeaning\b/;

function lev1(a: string, b: string): boolean {
  // true when edit distance <= 1
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (b.length > a.length) j++;
    else {
      i++;
      j++;
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

/** For one query token, the vocabulary terms it matches and how strongly. */
function expand(tok: string, vocab: string[], df: Map<string, number>): Map<string, number> {
  const m = new Map<string, number>();
  const put = (k: string, w: number) => {
    if ((m.get(k) ?? 0) < w) m.set(k, w);
  };
  const s = stem(tok);
  if (df.has(s)) put(s, 1);
  if (df.has(tok)) put(tok, 1);
  if (s.length >= 3) {
    for (const v of vocab) {
      if (v === s) continue;
      if (v.startsWith(s)) put(v, s.length >= 4 ? 0.75 : 0.55);
      else if (v.length >= 4 && s.startsWith(v)) put(v, 0.6);
      else if (s.length >= 5 && v.length >= 4 && lev1(s, v)) put(v, 0.5);
    }
  }
  const groups = concepts().get(s) ?? concepts().get(tok);
  if (groups) {
    for (const g of groups) for (const c of g) if (c !== s && df.has(c)) put(c, 0.45);
  }
  return m;
}

export function queryTokens(q: string) {
  return tokenize(q).filter((t) => !STOP.has(t) && (t.length >= 2 || /\d/.test(t)));
}

export function search(q: string, opts: { limit?: number } = {}): SearchResult {
  const { items, df, vocab } = index();
  const limit = opts.limit ?? 6;
  const tokens = [...new Set(queryTokens(q))];
  const empty: SearchResult = { query: q, tokens, faqs: [], sections: [], terms: [], prompts: [], total: 0 };
  if (!tokens.length) return empty;

  const N = items.length;
  // "what is X" / "وش يعني X" → the student wants a definition, not a troubleshooting answer
  const definitional = DEFINE.test(normalize(q));
  const expansions = tokens.map((t) => expand(t, vocab, df));
  const qNorm = normalize(tokens.join(" "));

  const hits: Hit[] = [];
  for (const it of items) {
    let score = 0;
    let covered = 0;
    const matched: string[] = [];
    for (const ex of expansions) {
      let best = 0;
      let bestKey = "";
      for (const [k, w] of ex) {
        const f = it.tf.get(k);
        if (!f) continue;
        const idf = Math.log(1 + (N - (df.get(k) ?? 0) + 0.5) / ((df.get(k) ?? 0) + 0.5));
        const val = w * idf * (f / (f + 1.6));
        if (val > best) {
          best = val;
          bestKey = k;
        }
      }
      if (best > 0) {
        covered++;
        score += best;
        matched.push(bestKey);
      }
    }
    if (!score) continue;
    const coverage = covered / tokens.length;
    score *= 0.35 + 0.65 * coverage * coverage;
    if (tokens.length > 1 && it.titleNorm.includes(qNorm)) score *= 1.5;
    const kind = it.doc.kind;
    if (kind === "faq") score *= definitional ? 0.95 : 1.2;
    if (definitional && (kind === "lesson" || kind === "section")) score *= 1.15;
    if (kind === "prompt") score *= 0.75;
    if (kind === "term") {
      const exact = tokens.length <= 3 && normalize(`${it.doc.term?.term} ${it.doc.term?.ar}`).split(/\s+/).some((w) => tokens.includes(w));
      score *= exact ? (definitional ? 2.1 : 1.5) : 0.85;
    }
    hits.push({ doc: it.doc, score, matched });
  }
  hits.sort((a, b) => b.score - a.score);

  const pick = (k: DocKind | DocKind[], n: number) =>
    hits.filter((h) => (Array.isArray(k) ? k.includes(h.doc.kind) : h.doc.kind === k)).slice(0, n);

  const top = hits[0];
  return {
    query: q,
    tokens,
    best: top,
    faqs: pick("faq", limit),
    sections: pick(["lesson", "section"], limit),
    terms: pick("term", Math.min(limit, 5)),
    prompts: pick("prompt", Math.min(limit, 4)),
    total: hits.length,
  };
}

/** Wrap matched words of a display string with markers, for highlighting. Returns segments. */
export function highlight(text: string, matched: string[]): { t: string; hit: boolean }[] {
  if (!matched.length) return [{ t: text, hit: false }];
  const keys = matched.filter((k) => k.length >= 2);
  return text.split(/(\s+)/).map((w) => {
    if (/^\s+$/.test(w)) return { t: w, hit: false };
    const toks = tokenize(w);
    const hit = toks.some((tk) => {
      const s = stem(tk);
      return keys.some((k) => s === k || tk === k || (k.length >= 3 && s.startsWith(k)));
    });
    return { t: w, hit };
  });
}

/** A handful of good starter questions (one per area of the course). */
export function popularQuestions(): Faq[] {
  const byWeek = [1, 2, 3, 4].map((n) => faqs.filter((f) => f.week === n));
  const out: Faq[] = [];
  for (let i = 0; out.length < 8 && i < 4; i++) {
    for (const list of byWeek) if (list[i] && out.length < 8) out.push(list[i]);
  }
  return out;
}
