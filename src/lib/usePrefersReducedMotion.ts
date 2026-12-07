"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/**
 * Hydration-safe "does this visitor want less motion?". The server (and the first client render) always answer
 * `false`, then React re-renders with the real value. Use this instead of motion's `useReducedMotion()` in any
 * component that is server-rendered AND changes its markup on the answer; otherwise reduced-motion visitors get a
 * hydration error. (Components loaded with `ssr: false`, like the diagrams and 3D scenes, can use either.)
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
