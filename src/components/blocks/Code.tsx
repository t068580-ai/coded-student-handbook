import type { Lang } from "@/content/types";
import { CopyButton } from "../CopyButton";

type Tok = { t: string; c?: string };

const SQL_KW = /\b(CREATE|TABLE|INSERT|INTO|VALUES|SELECT|FROM|WHERE|ORDER|BY|DESC|ASC|UPDATE|SET|DELETE|AND|OR|ALTER|ENABLE|ROW|LEVEL|SECURITY|POLICY|ON|FOR|USING|WITH|CHECK)\b/g;

function tokenizeJson(src: string): Tok[] {
  const out: Tok[] = [];
  const re = /("(?:[^"\\]|\\.)*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?)|([{}[\],])/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    if (m.index > last) out.push({ t: src.slice(last, m.index) });
    if (m[1]) {
      out.push({ t: m[1], c: m[2] ? "text-teal-300" : "text-amber-200" });
      if (m[2]) out.push({ t: m[2], c: "text-teal-100/50" });
    } else if (m[3]) out.push({ t: m[3], c: "text-rose-300" });
    else if (m[4]) out.push({ t: m[4], c: "text-sky-300" });
    else if (m[5]) out.push({ t: m[5], c: "text-teal-100/50" });
    last = m.index + m[0].length;
  }
  if (last < src.length) out.push({ t: src.slice(last) });
  return out;
}

function tokenizeSql(src: string): Tok[] {
  const out: Tok[] = [];
  const re = new RegExp(`('(?:[^']|'')*')|${SQL_KW.source}|(--.*$)`, "gm");
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    if (m.index > last) out.push({ t: src.slice(last, m.index) });
    if (m[1]) out.push({ t: m[1], c: "text-amber-200" });
    else if (m[0].startsWith("--")) out.push({ t: m[0], c: "text-teal-100/40" });
    else out.push({ t: m[0], c: "text-teal-300 font-semibold" });
    last = m.index + m[0].length;
  }
  if (last < src.length) out.push({ t: src.slice(last) });
  return out;
}

export function CodeView({ text, lang, uiLang, title }: { text: string; lang: string; uiLang: Lang; title?: string }) {
  const toks = lang === "json" ? tokenizeJson(text) : lang === "sql" ? tokenizeSql(text) : [{ t: text }];
  return (
    <figure className="dark dark-surface overflow-hidden rounded-2xl border border-ink-700 bg-ink-900 shadow-[0_18px_40px_-24px_rgba(2,13,21,0.8)]">
      <figcaption className="flex items-center justify-between gap-3 border-b border-border px-4 py-2">
        <span className="flex min-w-0 items-center gap-2">
          <span className="flex gap-1" aria-hidden>
            <i className="h-2.5 w-2.5 rounded-full bg-rose/70" />
            <i className="h-2.5 w-2.5 rounded-full bg-amber/70" />
            <i className="h-2.5 w-2.5 rounded-full bg-teal-500/70" />
          </span>
          <span className="truncate text-[0.82rem] text-teal-100/70">{title ?? lang.toUpperCase()}</span>
        </span>
        <CopyButton text={text} lang={uiLang} />
      </figcaption>
      <pre className="overflow-x-auto p-4 font-mono text-[0.84rem] leading-[1.7] text-teal-50" dir="ltr">
        <code>
          {toks.map((tk, i) =>
            tk.c ? (
              <span key={i} className={tk.c}>
                {tk.t}
              </span>
            ) : (
              <span key={i}>{tk.t}</span>
            ),
          )}
        </code>
      </pre>
    </figure>
  );
}

export function PromptCard({ text, title, note, uiLang }: { text: string; title?: string; note?: string; uiLang: Lang }) {
  return (
    <figure className="dark dark-surface relative overflow-hidden rounded-2xl border border-teal-400/25 bg-ink-900 shadow-[0_18px_40px_-24px_rgba(2,13,21,0.8)]">
      <div className="pointer-events-none absolute -top-16 end-[-10%] h-40 w-64 rounded-full bg-teal-500/15 blur-3xl" aria-hidden />
      <figcaption className="relative flex items-center justify-between gap-3 px-4 pt-3">
        <span className="flex min-w-0 items-center gap-2 text-[0.85rem]">
          <span className="rounded-md bg-teal-400/15 px-2 py-0.5 font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-teal-300" dir="ltr">
            Prompt
          </span>
          {title && <span className="truncate text-teal-50/90">{title}</span>}
        </span>
        <CopyButton text={text} lang={uiLang} />
      </figcaption>
      <blockquote className="relative whitespace-pre-wrap [overflow-wrap:anywhere] px-4 pb-4 pt-3 font-mono text-[0.88rem] leading-[1.75] text-teal-50" dir="ltr" lang="en">
        {text}
      </blockquote>
      {note && <p className="relative border-t border-border px-4 py-2.5 text-[0.85rem] text-teal-100/70">{note}</p>}
    </figure>
  );
}
