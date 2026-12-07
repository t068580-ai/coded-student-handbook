"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BookOpenText, ChevronDown, Home, Languages, Menu, Search, Sparkles } from "lucide-react";
import type { Lang } from "@/content/types";
import { ui } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "./Logo";
import { useSearch } from "./search/SearchProvider";

export type NavWeek = { n: number; emoji: string; title: string; tagline: string; lessons: number };

function otherLangPath(pathname: string, lang: Lang) {
  const other = lang === "ar" ? "en" : "ar";
  return `/${other}${pathname.replace(/^\/(ar|en)(?=\/|$)/, "")}`;
}

function useHash() {
  const [hash, setHash] = useState("");
  useEffect(() => {
    const on = () => setHash(window.location.hash);
    on();
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return hash;
}

export function Header({ lang, weeks }: { lang: Lang; weeks: NavWeek[] }) {
  const pathname = usePathname() ?? `/${lang}`;
  const hash = useHash();
  const { open } = useSearch();
  const [sheet, setSheet] = useState(false);

  const is = (p: string) => pathname === `/${lang}${p}` || pathname.startsWith(`/${lang}${p}/`);
  const navClass = (active: boolean) =>
    cn("h-9 px-3 text-[0.92rem] font-normal text-muted-foreground hover:text-foreground", active && "bg-accent text-foreground");

  return (
    <header style={{ viewTransitionName: "site-header" }} className="dark dark-surface sticky top-0 z-50 h-[var(--header-h)] border-b border-border bg-background text-foreground">
      <div className="mx-auto flex h-full max-w-[1240px] items-center gap-2 px-4 sm:px-6">
        <Link href={`/${lang}`} className="flex items-center gap-3 rounded-lg py-1 text-teal-100">
          <Logo />
          <span className="hidden font-heading text-[0.95rem] font-semibold text-white sm:inline">{ui.brand[lang]}</span>
        </Link>

        <nav className="ms-4 hidden items-center gap-1 lg:flex" aria-label={lang === "ar" ? "التنقل الرئيسي" : "Main"}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className={navClass(is("/week"))}>
                {ui.weeks[lang]}
                <ChevronDown data-icon="inline-end" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="dark w-[380px] p-2">
              {weeks.map((w) => (
                <DropdownMenuItem key={w.n} asChild className="items-start gap-3 rounded-xl p-3">
                  <Link href={`/${lang}/week/${w.n}`}>
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-lg">{w.emoji}</span>
                    <span className="min-w-0">
                      <span className="block text-[0.78rem] text-primary">
                        {ui.week[lang]} {w.n}
                      </span>
                      <span className="block font-heading font-semibold text-foreground">{w.title}</span>
                      <span className="block text-[0.82rem] leading-snug text-muted-foreground">{w.tagline}</span>
                    </span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Button asChild variant="ghost" className={navClass(is("/glossary"))}>
            <Link href={`/${lang}/glossary`}>{ui.glossary[lang]}</Link>
          </Button>
          <Button asChild variant="ghost" className={navClass(is("/prompts"))}>
            <Link href={`/${lang}/prompts`}>{ui.prompts[lang]}</Link>
          </Button>
        </nav>

        <div className="ms-auto flex items-center gap-1.5">
          <Button
            variant="outline"
            onClick={() => open()}
            className="h-10 gap-2 rounded-xl border-primary/30 ps-3 pe-2 text-[0.9rem] font-normal text-muted-foreground hover:text-foreground"
            aria-label={ui.ask[lang]}
          >
            <Search className="text-primary" />
            <span className="hidden sm:inline">{ui.ask[lang]}</span>
            <Kbd className="hidden md:inline-flex" dir="ltr">
              Ctrl K
            </Kbd>
          </Button>
          <Button asChild variant="ghost" className="h-10 gap-1.5 rounded-xl px-3 text-[0.9rem] font-normal text-muted-foreground hover:text-foreground">
            <Link href={`${otherLangPath(pathname, lang)}${hash}`} hrefLang={lang === "ar" ? "en" : "ar"}>
              <Languages />
              <span lang={lang === "ar" ? "en" : "ar"} className="hidden sm:inline">
                {ui.switchLang[lang]}
              </span>
            </Link>
          </Button>

          <Sheet open={sheet} onOpenChange={setSheet}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-lg" className="rounded-xl lg:hidden" aria-label={ui.openMenu[lang]}>
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side={lang === "ar" ? "right" : "left"} className="dark dark-surface w-[min(86vw,360px)] gap-0 overflow-y-auto bg-background p-4 text-foreground">
              <SheetHeader className="p-0 pb-4">
                <SheetTitle asChild>
                  <span>
                    <Logo className="text-teal-100" />
                  </span>
                </SheetTitle>
              </SheetHeader>
              <nav className="grid gap-1" aria-label={lang === "ar" ? "القائمة" : "Menu"} onClick={(e) => (e.target as HTMLElement).closest("a") && setSheet(false)}>
                <MobileLink href={`/${lang}`} icon={<Home className="size-5 text-primary" />} label={ui.home[lang]} />
                {weeks.map((w) => (
                  <Link key={w.n} href={`/${lang}/week/${w.n}`} className="flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-accent">
                    <span className="text-lg">{w.emoji}</span>
                    <span>
                      <span className="block text-[0.75rem] text-primary">
                        {ui.week[lang]} {w.n}
                      </span>
                      <span className="block font-heading font-semibold">{w.title}</span>
                    </span>
                  </Link>
                ))}
                <Separator className="my-2" />
                <MobileLink href={`/${lang}/glossary`} icon={<BookOpenText className="size-5 text-primary" />} label={ui.glossary[lang]} />
                <MobileLink href={`/${lang}/prompts`} icon={<Sparkles className="size-5 text-primary" />} label={ui.prompts[lang]} />
                <MobileLink href={`/${lang}/ask`} icon={<Search className="size-5 text-primary" />} label={ui.ask[lang]} />
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function MobileLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link href={href} className="flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-accent">
      {icon}
      {label}
    </Link>
  );
}
