import type { L } from "@/content/types";

/** Illustrations generated with KIE (nano-banana-pro), one per handbook metaphor. Key: `${week}/${lessonSlug}`. */
export const lessonArt: Record<string, { src: string; alt: L }> = {
  "2/git-github": {
    src: "/media/analogy-git.webp",
    alt: { ar: "كاميرا تلتقط نقاط حفظ، ثم ألبوم مشترك، ثم واجهة متجر: Git و GitHub و Vercel", en: "A camera taking save points, a shared album and a shop window: Git, GitHub and Vercel" },
  },
  "2/apis": {
    src: "/media/analogy-waiter.webp",
    alt: { ar: "روبوت نادل يحمل البيانات بين التطبيق (الصالة) والخادم (المطبخ)", en: "A robot waiter carrying data between the app (dining room) and the server (kitchen)" },
  },
  "2/ai-in-app": {
    src: "/media/analogy-openrouter.webp",
    alt: { ar: "بوابة واحدة تصل تطبيقك بمطاعم كثيرة من النماذج: OpenRouter", en: "One door connecting your app to many model restaurants: OpenRouter" },
  },
  "3/where-data-lives": {
    src: "/media/analogy-lunchbox.webp",
    alt: { ar: "علبة غداء صغيرة بجانب لابتوب: التخزين المحلي، وفي الخلف ثلاجة الخادم", en: "A small lunchbox next to a laptop: local storage, with the server fridge behind" },
  },
  "3/supabase": {
    src: "/media/analogy-fridge.webp",
    alt: { ar: "ثلاجة برفوف مرتبة تصل إليها كل الأجهزة: قاعدة البيانات", en: "A fridge with tidy shelves that every device reaches: the database" },
  },
  "3/storage": {
    src: "/media/analogy-coatcheck.webp",
    alt: { ar: "غرفة معاطف تحفظ الملفات وتعطيك تذكرة (رابط)", en: "A coat check that keeps the files and hands you a ticket (the link)" },
  },
  "3/edge-functions": {
    src: "/media/analogy-teller.webp",
    alt: { ar: "موظف بنك خلف الزجاج والمفتاح داخل الخزنة: edge function و Secrets", en: "A bank teller behind glass with the key in the safe: edge function and Secrets" },
  },
  "3/auth-rls": {
    src: "/media/analogy-guard.webp",
    alt: { ar: "حارس عند الباب يتحقق من الهوية، وفي الداخل لكل شخص طاولته: Auth و RLS", en: "A guard checking ID at the door, each person reaching only their own table inside: Auth and RLS" },
  },
  "3/plan-first": {
    src: "/media/analogy-brochure.webp",
    alt: { ar: "كتيّب مواصفات سيارة بجانب نموذج سيارة: ملف PRD", en: "A car brochure next to a model car: the PRD" },
  },
  "4/payments": {
    src: "/media/analogy-cashier.webp",
    alt: { ar: "أمين صندوق عند جهاز الدفع متصل بالبنك: بوابة الدفع", en: "A cashier at a payment terminal connected to the bank: the payment gateway" },
  },
  "4/never-trust-browser": {
    src: "/media/analogy-nevertrust.webp",
    alt: { ar: "يد تغيّر ملصق السعر في المتصفح، والكاشير يتحقق من دفتر الأسعار المقفل: لا تثق بالمتصفح", en: "A hand swapping a price tag in the browser while the cashier checks the locked price book: never trust the browser" },
  },
  "4/sentry": {
    src: "/media/analogy-smokealarm.webp",
    alt: { ar: "جهاز إنذار حريق يلتقط عطلًا يخرج من الهاتف: Sentry", en: "A smoke alarm catching a bug rising from a phone: Sentry" },
  },
};

export const weekCover: Record<number, string> = {
  1: "/media/cover-w1.webp",
  2: "/media/cover-w2.webp",
  3: "/media/cover-w3.webp",
  4: "/media/cover-w4.webp",
};

export const heroMedia = { poster: "/media/hero-poster.webp", video: "/media/hero-loop.mp4" };
