import { cn } from "@/lib/utils";

/**
 * A number that counts up from 0. Pure CSS (`.count-up` in globals.css), so it runs before hydration and shows the
 * final value where the feature is missing. It plays on load inside `.count-now`, or when a parent <Reveal> comes in.
 * The real number is kept for screen readers.
 */
export function Count({ to, className }: { to: number; className?: string }) {
  return (
    <>
      <span aria-hidden className={cn("count-up", className)} style={{ "--to": to, minWidth: `${String(to).length}ch` } as React.CSSProperties} />
      <span className="sr-only">{to}</span>
    </>
  );
}
