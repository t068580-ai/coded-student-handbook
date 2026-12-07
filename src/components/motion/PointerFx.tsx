"use client";

import { useEffect } from "react";

/**
 * One delegated listener for every cursor effect on the site, so cards stay plain server HTML:
 *   data-spot  → a soft glow follows the cursor inside the element (needs `relative`)
 *   data-tilt  → the element leans toward the cursor; the value is the max angle in degrees (default 5)
 * Mouse only, and off under reduced motion. Styles live in globals.css.
 */
export function PointerFx() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tilted: HTMLElement | null = null;

    const untilt = () => {
      tilted?.style.removeProperty("--rx");
      tilted?.style.removeProperty("--ry");
      tilted = null;
    };
    const move = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      const spot = target?.closest<HTMLElement>("[data-spot]");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      const tilt = target?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (tilted && tilted !== tilt) untilt();
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const max = Number(tilt.dataset.tilt) || 5;
        tilt.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 2 * max).toFixed(2)}deg`);
        tilt.style.setProperty("--rx", `${(-((e.clientY - r.top) / r.height - 0.5) * 2 * max).toFixed(2)}deg`);
        tilted = tilt;
      }
    };

    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", untilt);
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", untilt);
      untilt();
    };
  }, []);

  return null;
}
