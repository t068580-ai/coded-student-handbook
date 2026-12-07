import type { Metadata } from "next";
import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { lang as rootLang } from "next/root-params";
import { ArrowLeft, ArrowRight, Clock, FileText } from "lucide-react";
import { getLesson, headingId, neighbours, weeks } from "@/content";
import { isLang, ui } from "@/lib/i18n";
import { lessonArt } from "@/lib/media";
import { plain, readingMinutes } from "@/lib/text";
import { Button } from "@/components/ui/button";
import { Blocks } from "@/components/blocks/Blocks";
import { Rich } from "@/components/Rich";
import { PageCrumbs } from "@/components/PageCrumbs";
import { LessonAside } from "@/components/lesson/LessonAside";
import { MarkDone } from "@/components/progress/ProgressUI";
import { LessonSkeleton } from "@/components/Skeletons";
import { ReadingProgress } from "@/components/motion/ReadingProgress";
import { Reveal } from "@/components/motion/Reveal";
import { StreamedPage } from "@/components/motion/PageTransition";
import { BACK, FORWARD } from "@/lib/transitions";
import { lessonKey } from "@/lib/keys";

export function generateStaticParams() {
  return weeks.flatMap((w) => w.lessons.map((l) => ({ n: String(w.n), lesson: l.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/week/[n]/[lesson]">): Promise<Metadata> {
  const [{ n, lesson }, lang] = await Promise.all([params, rootLang()]);
  const found = getLesson(Number(n), lesson);
  if (!found || !isLang(lang)) return {};
  return { title: found.lesson.title[lang], description: plain(found.lesson.summary[lang]) };
}

export default function LessonPage({ params }: PageProps<"/[lang]/week/[n]/[lesson]">) {
  return (
    <StreamedPage fallback={<LessonSkeleton />}>
      <Lesson params={params} />
    </StreamedPage>
  );
}

async function Lesson({ params }: { params: PageProps<"/[lang]/week/[n]/[lesson]">["params"] }) {
  const [{ n, lesson: slug }, lang] = await Promise.all([params, rootLang()]);
  if (!isLang(lang)) notFound();
  const found = getLesson(Number(n), slug);
  if (!found) notFound();
  const { week, lesson, index } = found;

  const { prev, next } = neighbours(week.n, lesson.slug);
  const art = lessonArt[`${week.n}/${lesson.slug}`];
  const toc = lesson.blocks.flatMap((b, i) => (b.kind === "heading" ? [{ id: headingId(b.text, i), label: plain(b.text[lang]) }] : []));
  const pageLabel = lesson.pages[0] === lesson.pages[1] ? `${lesson.pages[0]}` : `${lesson.pages[0]}–${lesson.pages[1]}`;
  const Back = lang === "ar" ? ArrowRight : ArrowLeft;
  const Fwd = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <article id="lesson">
      <ReadingProgress targetId="lesson" label={lang === "ar" ? "تقدّمك في قراءة الدرس" : "Reading progress"} />
      <header className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-[1240px] grid-cols-[minmax(0,1fr)] gap-8 px-4 pt-8 pb-10 sm:px-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <PageCrumbs
              items={[
                { label: ui.home[lang], href: `/${lang}` },
                { label: `${ui.week[lang]} ${week.n}`, href: `/${lang}/week/${week.n}` },
                { label: lesson.title[lang] },
              ]}
            />
            <p className="mt-8 text-[0.9rem] font-semibold text-primary">
              {ui.week[lang]} {week.n} · {ui.lesson[lang]} {index + 1} / {week.lessons.length}
            </p>
            <h1 className="display mt-2 text-[2.2rem] text-foreground sm:text-[2.9rem]">
              <ViewTransition name={`lesson-icon-${week.n}-${lesson.slug}`} share="morph" default="none">
                <span className="me-3 inline-block">{lesson.emoji}</span>
              </ViewTransition>
              {lesson.title[lang]}
            </h1>
            <p className="prose-measure mt-4 text-[1.1rem] text-muted-foreground">
              <Rich text={lesson.summary[lang]} />
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.88rem] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 tabular">
                <Clock className="size-4" />
                {readingMinutes(lesson.blocks, lang)} {ui.minutes[lang]}
              </span>
              <span className="inline-flex items-center gap-1.5 tabular">
                <FileText className="size-4" />
                {ui.handbookPages[lang]} {pageLabel}
              </span>
            </div>
          </div>
          {art && (
            <figure className="overflow-hidden rounded-3xl border border-border bg-[#eef5f5]">
              <Image src={art.src} alt={art.alt[lang]} width={1200} height={896} priority sizes="(min-width: 1024px) 480px, 100vw" className="parallax aspect-[4/3] w-full object-cover" />
            </figure>
          )}
        </div>
      </header>

      <div className="mx-auto grid max-w-[1240px] grid-cols-[minmax(0,1fr)] gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_250px]">
        <div className="min-w-0">
          <Blocks blocks={lesson.blocks} lang={lang} />

          <Reveal className="mt-14 flex flex-col items-start gap-6 border-t border-border pt-8">
            <MarkDone week={week.n} slug={lesson.slug} lang={lang} weekKeys={week.lessons.map((l) => lessonKey(week.n, l.slug))} />
            <nav className="grid w-full gap-3 sm:grid-cols-2" aria-label={lang === "ar" ? "التنقل بين الدروس" : "Lesson navigation"}>
              {prev ? (
                <Link
                  prefetch
                  href={`/${lang}/week/${prev.week}/${prev.slug}`}
                  transitionTypes={BACK}
                  data-spot
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
                >
                  <span className="inline-flex items-center gap-1.5 text-[0.8rem] text-muted-foreground">
                    <Back className="size-4 transition-transform group-hover:-translate-x-1 rtl:group-hover:translate-x-1" /> {ui.prev[lang]}
                  </span>
                  <span className="mt-1 block font-semibold text-foreground group-hover:text-primary">
                    {prev.emoji} {prev.title[lang]}
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link
                  prefetch
                  href={`/${lang}/week/${next.week}/${next.slug}`}
                  transitionTypes={FORWARD}
                  data-spot
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card p-4 text-end transition-colors hover:border-primary/40"
                >
                  <span className="inline-flex items-center gap-1.5 text-[0.8rem] text-muted-foreground">
                    {next.week !== week.n ? `${ui.week[lang]} ${next.week} · ` : ""}
                    {ui.next[lang]} <Fwd className="size-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </span>
                  <span className="mt-1 block font-semibold text-foreground group-hover:text-primary">
                    {next.emoji} {next.title[lang]}
                  </span>
                </Link>
              )}
            </nav>
            <Button asChild variant="link" className="h-auto px-0">
              <Link href={`/${lang}/week/${week.n}`} transitionTypes={BACK}>
                <Back data-icon="inline-start" />
                {ui.backToWeek[lang]} {week.n}
              </Link>
            </Button>
          </Reveal>
        </div>
        <aside className="hidden lg:block">
          <LessonAside toc={toc} lang={lang} askAbout={plain(lesson.title[lang])} />
        </aside>
      </div>
    </article>
  );
}
