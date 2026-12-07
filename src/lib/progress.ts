"use client";

import { useCallback, useSyncExternalStore } from "react";
import { lessonKey } from "./keys";

export { lessonKey };

/**
 * Lesson progress, stored on this device (localStorage) — small, personal, fine to lose, not secret:
 * exactly the "four yeses" case from Week 3. One tiny external store shared by every component.
 */
const KEY = "coded-handbook:done:v1";
const EMPTY: ReadonlySet<string> = new Set();

let cache: ReadonlySet<string> | null = null;
const listeners = new Set<() => void>();

function read(): ReadonlySet<string> {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(KEY);
    const arr = raw ? (JSON.parse(raw) as unknown) : [];
    cache = new Set(Array.isArray(arr) ? arr.filter((x): x is string => typeof x === "string") : []);
  } catch {
    cache = new Set();
  }
  return cache;
}

function write(next: Set<string>) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify([...next]));
  } catch {
    // storage full or blocked (private mode): keep the in-memory state
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

/** Read-only set of finished lessons. Empty on the server and on first paint (hydration-safe). */
export function useProgress() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function useLessonDone(week: number, slug: string) {
  const done = useProgress();
  const key = lessonKey(week, slug);
  const toggle = useCallback(() => {
    const next = new Set(read());
    if (next.has(key)) next.delete(key);
    else next.add(key);
    write(next);
  }, [key]);
  return { done: done.has(key), toggle };
}
