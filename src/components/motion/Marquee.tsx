import { Sparkle } from "lucide-react";

/**
 * An endless band of short labels (pure CSS, pauses on hover, static under reduced motion).
 * Always laid out left-to-right so it loops the same way in Arabic and English.
 */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-8 pe-8 font-heading text-[1.05rem] font-semibold whitespace-nowrap text-teal-50/85 sm:text-[1.2rem]">
          {item}
          <Sparkle className="size-3.5 text-primary" aria-hidden />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee overflow-hidden py-5" dir="ltr" role="group" aria-label={label}>
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
