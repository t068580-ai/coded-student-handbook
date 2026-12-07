"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/content/types";
import { ui } from "@/lib/i18n";
import { heroMedia } from "@/lib/media";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { Hero3D } from "../three/Scenes";

export type HeroWeek = { n: number; title: string };

/**
 * Looping KIE video (Kling 4.0) behind, interactive Three.js crystal in front: it leans toward the mouse,
 * spins when dragged, flashes when tapped, and each orbiting token opens its week.
 * Reduced motion → still poster, no 3D.
 */
export function HeroMedia({ lang, weeks }: { lang: Lang; weeks: HeroWeek[] }) {
  const reduce = usePrefersReducedMotion();
  const router = useRouter();
  const video = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const week = weeks.find((w) => w.n === hovered);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (reduce) v.pause();
    else v.play().catch(() => {});
  }, [reduce]);

  return (
    <div className="absolute inset-0" aria-hidden>
      <video
        ref={video}
        className="absolute inset-0 h-full w-full object-cover opacity-80"
        src={heroMedia.video}
        poster={heroMedia.poster}
        muted
        loop
        playsInline
        preload="metadata"
      />
      <div className="absolute inset-0 bg-linear-to-b from-ink-950/70 via-ink-950/35 to-ink-950" />
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_var(--hero-x,30%)_45%,transparent,rgba(2,13,21,0.55))]" />
      {!reduce && (
        <div className="absolute inset-y-0 end-0 w-full opacity-40 md:w-[50%] md:opacity-100 lg:w-[48%]">
          <Hero3D
            hint={lang === "ar" ? "اسحب المجسم أو اضغط عليه" : "Drag it, or tap it"}
            onHoverWeek={setHovered}
            onPickWeek={(n) => router.push(`/${lang}/week/${n}`)}
          />
          {/* names the token under the cursor */}
          <p
            className={`pointer-events-none absolute inset-x-0 bottom-[17%] mx-auto hidden w-fit items-center gap-2 rounded-full border border-teal-300/30 bg-ink-950/80 px-4 py-1.5 text-[0.9rem] text-white backdrop-blur-sm transition-[opacity,translate] duration-300 md:flex ${week ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
          >
            {week && (
              <>
                <span className="font-semibold text-teal-300">
                  {ui.week[lang]} {week.n}
                </span>
                {week.title}
              </>
            )}
          </p>
        </div>
      )}
    </div>
  );
}
