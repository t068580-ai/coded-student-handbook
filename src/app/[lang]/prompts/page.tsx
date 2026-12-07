import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang as rootLang } from "next/root-params";
import { allPrompts } from "@/content";
import { isLang, ui } from "@/lib/i18n";
import { PageCrumbs } from "@/components/PageCrumbs";
import { PageTransition } from "@/components/motion/PageTransition";
import { PromptList } from "@/components/filters/PromptList";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await rootLang();
  return isLang(lang) ? { title: ui.prompts[lang] } : {};
}

export default async function PromptsPage() {
  const lang = await rootLang();
  if (!isLang(lang)) notFound();
  return (
    <PageTransition>
      <div className="mx-auto max-w-[1240px] px-4 pt-8 pb-20 sm:px-6">
        <PageCrumbs items={[{ label: ui.home[lang], href: `/${lang}` }, { label: ui.prompts[lang] }]} />
        <h1 className="enter display mt-6 text-[2.4rem] text-foreground sm:text-[3rem]">{ui.prompts[lang]}</h1>
        <p className="mt-2 mb-6 max-w-2xl text-[1.05rem] text-muted-foreground">
          {lang === "ar"
            ? `كل الطلبات (prompts) من الدليل، كما هي بالإنجليزي، جاهزة للنسخ واللصق في Claude أو Claude Code. (${allPrompts.length} طلبًا)`
            : `Every prompt in the handbook, word for word, ready to copy into Claude or Claude Code. (${allPrompts.length} prompts)`}
        </p>
        <PromptList prompts={allPrompts} lang={lang} />
      </div>
    </PageTransition>
  );
}
