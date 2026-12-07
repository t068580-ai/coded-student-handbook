"use client";

import { useSyncExternalStore } from "react";

const subscribe = (cb: () => void) => {
  window.addEventListener("popstate", cb);
  return () => window.removeEventListener("popstate", cb);
};

/**
 * The page's query string (`?q=…&week=…`), read without an effect.
 * `null` on the server and during hydration, so static pages prerender cleanly; the real value right after.
 */
export function useLocationSearch(): string | null {
  return useSyncExternalStore(subscribe, () => window.location.search, () => null);
}
