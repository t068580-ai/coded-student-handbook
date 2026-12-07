import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang as rootLang } from "next/root-params";
import { MessageCircleQuestion } from "lucide-react";
import { isLang, ui } from "@/lib/i18n";
import { PageCrumbs } from "@/components/PageCrumbs";
import { PageTransition } from "@/components/motion/PageTransition";
import { AskPage } from "@/components/search/AskPage";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await rootLang();
  return isLang(lang) ? { title: ui.ask[lang] } : {};
}

export default async function Ask() {
  const lang = await rootLang();
  if (!isLang(lang)) notFound();
  return (
    <PageTransition>
      <div className="mx-auto max-w-[900px] px-4 pt-8 pb-20 sm:px-6">
        <PageCrumbs items={[{ label: ui.home[lang], href: `/${lang}` }, { label: ui.ask[lang] }]} />
        <div className="mt-6 flex items-center gap-3">
          <MessageCircleQuestion className="size-9 text-primary" />
          <h1 className="display text-[2.4rem] text-foreground sm:text-[3rem]">{ui.ask[lang]}</h1>
        </div>
        <p className="mt-2 mb-8 max-w-2xl text-[1.05rem] text-muted-foreground">
          {lang === "ar"
            ? "اكتب سؤالك كما تقوله: بالعربي أو الإنجليزي أو باللهجة. الدليل يبحث في الأسئلة الشائعة والدروس والمصطلحات والطلبات الجاهزة."
            : "Ask the way you’d say it — Arabic, English or dialect. The handbook searches common questions, lessons, terms and ready prompts."}
        </p>
        <AskPage lang={lang} />
      </div>
    </PageTransition>
  );
}
