import { Suspense, ViewTransition } from "react";

const byDirection = { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "auto" } as const;

/**
 * Animates a whole page in and out on client navigation (React <ViewTransition>, styles in globals.css):
 * a slide when the link says which way we are going (`transitionTypes={["nav-forward"]}` / `["nav-back"]`),
 * a soft cross-fade otherwise. Put it in each page.tsx, never in a layout (layouts persist, so nothing would enter).
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter={byDirection} exit={byDirection} default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}

/**
 * A page whose content streams in behind a skeleton. Only the page itself transitions: the skeleton → content swap is
 * deliberately instant, because the header can't take clicks while a view transition runs and two in a row
 * (page, then content) left it unresponsive for about a second after every navigation.
 */
export function StreamedPage({ fallback, children }: { fallback: React.ReactNode; children: React.ReactNode }) {
  return (
    <PageTransition>
      <Suspense fallback={fallback}>{children}</Suspense>
    </PageTransition>
  );
}
