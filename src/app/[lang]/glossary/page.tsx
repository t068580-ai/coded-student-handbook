import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang as rootLang } from "next/root-params";
import { terms } from "@/content";
import { isLang, ui } from "@/lib/i18n";
import { PageCrumbs } from "@/components/PageCrumbs";
import { PageTransition } from "@/components/motion/PageTransition";
import { GlossaryList } from "@/components/filters/GlossaryList";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await rootLang();
  return isLang(lang) ? { title: ui.glossary[lang] } : {};
}

export default async function GlossaryPage() {
  const lang = await rootLang();
  if (!isLang(lang)) notFound();
  return (
    <PageTransition>
      <div className="mx-auto max-w-[1240px] px-4 pt-8 pb-20 sm:px-6">
        <PageCrumbs items={[{ label: ui.home[lang], href: `/${lang}` }, { label: ui.glossary[lang] }]} />
        <h1 className="enter display mt-6 text-[2.4rem] text-foreground sm:text-[3rem]">{ui.glossary[lang]}</h1>
        <p className="mt-2 mb-6 max-w-2xl text-[1.05rem] text-muted-foreground">
          {lang === "ar"
            ? `كل مصطلحات الأسابيع الأربعة (${terms.length} مصطلحًا) بتعريف بسيط، مع رابط للدرس الذي يشرحه.`
            : `Every term from the four weeks (${terms.length}) with a simple definition and a link to the lesson that explains it.`}
        </p>
        <GlossaryList terms={terms} lang={lang} />
      </div>
    </PageTransition>
  );
}
