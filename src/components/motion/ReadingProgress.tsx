"use client";

import { useEffect, useRef } from "react";

/** Thin bar under the header that fills as you read the element with `targetId` (the lesson article). */
export function ReadingProgress({ targetId, label }: { targetId: string; label: string }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    const target = document.getElementById(targetId);
    if (!bar || !target) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = target.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
      bar.style.transform = `scaleX(${p})`;
      bar.setAttribute("aria-valuenow", String(Math.round(p * 100)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [targetId]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-[var(--header-h)] z-40 h-[3px]">
      <div ref={barRef} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} className="reading-bar h-full w-full" />
    </div>
  );
}
