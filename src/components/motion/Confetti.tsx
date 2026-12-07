"use client";

import { motion, useReducedMotion } from "motion/react";

const COLORS = ["#2fdcc8", "#f1b84c", "#f07a8a", "#6cb8f0", "#7cefe0", "#17804a"];

/**
 * A one-shot burst of confetti from the centre of its (relative) parent. Mount it from a click handler and give it
 * a new `key` to fire again. Purely decorative; renders nothing under reduced motion.
 */
export function Confetti({ count = 22, spread = 110 }: { count?: number; spread?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <span aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 z-20 block size-0">
      {Array.from({ length: count }, (_, i) => {
        // deterministic spread (no Math.random in render): even angles, three distances
        const angle = (i / count) * Math.PI * 2 + (i % 3) * 0.35;
        const dist = spread * (0.55 + ((i * 37) % 10) / 20);
        const x = Math.cos(angle) * dist;
        const y = Math.sin(angle) * dist * 0.8 - spread * 0.3;
        return (
          <motion.span
            key={i}
            initial={{ x: 0, y: 0, opacity: 1, scale: 0.5, rotate: 0 }}
            animate={{ x: [0, x, x * 1.15], y: [0, y, y + spread * 0.7], opacity: [1, 1, 0], scale: [0.5, 1, 0.8], rotate: (i % 2 ? 1 : -1) * (160 + i * 22) }}
            transition={{ duration: 1.15 + (i % 5) * 0.09, times: [0, 0.42, 1], ease: [0.16, 1, 0.3, 1] }}
            className="absolute block"
            style={{
              width: 8 + (i % 3) * 3,
              height: 8 + ((i + 1) % 3) * 4,
              background: COLORS[i % COLORS.length],
              borderRadius: i % 4 === 0 ? 999 : 2,
            }}
          />
        );
      })}
    </span>
  );
}
