import { Fragment } from "react";

/**
 * Renders the content mini-markup: **bold** and `code`.
 * Safe: produces React nodes only, never HTML.
 */
export function Rich({ text, className }: { text: string; className?: string }) {
  const parts: React.ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(<Fragment key={k++}>{text.slice(last, m.index)}</Fragment>);
    const tok = m[0];
    if (tok.startsWith("**")) {
      parts.push(
        <strong key={k++} className="font-semibold text-inherit">
          {tok.slice(2, -2)}
        </strong>,
      );
    } else {
      parts.push(
        <code key={k++} className="chip-code">
          {tok.slice(1, -1)}
        </code>,
      );
    }
    last = m.index + tok.length;
  }
  if (last < text.length) parts.push(<Fragment key={k++}>{text.slice(last)}</Fragment>);
  return className ? <span className={className}>{parts}</span> : <>{parts}</>;
}
