import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpenText, MessageCircleQuestion, Sparkles } from "lucide-react";
import { lang as rootLang } from "next/root-params";
import { faqs, stats, terms, weeks, allPrompts } from "@/content";
import { isLang, ui } from "@/lib/i18n";
import { weekCover } from "@/lib/media";
import { lessonKey } from "@/lib/keys";
import { Button } from "@/components/ui/button";
import { HeroMedia } from "@/components/home/HeroMedia";
import { AskBar } from "@/components/home/AskBar";
import { Roadmap, type RoadmapWeek } from "@/components/home/Roadmap";
import { VizBlock } from "@/components/viz/VizBlock";
import { LessonsProgress } from "@/components/progress/ProgressUI";
import { Reveal } from "@/components/motion/Reveal";
import { Count } from "@/components/motion/Count";
import { Marquee } from "@/components/motion/Marquee";
import { PageTransition } from "@/components/motion/PageTransition";
import { FORWARD } from "@/lib/transitions";

/** The tools the four weeks are built on (every name appears in the handbook). */
const TOOLS = ["Claude Code", "Claude Design", "GitHub", "Vercel", "Expo", "OpenRouter", "Supabase", "MCP", "MyFatoorah", "KNET", "Sentry", "OWASP"];
const step = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default async function HomePage() {
  const lang = await rootLang();
  if (!isLang(lang)) notFound();

  const chips = [faqs.find((f) => f.week === 1), faqs.find((f) => f.week === 2), faqs.find((f) => f.week === 3), faqs.find((f) => f.week === 4)]
    .filter((f): f is NonNullable<typeof f> => !!f)
    .map((f) => f.q[lang]);

  const roadmap: RoadmapWeek[] = weeks.map((w) => ({
    n: w.n,
    emoji: w.emoji,
    title: w.title[lang],
    tagline: w.tagline[lang],
    goal: w.goal[lang],
    skills: w.skills.map((s) => s[lang]),
    cover: weekCover[w.n],
    lessonKeys: w.lessons.map((l) => lessonKey(w.n, l.slug)),
  }));
  const allKeys = roadmap.flatMap((w) => w.lessonKeys);

  return (
    <PageTransition>
      {/* HERO: the text column takes clicks, everything around it belongs to the 3D scene behind */}
      <section
        data-hero
        className="dark dark-surface relative isolate flex min-h-[calc(100svh-var(--header-h))] touch-pan-y touch-pinch-zoom items-center overflow-hidden bg-background text-foreground lg:max-h-[900px]"
      >
        <HeroMedia lang={lang} weeks={weeks.map((w) => ({ n: w.n, title: w.title[lang] }))} />
        <div className="pointer-events-none relative mx-auto w-full max-w-[1240px] px-4 py-16 sm:px-6">
          <div className="pointer-events-auto max-w-2xl">
            <p style={step(0)} className="enter inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-ink-950/50 px-3 py-1 text-[0.82rem] text-teal-100/80">
              <Sparkles className="size-4 text-primary" />
              {ui.bootcamp[lang]}
            </p>
            <h1 style={step(1)} className="enter display mt-5 text-[2.6rem] text-white sm:text-[3.6rem] lg:text-[4.4rem]">
              {lang === "ar" ? (
                <>
                  دليل الطالب
                  <br />
                  <span className="text-teal-300">التفاعلي</span>
                </>
              ) : (
                <>
                  The interactive
                  <br />
                  <span className="text-teal-300">student handbook</span>
                </>
              )}
            </h1>
            <p style={step(2)} className="enter count-now mt-5 max-w-xl text-[1.08rem] leading-relaxed text-teal-50/80 sm:text-[1.15rem]">
              {lang === "ar" ? (
                <>
                  كل ما نتعلّمه في مكان واحد: <Count to={stats.lessons} className="font-semibold text-white" /> درسًا مشروحًا بالرسوم والأمثلة،{" "}
                  <Count to={stats.prompts} className="font-semibold text-white" /> طلبًا جاهزًا للنسخ، و<Count to={stats.terms} className="font-semibold text-white" /> مصطلحًا. اسأل أي
                  سؤال واحصل على الجواب من الدليل.
                </>
              ) : (
                <>
                  Everything we cover, in one place: <Count to={stats.lessons} className="font-semibold text-white" /> illustrated lessons,{" "}
                  <Count to={stats.prompts} className="font-semibold text-white" /> copy-ready prompts and <Count to={stats.terms} className="font-semibold text-white" /> terms. Ask any
                  question and get the answer from the handbook.
                </>
              )}
            </p>
            <div style={step(3)} className="enter mt-7">
              <AskBar lang={lang} chips={chips} />
            </div>
            <div style={step(4)} className="enter mt-7 flex flex-wrap items-center gap-3">
              <Button asChild className="h-11 rounded-xl px-5 text-[0.95rem]">
                <Link href={`/${lang}/week/1`} transitionTypes={FORWARD}>
                  {ui.start[lang]}
                  <ArrowRight data-icon="inline-end" className="rtl:rotate-180" />
                </Link>
              </Button>
              <LessonsProgress keys={allKeys} lang={lang} className="max-w-[220px]" dark />
            </div>
          </div>
        </div>
      </section>

      {/* TOOLS OF THE COURSE */}
      <div className="dark dark-surface border-y border-white/10 bg-ink-900">
        <Marquee items={TOOLS} label={lang === "ar" ? "أدوات المعسكر" : "The tools of the bootcamp"} />
      </div>

      {/* ROADMAP */}
      <section className="mx-auto max-w-[1240px] px-4 py-20 sm:px-6 sm:py-28">
        <Reveal className="mb-14 max-w-2xl">
          <h2 className="display text-[2.1rem] text-foreground sm:text-[2.8rem]">{lang === "ar" ? "أربعة أسابيع، من فكرة إلى تطبيق حقيقي" : "Four weeks, from idea to a real app"}</h2>
          <p className="mt-3 text-[1.05rem] text-muted-foreground">
            {lang === "ar"
              ? "كل أسبوع يضيف طبقة: الواجهة، ثم الاتصال بالعالم، ثم البيانات، ثم الدفع والأمان والمراقبة."
              : "Each week adds a layer: the interface, then talking to the world, then data, then payments, security and monitoring."}
          </p>
        </Reveal>
        <Roadmap weeks={roadmap} lang={lang} />
      </section>

      {/* THE BIG PICTURE */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.8fr_1.6fr] lg:items-center">
          <Reveal>
            <h2 className="display text-[2rem] text-foreground sm:text-[2.5rem]">{lang === "ar" ? "الصورة الكبيرة: كل تطبيق مطعم" : "The big picture: every app is a restaurant"}</h2>
            <p className="mt-4 text-[1.05rem] text-muted-foreground">
              {lang === "ar"
                ? "الواجهة هي الصالة، والـ API هو النادل، والخادم هو المطبخ، وقاعدة البيانات هي الثلاجة. هذا التشبيه يرافقك في الأسابيع الأربعة."
                : "The front end is the dining room, the API is the waiter, the back end is the kitchen and the database is the fridge. This picture follows you through all four weeks."}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <VizBlock id="restaurant" lang={lang} />
          </Reveal>
        </div>
      </section>

      {/* THE ONE RULE */}
      <section data-spot style={{ "--spot-size": "520px", "--spot-alpha": "12%" } as React.CSSProperties} className="dark dark-surface cover-bg relative overflow-hidden text-foreground">
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden />
        <Reveal className="relative z-[2] mx-auto max-w-[1240px] px-4 py-24 sm:px-6">
          <p className="text-[0.95rem] font-semibold text-primary">{ui.oneRule[lang]}</p>
          <blockquote className="display mt-4 max-w-4xl text-[2rem] leading-tight text-white sm:text-[3rem]">
            {lang === "ar" ? (
              <>
                الواجهة يتحكم بها <span className="mark-sweep text-rose-300">المستخدم</span>.
                <br />
                الخادم تتحكم به <span className="mark-sweep text-teal-300">أنت</span>.
              </>
            ) : (
              <>
                Your frontend is controlled by the <span className="mark-sweep text-rose-300">user</span>.
                <br />
                Your backend is controlled by <span className="mark-sweep text-teal-300">you</span>.
              </>
            )}
          </blockquote>
          <p className="mt-6 max-w-2xl text-[1.05rem] text-teal-50/75">
            {lang === "ar"
              ? "الأسعار والهوية والمفاتيح والصلاحيات: أي شيء يرسله المتصفح يمكن تغييره. الخادم وحده مَن يُوثق به."
              : "Prices, identity, keys, permissions: anything the browser sends, the user can change. Only the server can be trusted."}
          </p>
          <Button asChild variant="outline" className="mt-8 h-11 rounded-xl px-5">
            <Link href={`/${lang}/week/4/never-trust-browser`} transitionTypes={FORWARD}>
              {ui.readLesson[lang]}
              <ArrowRight data-icon="inline-end" className="rtl:rotate-180" />
            </Link>
          </Button>
        </Reveal>
      </section>

      {/* TOOLS */}
      <Reveal as="section" stagger className="mx-auto grid max-w-[1240px] gap-4 px-4 py-20 sm:px-6 lg:grid-cols-[1.3fr_1fr]">
        <Link
          href={`/${lang}/ask`}
          data-spot
          data-tilt="3"
          className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 transition-shadow hover:shadow-[0_24px_50px_-30px_rgba(2,13,21,0.45)] sm:p-9"
        >
          <MessageCircleQuestion className="size-9 text-primary transition-transform duration-500 ease-out group-hover:-rotate-12 group-hover:scale-110" />
          <h2 className="display mt-4 text-[1.8rem] text-foreground">{ui.ask[lang]}</h2>
          <p className="mt-2 max-w-md text-muted-foreground">
            {lang === "ar"
              ? `اكتب سؤالك بالعربي أو الإنجليزي أو حتى باللهجة، وسيجد لك الجواب من ${stats.faqs} سؤالًا شائعًا و${stats.lessons} درسًا.`
              : `Ask in Arabic, English or dialect, and it finds the answer across ${stats.faqs} common questions and ${stats.lessons} lessons.`}
          </p>
          <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-primary">
            {lang === "ar" ? "اسأل الآن" : "Ask now"}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </span>
        </Link>
        <div className="grid gap-4">
          <Link href={`/${lang}/glossary`} data-spot className="group relative flex items-center gap-5 overflow-hidden rounded-3xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
            <BookOpenText className="size-8 shrink-0 text-primary transition-transform duration-500 ease-out group-hover:scale-110" />
            <span className="flex-1">
              <span className="block font-heading text-[1.2rem] font-semibold text-foreground">{ui.glossary[lang]}</span>
              <span className="block text-[0.92rem] text-muted-foreground">
                <Count to={terms.length} /> {ui.terms[lang]}
              </span>
            </span>
            <ArrowRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Link>
          <Link href={`/${lang}/prompts`} data-spot className="group relative flex items-center gap-5 overflow-hidden rounded-3xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
            <Sparkles className="size-8 shrink-0 text-primary transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-12" />
            <span className="flex-1">
              <span className="block font-heading text-[1.2rem] font-semibold text-foreground">{ui.prompts[lang]}</span>
              <span className="block text-[0.92rem] text-muted-foreground">
                <Count to={allPrompts.length} /> {ui.promptsCount[lang]}
              </span>
            </span>
            <ArrowRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Link>
        </div>
      </Reveal>
    </PageTransition>
  );
}
