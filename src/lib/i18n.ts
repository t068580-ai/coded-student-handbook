import type { L, Lang } from "@/content/types";

export const LANGS: Lang[] = ["ar", "en"];
export const DEFAULT_LANG: Lang = "ar";

export const isLang = (v: string): v is Lang => v === "ar" || v === "en";
export const dirOf = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");
export const t = (l: L, lang: Lang) => l[lang];

/** UI strings (chrome, buttons, labels). Content strings live in src/content. */
export const ui = {
  brand: { ar: "دليل الطالب", en: "Student Handbook" },
  bootcamp: { ar: "معسكر مطوّر تطبيقات الذكاء الاصطناعي", en: "AI App Developer Bootcamp" },
  home: { ar: "الرئيسية", en: "Home" },
  weeks: { ar: "الأسابيع", en: "Weeks" },
  week: { ar: "الأسبوع", en: "Week" },
  glossary: { ar: "المصطلحات", en: "Glossary" },
  prompts: { ar: "الطلبات الجاهزة", en: "Prompts" },
  ask: { ar: "اسأل الدليل", en: "Ask the handbook" },
  askShort: { ar: "اسأل", en: "Ask" },
  searchPlaceholder: {
    ar: "اكتب سؤالك… مثل: شلون أنشر موقعي؟",
    en: "Type your question… e.g. how do I deploy my site?",
  },
  switchLang: { ar: "English", en: "العربية" },
  lessons: { ar: "الدروس", en: "Lessons" },
  lesson: { ar: "الدرس", en: "Lesson" },
  startWeek: { ar: "ابدأ الأسبوع", en: "Start the week" },
  start: { ar: "ابدأ من هنا", en: "Start here" },
  next: { ar: "التالي", en: "Next" },
  prev: { ar: "السابق", en: "Previous" },
  copy: { ar: "نسخ", en: "Copy" },
  copied: { ar: "تم النسخ", en: "Copied" },
  handbookPages: { ar: "صفحات الدليل", en: "Handbook pages" },
  page: { ar: "صفحة", en: "page" },
  pages: { ar: "صفحات", en: "pages" },
  onThisPage: { ar: "في هذا الدرس", en: "On this page" },
  checkYourself: { ar: "اختبر نفسك", en: "Check yourself" },
  correct: { ar: "إجابة صحيحة", en: "Correct" },
  wrong: { ar: "ليست هذه", en: "Not quite" },
  tryAgain: { ar: "حاول مرة أخرى", en: "Try again" },
  faq: { ar: "أسئلة شائعة", en: "Common questions" },
  readLesson: { ar: "اقرأ الدرس", en: "Read the lesson" },
  allTerms: { ar: "كل المصطلحات", en: "All terms" },
  all: { ar: "الكل", en: "All" },
  noResults: {
    ar: "لم أجد شيئًا يطابق سؤالك. جرّب كلمة أخرى، أو اختر سؤالًا من الأسئلة الشائعة.",
    en: "Nothing matched your question. Try another word, or pick one of the common questions.",
  },
  bestAnswer: { ar: "أفضل إجابة", en: "Best answer" },
  relatedLessons: { ar: "أقسام ذات صلة", en: "Related sections" },
  relatedTerms: { ar: "مصطلحات", en: "Terms" },
  relatedPrompts: { ar: "طلبات جاهزة", en: "Ready prompts" },
  popular: { ar: "أسئلة يسألها الطلبة", en: "Questions students ask" },
  minutes: { ar: "دقائق قراءة", en: "min read" },
  filterTerms: { ar: "ابحث في المصطلحات…", en: "Search terms…" },
  filterPrompts: { ar: "ابحث في الطلبات…", en: "Search prompts…" },
  footer: {
    ar: "مرجع تفاعلي لطلبة معسكر CODED. احتفظ به مفتوحًا وأنت تبني.",
    en: "An interactive reference for CODED bootcamp students. Keep it open while you build.",
  },
  oneRule: { ar: "القاعدة الذهبية", en: "The one rule" },
  keyboardHint: { ar: "للبحث السريع", en: "to search" },
  close: { ar: "إغلاق", en: "Close" },
  openMenu: { ar: "القائمة", en: "Menu" },
  prompt: { ar: "طلب جاهز", en: "Prompt" },
  pasteIn: { ar: "الصقه في Claude", en: "Paste into Claude" },
  terms: { ar: "مصطلح", en: "terms" },
  promptsCount: { ar: "طلب", en: "prompts" },
  lessonsCount: { ar: "درس", en: "lessons" },
  backToWeek: { ar: "العودة للأسبوع", en: "Back to the week" },
  notFound: { ar: "الصفحة غير موجودة", en: "Page not found" },
  notFoundBody: {
    ar: "الرابط الذي فتحته غير موجود. ارجع للرئيسية أو اسأل الدليل.",
    en: "This link doesn't exist. Go back home or ask the handbook.",
  },
  fromLesson: { ar: "من درس", en: "From" },
  replay: { ar: "أعد التشغيل", en: "Replay" },
} satisfies Record<string, L>;

export const lhref = (lang: Lang, path = "") => `/${lang}${path}`;
