import Link from "next/link";
import { weeks } from "@/content";
import type { Lang } from "@/content/types";
import { ui } from "@/lib/i18n";
import { Logo } from "./Logo";

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="dark-surface cover-bg relative overflow-hidden text-teal-50">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo className="text-teal-100" />
          <p className="mt-4 max-w-sm text-[0.95rem] text-teal-100/70">{ui.footer[lang]}</p>
          <p className="mt-2 text-[0.85rem] text-teal-100/45">{ui.bootcamp[lang]}</p>
        </div>
        <div>
          <h2 className="font-display text-[0.95rem] font-semibold text-white">{ui.weeks[lang]}</h2>
          <ul className="mt-3 space-y-2 text-[0.92rem]">
            {weeks.map((w) => (
              <li key={w.n}>
                <Link className="text-teal-100/70 hover:text-white" href={`/${lang}/week/${w.n}`}>
                  {ui.week[lang]} {w.n} · {w.title[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-[0.95rem] font-semibold text-white">{ui.brand[lang]}</h2>
          <ul className="mt-3 space-y-2 text-[0.92rem]">
            <li>
              <Link className="text-teal-100/70 hover:text-white" href={`/${lang}/ask`}>
                {ui.ask[lang]}
              </Link>
            </li>
            <li>
              <Link className="text-teal-100/70 hover:text-white" href={`/${lang}/glossary`}>
                {ui.glossary[lang]}
              </Link>
            </li>
            <li>
              <Link className="text-teal-100/70 hover:text-white" href={`/${lang}/prompts`}>
                {ui.prompts[lang]}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
