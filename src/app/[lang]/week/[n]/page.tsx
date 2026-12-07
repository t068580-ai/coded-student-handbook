import type { Metadata } from "next";
import { ViewTransition } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { lang as rootLang } from "next/root-params";
import { ArrowRight, BookOpenText, Clock, FileText } from "lucide-react";
import { faqs, getWeek, terms, weeks } from "@/content";
import { isLang, ui } from "@/lib/i18n";
import { lessonKey } from "@/lib/keys";
import { readingMinutes } from "@/lib/text";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Rich } from "@/components/Rich";
import { PageCrumbs } from "@/components/PageCrumbs";
import { Week3D } from "@/components/three/Scenes";
import { DoneMark, LessonsProgress } from "@/components/progress/ProgressUI";
import { WeekSkeleton } from "@/components/Skeletons";
import { Reveal } from "@/components/motion/Reveal";
import { StreamedPage } from "@/components/motion/PageTransition";
import { FORWARD } from "@/lib/transitions";

const step = (i: number) => ({ "--i": i }) as React.CSSProperties;

export function generateStaticParams() {
  return weeks.map((w) => ({ n: String(w.n) }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/week/[n]">): Promise<Metadata> {
  const [{ n }, lang] = await Promise.all([params, rootLang()]);
  const w = getWeek(Number(n));
  if (!w || !isLang(lang)) return {};
  return { title: `${ui.week[lang]} ${w.n} · ${w.title[lang]}`, description: w.goal[lang] };
}

export default function WeekPage({ params }: PageProps<"/[lang]/week/[n]">) {
  return (
    <StreamedPage fallback={<WeekSkeleton />}>
      <WeekView params={params} />
    </StreamedPage>
  );
}

async function WeekView({ params }: { params: PageProps<"/[lang]/week/[n]">["params"] }) {
  const [{ n }, lang] = await Promise.all([params, rootLang()]);
  if (!isLang(lang)) notFound();
  const week = getWeek(Number(n));
  if (!week) notFound();

  const keys = week.lessons.map((l) => lessonKey(week.n, l.slug));
  const weekFaqs = faqs.filter((f) => f.week === week.n);
  const weekTerms = terms.filter((t) => t.week === week.n);

  return (
    <>
      <section className="dark dark-surface cover-bg relative isolate overflow-hidden text-foreground">
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden />
        {/* the text column takes clicks; the rest of the cover belongs to the 3D scene */}
        <div className="pointer-events-none relative z-10 mx-auto max-w-[1240px] px-4 pt-8 pb-4 sm:px-6 lg:min-h-[520px] lg:pb-20">
          <div className="pointer-events-auto w-fit">
            <PageCrumbs items={[{ label: ui.home[lang], href: `/${lang}` }, { label: `${ui.week[lang]} ${week.n}` }]} />
          </div>
          <div className="pointer-events-auto mt-10 max-w-xl">
            <p style={step(0)} className="enter text-[0.95rem] font-semibold text-primary">
              <span className="animate-bob inline-block">{week.emoji}</span> {ui.week[lang]} {week.n}
            </p>
            <h1 style={step(1)} className="enter display mt-2 text-[2.6rem] text-white sm:text-[3.4rem]">
              {week.title[lang]}
            </h1>
            <p style={step(2)} className="enter mt-3 text-[1.15rem] text-teal-50/85">
              {week.tagline[lang]}
            </p>
            <p style={step(3)} className="enter mt-5 text-[1rem] text-teal-50/70">
              {week.goal[lang]}
            </p>
            <div style={step(4)} className="enter mt-5 flex flex-wrap gap-1.5">
              {week.skills.map((s) => (
                <Badge key={s.en} variant="outline" className="h-auto rounded-full border-border px-2.5 py-1 text-[0.78rem] font-normal text-teal-50/80">
                  {s[lang]}
                </Badge>
              ))}
            </div>
            <div style={step(5)} className="enter mt-7 flex flex-wrap items-center gap-5">
              <Button asChild className="h-11 rounded-xl px-5 text-[0.95rem]">
                <Link href={`/${lang}/week/${week.n}/${week.lessons[0].slug}`} transitionTypes={FORWARD}>
                  {ui.start[lang]}
                  <ArrowRight data-icon="inline-end" className="rtl:rotate-180" />
                </Link>
              </Button>
              <LessonsProgress keys={keys} lang={lang} className="max-w-[220px]" dark />
            </div>
          </div>
        </div>
        {/* a band under the text on phones, the whole end side on wide screens */}
        <div className="relative h-[300px] lg:absolute lg:inset-y-0 lg:end-0 lg:h-auto lg:w-[52%]">
          <Week3D week={week.n} hint={lang === "ar" ? "اسحب المجسم أو اضغط عليه" : "Drag it, or tap it"} />
        </div>
      </section>

      <div className="mx-auto grid max-w-[1240px] gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[1.5fr_1fr]">
        <section aria-labelledby="lessons-h">
          <h2 id="lessons-h" className="display text-[1.8rem] text-foreground">
            {ui.lessons[lang]} <span className="text-muted-foreground">· {week.lessons.length}</span>
          </h2>
          <Reveal as="ol" stagger className="mt-6 grid gap-3">
            {week.lessons.map((l, i) => (
              <li key={l.slug}>
                <Link
                  prefetch
                  href={`/${lang}/week/${week.n}/${l.slug}`}
                  transitionTypes={FORWARD}
                  data-spot
                  className="group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-border bg-card p-4 transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_16px_36px_-26px_rgba(2,13,21,0.45)] sm:p-5"
                >
                  <ViewTransition name={`lesson-icon-${week.n}-${l.slug}`} share="morph" default="none">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent text-[1.5rem] transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6">
                      {l.emoji}
                    </span>
                  </ViewTransition>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 text-[0.78rem] text-muted-foreground tabular">
                      {ui.lesson[lang]} {i + 1}
                      <span aria-hidden>·</span>
                      <Clock className="size-3.5" />
                      {readingMinutes(l.blocks, lang)} {ui.minutes[lang]}
                      <span aria-hidden>·</span>
                      <FileText className="size-3.5" />
                      {l.pages[0] === l.pages[1] ? l.pages[0] : `${l.pages[0]}–${l.pages[1]}`}
                    </span>
                    <span className="mt-0.5 block font-heading text-[1.12rem] font-semibold text-foreground group-hover:text-primary">{l.title[lang]}</span>
                    <span className="mt-1 block text-[0.93rem] text-muted-foreground">
                      <Rich text={l.summary[lang]} />
                    </span>
                  </span>
                  <DoneMark week={week.n} slug={l.slug} />
                </Link>
              </li>
            ))}
          </Reveal>
        </section>

        <Reveal as="aside" stagger className="space-y-10">
          {weekFaqs.length > 0 && (
            <section aria-labelledby="faq-h">
              <h2 id="faq-h" className="font-heading text-[1.25rem] font-semibold text-foreground">
                {ui.faq[lang]}
              </h2>
              <Accordion type="single" collapsible className="mt-4 overflow-hidden rounded-2xl border border-border bg-card">
                {weekFaqs.map((f) => (
                  <AccordionItem key={f.id} value={f.id}>
                    <AccordionTrigger className="px-4 py-3 text-start text-[0.95rem] font-medium hover:no-underline">{f.q[lang]}</AccordionTrigger>
                    <AccordionContent className="px-4 pb-4 text-[0.93rem] text-foreground/85">
                      <p>
                        <Rich text={f.a[lang]} />
                      </p>
                      <Button asChild variant="link" className="mt-1 h-auto px-0">
                        <Link href={`/${lang}/week/${week.n}/${f.lesson}`}>
                          {ui.readLesson[lang]}
                          <ArrowRight data-icon="inline-end" className="rtl:rotate-180" />
                        </Link>
                      </Button>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          )}
          <section aria-labelledby="terms-h" className="rounded-2xl border border-border bg-card p-5">
            <h2 id="terms-h" className="flex items-center gap-2 font-heading text-[1.15rem] font-semibold text-foreground">
              <BookOpenText className="size-5 text-primary" />
              {ui.glossary[lang]} · {weekTerms.length}
            </h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {weekTerms.slice(0, 18).map((t) => (
                <Badge key={t.term} variant="secondary" className="h-auto rounded-md px-2 py-1 text-[0.8rem] font-normal" dir="auto">
                  {t.term}
                </Badge>
              ))}
            </div>
            <Button asChild variant="link" className="mt-3 h-auto px-0">
              <Link href={`/${lang}/glossary?week=${week.n}`}>
                {ui.allTerms[lang]}
                <ArrowRight data-icon="inline-end" className="rtl:rotate-180" />
              </Link>
            </Button>
          </section>
        </Reveal>
      </div>
    </>
  );
}
