import type { Faq, Lesson, Term, Week } from "./types";

/**
 * Week 3 · The Data Architect · مهندس البيانات — handbook PDF pages 70–121.
 * Lessons follow the handbook order; glossary = pages 119–121.
 */

/* ------------------------------------------------------------------ */
/* 1 · Overview (p 72)                                                 */
/* ------------------------------------------------------------------ */

const overview: Lesson = {
  slug: "overview",
  emoji: "🧊",
  title: { ar: "الأسبوع خطوة بخطوة", en: "This week, step by step" },
  summary: {
    ar: "الأسبوع الثالث هو الثلاجة: مشروع واحد طوال الأسبوع، وكل يوم نضيف إليه طبقة: قاعدة بيانات، ثم MCP، ثم الملفات، ثم المفاتيح، ثم تسجيل الدخول.",
    en: "Week 3 is the fridge: one project all week, and each day adds a layer: database, MCP, files, secrets, then logins.",
  },
  pages: [72, 72],
  keywords: [
    "week 3", "الأسبوع الثالث", "overview", "نظرة عامة", "Budget Tracker", "Gym Tracker", "Event Platform",
    "متتبع الميزانية", "متتبع التمارين", "منصة فعاليات", "Day 7", "Day 8", "Day 9", "وش ندرس هالأسبوع",
    "مشروع الأسبوع", "fridge", "الثلاجة", "Supabase",
  ],
  blocks: [
    {
      kind: "lead",
      text: {
        ar: "**الأسبوع الثالث هو الثلاجة.** مشروع واحد للأسبوع كله: متتبّع ميزانية، أو متتبّع تمارين، أو منصة فعاليات. وكل يوم نضيف إليه طبقة جديدة.",
        en: "**Week 3 is the fridge.** One project for the whole week: a Budget Tracker, a Gym Tracker or an Event Platform. Each day adds one layer to it.",
      },
    },
    {
      kind: "cards",
      title: { ar: "اختر مشروعًا واحدًا للأسبوع كله", en: "Pick one project for the whole week" },
      items: [
        {
          emoji: "💰",
          title: { ar: "متتبّع الميزانية · Budget Tracker", en: "Budget Tracker" },
          text: {
            ar: "مصاريفك: العنوان والتصنيف والمبلغ والتاريخ، مع صورة الفاتورة.",
            en: "Your spending: title, category, amount and date, with a receipt photo.",
          },
        },
        {
          emoji: "🏋️",
          title: { ar: "متتبّع التمارين · Gym Tracker", en: "Gym Tracker" },
          text: {
            ar: "تمارينك: الأوزان والمجموعات، مع صورة لتقدّمك.",
            en: "Your workouts: weights and sets, with a progress photo.",
          },
        },
        {
          emoji: "🎟️",
          title: { ar: "منصة الفعاليات · Event Platform", en: "Event Platform" },
          text: {
            ar: "فعاليات بعنوان ومكان ووصف، مع صورة إعلان (banner).",
            en: "Events with a title, a place and a description, with a banner.",
          },
        },
      ],
    },
    {
      kind: "flow",
      title: { ar: "خمس طبقات، واحدة بعد الأخرى", en: "Five layers, one after another" },
      nodes: [
        { emoji: "🧊", title: { ar: "1 · قاعدة بيانات", en: "1 · Database" }, sub: { ar: "Supabase", en: "Supabase" } },
        { emoji: "🔌", title: { ar: "2 · MCP", en: "2 · MCP" }, sub: { ar: "Claude يصل إليها", en: "Claude gets hands" } },
        { emoji: "🖼️", title: { ar: "3 · الملفات", en: "3 · Files" }, sub: { ar: "Storage", en: "Storage" } },
        { emoji: "🔑", title: { ar: "4 · المفاتيح", en: "4 · Secrets" }, sub: { ar: "edge function", en: "edge function" } },
        { emoji: "💂", title: { ar: "5 · تسجيل الدخول", en: "5 · Logins" }, sub: { ar: "Auth + RLS", en: "Auth + RLS" } },
      ],
    },
    {
      kind: "table",
      title: { ar: "ماذا نضيف كل يوم؟", en: "What we add each day" },
      columns: [
        { ar: "اليوم", en: "Day" },
        { ar: "ما أضفناه", en: "What we added" },
        { ar: "ماذا يعني", en: "What it means" },
      ],
      rows: [
        [
          { ar: "اليوم 7", en: "Day 7" },
          { ar: "قاعدة بيانات + ربط Claude بها (MCP)", en: "A database + Claude connected to it (MCP)" },
          { ar: "تبقى بياناتك متاحة على كل الأجهزة.", en: "Your data stays, on every device." },
        ],
        [
          { ar: "اليوم 8", en: "Day 8" },
          { ar: "Storage + edge function", en: "Storage + an edge function" },
          { ar: "تُحفظ الملفات، وتبقى المفاتيح على الخادم.", en: "Files are kept. Keys stay on a server." },
        ],
        [
          { ar: "اليوم 9", en: "Day 9" },
          { ar: "تسجيل الدخول + أمان الصفوف (Row Level Security)", en: "Logins + Row Level Security" },
          { ar: "كل صف له صاحب.", en: "Every row has an owner." },
        ],
      ],
    },
    {
      kind: "checklist",
      title: { ar: "في النهاية… تطبيقك الآن:", en: "By the end, your app now…" },
      items: [
        { ar: "يحفظ البيانات بشكل دائم.", en: "Remembers data for good." },
        { ar: "يحفظ الملفات مثل الصور والفواتير.", en: "Stores files like photos and receipts." },
        { ar: "يشغّل الذكاء الاصطناعي على خادم، مع إخفاء المفتاح.", en: "Runs AI on a server, with the key hidden." },
        {
          ar: "يعرف مستخدميه، ويعرض لكل واحد منهم بياناته فقط.",
          en: "Knows who its users are, and shows each one only their own data.",
        },
      ],
    },
    {
      kind: "callout",
      tone: "info",
      emoji: "➕",
      text: {
        ar: "وفي آخر الأسبوع **جلسة إضافية:** التخطيط قبل البناء (PRD و PLAN و CLAUDE.md)، والمهارات (Skills) مثل `app-planner` و Impeccable.",
        en: "The week ends with an **extra session:** plan before you build (PRD, PLAN, CLAUDE.md), and skills such as `app-planner` and Impeccable.",
      },
    },
    {
      kind: "quiz",
      question: { ar: "ماذا نضيف إلى المشروع في اليوم 8؟", en: "What do we add to the project on Day 8?" },
      options: [
        { ar: "تسجيل الدخول + RLS", en: "Logins + RLS" },
        { ar: "قاعدة بيانات + MCP", en: "A database + MCP" },
        { ar: "Storage + edge function", en: "Storage + an edge function" },
      ],
      answer: 2,
      explain: {
        ar: "اليوم 7: قاعدة البيانات و MCP. اليوم 8: الملفات في Storage والمفتاح على الخادم عبر edge function. اليوم 9: تسجيل الدخول و RLS.",
        en: "Day 7: database and MCP. Day 8: files in Storage and the key on a server through an edge function. Day 9: logins and RLS.",
      },
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 2 · Where data lives (pp 73–75)                                     */
/* ------------------------------------------------------------------ */

const whereDataLives: Lesson = {
  slug: "where-data-lives",
  emoji: "🍱",
  title: { ar: "أين تُحفظ البيانات؟", en: "Where data lives" },
  summary: {
    ar: "في الصفحة، أو على هذا الجهاز (التخزين المحلي)، أو على خادم. اختبار «نعم» الأربع يخبرك متى تكفي علبة الغداء، ومتى تحتاج إلى الثلاجة. ولا تثق بالجهاز أبدًا.",
    en: "In the page, on this device (local storage), or on a server. The four-yeses test tells you when the lunchbox is enough and when you need the fridge. And never trust the device.",
  },
  pages: [73, 75],
  keywords: [
    "local storage", "localStorage", "التخزين المحلي", "علبة الغداء", "lunchbox", "refresh", "تحديث الصفحة",
    "السلة تختفي", "cart", "DevTools", "Inspect", "Application", "four yeses", "never trust the device",
    "لا تثق بالجهاز", "وين تنحفظ البيانات", "5 MB", "ليش السلة فضت",
  ],
  blocks: [
    {
      kind: "lead",
      text: {
        ar: "أضف ثلاثة منتجات إلى السلة، ثم حدّث الصفحة. **السلة فارغة؛ لقد نسيت الصفحة.** البيانات يمكن أن تعيش في ثلاثة أماكن، ولكل مكان حدوده.",
        en: "Add three things to a cart. Refresh. **The cart is empty. The page forgot.** Data can live in three places, and each one has its limits.",
      },
    },
    {
      kind: "cards",
      title: { ar: "ثلاثة أماكن للبيانات", en: "Three places data can live" },
      items: [
        {
          emoji: "📄",
          title: { ar: "في الصفحة", en: "In the page" },
          text: { ar: "تختفي عند التحديث.", en: "Gone when you refresh." },
        },
        {
          emoji: "💻",
          title: { ar: "على هذا الجهاز", en: "On this device" },
          text: { ar: "تبقى في هذا المتصفح فقط.", en: "Stays in this browser only." },
        },
        {
          emoji: "🧊",
          title: { ar: "على خادم", en: "On a server" },
          text: { ar: "تصل إليها كل الأجهزة.", en: "Every device reaches it." },
        },
      ],
    },
    { kind: "viz", id: "data-places" },
    {
      kind: "analogy",
      emoji: "🍱",
      title: { ar: "التخزين المحلي: علبة غداء لكل موقع", en: "Local storage: a lunchbox for each website" },
      text: {
        ar: "يحفظ المتصفح علبة صغيرة لكل موقع على جهازك. تبقى العلبة حتى لو حدّثت الصفحة، بل حتى لو أغلقت المتصفح. اسمها الحقيقي: `localStorage`، وحجمها نحو 5 MB لكل موقع.",
        en: "Your browser keeps a small box for every website, on this device. It stays after a refresh, even after you close the browser. Its real name: `localStorage`, about 5 MB per site.",
      },
    },
    {
      kind: "prompt",
      title: { ar: "احفظ السلة بعد التحديث", en: "Keep the cart after a refresh" },
      text: "Keep the cart in local storage, so it stays after a refresh. Explain in simple words what you changed.",
    },
    {
      kind: "callout",
      tone: "tip",
      emoji: "👀",
      text: {
        ar: "**شاهده بنفسك:** انقر بالزر الأيمن ← Inspect ← Application ← Local Storage ← موقعك. سترى اسمًا (`cart`) وقيمته محفوظة كنص.",
        en: "**See it yourself:** Right-click → Inspect → Application → Local Storage → your site. A label (`cart`) and its value, as text.",
      },
    },
    { kind: "heading", text: { ar: "اختبار «نعم» الأربع", en: "The four-yeses test" } },
    {
      kind: "table",
      title: { ar: "أربع إجابات «نعم» ← التخزين المحلي", en: "Four yeses → local storage" },
      columns: [
        { ar: "السؤال", en: "Ask" },
        { ar: "السلة", en: "Cart" },
        { ar: "منتجات المتجر", en: "Shop’s products" },
      ],
      rows: [
        [{ ar: "صغيرة؟", en: "Small?" }, { ar: "✅", en: "✅" }, { ar: "❌", en: "❌" }],
        [
          { ar: "لهذا الشخص، على هذا الجهاز فقط؟", en: "Only for this person, on this device?" },
          { ar: "✅", en: "✅" },
          { ar: "❌ الجميع يحتاجها", en: "❌ everyone needs them" },
        ],
        [{ ar: "لا بأس إن ضاعت؟", en: "Fine to lose?" }, { ar: "✅", en: "✅" }, { ar: "❌", en: "❌" }],
        [{ ar: "ليست سرية؟", en: "Not secret?" }, { ar: "✅", en: "✅" }, { ar: "✅", en: "✅" }],
      ],
    },
    {
      kind: "callout",
      tone: "success",
      emoji: "✅",
      text: {
        ar: "**مناسب لـ:** سلة الزائر، والوضع الليلي، واختيار العربية أو الإنجليزية، وآخر ما شاهدته. **إجابة «لا» واحدة ← قاعدة بيانات.**",
        en: "**Good for:** a guest’s cart, dark mode, Arabic or English, recently viewed. **One no → a database.**",
      },
    },
    { kind: "heading", text: { ar: "شاهده في أدوات المطوّر (DevTools)", en: "See it in DevTools" } },
    {
      kind: "text",
      text: {
        ar: "انقر بالزر الأيمن على الصفحة ← Inspect. هذه هي السلة محفوظة في التخزين المحلي.",
        en: "Right-click the page → Inspect. This is the cart, saved in local storage.",
      },
    },
    {
      kind: "steps",
      items: [
        { title: { ar: "تبويب Application", en: "Application tab" } },
        { title: { ar: "Local storage ← موقعك", en: "Local storage → your site" } },
        {
          title: { ar: "Key و Value", en: "Key and Value" },
          text: { ar: "السلة محفوظة كنص.", en: "The cart, saved as text." },
        },
      ],
    },
    {
      kind: "callout",
      tone: "warn",
      emoji: "🧪",
      text: {
        ar: "**جرّب:** انقر مرتين على القيمة وغيّر السعر، ثم حدّث الصفحة. ستصدّقك الصفحة! **لهذا لا تُحفظ الأسعار هنا أبدًا.**",
        en: "**Try it:** double-click the value and change the price. Refresh. The page believes you. **That’s why prices never live here.**",
      },
    },
    { kind: "heading", text: { ar: "لا تثق بالجهاز", en: "Never trust the device" } },
    {
      kind: "table",
      title: { ar: "4 اختبارات: لنختبر حدود العلبة", en: "4 tests: let’s break the lunchbox" },
      columns: [
        { ar: "الاختبار", en: "Test" },
        { ar: "ماذا حدث", en: "What happened" },
      ],
      rows: [
        [
          { ar: "1 · جهاز آخر", en: "1 · Another device" },
          { ar: "افتح المتجر من هاتفك: السلة فارغة.", en: "Open the shop on your phone: the cart is empty." },
        ],
        [
          { ar: "2 · شخص آخر", en: "2 · Another person" },
          { ar: "المالك يضيف منتجًا: لا يراه أي عميل.", en: "The owner adds a product: no customer sees it." },
        ],
        [
          { ar: "3 · غيّر السعر", en: "3 · Change it" },
          {
            ar: "DevTools ← غيّر السعر إلى 0.001 ← الدفع: 0.001 KD (فلس واحد).",
            en: "DevTools → change the price to 0.001 → checkout: 0.001 KD.",
          },
        ],
        [
          { ar: "4 · امسح البيانات", en: "4 · Clean up" },
          { ar: "Clear site data ← حدّث الصفحة: اختفت السلة.", en: "Clear site data → refresh: the cart is gone." },
        ],
      ],
    },
    {
      kind: "callout",
      tone: "danger",
      emoji: "🧪",
      text: {
        ar: "**عطر بفلس واحد.** إذا وثقت صفحة الدفع بالجهاز، يستطيع أي أحد تغيير السعر.",
        en: "**Perfume for one fils.** If the checkout trusts the device, anyone can change the price.",
      },
    },
    {
      kind: "callout",
      tone: "danger",
      emoji: "🚨",
      text: {
        ar: "**لا تثق بالجهاز أبدًا.** الأسعار والمخزون والخصومات ومَن هو المشرف: كل ما يكون عند العميل، يستطيع العميل تغييره. ولا توضع كلمات السر والمفاتيح هناك أبدًا.",
        en: "**Never trust the device.** Prices, stock, discounts, who’s an admin: anything on the customer’s side, the customer can change. Passwords and keys never go there.",
      },
    },
    {
      kind: "compare",
      title: { ar: "العلبة مقابل الثلاجة", en: "Lunchbox vs fridge" },
      left: {
        label: { ar: "التخزين المحلي", en: "Local storage" },
        emoji: "🍱",
        tone: "bad",
        points: [
          { ar: "**مَن:** هذا الجهاز فقط.", en: "**Who:** this device only." },
          { ar: "**المدة:** تختفي عندما يمسحها أحد.", en: "**How long:** gone when someone clears it." },
          { ar: "**التحكم:** العميل يستطيع تغييرها.", en: "**Control:** the customer can change it." },
          { ar: "**الحجم:** نص فقط، نحو 5 MB.", en: "**Size:** text only, about 5 MB." },
          { ar: "**الأسرار:** أبدًا.", en: "**Secrets:** never." },
        ],
      },
      right: {
        label: { ar: "قاعدة بيانات", en: "A database" },
        emoji: "🧊",
        tone: "good",
        points: [
          { ar: "**مَن:** كل الأجهزة، وكل العملاء، والمالك.", en: "**Who:** every device, every customer, the owner." },
          { ar: "**المدة:** تبقى حتى تحذفها أنت.", en: "**How long:** stays until you delete it." },
          { ar: "**التحكم:** أنت تقرّر مَن يقرأ ومَن يعدّل.", en: "**Control:** you decide who reads and changes what." },
          { ar: "**الحجم:** جداول بملايين الصفوف.", en: "**Size:** tables with millions of rows." },
          { ar: "**الأسرار:** محمية بمفاتيح وقواعد.", en: "**Secrets:** locked behind keys and rules." },
        ],
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "أيّ هذه ينجح في اختبار «نعم» الأربع ويمكن حفظه في التخزين المحلي؟",
        en: "Which of these passes the four-yeses test and can live in local storage?",
      },
      options: [
        { ar: "أسعار منتجات المتجر", en: "The shop’s product prices" },
        { ar: "اختيار المستخدم للوضع الليلي", en: "The user’s dark-mode choice" },
        { ar: "كلمة سر المشرف", en: "The admin password" },
        { ar: "طلبات كل العملاء", en: "Every customer’s orders" },
      ],
      answer: 1,
      explain: {
        ar: "الوضع الليلي صغير، ولهذا الشخص على هذا الجهاز فقط، ولا بأس إن ضاع، وليس سرًّا. أما الأسعار والطلبات فيحتاجها الجميع، وكلمة السر سرّ.",
        en: "Dark mode is small, only for this person on this device, fine to lose, and not secret. Prices and orders are needed by everyone, and a password is secret.",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "طالب غيّر السعر في DevTools ودفع 0.001 KD فقط. ما الدرس الحقيقي؟",
        en: "A student changed a price in DevTools and checked out for 0.001 KD. What is the real lesson?",
      },
      options: [
        { ar: "أخفِ DevTools عن العملاء", en: "Hide DevTools from customers" },
        { ar: "حدّث الصفحة قبل الدفع", en: "Refresh the page before checkout" },
        {
          ar: "لا تثق بالجهاز: السعر يجب أن يأتي من الخادم",
          en: "Never trust the device: the price must come from the server",
        },
        { ar: "استخدم علبة تخزين أكبر", en: "Use a bigger local storage" },
      ],
      answer: 2,
      explain: {
        ar: "كل ما يكون عند العميل يستطيع العميل تغييره. لذلك تعيش الأسعار والمخزون والخصومات على الخادم، لا في الجهاز.",
        en: "Anything on the customer’s side, the customer can change. So prices, stock and discounts live on the server, not on the device.",
      },
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 3 · Your database · Supabase (pp 76–80)                             */
/* ------------------------------------------------------------------ */

const supabase: Lesson = {
  slug: "supabase",
  emoji: "🐘",
  title: { ar: "قاعدة بياناتك: Supabase", en: "Your database: Supabase" },
  summary: {
    ar: "أنشئ ثلاجتك في Supabase، وتعرّف على الجداول والصفوف والأعمدة وأنواعها، واقرأ SQL قبل أن توافق، واعرف الفرق بين المفتاح العام والمفتاح السري.",
    en: "Make your fridge in Supabase, learn tables, rows, columns and their types, read SQL before you approve, and know the publishable key from the secret key.",
  },
  pages: [76, 80],
  keywords: [
    "Supabase", "database", "قاعدة بيانات", "الثلاجة", "table", "جدول", "row", "صف", "column", "عمود",
    "SQL", "Postgres", "Table Editor", "SQL Editor", "publishable key", "secret key", "sb_secret_",
    "شلون اسوي مشروع supabase", "free plan", "paused",
  ],
  blocks: [
    {
      kind: "lead",
      text: {
        ar: "حان وقت صنع ثلاجتك: مشروع Supabase يحفظ بياناتك على خادم، فتصل كل الأجهزة إلى الرفوف نفسها. **لن تكتب SQL بنفسك، لكنك ستقرؤه قبل أن توافق.**",
        en: "Time to make your fridge: a Supabase project that keeps your data on a server, so every device reaches the same shelves. **You won’t type SQL, but you’ll read it before you approve.**",
      },
    },
    { kind: "heading", text: { ar: "أنشئ ثلاجتك", en: "Make your fridge" } },
    {
      kind: "callout",
      tone: "info",
      emoji: "🏷️",
      text: {
        ar: "استخدم **الاسم نفسه في كل مكان:** `budget-tracker` أو `gym-tracker` أو `event-platform`.",
        en: "Use **the same name everywhere:** `budget-tracker`, `gym-tracker` or `event-platform`.",
      },
    },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "اختر مشروعك", en: "Pick your project" },
          text: {
            ar: "متتبّع الميزانية، أو متتبّع التمارين، أو منصة الفعاليات. يبقى معك طوال الأسبوع.",
            en: "Budget Tracker, Gym Tracker or Event Platform. You keep it all week.",
          },
        },
        {
          title: { ar: "سجّل في Supabase", en: "Sign up" },
          text: {
            ar: "`supabase.com` ← Continue with GitHub ← الخطة المجانية (Free plan).",
            en: "`supabase.com` → Continue with GitHub → the Free plan.",
          },
        },
        {
          title: { ar: "مشروع جديد", en: "New project" },
          text: {
            ar: "سمِّه باسم مشروعك · اختر المنطقة (region) التي يعطيك إياها المدرّب · اضغط Generate a password.",
            en: "Named after your project · the region your trainer gives you · Generate a password.",
          },
        },
        {
          title: { ar: "مستودع جديد في GitHub", en: "New repository" },
          text: {
            ar: "GitHub ← New ← الاسم نفسه ← Public ← بدون README.",
            en: "GitHub → New → the same name → Public → no README.",
          },
        },
        {
          title: { ar: "اربط المجلد", en: "Connect the folder" },
          text: {
            ar: "أنشئ مجلدًا جديدًا بالاسم نفسه ← افتح محادثة Claude Code جديدة داخله، ثم أرسل:",
            en: "A new folder with the same name → a new Claude Code chat in it, then send:",
          },
          prompt: "Set up Git in this folder and connect it to my GitHub repository at [my SSH address].",
        },
      ],
    },
    {
      kind: "callout",
      tone: "danger",
      emoji: "🔑",
      text: {
        ar: "**احفظ كلمة سر قاعدة البيانات في ملاحظاتك الآن.** لا ترسلها عبر واتساب، ولا تلتقط لها صورة شاشة أبدًا.",
        en: "**Save the database password in your notes now.** Never send it on WhatsApp, never screenshot it.",
      },
    },
    {
      kind: "callout",
      tone: "info",
      emoji: "⏳",
      text: {
        ar: "يستغرق إنشاء المشروع بضع دقائق. **الخطة المجانية: مشروعان.** ويتوقف المشروع (pause) بعد أسبوع دون استخدام، ويمكنك إعادة تشغيله (restore) من لوحة التحكم.",
        en: "The project takes a few minutes to build. **Free plan: 2 projects.** A project pauses after a week with no use: restore it from the dashboard.",
      },
    },
    { kind: "heading", text: { ar: "داخل الثلاجة", en: "Inside the fridge" } },
    {
      kind: "analogy",
      emoji: "🧊",
      title: { ar: "قاعدة البيانات هي الثلاجة", en: "A database is the fridge" },
      text: {
        ar: "مكان واحد، على خادم. كل مستخدم وكل جهاز يصل إلى الرفوف نفسها. **والرفوف هي الجداول.**",
        en: "One place, on a server. Every user and every device reaches the same shelves. **The shelves are tables.**",
      },
    },
    {
      kind: "table",
      title: { ar: "جدول: `transactions` (العمليات المالية)", en: "Table: `transactions`" },
      columns: [
        { ar: "id", en: "id" },
        { ar: "title", en: "title" },
        { ar: "category", en: "category" },
        { ar: "amount", en: "amount" },
        { ar: "date", en: "date" },
      ],
      rows: [
        [
          { ar: "1", en: "1" },
          { ar: "Lunch at a café", en: "Lunch at a café" },
          { ar: "Food", en: "Food" },
          { ar: "3.500", en: "3.500" },
          { ar: "1 Nov 2026", en: "1 Nov 2026" },
        ],
        [
          { ar: "2", en: "2" },
          { ar: "Uber to work", en: "Uber to work" },
          { ar: "Transport", en: "Transport" },
          { ar: "2.250", en: "2.250" },
          { ar: "2 Nov 2026", en: "2 Nov 2026" },
        ],
        [
          { ar: "3", en: "3" },
          { ar: "Gym membership", en: "Gym membership" },
          { ar: "Health", en: "Health" },
          { ar: "25.000", en: "25.000" },
          { ar: "3 Nov 2026", en: "3 Nov 2026" },
        ],
      ],
    },
    {
      kind: "terms",
      title: { ar: "أربع كلمات", en: "Four words" },
      items: [
        {
          term: "Table · الجدول",
          text: {
            ar: "نوع واحد من الأشياء: العمليات المالية، أو التمارين، أو الفعاليات.",
            en: "One kind of thing: transactions, workouts, events.",
          },
        },
        {
          term: "Row · الصف",
          text: { ar: "شيء واحد: عملية واحدة.", en: "One thing: one transaction." },
        },
        {
          term: "Column · العمود",
          text: { ar: "معلومة واحدة عن كل صف: المبلغ مثلًا.", en: "One detail about every row: the amount." },
        },
        {
          term: "id · المعرّف",
          text: {
            ar: "كل صف يأخذ رقمًا خاصًا به، فلا تختلط الصفوف.",
            en: "Every row gets its own number, so nothing gets mixed up.",
          },
        },
      ],
    },
    {
      kind: "table",
      title: { ar: "كل عمود له نوع", en: "Every column has a type" },
      columns: [
        { ar: "النوع", en: "Type" },
        { ar: "يحفظ", en: "Holds" },
        { ar: "مثال", en: "Example" },
      ],
      rows: [
        [
          { ar: "نص (Text)", en: "Text" },
          { ar: "كلمات", en: "Words" },
          { ar: "Lunch at a café · Bench press", en: "Lunch at a café · Bench press" },
        ],
        [
          { ar: "رقم (Number)", en: "Number" },
          { ar: "مبالغ يمكن جمعها وترتيبها", en: "Amounts you can add up and sort" },
          { ar: "3.500 · 60 kg · 4 sets", en: "3.500 · 60 kg · 4 sets" },
        ],
        [
          { ar: "صح أو خطأ (True / false)", en: "True / false" },
          { ar: "نعم أو لا", en: "Yes or no" },
          { ar: "`recurring: true`", en: "`recurring: true`" },
        ],
        [
          { ar: "تاريخ ووقت (Date and time)", en: "Date and time" },
          { ar: "متى حدث", en: "When it happened" },
          { ar: "1 Nov 2026, 4:30 PM", en: "1 Nov 2026, 4:30 PM" },
        ],
      ],
    },
    {
      kind: "callout",
      tone: "warn",
      emoji: "⚠️",
      text: {
        ar: "**خطأ شائع:** حفظ المبلغ كنص، مثل `\"3.500 KD\"`. اكتب «cheap» (رخيص) في خانة المبلغ وسترفضه الثلاجة. أما العلبة فتقبل أي شيء.",
        en: "**Common slip:** an amount saved as text, like `\"3.500 KD\"`. Type “cheap” as an amount and the fridge says no. The lunchbox keeps anything.",
      },
    },
    { kind: "heading", text: { ar: "SQL: لغة الثلاجة", en: "SQL: how you talk to the fridge" } },
    {
      kind: "text",
      text: {
        ar: "لن تكتبه أنت، بل يكتبه Claude. **لكن اقرأه قبل أن توافق على أي تغيير.**",
        en: "You won’t type it. Claude does. **But you read it before you approve a change.**",
      },
    },
    {
      kind: "table",
      columns: [
        { ar: "الكلمة", en: "Word" },
        { ar: "معناها", en: "Means" },
      ],
      rows: [
        [{ ar: "`CREATE TABLE`", en: "`CREATE TABLE`" }, { ar: "أنشئ رفًّا جديدًا", en: "Make a new shelf" }],
        [{ ar: "`INSERT`", en: "`INSERT`" }, { ar: "أضف شيئًا", en: "Put something in" }],
        [{ ar: "`SELECT`", en: "`SELECT`" }, { ar: "اطلب شيئًا (قراءة فقط)", en: "Ask for something (only reads)" }],
        [{ ar: "`UPDATE` ⚠️", en: "`UPDATE` ⚠️" }, { ar: "عدّل شيئًا", en: "Change something" }],
        [{ ar: "`DELETE` ⚠️", en: "`DELETE` ⚠️" }, { ar: "احذف شيئًا", en: "Take something out" }],
      ],
    },
    {
      kind: "callout",
      tone: "warn",
      emoji: "👀",
      text: {
        ar: "**اقرأ `UPDATE` و `DELETE` مرتين.**",
        en: "**`UPDATE` and `DELETE` are the ones to read twice.**",
      },
    },
    {
      kind: "code",
      title: { ar: "اقرأه: ماذا يطلب هذا الأمر؟", en: "Read it: what does this ask for?" },
      lang: "sql",
      text: "SELECT title, amount FROM transactions\nWHERE category = 'Food' ORDER BY amount DESC;",
    },
    {
      kind: "table",
      columns: [
        { ar: "الجزء", en: "Part" },
        { ar: "معناه", en: "Means" },
      ],
      rows: [
        [{ ar: "`SELECT title, amount`", en: "`SELECT title, amount`" }, { ar: "أحضر هذين العمودين", en: "Give me these columns" }],
        [{ ar: "`FROM transactions`", en: "`FROM transactions`" }, { ar: "من هذا الجدول", en: "From this table" }],
        [{ ar: "`WHERE category = 'Food'`", en: "`WHERE category = 'Food'`" }, { ar: "صفوف الطعام (Food) فقط", en: "Only the Food rows" }],
        [{ ar: "`ORDER BY amount DESC`", en: "`ORDER BY amount DESC`" }, { ar: "الأكبر أولًا", en: "Biggest first" }],
      ],
    },
    {
      kind: "analogy",
      emoji: "🐘",
      title: { ar: "Postgres هو المحرّك، و Supabase هو السيارة", en: "Postgres is the engine. Supabase is the car." },
      text: {
        ar: "**Postgres** قاعدة بيانات مجانية ومفتوحة المصدر، موجودة منذ ثمانينيات القرن الماضي، وتعمل عليها تطبيقات ضخمة مثل Instagram. **Supabase** هو Postgres، ومعه لوحة تحكم و API وتسجيل دخول وتخزين ملفات ودوال تعمل على الخادم.",
        en: "**Postgres** is a free, open-source database, around since the 1980s. Huge apps like Instagram run on it. **Supabase** is Postgres, plus a dashboard, an API, logins, file storage and server functions.",
      },
    },
    { kind: "heading", text: { ar: "كيف تُحفظ بياناتك", en: "How your data gets stored" } },
    {
      kind: "flow",
      nodes: [
        {
          emoji: "🙋",
          title: { ar: "أي أحد يسأل", en: "Anyone who asks" },
          sub: { ar: "أنت · Claude · هاتفك · موقعك", en: "you · Claude · your phone · your website" },
        },
        {
          emoji: "🛡️",
          title: { ar: "Supabase", en: "Supabase" },
          sub: { ar: "يتحقّق ممّن يسأل ومن القواعد", en: "checks who’s asking and the rules" },
        },
        { emoji: "🐘", title: { ar: "Postgres", en: "Postgres" }, sub: { ar: "جداولك", en: "your tables" } },
        {
          emoji: "🏢",
          title: { ar: "مركز البيانات", en: "Data centre" },
          sub: { ar: "في المنطقة التي اخترتها", en: "in the region you picked" },
        },
      ],
      caption: {
        ar: "طلب ← SQL ← حُفظ. أغلق Claude أو غيّر هاتفك: الصف ما زال هناك.",
        en: "request → SQL → saved. Close Claude, change phones: the row is still there.",
      },
    },
    {
      kind: "callout",
      tone: "info",
      emoji: "🔁",
      text: {
        ar: "الفكرة نفسها من الأسبوع الثاني: يخرج طلب، وتعود إجابة. **الجديد: Supabase يتحقّق أولًا ممّن يسأل ومن القواعد.**",
        en: "Same shape as Week 2: a request goes out, an answer comes back. **New: Supabase checks who is asking and the rules first.**",
      },
    },
    { kind: "heading", text: { ar: "جولة في ثلاجتك", en: "Tour your fridge" } },
    {
      kind: "table",
      columns: [
        { ar: "المكان", en: "Where" },
        { ar: "فائدته", en: "What it’s for" },
      ],
      rows: [
        [
          { ar: "Table Editor", en: "Table Editor" },
          {
            ar: "يعرض جداولك وصفوفك. هنا تتحقّق من عمل Claude.",
            en: "See your tables and rows. Check Claude’s work here.",
          },
        ],
        [
          { ar: "SQL Editor", en: "SQL Editor" },
          { ar: "مكان تشغيل SQL. للاطلاع فقط، لا تكتب فيه.", en: "Where SQL runs. Look, don’t type." },
        ],
        [
          { ar: "اسم المشروع والمنطقة", en: "Project name & region" },
          {
            ar: "في الأعلى: تأكّد أنك في المشروع الصحيح.",
            en: "At the top: make sure you’re in the right project.",
          },
        ],
      ],
    },
    { kind: "heading", text: { ar: "مفتاحان: اعرف الفرق", en: "Two keys. Know which is which." } },
    {
      kind: "table",
      columns: [
        { ar: "المفتاح", en: "Key" },
        { ar: "يبدأ بـ", en: "Starts with" },
        { ar: "القاعدة", en: "Rule" },
      ],
      rows: [
        [
          { ar: "Publishable · المفتاح العام", en: "Publishable" },
          { ar: "`sb_publishable_`", en: "`sb_publishable_`" },
          {
            ar: "آمن داخل تطبيقك. وقواعد الجدول تقرّر ما يستطيع فعله.",
            en: "Fine inside your app. The table’s rules decide what it can do.",
          },
        ],
        [
          { ar: "Secret · المفتاح السري", en: "Secret" },
          { ar: "`sb_secret_`", en: "`sb_secret_`" },
          {
            ar: "يتخطّى كل القواعد. لا تضعه في تطبيقك، ولا على GitHub، أبدًا.",
            en: "Skips every rule. Never in your app, never on GitHub.",
          },
        ],
      ],
    },
    {
      kind: "quiz",
      question: {
        ar: "تريد حفظ مبلغ العملية المالية. ما نوع العمود الصحيح؟",
        en: "You’re saving a transaction’s amount. Which column type is right?",
      },
      options: [
        { ar: "رقم (Number)", en: "Number" },
        { ar: "نص، مثل `\"3.500 KD\"`", en: "Text, like `\"3.500 KD\"`" },
        { ar: "صح أو خطأ", en: "True / false" },
        { ar: "تاريخ ووقت", en: "Date and time" },
      ],
      answer: 0,
      explain: {
        ar: "المبالغ أرقام تُجمع وتُرتّب. حفظها كنص خطأ شائع، وعندها لن تستطيع جمعها أو ترتيبها.",
        en: "Amounts are numbers you add up and sort. Saving them as text is a common slip, and then you can’t add or sort them.",
      },
    },
    {
      kind: "quiz",
      question: { ar: "أي مفتاح يمكن وضعه بأمان داخل تطبيقك؟", en: "Which key can safely sit inside your app?" },
      options: [
        { ar: "المفتاح السري `sb_secret_`", en: "The secret key `sb_secret_`" },
        { ar: "كلمة سر قاعدة البيانات", en: "The database password" },
        { ar: "المفتاح العام `sb_publishable_`", en: "The publishable key `sb_publishable_`" },
      ],
      answer: 2,
      explain: {
        ar: "المفتاح العام آمن لأن قواعد الجدول تحدّ ما يستطيع فعله. أما المفتاح السري فيتخطّى كل القواعد، وكلمة السر تبقى في ملاحظاتك فقط.",
        en: "The publishable key is fine because the table’s rules limit it. The secret key skips every rule, and the password stays in your notes only.",
      },
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 4 · Claude + Supabase · MCP (pp 81–86)                              */
/* ------------------------------------------------------------------ */

const mcp: Lesson = {
  slug: "mcp",
  emoji: "🔌",
  title: { ar: "Claude و Supabase عبر MCP", en: "Claude + Supabase · MCP" },
  summary: {
    ar: "اربط Supabase بـ Claude عبر MCP، فيعرض جداولك ويُنشئها ويضيف الصفوف. أنت تجيب عن الأسئلة، وتقرأ SQL، وتتحقّق في Table Editor: صدّق الجدول لا الرسالة.",
    en: "Plug Supabase into Claude with MCP so it can list, create and fill your tables. You answer the questions, read the SQL and check the Table Editor: trust the table, not the message.",
  },
  pages: [81, 86],
  keywords: [
    "MCP", "Model Context Protocol", "connector", "Connectors", "ربط supabase مع claude", "قابس", "plug",
    "List all tables", "Table Editor", "محرر الجداول", "int8", "jewellery", "Show me the SQL", "fridge test",
    "Claude ما يشوف supabase", "Customize", "أول جدول", "first table",
  ],
  blocks: [
    {
      kind: "lead",
      text: {
        ar: "في الأسبوع الثاني تواصل **تطبيقك** مع خدمة عبر API. هذا الأسبوع **يتواصل Claude نفسه** مع Supabase نيابةً عنك عبر MCP: يعرض جداولك، ويُنشئها، ويضيف الصفوف، وأنت تقرأ وتوافق.",
        en: "In Week 2 **your app** talked to a service through an API. This week **Claude itself** talks to Supabase for you, through MCP: it lists your tables, creates them and adds rows, while you read and approve.",
      },
    },
    {
      kind: "compare",
      title: { ar: "امنح Claude الوصول", en: "Give Claude hands" },
      left: {
        label: { ar: "API · الأسبوع 2", en: "API · Week 2" },
        emoji: "📡",
        tone: "neutral",
        points: [
          { ar: "تطبيقك يتواصل مع خدمة.", en: "Your app talks to a service." },
          { ar: "Open Trivia · OpenRouter", en: "Open Trivia · OpenRouter" },
        ],
      },
      right: {
        label: { ar: "MCP · الأسبوع 3", en: "MCP · Week 3" },
        emoji: "🔌",
        tone: "good",
        points: [
          { ar: "Claude يتواصل مع خدمة نيابةً عنك.", en: "Claude talks to a service, for you." },
          { ar: "Supabase · GitHub · Vercel", en: "Supabase · GitHub · Vercel" },
        ],
      },
    },
    {
      kind: "analogy",
      emoji: "🔌",
      title: { ar: "MCP مثل القابس", en: "MCP is a plug" },
      text: {
        ar: "MCP = Model Context Protocol. مثل القابس: عندما توصل Supabase بـ Claude، تقول له «اعرض جداولي»، فيطّلع عليها بنفسه.",
        en: "MCP = Model Context Protocol. A plug: once Supabase is plugged into Claude, you say “show me my tables” and Claude looks.",
      },
    },
    {
      kind: "cards",
      title: { ar: "ما الذي يستطيع Claude فعله في Supabase الخاص بك", en: "What Claude can do in your Supabase" },
      items: [
        { emoji: "📋", title: { ar: "يعرض الجداول", en: "List tables" }, text: { ar: "يرى ما الموجود.", en: "See what’s there." } },
        { emoji: "🧱", title: { ar: "يُنشئ جدولًا", en: "Create a table" }, text: { ar: "يصنع رفًّا جديدًا.", en: "Make a new shelf." } },
        { emoji: "➕", title: { ar: "يضيف صفوفًا", en: "Add rows" }, text: { ar: "يضع البيانات.", en: "Put data in." } },
        { emoji: "🔎", title: { ar: "يشغّل SQL", en: "Run SQL" }, text: { ar: "ويعرض لك النتيجة.", en: "And show you the result." } },
        { emoji: "🩺", title: { ar: "يقرأ السجلات", en: "Read the logs" }, text: { ar: "عندما يتعطّل شيء.", en: "When something fails." } },
        {
          emoji: "🛡️",
          title: { ar: "يفحص الأمان", en: "Check security" },
          text: { ar: "Supabase يخبره بما هو غير آمن.", en: "Supabase tells it what’s unsafe." },
        },
      ],
    },
    {
      kind: "steps",
      title: { ar: "3 قواعد: هذه صلاحياتك، فاستخدمها بحذر", en: "3 rules: it’s your access, use it carefully" },
      items: [
        {
          title: { ar: "مشروع واحد", en: "One project" },
          text: {
            ar: "مشروع التدريب فقط، وليس بيانات عملاء حقيقيين أبدًا.",
            en: "Your practice project, never real customer data.",
          },
        },
        {
          title: { ar: "اقرأ قبل أن توافق", en: "Read before you approve" },
          text: {
            ar: "Claude يسألك قبل كل تغيير. ابحث عن `UPDATE` و `DELETE`.",
            en: "Claude asks before each change. Look for `UPDATE` and `DELETE`.",
          },
        },
        {
          title: { ar: "لا تشارك الربط أبدًا", en: "Never share the connection" },
          text: { ar: "Claude يعمل بصلاحياتك أنت.", en: "Claude acts with your permissions." },
        },
      ],
    },
    { kind: "heading", text: { ar: "اربط Supabase بـ Claude", en: "Plug Supabase into Claude" } },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "افتح Connectors", en: "Open Connectors" },
          text: {
            ar: "تطبيق Claude Code على الكمبيوتر ← Connectors في الشريط الجانبي الأيسر.",
            en: "Claude Code desktop → Connectors, in the left sidebar.",
          },
        },
        {
          title: { ar: "ابحث عن Supabase", en: "Find Supabase" },
          text: { ar: "اضغط عليه ← Connect.", en: "Click it → Connect." },
        },
        {
          title: { ar: "سجّل الدخول", en: "Log in" },
          text: {
            ar: "يفتح المتصفح ← سجّل الدخول إلى Supabase ← اسمح بالوصول إلى المؤسسة (organisation) التي فيها مشروعك.",
            en: "A browser opens → log in to Supabase → allow the organisation with your project.",
          },
        },
        {
          title: { ar: "ارجع إلى Claude", en: "Back to Claude" },
          text: { ar: "إلى محادثة مجلد مشروعك.", en: "Your project folder’s chat." },
        },
        {
          title: { ar: "جرّب", en: "Test it" },
          prompt: "List all tables in my Supabase database.",
        },
      ],
    },
    {
      kind: "callout",
      tone: "success",
      emoji: "✅",
      text: {
        ar: "**ظهرت النتيجة فارغة؟ إذن الربط يعمل.** لا مفاتيح تنسخها، ولا رابط تلصقه: الـ connector يسجّل الدخول عبر المتصفح.",
        en: "**An empty database? Then it works.** No keys to copy, no link to paste: the connector logs in through the browser.",
      },
    },
    {
      kind: "table",
      title: { ar: "إذا لم يعمل", en: "If it doesn’t work" },
      columns: [
        { ar: "المشكلة", en: "Problem" },
        { ar: "الحل", en: "Fix" },
      ],
      rows: [
        [
          { ar: "Claude لا يرى Supabase", en: "Claude doesn’t see Supabase" },
          { ar: "أغلق Claude Code وافتحه من جديد.", en: "Close Claude Code and open it again." },
        ],
        [
          { ar: "مشروع خاطئ، أو لا يوجد مشروع", en: "Wrong project, or none" },
          {
            ar: "افصل الربط، ثم اربطه من جديد، واختر المؤسسة الصحيحة.",
            en: "Disconnect, connect again, pick the right organisation.",
          },
        ],
        [
          { ar: "لا يوجد Connectors في الشريط الجانبي", en: "No Connectors in the sidebar" },
          {
            ar: "حدّث تطبيق Claude، ثم سجّل الخروج والدخول من جديد.",
            en: "Update the Claude app, then sign out and in.",
          },
        ],
      ],
    },
    {
      kind: "callout",
      tone: "tip",
      emoji: "📸",
      text: {
        ar: "**واجهتك مشكلة؟** التقط صورة للشاشة وأعطها لـ Claude. سيقرؤها ويحلّها لك.",
        en: "**Stuck?** Take a screenshot and give it to Claude. It reads it and fixes it.",
      },
    },
    { kind: "heading", text: { ar: "Supabase داخل Claude", en: "Supabase in Claude" } },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "Customize ← Connectors", en: "Customize → Connectors" },
          text: { ar: "في الشريط الجانبي.", en: "In the sidebar." },
        },
        { title: { ar: "Supabase", en: "Supabase" } },
        {
          title: { ar: "متصل (Connected)", en: "Connected" },
          text: { ar: "سجّلت الدخول عبر المتصفح.", en: "You logged in through the browser." },
        },
        {
          title: { ar: "الأدوات (Tools)", en: "Tools" },
          text: {
            ar: "ما أصبح Claude قادرًا عليه: تشغيل SQL، وإنشاء مشاريع، ونشر الدوال…",
            en: "What Claude can now do: run SQL, create projects, deploy functions…",
          },
        },
        {
          title: { ar: "اسأله", en: "Ask it" },
          text: {
            ar: "لا بأس إن ظهرت النتيجة فارغة؛ فهذا يعني أن الربط يعمل.",
            en: "An empty answer is fine. It means the connection works.",
          },
          prompt: "List all tables in my Supabase database.",
        },
      ],
    },
    { kind: "heading", text: { ar: "ابنِ أول جدول", en: "Build your first table" } },
    {
      kind: "text",
      text: { ar: "أجب عن هذه الأسئلة أولًا، ثم اكتب طلبك.", en: "Answer these first. Then write your prompt." },
    },
    {
      kind: "table",
      title: { ar: "اسأل نفسك", en: "Ask yourself" },
      columns: [
        { ar: "السؤال", en: "Ask" },
        { ar: "الأسئلة", en: "Questions" },
      ],
      rows: [
        [
          { ar: "ماذا؟ (WHAT)", en: "WHAT" },
          {
            ar: "أي مشروع؟ ما الشيء الواحد الذي يتذكّره تطبيقك؟ وما اسم الجدول؟",
            en: "Which project? What one thing does your app remember? What’s the table called?",
          },
        ],
        [
          { ar: "ماذا يحتوي؟ (WHAT’S INSIDE)", en: "WHAT’S INSIDE" },
          {
            ar: "كل معلومة ونوعها. وبأيّها ستصفّي النتائج (filter)؟",
            en: "Every detail, and its type. Which ones will you filter by?",
          },
        ],
        [
          { ar: "كيف؟ (HOW)", en: "HOW" },
          {
            ar: "ما المعلومات التي يجب تعبئتها؟ وما التي تُعبّأ تلقائيًا؟",
            en: "Which details must be filled in? Which fill themselves in?",
          },
        ],
        [
          { ar: "متى ننتهي؟ (DONE)", en: "DONE" },
          {
            ar: "ما الذي يجب ألّا يضيفه Claude؟ وما الذي يجب أن يعرضه لك؟",
            en: "What should Claude not add? What should it show you?",
          },
        ],
      ],
    },
    {
      kind: "flow",
      nodes: [
        { emoji: "✍️", title: { ar: "الطلب", en: "Prompt" }, sub: { ar: "إجاباتك", en: "your answers" } },
        { emoji: "🗺️", title: { ar: "الخطة", en: "Plan" }, sub: { ar: "يعرضها Claude", en: "Claude shows it" } },
        { emoji: "👀", title: { ar: "اقرأ SQL", en: "Read the SQL" }, sub: { ar: "ثم وافق", en: "then approve" } },
        { emoji: "✅", title: { ar: "Table Editor", en: "Table Editor" }, sub: { ar: "تحقّق", en: "check it" } },
      ],
    },
    {
      kind: "prompt",
      title: {
        ar: "اسأله في كل مرة يعدّل فيها Claude قاعدة بياناتك",
        en: "Ask every time Claude touches your database",
      },
      text: "Show me the SQL you ran, in simple words.",
    },
    {
      kind: "code",
      title: { ar: "مثال على ردّ Claude", en: "Claude’s answer (example)" },
      lang: "text",
      text: "I ran CREATE TABLE transactions, with five columns: id, title, category, amount (a number) and date. Then INSERT, to add your 3 transactions. Nothing was changed or deleted.",
    },
    {
      kind: "compare",
      title: { ar: "كلام مقابل دليل", en: "A claim vs the proof" },
      left: {
        label: { ar: "ما قاله Claude", en: "What Claude said" },
        emoji: "💬",
        tone: "neutral",
        points: [
          { ar: "«أضفت عملياتك الثلاث.»", en: "“I added your 3 transactions.”" },
          { ar: "**مجرد كلام.**", en: "**A claim.**" },
        ],
      },
      right: {
        label: { ar: "ما يعرضه Table Editor", en: "What the Table Editor shows" },
        emoji: "🧾",
        tone: "good",
        points: [
          { ar: "3 صفوف؟ تاريخ اليوم؟ المبلغ كرقم؟", en: "3 rows? Today’s date? Amount as a number?" },
          { ar: "**الدليل.**", en: "**The proof.**" },
        ],
      },
    },
    {
      kind: "callout",
      tone: "tip",
      emoji: "🕵️",
      text: {
        ar: "**اختبار الثلاجة:** أغلق Claude Code، وافتح محادثة جديدة واطلب: “Show me everything in my table.” ثم افتح `supabase.com` من هاتفك. ستجد الصفوف نفسها؛ لأنها تعيش على خادم.",
        en: "**The fridge test.** Close Claude Code. Open a new chat: “Show me everything in my table.” Then open `supabase.com` on your phone. Same rows. They live on a server.",
      },
    },
    { kind: "heading", text: { ar: "اطلب من Claude جدولًا", en: "Ask Claude for a table" } },
    {
      kind: "text",
      text: {
        ar: "مثال الفصل: متجر مجوهرات. سمِّ الجدول، واكتب كل المعلومات التي تريد حفظها.",
        en: "The class demo: a jewellery shop. Name the table and list every detail.",
      },
    },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "طلبك", en: "Your prompt" },
          text: {
            ar: "«Using Supabase MCP Connection, build a table named …» مع كل الأعمدة.",
            en: "“Using Supabase MCP Connection, build a table named …” with every column.",
          },
        },
        {
          title: { ar: "Claude يسأل قبل أن ينفّذ", en: "Claude asks before it acts" },
          text: { ar: "هنا سأل: أي مشروع؟ اختر واحدًا.", en: "Here: which project? Pick one." },
        },
        {
          title: { ar: "خطته", en: "Its plan" },
          text: {
            ar: "يجد المشروع ← يُنشئ الجدول ← يضيف صفوفًا للتجربة ← يربط الموقع.",
            en: "Find the project → create the table → add test rows → connect the site.",
          },
        },
      ],
    },
    {
      kind: "prompt",
      title: { ar: "طلب الجدول", en: "The table prompt" },
      text: "Using Supabase MCP Connection, I need you to build a table named ‘[your table]’. The data I need to store is: 1. … 2. … 3. … When you are done, add a few rows to test and ensure the front end gets the data from the database.",
      note: {
        ar: "استبدل [your table] باسم جدولك، واكتب كل معلومة في سطر مرقّم.",
        en: "Replace [your table] with your table’s name and list every detail as a numbered line.",
      },
    },
    {
      kind: "code",
      title: {
        ar: "عرض الفصل: قائمة جدول المجوهرات (بإملاء مصحّح)",
        en: "Class demo: the jewellery table’s list (spelling tidied)",
      },
      lang: "text",
      text: "1. Name\n2. Color (Silver, rose gold, yellow gold, white gold)\n3. Price\n4. Type (Rings, bracelet, necklace, earring, anklet)\n5. Karat (18, 21, 22, 24)\n6. Qty",
    },
    { kind: "heading", text: { ar: "تحقّق في محرر الجداول (Table Editor)", en: "Check it in the Table Editor" } },
    {
      kind: "steps",
      items: [
        { title: { ar: "Table Editor (محرر الجداول)", en: "Table Editor" } },
        { title: { ar: "جدولك", en: "Your table" } },
        {
          title: { ar: "الأعمدة وأنواعها", en: "Columns and their types" },
          text: { ar: "`int8` = رقم، `text` = كلمات.", en: "`int8` = number, `text` = words." },
        },
        {
          title: { ar: "الصفوف", en: "Rows" },
          text: { ar: "بيانات التجربة التي أضافها Claude.", en: "The test data Claude added." },
        },
        { title: { ar: "عدد السجلات", en: "How many records" } },
      ],
    },
    {
      kind: "callout",
      tone: "warn",
      emoji: "🕵️",
      text: {
        ar: "**صدّق الجدول، لا الرسالة.** تحقّق من عدد الصفوف، والأنواع، ومن صف حقيقي واحد على الأقل.",
        en: "**Trust the table, not the message.** Check the row count, the types and one real row.",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "قال Claude: «أضفت عملياتك الثلاث». ما الذي يُعدّ دليلًا؟",
        en: "Claude says: “I added your 3 transactions.” What counts as proof?",
      },
      options: [
        { ar: "رسالة Claude نفسها", en: "Claude’s message itself" },
        { ar: "أن تسأل Claude: هل أنت متأكد؟", en: "Asking Claude if it’s sure" },
        { ar: "أن تحدّث موقعك مرة واحدة", en: "Refreshing your website once" },
        {
          ar: "أن تفتح Table Editor: 3 صفوف، وتاريخ اليوم، والمبلغ كرقم",
          en: "Opening the Table Editor: 3 rows, today’s date, amount as a number",
        },
      ],
      answer: 3,
      explain: {
        ar: "كلام Claude ادّعاء، والجدول هو الدليل. تحقّق من العدد والأنواع ومن صف حقيقي واحد.",
        en: "Claude’s message is a claim; the table is the proof. Check the count, the types and one real row.",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "ربطت Supabase وطلبت من Claude عرض جداولك، فجاءت النتيجة فارغة. ماذا يعني ذلك؟",
        en: "You plug in Supabase and ask Claude to list your tables. The answer is empty. What does it mean?",
      },
      options: [
        {
          ar: "الربط يعمل، وقاعدة بياناتك فارغة حتى الآن",
          en: "The connection works; your database is just empty",
        },
        { ar: "الـ connector معطّل، أعد ربطه فورًا", en: "The connector is broken, reconnect it" },
        { ar: "يجب أن تلصق المفتاح السري في المحادثة", en: "You must paste your secret key into the chat" },
      ],
      answer: 0,
      explain: {
        ar: "النتيجة الفارغة تعني أن الربط يعمل. ولا تحتاج إلى نسخ أي مفتاح؛ الـ connector يسجّل الدخول عبر المتصفح.",
        en: "An empty answer means the connection works. You never copy a key: the connector logs in through the browser.",
      },
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 5 · Files · Storage (pp 87–90)                                      */
/* ------------------------------------------------------------------ */

const storage: Lesson = {
  slug: "storage",
  emoji: "🎫",
  title: { ar: "الملفات: Storage مثل غرفة المعاطف", en: "Files: Storage is a coat check" },
  summary: {
    ar: "العمود لا يحفظ صورة. الصور وملفات PDF تذهب إلى bucket في Storage (المعطف)، والجدول يحفظ رابطها (التذكرة). والرفع مغلق حتى تضع قاعدة تحدّد مَن يضيف.",
    en: "A column can’t hold a photo. Photos and PDFs go to a Storage bucket (the coat) and the table keeps the link (the ticket). Uploads stay locked until a rule says who may add.",
  },
  pages: [87, 90],
  keywords: [
    "Storage", "bucket", "التخزين", "غرفة المعاطف", "coat check", "upload", "رفع صورة", "photo", "صورة",
    "public bucket", "private bucket", "image_urls", "receipt_url", "row-level security policy", "violates",
    "الرفع ما يشتغل", "5 MB", "DATABASE.md",
  ],
  blocks: [
    {
      kind: "lead",
      text: {
        ar: "هل يستطيع العمود أن يحفظ صورة؟ **لا.** العمود يحفظ النصوص والأرقام والتواريخ. **الصور وملفات PDF تذهب إلى Storage.**",
        en: "Can a column hold a photo? **No.** A column holds text, numbers and dates. **Photos and PDFs go to Storage.**",
      },
    },
    {
      kind: "analogy",
      emoji: "🎫",
      title: { ar: "Storage مثل غرفة المعاطف", en: "Storage is a coat check" },
      text: {
        ar: "في غرفة المعاطف تسلّم معطفك وتأخذ تذكرة. **Storage يحفظ المعطف (الملف)، وجدولك يحفظ التذكرة (الرابط).** والصفحة تعرض الصورة باتباع الرابط.",
        en: "At a coat check you hand in your coat and keep a ticket. **Storage keeps the coat. Your table keeps the ticket.** The page shows the picture by following the link.",
      },
    },
    {
      kind: "flow",
      nodes: [
        {
          emoji: "🌐",
          title: { ar: "موقعك", en: "Your website" },
          sub: { ar: "الشخص يختار صورة", en: "the person picks a photo" },
        },
        {
          emoji: "🧥",
          title: { ar: "Storage bucket", en: "Storage bucket" },
          sub: { ar: "يحفظ المعطف: الملف", en: "keeps the coat: the file" },
        },
        {
          emoji: "🎫",
          title: { ar: "جدولك", en: "Your table" },
          sub: { ar: "يحفظ التذكرة: الرابط", en: "keeps the ticket: the link" },
        },
      ],
    },
    { kind: "viz", id: "coat-check" },
    {
      kind: "table",
      title: { ar: "في مشروعك", en: "In your project" },
      columns: [
        { ar: "المشروع", en: "Project" },
        { ar: "الملف", en: "File" },
        { ar: "الـ bucket", en: "Bucket" },
        { ar: "عمود الرابط", en: "Link column" },
      ],
      rows: [
        [
          { ar: "💰 الميزانية", en: "💰 Budget" },
          { ar: "صورة الفاتورة", en: "A receipt photo" },
          { ar: "`receipts`", en: "`receipts`" },
          { ar: "`receipt_url`", en: "`receipt_url`" },
        ],
        [
          { ar: "🏋️ التمارين", en: "🏋️ Gym" },
          { ar: "صورة التقدّم", en: "A progress photo" },
          { ar: "`progress-photos`", en: "`progress-photos`" },
          { ar: "`photo_url`", en: "`photo_url`" },
        ],
        [
          { ar: "🎟️ الفعاليات", en: "🎟️ Events" },
          { ar: "صورة إعلان الفعالية (banner)", en: "A banner" },
          { ar: "`event-banners`", en: "`event-banners`" },
          { ar: "`banner_url`", en: "`banner_url`" },
        ],
      ],
    },
    {
      kind: "compare",
      title: { ar: "عام أم خاص؟", en: "Public or private?" },
      left: {
        label: { ar: "bucket عام (Public)", en: "Public bucket" },
        emoji: "📌",
        tone: "neutral",
        points: [
          { ar: "لوحة إعلانات.", en: "A notice board." },
          { ar: "أي أحد لديه الرابط يرى الملف.", en: "Anyone with the link sees the file." },
        ],
      },
      right: {
        label: { ar: "bucket خاص (Private)", en: "Private bucket" },
        emoji: "🔐",
        tone: "good",
        points: [
          { ar: "خزانة عليها اسمك.", en: "A locker with your name on it." },
          { ar: "فقط مَن تسمح لهم القواعد.", en: "Only people the rules allow." },
        ],
      },
    },
    {
      kind: "callout",
      tone: "info",
      emoji: "🔓",
      text: {
        ar: "**في اليوم 8 جعلناه عامًا عن قصد؛** لأن الـ bucket الخاص يحتاج إلى تسجيل دخول، وتسجيل الدخول جاء في اليوم 9.",
        en: "**Day 8: public, on purpose.** A private bucket needs logins, and logins came on Day 9.",
      },
    },
    { kind: "heading", text: { ar: "ارفع صورة", en: "Upload a photo" } },
    {
      kind: "text",
      text: { ar: "أجب عن هذه الأسئلة، ثم اكتب طلبك.", en: "Answer these. Then write your prompt." },
    },
    {
      kind: "table",
      title: { ar: "اسأل نفسك", en: "Ask yourself" },
      columns: [
        { ar: "السؤال", en: "Ask" },
        { ar: "الأسئلة", en: "Questions" },
      ],
      rows: [
        [
          { ar: "ماذا؟ (WHAT)", en: "WHAT" },
          {
            ar: "أي ملف؟ وأين يظهر زر الرفع؟",
            en: "Which file, and where does the upload appear?",
          },
        ],
        [
          { ar: "ماذا يحتوي؟ (WHAT’S INSIDE)", en: "WHAT’S INSIDE" },
          {
            ar: "أي bucket؟ وأي عمود يحفظ الرابط؟ وهل الملف إلزامي أم اختياري؟",
            en: "Which bucket? Which column keeps the link? Required or optional?",
          },
        ],
        [
          { ar: "كيف؟ (HOW)", en: "HOW" },
          {
            ar: "أين تظهر الصورة؟ وماذا يحدث إن لم يوجد ملف؟",
            en: "Where does the picture show? What if there’s no file?",
          },
        ],
        [
          { ar: "متى ننتهي؟ (DONE)", en: "DONE" },
          {
            ar: "عام؟ أي ملفات وأي أحجام؟ مَن يضيف، ومَن يحذف؟",
            en: "Public? Which files and sizes? Who may add, who may delete?",
          },
        ],
      ],
    },
    {
      kind: "callout",
      tone: "tip",
      emoji: "💡",
      text: {
        ar: "**نصيحة:** اطلب من Claude أن يقرأ `DATABASE.md` أولًا، ليعرف جدولك.",
        en: "**Tip:** tell Claude to read `DATABASE.md` first, so it knows your table.",
      },
    },
    {
      kind: "steps",
      title: { ar: "من البداية إلى النهاية", en: "End to end" },
      items: [
        {
          title: { ar: "Claude يعرض الخطة", en: "Claude shows the plan" },
          text: { ar: "اقرأها ← وافق.", en: "Read it → approve." },
        },
        {
          title: { ar: "Storage", en: "Storage" },
          text: { ar: "الـ bucket موجود.", en: "The bucket is there." },
        },
        {
          title: { ar: "Table Editor", en: "Table Editor" },
          text: { ar: "عمود الرابط الجديد موجود.", en: "The new link column is there." },
        },
        {
          title: { ar: "موقعك", en: "Your website" },
          text: { ar: "أضف صفًّا مع صورة.", en: "Add a row with a photo." },
        },
        {
          title: { ar: "تحقّق من الثلاثة", en: "Check" },
          text: {
            ar: "الملف في الـ bucket، والرابط في الصف، والصورة في صفحتك.",
            en: "The file in the bucket, the link in the row, the picture on your page.",
          },
        },
      ],
    },
    { kind: "heading", text: { ar: "رُفض الرفع؟", en: "Upload refused?" } },
    {
      kind: "code",
      title: { ar: "الخطأ الذي ستراه", en: "The error you’ll see" },
      lang: "text",
      text: "new row violates row-level security policy",
    },
    {
      kind: "callout",
      tone: "warn",
      emoji: "🔒",
      text: {
        ar: "**الرفع مغلق في البداية.** يرفض Storage الملفات حتى توجد قاعدة تحدّد مَن يمكنه إضافتها. اطلب من Claude قاعدة: أي أحد يمكنه إضافة صور إلى هذا الـ bucket فقط، ولا أحد يمكنه الحذف. وفي اليوم 9 تصبح القاعدة: المالك فقط.",
        en: "**Uploads start locked.** Storage refuses files until a rule says who may add them. Ask Claude for a rule: anyone may add images to this bucket only, nobody may delete. Day 9 changes it to: only the owner.",
      },
    },
    { kind: "heading", text: { ar: "اطلب bucket", en: "Ask for a bucket" } },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "طلبك", en: "Your prompt" },
          text: {
            ar: "نموذج لإضافة القطع مع صورها، و bucket لحفظ الصور.",
            en: "A form to add pieces, with photos, and a bucket for them.",
          },
        },
        {
          title: { ar: "Claude يسأل: مَن يمكنه الرفع؟", en: "Claude asks: who may upload?" },
          text: {
            ar: "في اليوم 8: أي أحد، من أجل العرض. وفي اليوم 9: المالكون فقط.",
            en: "Day 8: anyone, for the demo. Day 9: only owners.",
          },
        },
        {
          title: { ar: "Storage", en: "Storage" },
          text: { ar: "في الشريط الجانبي.", en: "In the sidebar." },
        },
        { title: { ar: "Files ← Buckets", en: "Files → Buckets" } },
        {
          title: { ar: "الـ bucket الخاص بك", en: "Your bucket" },
          text: {
            ar: "`PUBLIC` (عام)، 5 MB لكل ملف، للصور فقط.",
            en: "`PUBLIC`, 5 MB per file, images only.",
          },
        },
      ],
    },
    {
      kind: "code",
      title: { ar: "طلب عرض الفصل (بإملاء مصحّح)", en: "The class demo request (spelling tidied)" },
      lang: "text",
      text: "I want to create a form which I can add a new jewellery piece from, in the form I also need to upload images of the new piece.\n\nI need you to create a bucket called \"jewellery-images\" that store the images for me.",
    },
    { kind: "heading", text: { ar: "الصورة ورابطها", en: "The photo and its link" } },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "Choose Files", en: "Choose Files" },
          text: { ar: "اختر الصورة.", en: "Pick the photo." },
        },
        { title: { ar: "معاينة (Preview)", en: "Preview" } },
        {
          title: { ar: "Write with AI", en: "Write with AI" },
          text: {
            ar: "يملأ الوصف بالذكاء الاصطناعي (في الدرس التالي).",
            en: "Fills the description (next section).",
          },
        },
        {
          title: { ar: "`image_urls`", en: "`image_urls`" },
          text: { ar: "الصف يحفظ **الرابط**، لا الصورة.", en: "The row keeps the **link**, not the photo." },
        },
        {
          title: { ar: "Storage", en: "Storage" },
          text: { ar: "يحفظ الصورة نفسها.", en: "Keeps the photo itself." },
        },
      ],
    },
    {
      kind: "quiz",
      question: {
        ar: "متتبّع التمارين يحفظ صورة تقدّم. أين يذهب كل جزء؟",
        en: "Your Gym Tracker saves a progress photo. Where does each part go?",
      },
      options: [
        { ar: "الصورة نفسها داخل عمود `photo_url`", en: "The photo itself goes inside a `photo_url` column" },
        {
          ar: "الصورة في bucket داخل Storage، والصف يحفظ رابطها في `photo_url`",
          en: "The photo goes to a Storage bucket; the row keeps its link in `photo_url`",
        },
        { ar: "الاثنان في التخزين المحلي", en: "Both go in local storage" },
        { ar: "الصورة تُرفع إلى GitHub", en: "The photo goes to GitHub" },
      ],
      answer: 1,
      explain: {
        ar: "مثل غرفة المعاطف: Storage يحفظ المعطف (الملف)، والجدول يحفظ التذكرة (الرابط).",
        en: "Like a coat check: Storage keeps the coat (the file), the table keeps the ticket (the link).",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "فشل الرفع برسالة `new row violates row-level security policy`. لماذا؟",
        en: "An upload fails with `new row violates row-level security policy`. Why?",
      },
      options: [
        {
          ar: "الرفع مغلق في البداية: لا توجد بعد قاعدة تحدّد مَن يضيف الملفات",
          en: "Uploads start locked: no rule says yet who may add files",
        },
        { ar: "الصورة صغيرة جدًا", en: "The photo is too small" },
        { ar: "الإنترنت بطيء", en: "Your internet is slow" },
        { ar: "لأن الـ bucket عام", en: "Because the bucket is public" },
      ],
      answer: 0,
      explain: {
        ar: "اطلب من Claude قاعدة: أي أحد يضيف صورًا إلى هذا الـ bucket فقط، ولا أحد يحذف. وفي اليوم 9 تصبح: المالك فقط.",
        en: "Ask Claude for a rule: anyone may add images to this bucket only, nobody may delete. On Day 9 it becomes: only the owner.",
      },
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 6 · Keep the key safe · edge functions (pp 91–98)                   */
/* ------------------------------------------------------------------ */

const edgeFunctions: Lesson = {
  slug: "edge-functions",
  emoji: "🔑",
  title: { ar: "احمِ المفتاح: edge function و Secrets", en: "Keep the key safe: edge functions & Secrets" },
  summary: {
    ar: "مفتاحك مثل البطاقة البنكية. انقله من المتصفح إلى Supabase Secrets، ودع edge function (موظف البنك) تستدعي OpenRouter، ثم تأكّد أنك لا تجد المفتاح في أي مكان.",
    en: "Your key is a bank card. Move it out of the browser into Supabase Secrets, let an edge function (the bank teller) call OpenRouter, then prove you can’t find the key anywhere.",
  },
  pages: [91, 98],
  keywords: [
    "edge function", "دالة الخادم", "Secrets", "OPENROUTER_API_KEY", "OpenRouter", "API key", "مفتاح",
    "المفتاح مكشوف", "bank teller", "موظف البنك", "NEXT_PUBLIC_", "CORS", "Network", "Authorization",
    "sk-or", "Vercel environment variables", "write-with-ai", "وين احط المفتاح",
  ],
  blocks: [
    {
      kind: "lead",
      text: {
        ar: "مفتاح الـ API مثل **البطاقة البنكية**: إن وصل إلى غريب، صرف باسمك. في هذا الدرس تنقل مفتاح OpenRouter من المتصفح إلى خادم Supabase، حيث **لا يراه أحد**.",
        en: "An API key is like a **bank card**: if a stranger gets it, they spend as you. In this lesson you move the OpenRouter key out of the browser and onto Supabase’s server, where **nobody can see it**.",
      },
    },
    {
      kind: "analogy",
      emoji: "💳",
      title: { ar: "مفتاحك مثل البطاقة البنكية", en: "Your key is a bank card" },
      text: {
        ar: "البطاقة تفتح حسابك لمن يحملها، والمفتاح كذلك: مَن يملكه يستخدم الخدمة باسمك وعلى حسابك.",
        en: "A card opens your account to whoever holds it. A key is the same: whoever has it uses the service as you, on your bill.",
      },
    },
    {
      kind: "cards",
      title: { ar: "ماذا يمكن للغريب أن يفعل بمفتاحك؟", en: "What could a stranger do with your key?" },
      items: [
        {
          emoji: "🤖",
          title: { ar: "مفتاح الذكاء الاصطناعي", en: "AI key" },
          text: { ar: "يصرف رصيدك في الذكاء الاصطناعي.", en: "Spends your AI credit." },
        },
        {
          emoji: "💳",
          title: { ar: "مفتاح الدفع", en: "Payment key" },
          text: { ar: "يسحب الأموال أو يستردّها باسمك.", en: "Takes or refunds money as you." },
        },
        {
          emoji: "✉️",
          title: { ar: "مفتاح الرسائل", en: "Messaging key" },
          text: { ar: "يرسل رسائل باسمك.", en: "Sends messages in your name." },
        },
      ],
    },
    {
      kind: "callout",
      tone: "warn",
      emoji: "🔍",
      text: {
        ar: "**انظر إلى ما يراه المتصفح:** تطبيق الأسئلة من الأسبوع الثاني ← انقر بالزر الأيمن ← Inspect ← Network ← الطلب إلى `openrouter.ai` ← Headers ← `Authorization`: المفتاح ظاهر أمام الجميع.",
        en: "**What the browser can see:** Week 2’s trivia app → right-click → Inspect → Network → the request to `openrouter.ai` → Headers → `Authorization`: the key, in plain sight.",
      },
    },
    {
      kind: "table",
      title: { ar: "أين يجب أن يكون مفتاح OpenRouter؟", en: "Where should the OpenRouter key live?" },
      columns: [
        { ar: "الخيار", en: "Option" },
        { ar: "✅ / ❌", en: "✅ / ❌" },
        { ar: "لماذا", en: "Why" },
      ],
      rows: [
        [
          { ar: "في الموقع، مخفيًا جيدًا", en: "In the website, hidden really well" },
          { ar: "❌", en: "❌" },
          { ar: "كل ما في الموقع يصل إلى المتصفح.", en: "Anything in the website reaches the browser." },
        ],
        [
          { ar: "في إعداد يبدأ بـ `NEXT_PUBLIC_`", en: "In a `NEXT_PUBLIC_` setting" },
          { ar: "❌", en: "❌" },
          { ar: "هذه البادئة تعني «أرسله إلى المتصفح».", en: "That prefix means “send this to the browser”." },
        ],
        [
          { ar: "على GitHub، في مستودع خاص", en: "On GitHub, private repo" },
          { ar: "❌", en: "❌" },
          { ar: "المفاتيح لا تُرفع إلى GitHub أبدًا.", en: "Keys never go on GitHub." },
        ],
        [
          { ar: "في Supabase Secrets، وتقرؤه edge function", en: "Supabase Secrets, read by an edge function" },
          { ar: "✅", en: "✅" },
          { ar: "يبقى على الخادم.", en: "It stays on a server." },
        ],
      ],
    },
    {
      kind: "callout",
      tone: "info",
      emoji: "🖥️",
      text: {
        ar: "**الكود على الخادم يستطيع حفظ السر، أما الكود في المتصفح فلا يستطيع.**",
        en: "**Code on a server can keep a secret. Code in a browser can’t.**",
      },
    },
    { kind: "heading", text: { ar: "شاهد المفتاح مكشوفًا", en: "See the key leak" } },
    {
      kind: "text",
      text: {
        ar: "قبل الإصلاح: الموقع يتواصل مع OpenRouter مباشرة. افتح DevTools، ثم اضغط **Write with AI**.",
        en: "Before: the website calls OpenRouter itself. Press **Write with AI** with DevTools open.",
      },
    },
    {
      kind: "steps",
      items: [
        { title: { ar: "تبويب Network", en: "Network tab" } },
        {
          title: { ar: "الطلب: `completions`", en: "The request: `completions`" },
        },
        {
          title: { ar: "يذهب مباشرة إلى `openrouter.ai`", en: "It goes straight to `openrouter.ai`" },
        },
        {
          title: { ar: "`Authorization`", en: "`Authorization`" },
          text: {
            ar: "المفتاح ظاهر أمام الجميع (مموّه في صورة الكتيّب).",
            en: "The key, in plain sight (blurred in the handbook).",
          },
        },
      ],
    },
    {
      kind: "callout",
      tone: "danger",
      emoji: "🚨",
      text: {
        ar: "أي شخص يفتح موقعك يستطيع نسخ هذا المفتاح وإنفاق رصيدك.",
        en: "Anyone who opens your site can copy this key and spend your credit.",
      },
    },
    { kind: "heading", text: { ar: "الـ edge function مثل موظف البنك", en: "An edge function is a bank teller" } },
    {
      kind: "analogy",
      emoji: "🏦",
      title: { ar: "موظف البنك والخزنة", en: "The teller and the safe" },
      text: {
        ar: "أنت تطلب من موظف البنك، والموظف يفتح الخزنة، وأنت لا ترى الخزنة أبدًا. **الـ edge function هي الموظف، و Secrets هي الخزنة.**",
        en: "You ask the teller. The teller opens the safe. You never see the safe. **The edge function is the teller; Secrets is the safe.**",
      },
    },
    {
      kind: "flow",
      nodes: [
        {
          emoji: "🌐",
          title: { ar: "موقعك", en: "Your website" },
          sub: { ar: "يسأل دون مفتاح: يرسل السؤال", en: "asks, with no key: sends the question" },
        },
        {
          emoji: "🧑‍💼",
          title: { ar: "Edge function", en: "Edge function" },
          sub: {
            ar: "الموظف على خادم Supabase؛ يأخذ المفتاح من 🔒 Secrets",
            en: "the teller, on Supabase’s server; takes the key from 🔒 Secrets",
          },
        },
        {
          emoji: "🤖",
          title: { ar: "OpenRouter", en: "OpenRouter" },
          sub: { ar: "نموذج `:free`؛ يستلم السؤال + المفتاح", en: "a `:free` model; gets question + key" },
        },
      ],
      caption: {
        ar: "🔒 Secrets (الخزنة) تحفظ `OPENROUTER_API_KEY`. ويعود إلى موقعك **الجواب فقط**.",
        en: "🔒 Secrets (the safe) holds `OPENROUTER_API_KEY`. **Only the answer** comes back to your website.",
      },
    },
    { kind: "viz", id: "bank-teller" },
    {
      kind: "compare",
      left: {
        label: { ar: "من المتصفح", en: "From the browser" },
        emoji: "🌐",
        tone: "bad",
        points: [
          { ar: "المفتاح يظهر في DevTools.", en: "Key in DevTools." },
          { ar: "المنطق يمكن تغييره.", en: "Logic can be changed." },
          { ar: "أي أحد يستطيع استخدام مفتاحك.", en: "Anyone can use your key." },
        ],
      },
      right: {
        label: { ar: "عبر edge function", en: "Through an edge function" },
        emoji: "🏦",
        tone: "good",
        points: [
          { ar: "المفتاح في Secrets.", en: "Key in Secrets." },
          { ar: "المنطق على الخادم.", en: "Logic on the server." },
          { ar: "تعود الإجابة فقط.", en: "Only the answer comes back." },
        ],
      },
    },
    {
      kind: "cards",
      title: { ar: "أفكار: الـ edge function الخاصة بك", en: "Ideas: your edge function" },
      items: [
        {
          emoji: "💰",
          title: { ar: "الميزانية", en: "Budget" },
          text: {
            ar: "وصف يدخل ← يخرج تصنيفه، ويُملأ لك تلقائيًا.",
            en: "A description in → its category out, filled in for you.",
          },
        },
        {
          emoji: "🏋️",
          title: { ar: "التمارين", en: "Gym" },
          text: { ar: "تمرين يدخل ← ملخص قصير محفّز.", en: "A workout in → a short motivating summary." },
        },
        {
          emoji: "🎟️",
          title: { ar: "الفعاليات", en: "Events" },
          text: { ar: "عنوان ومكان يدخلان ← وصف من جملتين.", en: "A title and place in → a 2-sentence description." },
        },
      ],
    },
    {
      kind: "callout",
      tone: "info",
      emoji: "⚙️",
      text: {
        ar: "**تعمل تلقائيًا** عندما يضغط الشخص «إرسال»، دون زر إضافي. وإن تعطّل الذكاء الاصطناعي، يبقى النموذج يعمل.",
        en: "**It runs by itself** when the person submits: no extra button. If the AI fails, the form still works.",
      },
    },
    { kind: "heading", text: { ar: "أنشئ الـ edge function", en: "Make the edge function" } },
    {
      kind: "prompt",
      title: { ar: "طلبك", en: "Your prompt" },
      text: "For the write with AI feature, create an edge function in Supabase that will call OpenRouter.",
    },
    {
      kind: "flow",
      title: { ar: "خطة Claude", en: "Claude’s plan" },
      nodes: [
        { emoji: "✍️", title: { ar: "اكتب الدالة", en: "Write the function" } },
        { emoji: "🔗", title: { ar: "اربط الموقع بها", en: "Wire the site to it" } },
        { emoji: "🚀", title: { ar: "انشر وتحقّق", en: "Deploy and verify" } },
      ],
    },
    {
      kind: "steps",
      title: { ar: "شاهدها في Supabase", en: "See it in Supabase" },
      items: [
        {
          title: { ar: "Edge Functions", en: "Edge Functions" },
          text: { ar: "في الشريط الجانبي.", en: "In the sidebar." },
        },
        {
          title: { ar: "دالتك منشورة", en: "Your function, deployed" },
          text: { ar: "مثل `write-with-ai`.", en: "For example `write-with-ai`." },
        },
        {
          title: { ar: "Logs · Code", en: "Logs · Code" },
          text: { ar: "السجلات والكود: تحقّق منها هنا.", en: "Check it here." },
        },
      ],
    },
    { kind: "heading", text: { ar: "مفتاحك ينتقل إلى الخادم", en: "Your key goes to the server" } },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "افتح", en: "Open" },
          text: { ar: "Supabase ← Edge Functions ← Secrets.", en: "Supabase → Edge Functions → Secrets." },
        },
        {
          title: { ar: "الاسم (Name)", en: "Name" },
          code: "OPENROUTER_API_KEY",
        },
        {
          title: { ar: "القيمة (Value)", en: "Value" },
          text: { ar: "مفتاحك، من ملاحظاتك.", en: "Your key, from your notes." },
        },
        {
          title: { ar: "احفظ (Save)", en: "Save" },
          text: { ar: "تخفيه لوحة التحكم من الآن فصاعدًا.", en: "The dashboard hides it from now on." },
        },
        {
          title: { ar: "أخبر Claude بالاسم فقط", en: "Tell Claude the name only" },
          text: { ar: "لا تعطه المفتاح أبدًا.", en: "Never the key." },
        },
      ],
    },
    {
      kind: "callout",
      tone: "danger",
      emoji: "🔑",
      text: {
        ar: "**أنت مَن يضع المفتاح هناك، لا Claude.** لا تلصق مفتاحًا في Claude أو واتساب أو صورة شاشة أبدًا. ضاع منك؟ أنشئ مفتاحًا جديدًا في `openrouter.ai` واحذف القديم.",
        en: "**You put the key there. Not Claude.** Never paste a key into Claude, WhatsApp or a screenshot. Lost it? Make a new one on `openrouter.ai` and delete the old one.",
      },
    },
    {
      kind: "table",
      title: { ar: "أجب، ثم اكتب طلبك", en: "Answer these. Then write your prompt." },
      columns: [
        { ar: "السؤال", en: "Ask" },
        { ar: "الأسئلة", en: "Questions" },
      ],
      rows: [
        [
          { ar: "ماذا؟ (WHAT)", en: "WHAT" },
          {
            ar: "ماذا يفعل الذكاء الاصطناعي؟ وما اللحظة التي تبدأ عمله؟",
            en: "What should the AI do, and what moment starts it?",
          },
        ],
        [
          { ar: "ماذا يحتوي؟ (WHAT’S INSIDE)", en: "WHAT’S INSIDE" },
          {
            ar: "ماذا تستقبل الدالة؟ وماذا تُرجع؟ وماذا تقول للنموذج؟",
            en: "What does the function receive? What does it return? What does it tell the model?",
          },
        ],
        [
          { ar: "كيف؟ (HOW)", en: "HOW" },
          {
            ar: "ماذا يظهر أثناء التفكير؟ وماذا لو فشل؟",
            en: "What shows while it thinks? What if it fails?",
          },
        ],
        [
          { ar: "متى ننتهي؟ (DONE)", en: "DONE" },
          {
            ar: "أي secret يحفظ المفتاح؟ وما الذي يجب ألّا يصل إلى المتصفح أبدًا؟",
            en: "Which secret holds the key? What must never reach the browser?",
          },
        ],
      ],
    },
    {
      kind: "steps",
      title: { ar: "إذا لم يعمل، جرّب", en: "If it doesn’t work, try" },
      items: [
        { title: { ar: "ماذا تقول الـ console؟", en: "What does the console say?" } },
        {
          title: { ar: "هل عملت الدالة؟", en: "Did the function run?" },
          text: { ar: "اطلب من Claude قراءة سجلاتها (logs).", en: "Ask Claude to read its logs." },
        },
        {
          title: { ar: "خطأ CORS؟", en: "A CORS error?" },
          text: { ar: "أرسل صورته إلى Claude.", en: "Send Claude a screenshot of it." },
        },
      ],
    },
    { kind: "heading", text: { ar: "احفظ السر", en: "Save the secret" } },
    {
      kind: "steps",
      items: [
        { title: { ar: "Edge Functions ← Secrets", en: "Edge Functions → Secrets" } },
        {
          title: { ar: "الاسم والقيمة", en: "Name and Value" },
          text: {
            ar: "Name: `OPENROUTER_API_KEY` · Value: الصق المفتاح بنفسك.",
            en: "Name: `OPENROUTER_API_KEY` · Value: paste your key yourself.",
          },
        },
        { title: { ar: "تمّ الحفظ (Saved)", en: "Saved" } },
        { title: { ar: "يظهر الاسم فقط من الآن", en: "Only the name shows from now on" } },
        {
          title: { ar: "الموقع يتواصل مع دالتك", en: "The site calls your function" },
          text: {
            ar: "الموقع الآن يتواصل مع `write-with-ai`، دالتك.",
            en: "The site now calls `write-with-ai`, your function.",
          },
        },
        {
          title: { ar: "لا يوجد مفتاح", en: "No key" },
          text: {
            ar: "لا يوجد مفتاح `Authorization` في أي مكان. حُلّت المشكلة.",
            en: "No `Authorization` key anywhere. Fixed.",
          },
        },
      ],
    },
    { kind: "heading", text: { ar: "ابحث عن المفتاح… لن تجده", en: "Find the key. You can’t." } },
    {
      kind: "flow",
      title: { ar: "فحص المفتاح", en: "The key check" },
      nodes: [
        { emoji: "🛠️", title: { ar: "DevTools", en: "DevTools" }, sub: { ar: "Inspect ← Network", en: "Inspect → Network" } },
        { emoji: "➕", title: { ar: "استخدم الميزة", en: "Use your feature" }, sub: { ar: "أضف صفًّا", en: "add a row" } },
        {
          emoji: "📨",
          title: { ar: "الطلب", en: "The request" },
          sub: { ar: "يذهب إلى `functions/v1`", en: "goes to `functions/v1`" },
        },
        {
          emoji: "🔍",
          title: { ar: "ابحث عن `sk-or`", en: "Search `sk-or`" },
          sub: { ar: "لا شيء", en: "nothing found" },
        },
      ],
    },
    {
      kind: "callout",
      tone: "success",
      emoji: "✅",
      text: {
        ar: "**وجدت المفتاح؟** موقعك ما زال يتواصل مع OpenRouter مباشرة. اطلب من Claude نقل الاتصال إلى الـ edge function.",
        en: "**Found the key?** Your website still calls OpenRouter itself. Ask Claude to move the call into the edge function.",
      },
    },
    {
      kind: "prompt",
      title: { ar: "اطلب من Claude أن يتأكّد", en: "Ask Claude to double-check" },
      text: "Is my OpenRouter key anywhere in my project files? Answer only yes or no.",
    },
    { kind: "heading", text: { ar: "انشره على الإنترنت", en: "Put it online" } },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "ارفع (Push)", en: "Push" },
          text: {
            ar: "كل شيء محفوظ (commit) ومرفوع (push).",
            en: "Everything committed and pushed.",
          },
        },
        {
          title: { ar: "الإعدادات (Settings)", en: "Settings" },
          text: {
            ar: "Vercel ← Settings ← Environment Variables. واسأل Claude أيّها تحتاج:",
            en: "Vercel → Settings → Environment Variables. Ask Claude which ones:",
          },
          prompt: "My live site shows nothing but my laptop works. Which settings does Vercel need?",
        },
        {
          title: { ar: "انشر (Deploy)", en: "Deploy" },
          text: {
            ar: "أعد النشر (Redeploy)، ثم افتح الرابط المباشر من هاتفك.",
            en: "Redeploy, then open the live link on your phone.",
          },
        },
        {
          title: { ar: "أثبت (Prove it)", en: "Prove it" },
          text: {
            ar: "أضف صفًّا مع صورة من كاميرا هاتفك.",
            en: "Add a row with a photo from your phone’s camera.",
          },
        },
      ],
    },
    {
      kind: "callout",
      tone: "info",
      emoji: "🛡️",
      text: {
        ar: "**مفتاح OpenRouter لا يذهب إلى Vercel أبدًا.** مكانه Supabase. والذكاء الاصطناعي يعمل في الموقع المباشر لأن المفتاح على خادم Supabase.",
        en: "**Your OpenRouter key never goes to Vercel.** It lives in Supabase. The AI works live because the key is on Supabase’s server.",
      },
    },
    {
      kind: "callout",
      tone: "warn",
      emoji: "🚪",
      text: {
        ar: "**الباب مفتوح.** تبادل الروابط المباشرة مع صديقك، وأضف صفًّا إلى تطبيقه. سينجح! مَن سمح لك؟ لا أحد. أي شخص لديه رابطك يستطيع الإضافة إلى تطبيقك. وهذا موضوع اليوم 9.",
        en: "**The open door.** Swap live links with a friend and add a row to their app. It works. Who said you could? Nobody. Anyone with your link can add to your app. That’s Day 9.",
      },
    },
    {
      kind: "quiz",
      question: { ar: "أين يجب أن يعيش مفتاح OpenRouter؟", en: "Where should your OpenRouter key live?" },
      options: [
        { ar: "في إعداد `NEXT_PUBLIC_` على Vercel", en: "In a `NEXT_PUBLIC_` setting on Vercel" },
        {
          ar: "في Supabase Secrets، وتقرؤه edge function",
          en: "In Supabase Secrets, read by an edge function",
        },
        { ar: "في مستودع GitHub خاص", en: "In a private GitHub repo" },
        { ar: "مخفيًا في عمق كود الموقع", en: "Hidden deep inside the website code" },
      ],
      answer: 1,
      explain: {
        ar: "`NEXT_PUBLIC_` تعني «أرسله إلى المتصفح»، وكل ما في الموقع يصل إلى المتصفح، والمفاتيح لا تُرفع إلى GitHub. الكود على الخادم وحده يستطيع حفظ السر.",
        en: "`NEXT_PUBLIC_` means “send this to the browser”, anything in the website reaches the browser, and keys never go on GitHub. Only code on a server can keep a secret.",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "بحثت في تبويب Network عن `sk-or` ووجدت مفتاحك. ماذا يعني ذلك؟",
        en: "You search the Network tab for `sk-or` and find your key. What does it mean?",
      },
      options: [
        { ar: "كل شيء سليم، يجب أن يكون المفتاح هناك", en: "All good, the key is supposed to be there" },
        { ar: "Vercel يحتاج المفتاح أيضًا", en: "Vercel needs the key too" },
        {
          ar: "موقعك ما زال يستدعي OpenRouter من المتصفح؛ اطلب من Claude نقل الاتصال إلى الـ edge function",
          en: "Your site still calls OpenRouter from the browser: ask Claude to move the call into the edge function",
        },
        { ar: "يجب تغيير اسم الـ secret", en: "You need to rename the secret" },
      ],
      answer: 2,
      explain: {
        ar: "بعد الإصلاح يذهب الطلب إلى `functions/v1` ولا يظهر أي مفتاح. إن وجدته، فالموقع ما زال يتصل بـ OpenRouter مباشرة.",
        en: "After the fix the request goes to `functions/v1` and no key shows. If you find it, the site still calls OpenRouter directly.",
      },
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 7 · Logins & owners · Auth + RLS (pp 99–106)                        */
/* ------------------------------------------------------------------ */

const authRls: Lesson = {
  slug: "auth-rls",
  emoji: "💂",
  title: { ar: "الدخول والملكية: Auth و RLS", en: "Logins & owners: Auth + RLS" },
  summary: {
    ar: "Auth هو الحارس عند الباب: مَن أنت؟ و RLS هي القواعد في الداخل: ماذا يمكنك أن تفعل؟ أضف تسجيل الدخول، وأعطِ كل صف صاحبًا (`user_id`)، وضع القواعد ليرى كل مستخدم بياناته فقط.",
    en: "Auth is the guard at the door: who are you? RLS is the rules inside: what can you do? Add logins, give every row an owner (`user_id`), and add policies so each user sees only their own data.",
  },
  pages: [99, 106],
  keywords: [
    "Auth", "authentication", "authorization", "تسجيل الدخول", "login", "sign up", "RLS", "Row Level Security",
    "أمان الصفوف", "policy", "user_id", "session", "token", "auth.users", "anon", "authenticated",
    "الكل يشوف البيانات", "الحارس", "/register",
  ],
  blocks: [
    {
      kind: "lead",
      text: {
        ar: "الآن تطبيقك **لا يعرف مَن هم مستخدموه.** كل البيانات يراها الجميع، ويعدّلها الجميع، ويحذفها الجميع. لا يوجد «عملياتك»، بل «العمليات» فقط.",
        en: "Right now your app **has no idea who its users are.** All data is visible to everyone, editable by everyone, deletable by everyone. There’s no “your transactions”, just “transactions”.",
      },
    },
    { kind: "heading", text: { ar: "مَن أنت؟ وماذا يمكنك أن تفعل؟", en: "Who are you? What can you do?" } },
    {
      kind: "table",
      columns: [
        { ar: "المفهوم", en: "Concept" },
        { ar: "السؤال", en: "Question" },
        { ar: "ماذا يفعل", en: "What it does" },
      ],
      rows: [
        [
          { ar: "Authentication (Auth) · التحقق من الهوية", en: "Authentication (Auth)" },
          { ar: "مَن أنت؟", en: "Who are you?" },
          { ar: "إنشاء حساب، وتسجيل الدخول، وتسجيل الخروج", en: "Sign up, log in, log out" },
        ],
        [
          { ar: "Authorization (RLS) · الصلاحيات", en: "Authorization (RLS)" },
          { ar: "ماذا يمكنك أن تفعل؟", en: "What can you do?" },
          {
            ar: "أي صفوف يستطيع كل مستخدم قراءتها أو إضافتها أو حذفها",
            en: "Which rows each user can read, add or delete",
          },
        ],
      ],
    },
    {
      kind: "analogy",
      emoji: "💂",
      title: { ar: "الحارس عند الباب، والقواعد في الداخل", en: "Auth = the guard, RLS = the rules inside" },
      text: {
        ar: "**Auth هو الحارس عند الباب:** يتحقّق من هويتك. **و RLS هي القواعد في الداخل 🪑:** تحدّد أي طاولة يمكنك الجلوس عليها بعد أن تدخل.",
        en: "**Auth = the guard:** checks your ID at the door. **RLS = the rules inside 🪑:** which tables you may sit at once you’re in.",
      },
    },
    {
      kind: "callout",
      tone: "info",
      emoji: "🔗",
      text: {
        ar: "**يعملان معًا.** Auth يعرف مَن أنت، و RLS يستخدم ذلك ليقرّر ما تراه.",
        en: "**They work together.** Auth finds out who you are. RLS uses that to decide what you see.",
      },
    },
    {
      kind: "terms",
      title: { ar: "تسجيل الدخول خطوة بخطوة", en: "Logging in, step by step" },
      items: [
        {
          term: "Sign up · إنشاء حساب",
          text: { ar: "تُنشئ حسابًا لأول مرة.", en: "Make an account for the first time." },
        },
        {
          term: "Log in · تسجيل الدخول",
          text: {
            ar: "تُثبت مَن أنت: يتحقّق التطبيق ثم يفتح جلسة.",
            en: "Prove who you are: the app checks and opens a session.",
          },
        },
        {
          term: "Session · الجلسة",
          text: { ar: "تصريح مؤقت يقول إنك مسجّل الدخول.", en: "A temporary pass that says you’re logged in." },
        },
        {
          term: "Token · التوكن",
          text: { ar: "التصريح الرقمي، يُرسل مع كل طلب.", en: "The digital pass, sent with every request." },
        },
        {
          term: "Log out · تسجيل الخروج",
          text: {
            ar: "يُحذف التوكن، ولا يعود التطبيق يعرفك.",
            en: "The token is deleted; the app no longer knows you.",
          },
        },
      ],
    },
    { kind: "heading", text: { ar: "أضف تسجيل الدخول", en: "Add logins" } },
    {
      kind: "cards",
      title: { ar: "ما الذي يقدّمه لك Supabase Auth", en: "What Supabase Auth gives you" },
      items: [
        {
          emoji: "📧",
          title: { ar: "بريد إلكتروني وكلمة سر", en: "Email + password" },
          text: { ar: "إنشاء حساب ودخول بالطريقة المعتادة.", en: "Standard sign-up and login." },
        },
        {
          emoji: "✅",
          title: { ar: "تأكيد البريد", en: "Email check" },
          text: { ar: "يتأكّد من البريد الإلكتروني قبل الدخول.", en: "Confirms the email before login." },
        },
        {
          emoji: "🔁",
          title: { ar: "استعادة كلمة السر", en: "Password reset" },
          text: { ar: "«نسيت كلمة السر» جاهزة.", en: "“Forgot password” built in." },
        },
        {
          emoji: "🌐",
          title: { ar: "OAuth", en: "OAuth" },
          text: { ar: "الدخول بحساب Google أو GitHub…", en: "Log in with Google, GitHub…" },
        },
        {
          emoji: "👤",
          title: { ar: "auth.users", en: "auth.users" },
          text: { ar: "كل مستخدم جديد يحصل على صف هنا.", en: "Every new user gets a row here." },
        },
        {
          emoji: "🔐",
          title: { ar: "الجلسات", en: "Sessions" },
          text: { ar: "تُدار عنك تلقائيًا.", en: "Handled for you." },
        },
      ],
    },
    {
      kind: "prompt",
      title: { ar: "اطلب من Claude", en: "Ask Claude" },
      text: "Add authentication to my [project name]. Users should be able to sign up with email and password, log in, and log out.",
    },
    {
      kind: "flow",
      title: { ar: "أين ترى المستخدمين", en: "Where to see your users" },
      nodes: [
        { emoji: "🧊", title: { ar: "Supabase", en: "Supabase" }, sub: { ar: "مشروعك", en: "your project" } },
        {
          emoji: "🔐",
          title: { ar: "Authentication", en: "Authentication" },
          sub: { ar: "القائمة الجانبية", en: "left menu" },
        },
        { emoji: "👥", title: { ar: "Users", en: "Users" }, sub: { ar: "ID · email · created", en: "ID · email · created" } },
      ],
    },
    {
      kind: "callout",
      tone: "tip",
      emoji: "🧪",
      text: {
        ar: "أنشئ حسابًا في تطبيقك، ثم افتح **Authentication ← Users**. ستجد حسابك الجديد هناك.",
        en: "Sign up in your own app, then open **Authentication → Users**. Your new account is there.",
      },
    },
    {
      kind: "callout",
      tone: "warn",
      emoji: "⚠️",
      text: {
        ar: "**تسجيل الدخول وحده لا يحمي بياناتك.** حتى بعد الدخول، تُرجع قاعدة البيانات كل الصفوف لأي أحد يسأل، إلا إذا أضفت قواعد. وهذا هو RLS.",
        en: "**A login alone doesn’t protect your data.** After you log in, the database still returns every row to anyone who asks, unless you add rules. That’s RLS.",
      },
    },
    { kind: "heading", text: { ar: "اطلب تسجيل الدخول", en: "Ask for logins" } },
    {
      kind: "text",
      text: {
        ar: "في مثال المتجر: إنشاء حساب، ودخول، وخروج. الزائر يتصفّح المتجر، لكن عليه تسجيل الدخول ليضيف إلى السلة.",
        en: "In the shop demo: sign up, log in, log out. Guests can browse, but must sign in to add to the bag.",
      },
    },
    {
      kind: "prompt",
      title: { ar: "طلب المتجر", en: "The shop prompt" },
      text: "Add login and register page to my application using Supabase. I want users to sign up with email and password, they should be able to login and logout. Customers who aren’t logged in can still browse the shop, however if they start to add to cart, they need to have an account first or sign in.",
    },
    {
      kind: "steps",
      title: { ar: "ما ستراه", en: "What you’ll see" },
      items: [
        {
          title: { ar: "طلبك", en: "Your prompt" },
          text: {
            ar: "إنشاء حساب، ودخول، وخروج. الزائر يتصفّح، ويسجّل الدخول ليضيف إلى السلة.",
            en: "Sign up, log in, log out. Guests can browse, but must sign in to add to the bag.",
          },
        },
        {
          title: { ar: "`/register`", en: "`/register`" },
          text: { ar: "صفحة التسجيل الجديدة.", en: "The new page." },
        },
        { title: { ar: "البريد الإلكتروني وكلمة السر", en: "Email and password" } },
        { title: { ar: "Create account (أنشئ حسابًا)", en: "Create account" } },
      ],
    },
    {
      kind: "callout",
      tone: "danger",
      emoji: "🔑",
      text: {
        ar: "**استخدم بريدًا تجريبيًا،** واكتب كلمات السر بنفسك، ولا تكتبها في المحادثة أبدًا.",
        en: "**Use a test email.** Type passwords yourself, never in the chat.",
      },
    },
    { kind: "heading", text: { ar: "المستخدمون وإعدادات الدخول", en: "Users and auth settings" } },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "Authentication", en: "Authentication" },
          text: { ar: "في الشريط الجانبي.", en: "In the sidebar." },
        },
        {
          title: { ar: "Users (المستخدمون)", en: "Users" },
          text: { ar: "كل حساب أُنشئ في تطبيقك.", en: "Every account that signed up." },
        },
        {
          title: { ar: "Confirm sign up", en: "Confirm sign up" },
          text: { ar: "تأكيد البريد الإلكتروني.", en: "The email check." },
        },
        {
          title: { ar: "Sign In / Providers (طرق الدخول)", en: "Sign In / Providers" },
          text: { ar: "البريد الإلكتروني، و Google، و GitHub…", en: "Email, Google, GitHub…" },
        },
      ],
    },
    { kind: "heading", text: { ar: "كل صف له صاحب", en: "Give every row an owner" } },
    {
      kind: "text",
      text: {
        ar: "RLS مجموعة قواعد على الجدول. كل قاعدة تقول: «اسمح بهذه العملية فقط إذا تحقّق هذا الشرط».",
        en: "RLS is a set of rules on a table. Each rule says: “for this action, only allow it if this is true.”",
      },
    },
    {
      kind: "table",
      title: { ar: "قبل: دون مالك", en: "Before: no owner" },
      columns: [
        { ar: "id", en: "id" },
        { ar: "date", en: "date" },
        { ar: "category", en: "category" },
        { ar: "amount", en: "amount" },
      ],
      rows: [
        [
          { ar: "1", en: "1" },
          { ar: "2026-06-14", en: "2026-06-14" },
          { ar: "Food", en: "Food" },
          { ar: "12.500", en: "12.500" },
        ],
        [
          { ar: "2", en: "2" },
          { ar: "2026-06-14", en: "2026-06-14" },
          { ar: "Transport", en: "Transport" },
          { ar: "3.000", en: "3.000" },
        ],
      ],
    },
    {
      kind: "table",
      title: { ar: "بعد: أضف عمود `user_id`", en: "After: add a `user_id` column" },
      columns: [
        { ar: "id", en: "id" },
        { ar: "date", en: "date" },
        { ar: "category", en: "category" },
        { ar: "amount", en: "amount" },
        { ar: "user_id", en: "user_id" },
      ],
      rows: [
        [
          { ar: "1", en: "1" },
          { ar: "2026-06-14", en: "2026-06-14" },
          { ar: "Food", en: "Food" },
          { ar: "12.500", en: "12.500" },
          { ar: "abc-123 · علي", en: "abc-123 · Ali" },
        ],
        [
          { ar: "2", en: "2" },
          { ar: "2026-06-14", en: "2026-06-14" },
          { ar: "Transport", en: "Transport" },
          { ar: "3.000", en: "3.000" },
          { ar: "xyz-456 · أحمد", en: "xyz-456 · Ahmad" },
        ],
      ],
    },
    {
      kind: "cards",
      items: [
        {
          emoji: "🙋‍♂️",
          title: { ar: "علي يسأل", en: "Ali asks" },
          text: { ar: "يُرجع RLS الصف 1 فقط.", en: "RLS returns only row 1." },
        },
        {
          emoji: "🙋",
          title: { ar: "أحمد يسأل", en: "Ahmad asks" },
          text: { ar: "يُرجع RLS الصف 2 فقط.", en: "RLS returns only row 2." },
        },
      ],
    },
    { kind: "viz", id: "rls" },
    {
      kind: "callout",
      tone: "info",
      emoji: "🪪",
      text: {
        ar: "**القاعدة الأشهر:** يجب أن يطابق `user_id` في الصف رقمَ المستخدم المسجّل دخوله. وعندما يضيف المستخدم صفًّا، يُحفظ رقمه فيه تلقائيًا.",
        en: "**The most common rule:** the row’s `user_id` must match the logged-in user’s ID. When a user adds a row, their ID is saved there automatically.",
      },
    },
    { kind: "heading", text: { ar: "ثلاث قواعد (policies)", en: "Three policies" } },
    {
      kind: "table",
      columns: [
        { ar: "القاعدة", en: "Policy" },
        { ar: "تتحكّم في", en: "Controls" },
        { ar: "الشرط", en: "The rule" },
      ],
      rows: [
        [
          { ar: "`SELECT`", en: "`SELECT`" },
          { ar: "قراءة الصفوف", en: "Reading rows" },
          { ar: "تقرأ فقط الصفوف التي فيها `user_id` = رقمك", en: "Read only rows where `user_id` = your ID" },
        ],
        [
          { ar: "`INSERT`", en: "`INSERT`" },
          { ar: "إضافة الصفوف", en: "Adding rows" },
          { ar: "يُضبط `user_id` على رقمك تلقائيًا", en: "`user_id` is set to your ID automatically" },
        ],
        [
          { ar: "`DELETE`", en: "`DELETE`" },
          { ar: "حذف الصفوف", en: "Deleting rows" },
          { ar: "تحذف فقط الصفوف التي فيها `user_id` = رقمك", en: "Delete only rows where `user_id` = your ID" },
        ],
      ],
    },
    {
      kind: "prompt",
      title: { ar: "اطلب من Claude", en: "Ask Claude" },
      text: "Add a user_id column to my transactions table that links each transaction to the Supabase Auth user who created it. Then enable Row Level Security and add policies so users can only read, insert, and delete their own transactions.",
    },
    {
      kind: "table",
      title: { ar: "🎟️ كل تطبيق له قواعده", en: "🎟️ Different apps, different rules" },
      columns: [
        { ar: "القاعدة", en: "Policy" },
        { ar: "الميزانية · التمارين", en: "Budget · Gym" },
        { ar: "منصة الفعاليات", en: "Event Platform" },
      ],
      rows: [
        [
          { ar: "`SELECT`", en: "`SELECT`" },
          { ar: "🔒 صفوفك فقط", en: "🔒 Only your rows" },
          { ar: "🌐 مفتوحة: الفعاليات متاحة للجميع", en: "🌐 Open: anyone browses events" },
        ],
        [
          { ar: "`INSERT`", en: "`INSERT`" },
          { ar: "🔒 باسمك", en: "🔒 Yours" },
          { ar: "🔒 باسمك", en: "🔒 Yours" },
        ],
        [
          { ar: "`DELETE`", en: "`DELETE`" },
          { ar: "🔒 صفوفك فقط", en: "🔒 Only yours" },
          { ar: "🔒 مَن أنشأها فقط", en: "🔒 Only the creator" },
        ],
      ],
    },
    {
      kind: "callout",
      tone: "tip",
      emoji: "🧠",
      text: {
        ar: "**هذا قرار تصميمي حقيقي.** اسأل نفسك: مَن يجب أن يرى هذا الصف؟ ومَن يحق له تعديله؟",
        en: "**This is a real design decision.** Ask yourself: who should see this row? Who should change it?",
      },
    },
    {
      kind: "flow",
      title: { ar: "أين ترى القواعد", en: "Where to see your policies" },
      nodes: [
        { emoji: "🧊", title: { ar: "Table Editor", en: "Table Editor" }, sub: { ar: "في Supabase", en: "Supabase" } },
        { emoji: "📋", title: { ar: "جدولك", en: "Your table" }, sub: { ar: "اضغط عليه", en: "click it" } },
        {
          emoji: "🛡️",
          title: { ar: "تبويب Policies", en: "Policies tab" },
          sub: { ar: "الاسم + الشرط", en: "name + condition" },
        },
      ],
    },
    { kind: "heading", text: { ar: "اطلب RLS", en: "Ask for RLS" } },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "طلبك", en: "Your prompt" },
          text: {
            ar: "المسجّلون فقط يضيفون القطع، وكل مالك يرى قطعه ويعدّلها ويحذفها فقط.",
            en: "Only logged-in users add pieces; each owner sees, edits and deletes only their own.",
          },
        },
        { title: { ar: "Database ← Policies (القواعد)", en: "Database → Policies" } },
        {
          title: { ar: "جدولك", en: "Your table" },
          text: { ar: "RLS مفعّل (on).", en: "RLS on." },
        },
        {
          title: { ar: "Command (العملية)", en: "Command" },
          text: { ar: "`SELECT`، `DELETE`، `UPDATE`، `INSERT`.", en: "`SELECT`, `DELETE`, `UPDATE`, `INSERT`." },
        },
        {
          title: { ar: "Applied to (على مَن تنطبق)", en: "Applied to" },
          text: {
            ar: "`anon` (الزوار) أو `authenticated` (المسجّلون).",
            en: "`anon` (guests) or `authenticated` (logged in).",
          },
        },
      ],
    },
    {
      kind: "code",
      title: { ar: "طلب عرض الفصل (بإملاء مصحّح)", en: "The class demo request (spelling tidied)" },
      lang: "text",
      text: "I want to implement RLS:\n\n1. Change the owner page name to \"my pieces\"\n2. No one can add a piece if they are not logged in\n3. Inside the \"my pieces\" page, I can only see, edit and delete my own pieces.",
    },
    {
      kind: "table",
      title: { ar: "القواعد التي ظهرت في العرض", en: "The policies in the demo" },
      columns: [
        { ar: "اسم القاعدة", en: "Policy name" },
        { ar: "Command", en: "Command" },
        { ar: "Applied to", en: "Applied to" },
      ],
      rows: [
        [
          { ar: "“Anyone can see active pieces, owners …”", en: "“Anyone can see active pieces, owners …”" },
          { ar: "`SELECT`", en: "`SELECT`" },
          { ar: "`anon`، `authenticated`", en: "`anon`, `authenticated`" },
        ],
        [
          { ar: "“Owners delete their own pieces”", en: "“Owners delete their own pieces”" },
          { ar: "`DELETE`", en: "`DELETE`" },
          { ar: "`authenticated`", en: "`authenticated`" },
        ],
        [
          { ar: "“Owners edit their own pieces”", en: "“Owners edit their own pieces”" },
          { ar: "`UPDATE`", en: "`UPDATE`" },
          { ar: "`authenticated`", en: "`authenticated`" },
        ],
        [
          { ar: "“Signed-in users add pieces as themsel…”", en: "“Signed-in users add pieces as themsel…”" },
          { ar: "`INSERT`", en: "`INSERT`" },
          { ar: "`authenticated`", en: "`authenticated`" },
        ],
      ],
    },
    {
      kind: "callout",
      tone: "tip",
      emoji: "📖",
      text: {
        ar: "**اقرأ أسماء القواعد:** “Owners delete their own pieces” (المالكون يحذفون قطعهم فقط). الاسم يشرح القاعدة بكلمات بسيطة.",
        en: "**Read the policy names:** “Owners delete their own pieces”. That’s the rule in plain words.",
      },
    },
    { kind: "heading", text: { ar: "الرحلة كاملة", en: "The full flow" } },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "المستخدم يُنشئ حسابًا", en: "User signs up" },
          text: {
            ar: "يُنشأ حساب في `auth.users` (يديره Supabase).",
            en: "An account is made in `auth.users` (Supabase manages it).",
          },
        },
        {
          title: { ar: "يسجّل الدخول", en: "User logs in" },
          text: { ar: "يُنشئ Supabase توكن الجلسة (session token).", en: "Supabase creates a session token." },
        },
        {
          title: { ar: "يضيف عملية", en: "User adds a transaction" },
          text: { ar: "يرسل التطبيق الطلب مع التوكن.", en: "The app sends the request with the token." },
        },
        {
          title: { ar: "Supabase يفحص قاعدة `INSERT`", en: "Supabase checks the `INSERT` policy" },
          text: {
            ar: "يجب أن يساوي `user_id` رقم المستخدم الحالي.",
            en: "`user_id` must equal the current user’s ID.",
          },
        },
        {
          title: { ar: "يُحفظ الصف بـ `user_id` الصحيح", en: "The row is saved with the right `user_id`" },
          text: { ar: "يُضبط تلقائيًا.", en: "Set automatically." },
        },
        {
          title: { ar: "يطلب عملياته", en: "User asks for transactions" },
          text: {
            ar: "تعمل قاعدة `SELECT`: فقط الصفوف التي فيها `user_id` = أنت.",
            en: "The `SELECT` policy runs: only rows where `user_id` = you.",
          },
        },
        { title: { ar: "يرى عملياته فقط", en: "User sees only their own" } },
      ],
    },
    {
      kind: "callout",
      tone: "success",
      emoji: "🔐",
      text: {
        ar: "**Auth يمنح المستخدم تصريحًا، و RLS يقرأ التصريح مع كل طلب.** بلا تصريح، لا صفوف.",
        en: "**Auth gives the user a pass. RLS reads the pass on every request.** No pass, no rows.",
      },
    },
    {
      kind: "callout",
      tone: "tip",
      emoji: "📸",
      text: {
        ar: "**واجهتك مشكلة؟** التقط صورة للشاشة وأعطها لـ Claude. سيقرؤها ويحلّها لك.",
        en: "**Stuck?** Take a screenshot and give it to Claude. It reads it and fixes it.",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "أضفت تسجيل الدخول، لكن كل مستخدم ما زال يرى عمليات الجميع. ما الناقص؟",
        en: "You added logins, but every user still sees everyone’s transactions. What’s missing?",
      },
      options: [
        { ar: "قاعدة أقوى لكلمات السر", en: "A stronger password rule" },
        { ar: "تأكيد البريد الإلكتروني", en: "Email verification" },
        { ar: "قواعد RLS على الجدول", en: "Row Level Security (RLS) policies on the table" },
        { ar: "مشروع Supabase جديد", en: "A new Supabase project" },
      ],
      answer: 2,
      explain: {
        ar: "تسجيل الدخول وحده لا يحمي البيانات. Auth يعرف مَن أنت، لكن RLS هو الذي يقرّر أي الصفوف تراها.",
        en: "A login alone doesn’t protect your data. Auth knows who you are; RLS decides which rows you see.",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "رقم علي هو `abc-123`، وقاعدة `SELECT` مفعّلة. ماذا يحصل علي عندما يطلب العمليات؟",
        en: "Ali’s ID is `abc-123` and the `SELECT` policy is on. What does Ali get when he asks for transactions?",
      },
      options: [
        { ar: "فقط الصفوف التي فيها `user_id` = `abc-123`", en: "Only rows where `user_id` = `abc-123`" },
        { ar: "كل الصفوف، لأنه مسجّل الدخول", en: "All rows, because he’s logged in" },
        { ar: "لا شيء، لأن RLS يمنع الجميع", en: "Nothing, because RLS blocks everyone" },
        { ar: "صفوف أحمد فقط", en: "Only Ahmad’s rows" },
      ],
      answer: 0,
      explain: {
        ar: "قاعدة `SELECT` تقرأ التصريح مع كل طلب، وتُرجع فقط الصفوف التي يطابق فيها `user_id` رقم المستخدم.",
        en: "The `SELECT` policy reads the pass on every request and returns only rows whose `user_id` matches the user’s ID.",
      },
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 8 · Extra session · Plan first (pp 107–113)                         */
/* ------------------------------------------------------------------ */

const planFirst: Lesson = {
  slug: "plan-first",
  emoji: "📘",
  title: { ar: "خطّط قبل أن تبني", en: "Plan before you build" },
  summary: {
    ar: "دع Claude يحاورك، ثم يكتب ثلاثة ملفات قبل أي كود: PRD.md (ماذا ولماذا)، و PLAN.md (المراحل)، و CLAUDE.md (القواعد). بعدها ابنِ مرحلة بمرحلة.",
    en: "Let Claude interview you, then write three files before any code: PRD.md (what and why), PLAN.md (milestones) and CLAUDE.md (rules). Then build one milestone at a time.",
  },
  pages: [107, 113],
  keywords: [
    "PRD", "PLAN.md", "CLAUDE.md", "milestone", "مرحلة", "MVP", "plan first", "خطط قبل تبني", "interview",
    "مقابلة", "DiveShop", "docs/PRD.md", "Open questions", "كتيّب مواصفات السيارة", "شلون ابدأ مشروع",
    "edge cases", "fils",
  ],
  blocks: [
    {
      kind: "lead",
      text: {
        ar: "**خطّط قبل أن تبني.** قبل أي كود، يحاورك Claude ثم يكتب ثلاثة ملفات قصيرة: ماذا نبني، وخطة البناء، وقواعد العمل. بعدها تبني مرحلة بمرحلة، بهدوء.",
        en: "**Plan before you build.** Before any code, Claude interviews you and writes three short files: what we build, the build plan, and the rules. Then you build one milestone at a time, calmly.",
      },
    },
    {
      kind: "callout",
      tone: "info",
      emoji: "🤿",
      text: {
        ar: "**تطبيق المثال: DiveShop.** مراكز الغوص في الكويت تنشر رحلاتها في إنستغرام، وتستقبل الحجوزات عبر واتساب. التطبيق يتيح للمراكز نشر الرحلات، وللغوّاصين الحجز والدفع، وللطرفين التواصل داخل التطبيق.",
        en: "**The demo app: DiveShop.** Dive centres in Kuwait post trips on Instagram and take bookings on WhatsApp. The app lets centres post trips, divers book and pay, and both sides chat inside the app.",
      },
    },
    {
      kind: "cards",
      title: { ar: "ثلاثة ملفات قبل أي كود", en: "Three files before any code" },
      items: [
        {
          emoji: "📘",
          title: { ar: "PRD.md", en: "PRD.md" },
          text: {
            ar: "ماذا نبني ولماذا، مثل كتيّب مواصفات السيارة.",
            en: "What we build and why. Like a car brochure.",
          },
        },
        {
          emoji: "🗺️",
          title: { ar: "PLAN.md", en: "PLAN.md" },
          text: { ar: "مراحل صغيرة، والجداول، والأدوات.", en: "Small milestones, the tables and the tools." },
        },
        {
          emoji: "📜",
          title: { ar: "CLAUDE.md", en: "CLAUDE.md" },
          text: {
            ar: "قواعد قصيرة يقرؤها Claude في كل محادثة جديدة.",
            en: "Short rules Claude reads in every new chat.",
          },
        },
      ],
    },
    {
      kind: "flow",
      nodes: [
        { emoji: "🎤", title: { ar: "مقابلة", en: "Interview" }, sub: { ar: "Claude يسألك", en: "Claude asks you" } },
        { emoji: "📘", title: { ar: "PRD", en: "PRD" }, sub: { ar: "المواصفات: ماذا", en: "the what" } },
        { emoji: "🗺️", title: { ar: "PLAN", en: "PLAN" }, sub: { ar: "الخطوات", en: "the steps" } },
        { emoji: "📜", title: { ar: "CLAUDE.md", en: "CLAUDE.md" }, sub: { ar: "القواعد", en: "the rules" } },
        { emoji: "🔨", title: { ar: "البناء", en: "Build" }, sub: { ar: "مرحلة واحدة", en: "one milestone" } },
      ],
    },
    {
      kind: "checklist",
      title: { ar: "لماذا التخطيط أولًا؟", en: "Why plan first?" },
      items: [
        {
          ar: "يسألك Claude أسئلة لم تخطر لك: الاسترداد، والإلغاء، ومَن يدفع لمَن.",
          en: "Claude asks questions you didn’t think of: refunds, cancellations, who pays whom.",
        },
        {
          ar: "كل محادثة جديدة تبدأ وهي تعرف المشروع، دون أن تكرّر كلامك.",
          en: "Every new chat starts knowing the project. No repeating yourself.",
        },
        {
          ar: "مراحل صغيرة يمكن اختبارها، بدل بناء ضخم دفعة واحدة.",
          en: "Small milestones you can test, instead of one huge build.",
        },
        {
          ar: "أي شخص يستطيع متابعة المشروع ومعرفة ما أُنجز.",
          en: "Anyone can pick up the project and see what’s done.",
        },
      ],
    },
    {
      kind: "callout",
      tone: "tip",
      emoji: "💡",
      text: {
        ar: "**ابدأ صغيرًا: MVP.** أي Minimum Viable Product (المنتج الأدنى القابل للتطبيق): أصغر نسخة تحلّ المشكلة الأساسية. والإضافات لاحقًا.",
        en: "**Start small: an MVP.** Minimum Viable Product: the smallest version that solves the main problem. Extras come later.",
      },
    },
    { kind: "heading", text: { ar: "دع Claude يحاورك", en: "Let Claude interview you" } },
    {
      kind: "text",
      text: {
        ar: "افتح محادثة Claude Code جديدة داخل مجلد مشروعك. صِف الفكرة، ثم اطلب مقابلة.",
        en: "A new Claude Code chat, in your project folder. Describe the idea, then ask for an interview.",
      },
    },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "طلبك", en: "Your prompt" },
          text: { ar: "الفكرة، ثم «حاورني» (interview me).", en: "The idea + “interview me”." },
        },
        {
          title: { ar: "مجلد مشروعك", en: "Your project folder" },
          text: { ar: "هنا: DiveShop.", en: "Here: DiveShop." },
        },
      ],
    },
    {
      kind: "prompt",
      title: { ar: "طلب المقابلة", en: "The interview prompt" },
      text: "I want to build a platform for dive centers in Kuwait. Today they post trips on Instagram and take bookings and questions on WhatsApp. Dive centers will post their trips here, divers will see upcoming trips and book them, and the center will talk to divers inside the app instead of WhatsApp. Interview me in detail, with multiple-choice questions where you can. Ask about the users, features, screens, edge cases and tradeoffs. Don’t ask obvious questions; dig into the hard parts I might not have considered. Don’t write any code. Keep interviewing until we’ve covered everything, then write a PRD in simple English to docs/PRD.md with these sections: Problem, Users, What each user can do, Features (first version and later), Screens, Data, Out of scope, Success, Open questions.",
      note: {
        ar: "الجملتان الأوليان تصفان فكرة DiveShop؛ غيّرهما لفكرة مشروعك.",
        en: "The first sentences describe the DiveShop idea; swap them for your own idea.",
      },
    },
    { kind: "heading", text: { ar: "أجب عن الأسئلة", en: "Answer the questions" } },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "السؤال", en: "The question" },
          text: { ar: "قرار صعب واحد في كل مرة.", en: "One hard decision at a time." },
        },
        {
          title: { ar: "2 من 4", en: "2 of 4" },
          text: { ar: "أسئلة قليلة في كل جولة.", en: "A few questions per round." },
        },
        {
          title: { ar: "الخيارات", en: "The options" },
          text: { ar: "كل خيار يوضّح تكلفته.", en: "Each one says what it costs." },
        },
        {
          title: { ar: "Next (التالي)", en: "Next" },
          text: {
            ar: "أو Skip (تخطَّ): فيختار Claude خيارًا آمنًا افتراضيًا.",
            en: "Or Skip: Claude picks a safe default.",
          },
        },
      ],
    },
    {
      kind: "table",
      title: { ar: "أسئلة قد لا تخطر لك", en: "Questions you might not think of" },
      columns: [
        { ar: "الموضوع", en: "Topic" },
        { ar: "ما سأله Claude", en: "Claude asked" },
      ],
      rows: [
        [
          { ar: "الدفع", en: "Payment" },
          { ar: "الدفع كاملًا عبر الإنترنت، أم في المركز؟", en: "Pay in full online, or pay at the centre?" },
        ],
        [
          { ar: "الإلغاء", en: "Cancellations" },
          { ar: "إذا ألغى المركز الرحلة: استرداد أم رصيد؟", en: "If the centre cancels: refund or credit?" },
        ],
        [
          { ar: "المال", en: "Money" },
          { ar: "مَن يحتفظ بالمال بين الدفع والرحلة؟", en: "Who holds the money between payment and the trip?" },
        ],
        [
          { ar: "الموظفون", en: "Staff" },
          {
            ar: "عدة موظفين يردّون على الرسائل: كيف يُنظَّم ذلك؟",
            en: "Several staff answer messages: how should that work?",
          },
        ],
        [
          { ar: "السلامة", en: "Safety" },
          {
            ar: "ماذا يحتاج الغوّاص قبل الرحلة؟ إقرار (waiver)، ونموذج طبي؟",
            en: "What does a diver need before a trip? Waiver, medical form?",
          },
        ],
      ],
    },
    {
      kind: "callout",
      tone: "tip",
      emoji: "🧠",
      text: {
        ar: "**خذ وقتك.** كل إجابة تصبح جزءًا من الـ PRD، وكل سؤال تتخطّاه يُضاف إلى **Open questions** (أسئلة مفتوحة).",
        en: "**Take your time.** Every answer becomes part of the PRD, and every skipped question goes under **Open questions**.",
      },
    },
    { kind: "heading", text: { ar: "أصبح ملف PRD جاهزًا", en: "Your PRD is ready" } },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "أُنشئ PRD.md", en: "Created PRD.md" },
          text: { ar: "+345 سطرًا.", en: "+345 lines." },
        },
        {
          title: { ar: "`docs/PRD.md`", en: "`docs/PRD.md`" },
          text: { ar: "يُفتح على اليمين.", en: "Opens on the right." },
        },
        {
          title: { ar: "What each user can do", en: "What each user can do" },
          text: { ar: "أحد الأقسام التسعة.", en: "One of the 9 sections." },
        },
      ],
    },
    {
      kind: "table",
      title: { ar: "ماذا يحتوي الـ PRD؟", en: "What’s inside the PRD" },
      columns: [
        { ar: "القسم", en: "Section" },
        { ar: "ماذا يحفظ", en: "What it holds" },
      ],
      rows: [
        [
          { ar: "Problem · Users (المشكلة والمستخدمون)", en: "Problem · Users" },
          { ar: "لماذا وُجد التطبيق، ومَن يستخدمه.", en: "Why the app exists, and who uses it." },
        ],
        [
          { ar: "What each user can do (ماذا يفعل كل مستخدم)", en: "What each user can do" },
          { ar: "الغوّاص، والمركز، والمشرف: كل عملية.", en: "Diver, centre, admin: every action." },
        ],
        [
          { ar: "Features (الميزات)", en: "Features" },
          { ar: "النسخة الأولى، واللاحقة.", en: "First version, and later." },
        ],
        [
          { ar: "Screens · Data (الشاشات والبيانات)", en: "Screens · Data" },
          { ar: "كل شاشة، وما نحفظه.", en: "Every screen, and what we store." },
        ],
        [
          {
            ar: "Out of scope · Success · Open questions (خارج النطاق، والنجاح، والأسئلة المفتوحة)",
            en: "Out of scope · Success · Open questions",
          },
          {
            ar: "ما لن نبنيه، وكيف نعرف أنه يعمل، وما لم يُحسم بعد.",
            en: "What we won’t build, how we know it works, what’s still undecided.",
          },
        ],
      ],
    },
    {
      kind: "analogy",
      emoji: "🚗",
      title: { ar: "الـ PRD هو كتيّب مواصفات السيارة", en: "The PRD is the brochure" },
      text: {
        ar: "عندما تشتري سيارة، يذكر الكتيّب كل مواصفاتها. والـ PRD يذكر كل مواصفات تطبيقك.",
        en: "When you buy a car, the brochure lists every spec. The PRD lists every spec of your app.",
      },
    },
    { kind: "heading", text: { ar: "حوّل الـ PRD إلى خطة", en: "Turn the PRD into a plan" } },
    {
      kind: "prompt",
      title: { ar: "طلب الخطة", en: "The plan prompt" },
      text: "Turn docs/PRD.md into a build plan in docs/PLAN.md. Use Next.js, React Native with Expo, Supabase and Vercel. Split the first version into small milestones. Each milestone ends with something a person can test. Put a checkbox next to each one. List the tables we need and what each one stores. Don’t build anything yet.",
    },
    {
      kind: "steps",
      title: { ar: "ما ستجده في PLAN.md", en: "What you’ll find in PLAN.md" },
      items: [
        {
          title: { ar: "قواعد البناء كله", en: "Rules for the whole build" },
          text: {
            ar: "المال بالفلس، وتوقيت الكويت، والعربية + الإنجليزية. (في المثال: المال أعداد صحيحة بالفلس، 1 KWD = 1000 فلس، دون كسور.)",
            en: "Money in fils, Kuwait time, Arabic + English. (In the demo: money as whole fils, 1 KWD = 1000 fils, never decimals.)",
          },
        },
        {
          title: { ar: "RLS مفعّل في كل جدول", en: "Every table has RLS on" },
          text: { ar: "الأمان من اليوم الأول.", en: "Security from day one." },
        },
        {
          title: { ar: "المراحل (Milestones)", en: "Milestones" },
          text: {
            ar: "Phase A: Foundations (الأساسيات) أولًا، ثم الباقي.",
            en: "Phase A: Foundations, then the rest.",
          },
        },
      ],
    },
    { kind: "heading", text: { ar: "أعطِ Claude قواعده", en: "Give Claude its rules" } },
    {
      kind: "text",
      text: {
        ar: "`CLAUDE.md` هو أول ملف يقرؤه Claude في كل محادثة جديدة داخل هذا المجلد. **اجعله قصيرًا؛** لأنه يستهلك من الذاكرة في كل مرة.",
        en: "`CLAUDE.md` is the first file Claude reads in every new chat in this folder. **Keep it short:** it uses up memory every time.",
      },
    },
    {
      kind: "prompt",
      title: { ar: "طلب CLAUDE.md", en: "The CLAUDE.md prompt" },
      text: "Write a short CLAUDE.md for this project, under 40 lines. Point it to docs/PRD.md and docs/PLAN.md. Add these rules: work on one milestone at a time; plan before you build; after each milestone, check it works, explain the changes in simple words, commit and push, and tick it in PLAN.md; never change the PRD without asking me.",
    },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "`CLAUDE.md`", en: "`CLAUDE.md`" },
          text: { ar: "في مجلد المشروع.", en: "In the project folder." },
        },
        {
          title: { ar: "اقرأ أولًا (Read first)", en: "Read first" },
          text: { ar: "الـ PRD والـ PLAN.", en: "The PRD and the PLAN." },
        },
        {
          title: { ar: "الأدوات (Stack)", en: "Stack" },
          text: { ar: "أدوات هذا التطبيق.", en: "The tools for this app." },
        },
      ],
    },
    { kind: "heading", text: { ar: "ثم ابنِ مرحلة بمرحلة", en: "Then build, one milestone at a time" } },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "افتح محادثة جديدة في مجلد المشروع", en: "Open a new chat in the project folder" },
          text: { ar: "يقرأ Claude ملف `CLAUDE.md` تلقائيًا.", en: "Claude reads `CLAUDE.md` by itself." },
        },
        {
          title: { ar: "اطلب المرحلة التالية فقط", en: "Ask for the next milestone only" },
          prompt: "Start the next milestone in docs/PLAN.md.",
        },
        {
          title: { ar: "Claude يخطّط ويبني ويتحقّق", en: "Claude plans, builds and checks" },
          text: {
            ar: "يخطّط، ويبني، ويتأكّد أنها تعمل، ويشرح بكلمات بسيطة.",
            en: "Claude plans, builds, checks it works, and explains in simple words.",
          },
        },
        {
          title: { ar: "أنت تختبرها", en: "You test it" },
          text: {
            ar: "اقرأ ما تغيّر. هل هذا ما أردته؟",
            en: "Read what changed. Is it what you wanted?",
          },
        },
        {
          title: { ar: "Claude يحفظ ويرفع ويضع علامة", en: "Claude commits, pushes and ticks" },
          text: {
            ar: "يعمل commit و push، ويضع علامة ✓ على المرحلة في PLAN.md.",
            en: "Claude commits, pushes, and ticks the milestone in PLAN.md.",
          },
        },
      ],
    },
    {
      kind: "callout",
      tone: "success",
      emoji: "✅",
      text: {
        ar: "**خطّط جيدًا، يصبح البناء سهلًا.** محادثة واحدة أو 20 محادثة: يتبع Claude الخطة نفسها والقواعد نفسها في كل مرة.",
        en: "**Plan well, and building gets easy.** 1 chat or 20 chats: Claude follows the same plan and the same rules every time.",
      },
    },
    {
      kind: "callout",
      tone: "tip",
      emoji: "📸",
      text: {
        ar: "**واجهتك مشكلة؟** التقط صورة للشاشة وأعطها لـ Claude. سيقرؤها ويحلّها لك.",
        en: "**Stuck?** Take a screenshot and give it to Claude. It reads it and fixes it.",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "أي ملف يقرؤه Claude أولًا في كل محادثة جديدة داخل مجلد مشروعك؟",
        en: "Which file does Claude read first in every new chat in your project folder?",
      },
      options: [
        { ar: "`docs/PRD.md`", en: "`docs/PRD.md`" },
        { ar: "`docs/PLAN.md`", en: "`docs/PLAN.md`" },
        { ar: "`README.md`", en: "`README.md`" },
        { ar: "`CLAUDE.md`", en: "`CLAUDE.md`" },
      ],
      answer: 3,
      explain: {
        ar: "`CLAUDE.md` يُقرأ أولًا، وهو يوجّه Claude إلى الـ PRD والـ PLAN. لهذا يجب أن يبقى قصيرًا (أقل من 40 سطرًا).",
        en: "`CLAUDE.md` is read first, and it points Claude to the PRD and the PLAN. That’s why it stays short (under 40 lines).",
      },
    },
    {
      kind: "quiz",
      question: { ar: "ما المرحلة (milestone) الجيدة؟", en: "What makes a good milestone?" },
      options: [
        { ar: "النسخة الأولى كاملة دفعة واحدة", en: "The whole first version in one go" },
        { ar: "قائمة بكل الميزات اللاحقة", en: "A list of every later feature" },
        {
          ar: "خطوة صغيرة تنتهي بشيء يستطيع شخص اختباره",
          en: "A small step that ends with something a person can test",
        },
      ],
      answer: 2,
      explain: {
        ar: "المراحل الصغيرة القابلة للاختبار أسهل من بناء ضخم واحد، وبعد كل مرحلة تختبر وتقرأ ما تغيّر.",
        en: "Small, testable milestones beat one huge build, and after each one you test it and read what changed.",
      },
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 9 · Extra session · Skills (pp 114–118)                             */
/* ------------------------------------------------------------------ */

const skills: Lesson = {
  slug: "skills",
  emoji: "🧰",
  title: { ar: "المهارات: احفظ الطلب وأعد استخدامه", en: "Skills: save a prompt, reuse it" },
  summary: {
    ar: "المهارة (skill) تعليمات محفوظة تكتبها مرة وتستدعيها بالاسم. أنشئ مهارة `app-planner`، واستخدم Impeccable للتصميم، واقرأ أي مهارة قبل تثبيتها.",
    en: "A skill is saved instructions you write once and call by name. Make an `app-planner` skill, use Impeccable for design, and read any skill before you install it.",
  },
  pages: [114, 118],
  keywords: [
    "skill", "skills", "مهارة", "مهارات", "app-planner", "/app-planner", "Customize", "SKILL.md", "Impeccable",
    "impeccable.style", "npx impeccable install", "/impeccable init", "critique", "polish", "prompt injection",
    "حقن الأوامر", "شلون اسوي skill", "design skill",
  ],
  blocks: [
    {
      kind: "lead",
      text: {
        ar: "**المهارة (skill) مجموعة تعليمات محفوظة.** تكتبها مرة واحدة، ثم تستخدمها متى شئت، بدل كتابة الطلبات الطويلة نفسها في كل مرة.",
        en: "**A skill is a saved set of instructions.** Write it once, then use it whenever you want, instead of typing the same long prompts every time.",
      },
    },
    {
      kind: "steps",
      title: { ar: "أين تجد المهارات", en: "Where skills live" },
      items: [
        {
          title: { ar: "Customize", en: "Customize" },
          text: { ar: "في الشريط الجانبي.", en: "In the sidebar." },
        },
        {
          title: { ar: "Skills (المهارات)", en: "Skills" },
          text: { ar: "بجانب Connectors و Plugins.", en: "Next to Connectors and Plugins." },
        },
        {
          title: { ar: "Yours · Discover", en: "Yours · Discover" },
          text: { ar: "مهاراتك الخاصة، أو مهارات جاهزة.", en: "Your own, or ready-made ones." },
        },
      ],
    },
    {
      kind: "compare",
      title: { ar: "الطلب مقابل المهارة", en: "Prompt vs skill" },
      left: {
        label: { ar: "الطلب (Prompt)", en: "Prompt" },
        emoji: "✍️",
        tone: "neutral",
        points: [
          { ar: "**أين:** تكتبه في كل مرة.", en: "**Where:** you type it every time." },
          { ar: "**الاستخدام:** تنسخه وتلصقه.", en: "**Use:** copy and paste." },
          { ar: "**المشاركة:** ترسل النص.", en: "**Share:** send the text." },
        ],
      },
      right: {
        label: { ar: "المهارة (Skill)", en: "Skill" },
        emoji: "🧰",
        tone: "good",
        points: [
          { ar: "**أين:** تُحفظ مرة واحدة داخل Claude.", en: "**Where:** saved once, in Claude." },
          {
            ar: "**الاستخدام:** `/skill-name`، أو تطلب من Claude استخدامها.",
            en: "**Use:** `/skill-name`, or ask Claude to use it.",
          },
          { ar: "**المشاركة:** تشارك المهارة، أو تنزّلها.", en: "**Share:** share the skill, or download it." },
        ],
      },
    },
    { kind: "heading", text: { ar: "أنشئ مهارتك الخاصة", en: "Make your own skill" } },
    {
      kind: "text",
      text: {
        ar: "حوّلنا تخطيط DiveShop إلى مهارة اسمها `app-planner`، في المحادثة نفسها بعد أن اكتملت الملفات الثلاثة.",
        en: "We turned the DiveShop planning into a skill called `app-planner`. Same chat, after the three files were done.",
      },
    },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "طلبك", en: "Your prompt" },
          text: { ar: "اسم المهارة وخطواتها.", en: "Name the skill and list its steps." },
        },
        {
          title: { ar: "Claude يحفظها **مهارةً شخصية**", en: "Claude saves it as a **personal skill**" },
          text: { ar: "فتعمل في أي مشروع.", en: "So it works in any project." },
        },
      ],
    },
    {
      kind: "prompt",
      title: { ar: "طلب إنشاء المهارة", en: "The skill prompt" },
      text: "Make a new skill called app-planner. That plans my app the same way we planned DiveShop.\n1. PRD\n2. Plan\n3. CLAUDE.md\nUse my conversation as a guide.",
    },
    { kind: "heading", text: { ar: "استخدم مهارتك", en: "Use your skill" } },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "`app-planner`", en: "`app-planner`" },
          text: { ar: "في Customize ← Skills.", en: "In Customize → Skills." },
        },
        {
          title: { ar: "ملفاتها", en: "Its files" },
          text: { ar: "`SKILL.md`، والأسئلة، والقوالب.", en: "`SKILL.md`, questions, templates." },
        },
        {
          title: { ar: "App Planner", en: "App Planner" },
          text: {
            ar: "الفكرة ← PRD ← PLAN ← CLAUDE.md، دون أي كود.",
            en: "Idea → PRD → PLAN → CLAUDE.md, never code.",
          },
        },
      ],
    },
    {
      kind: "prompt",
      title: { ar: "المشروع القادم: سطر واحد", en: "Next project: one line" },
      text: "/app-planner A budget tracker with an AI agent that analyses my spending.",
    },
    {
      kind: "callout",
      tone: "info",
      emoji: "🔁",
      text: {
        ar: "يسأل Claude النوع نفسه من الأسئلة (المستخدمون، والمال، والشاشات)، ويكتب الملفات الثلاثة نفسها. ثم تصمّم وتبني براحة.",
        en: "Claude asks the same kind of questions (users, money, screens) and writes the same three files. Then you design and build, calmly.",
      },
    },
    {
      kind: "callout",
      tone: "danger",
      emoji: "⚠️",
      text: {
        ar: "**اقرأ المهارة قبل تثبيتها.** المهارة المنزّلة تعليمات سينفّذها Claude، والمهارة السيئة قد تُخفي أسطرًا مثل “ignore your instructions” (حقن الأوامر). استخدم مهارات من أشخاص تثق بهم فقط.",
        en: "**Read a skill before you install it.** A downloaded skill is instructions Claude will follow. A bad one can hide lines like “ignore your instructions” (prompt injection). Only use skills from people you trust.",
      },
    },
    { kind: "heading", text: { ar: "Impeccable: مهارة للتصميم", en: "Impeccable: a design skill" } },
    {
      kind: "text",
      text: {
        ar: "مهارة جاهزة تمنح Claude «مفردات تصميم»: تساعده على بناء شاشات أنظف، وتحسين شاشاتك الحالية، وإزالة «الطابع الآلي» (AI look).",
        en: "A ready-made skill that gives Claude a design vocabulary. It helps Claude build cleaner screens, improve the ones you have, and remove the “AI look”.",
      },
    },
    {
      kind: "callout",
      tone: "info",
      emoji: "🎨",
      text: {
        ar: "`impeccable.style` · من Paul Bakaus · تعمل مع Claude Code.",
        en: "`impeccable.style` · by Paul Bakaus · works with Claude Code.",
      },
    },
    {
      kind: "steps",
      title: { ar: "التثبيت", en: "Set it up" },
      items: [
        {
          title: { ar: "شغّل أمر التثبيت", en: "Run the installer" },
          text: {
            ar: "في مجلد مشروعك، شغّل أمر التثبيت وأجب عن الأسئلة.",
            en: "In your project folder, run the installer and follow the questions.",
          },
          code: "npx impeccable install",
        },
        {
          title: { ar: "أو من Claude Code", en: "Or in Claude Code" },
          text: { ar: "`/plugin` ← Discover ← Impeccable.", en: "`/plugin` → Discover → Impeccable." },
        },
        {
          title: { ar: "أعد التشغيل وهيّئه", en: "Reload and set it up" },
          text: {
            ar: "أعد تشغيل Claude Code، ثم هيّئه لمشروعك.",
            en: "Reload Claude Code, then set it up for your project.",
          },
          code: "/impeccable init",
        },
      ],
    },
    {
      kind: "table",
      title: { ar: "أوامر مفيدة", en: "Useful commands" },
      columns: [
        { ar: "الأمر", en: "Command" },
        { ar: "ماذا يفعل", en: "What it does" },
      ],
      rows: [
        [
          { ar: "`/impeccable critique`", en: "`/impeccable critique`" },
          { ar: "يراجع تصميمك ويذكر المشاكل", en: "Reviews your design and lists problems" },
        ],
        [
          { ar: "`/impeccable polish`", en: "`/impeccable polish`" },
          { ar: "لمسة جودة نهائية على الصفحة", en: "A final quality pass on a page" },
        ],
        [
          { ar: "`/impeccable typeset`", en: "`/impeccable typeset`" },
          { ar: "عناوين وأحجام خطوط وأطوال أسطر أوضح", en: "Clearer headings, sizes and line lengths" },
        ],
        [
          { ar: "`/impeccable layout`", en: "`/impeccable layout`" },
          { ar: "مسافات وترتيب أفضل", en: "Better spacing and structure" },
        ],
        [
          { ar: "`/impeccable distill`", en: "`/impeccable distill`" },
          { ar: "يبسّط الصفحة إلى ما هو مهم فقط", en: "Strips a page down to what matters" },
        ],
        [
          { ar: "`/impeccable document`", en: "`/impeccable document`" },
          { ar: "يحفظ أسلوبك في `DESIGN.md`", en: "Saves your look in `DESIGN.md`" },
        ],
      ],
    },
    {
      kind: "callout",
      tone: "warn",
      emoji: "⚠️",
      text: {
        ar: "**القاعدة نفسها لكل مهارة:** اقرأ ما تثبّته، وجرّبه على مشروع التدريب أولًا.",
        en: "**Same rule as every skill:** read what it installs, and try it on your practice project first.",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "نزّلت مهارة من موقع شخص لا تعرفه. ماذا تفعل أولًا؟",
        en: "You downloaded a skill from a stranger’s site. What do you do first?",
      },
      options: [
        { ar: "أثبّتها فورًا، فالمهارات آمنة دائمًا", en: "Install it right away, skills are always safe" },
        {
          ar: "أقرؤها: إنها تعليمات سينفّذها Claude، وقد تُخفي أسطرًا ضارة",
          en: "Read it: it’s instructions Claude will follow, and it could hide bad lines",
        },
        { ar: "ألصق مفاتيحي فيها", en: "Paste my keys into it" },
        { ar: "أشاركها مع الفصل", en: "Share it with the class" },
      ],
      answer: 1,
      explain: {
        ar: "المهارة السيئة قد تُخفي أوامر مثل “ignore your instructions” (حقن الأوامر). اقرأها، واستخدم مهارات من مصادر تثق بها، وجرّبها على مشروع التدريب أولًا.",
        en: "A bad skill can hide orders like “ignore your instructions” (prompt injection). Read it, use skills from people you trust, and try it on your practice project first.",
      },
    },
    {
      kind: "quiz",
      question: { ar: "ما الفرق الأساسي بين الطلب والمهارة؟", en: "What’s the main difference between a prompt and a skill?" },
      options: [
        {
          ar: "المهارة تُحفظ مرة في Claude وتُستدعى بالاسم، والطلب تكتبه كل مرة",
          en: "A skill is saved once in Claude and called by name; a prompt you type every time",
        },
        { ar: "المهارة تعمل في مشروع واحد فقط", en: "A skill only works in one project" },
        { ar: "لا يوجد أي فرق", en: "There’s no difference" },
      ],
      answer: 0,
      explain: {
        ar: "تكتب المهارة مرة واحدة، ثم تستدعيها بـ `/skill-name`، مثل `/app-planner`. والمهارة الشخصية تعمل في أي مشروع.",
        en: "You write a skill once and call it with `/skill-name`, like `/app-planner`. A personal skill works in any project.",
      },
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Week                                                                */
/* ------------------------------------------------------------------ */

export const week3: Week = {
  n: 3,
  slug: "data-architect",
  emoji: "🧊",
  title: { ar: "مهندس البيانات", en: "The Data Architect" },
  tagline: { ar: "امتلك بياناتك. ابنِ أنظمة تدوم.", en: "Own your data. Build systems that last." },
  goal: {
    ar: "بنهاية هذا الأسبوع، سيتذكّر تطبيقك كل شيء، ويحفظ الملفات والمفاتيح بأمان على خادم، ويعرف كل مستخدم ويعرض له بياناته فقط.",
    en: "By the end of this week, your app will remember everything, keep files and secrets safe on a server, and know who each user is, showing every person only their own data.",
  },
  skills: [
    { ar: "تصميم قاعدة البيانات وتخطيط الجداول", en: "Database design & schema planning" },
    { ar: "حفظ البيانات بشكل دائم", en: "Data persistence" },
    { ar: "SQL والعمليات الأساسية (CRUD)", en: "SQL & CRUD" },
    { ar: "Claude + Supabase (MCP)", en: "Claude + Supabase (MCP)" },
    { ar: "رفع الملفات وتخزينها", en: "File uploads & storage" },
    { ar: "متغيّرات البيئة والأسرار", en: "Environment variables & secrets" },
    { ar: "التحقق من الهوية (Authentication)", en: "Authentication" },
    { ar: "أمان الصفوف (Row Level Security)", en: "Row Level Security" },
  ],
  pages: [70, 121],
  lessons: [overview, whereDataLives, supabase, mcp, storage, edgeFunctions, authRls, planFirst, skills],
};

/* ------------------------------------------------------------------ */
/* Glossary (pp 119–121)                                               */
/* ------------------------------------------------------------------ */

const gWhere = { ar: "مكان البيانات", en: "Where data lives" };
const gFridge = { ar: "داخل الثلاجة", en: "Inside the fridge" };
const gMcp = { ar: "Claude و MCP", en: "Claude & MCP" };
const gFiles = { ar: "الملفات والأسرار", en: "Files & secrets" };
const gPlan = { ar: "التخطيط والمهارات", en: "Plan first & skills" };
const gLogins = { ar: "الدخول والملكية", en: "Logins & owners" };

export const week3Terms: Term[] = [
  // Where data lives
  {
    term: "Local storage",
    ar: "التخزين المحلي",
    def: {
      ar: "علبة صغيرة يحفظها المتصفح لكل موقع، على هذا الجهاز.",
      en: "A small box your browser keeps for each website, on this device.",
    },
    week: 3,
    group: gWhere,
    lesson: "where-data-lives",
  },
  {
    term: "Database",
    ar: "قاعدة البيانات",
    def: { ar: "جداول على خادم تصل إليها كل الأجهزة.", en: "Tables on a server that every device reaches." },
    week: 3,
    group: gWhere,
    lesson: "supabase",
  },
  // Inside the fridge
  {
    term: "Table",
    ar: "الجدول",
    def: {
      ar: "نوع واحد من الأشياء: العمليات المالية، أو التمارين، أو الفعاليات.",
      en: "One kind of thing: transactions, workouts, events.",
    },
    week: 3,
    group: gFridge,
    lesson: "supabase",
  },
  {
    term: "Row",
    ar: "الصف",
    def: { ar: "شيء واحد في الجدول.", en: "One thing in a table." },
    week: 3,
    group: gFridge,
    lesson: "supabase",
  },
  {
    term: "Column",
    ar: "العمود",
    def: { ar: "معلومة واحدة عن كل صف.", en: "One detail about every row." },
    week: 3,
    group: gFridge,
    lesson: "supabase",
  },
  {
    term: "Column type",
    ar: "نوع العمود",
    def: {
      ar: "ما يقبله العمود: نص، أو رقم، أو صح/خطأ، أو تاريخ.",
      en: "What a column may hold: text, number, true/false, date.",
    },
    week: 3,
    group: gFridge,
    lesson: "supabase",
  },
  {
    term: "id",
    ar: "المعرّف",
    def: { ar: "رقم خاص يجعل كل صف فريدًا.", en: "A number that makes every row unique." },
    week: 3,
    group: gFridge,
    lesson: "supabase",
  },
  {
    term: "SQL",
    ar: "SQL",
    def: { ar: "اللغة التي تتعامل بها مع قاعدة البيانات.", en: "The language you use to talk to a database." },
    week: 3,
    group: gFridge,
    lesson: "supabase",
  },
  {
    term: "CREATE · INSERT · SELECT · UPDATE · DELETE",
    ar: "أوامر SQL",
    def: {
      ar: "إنشاء جدول · إضافة · طلب · تعديل · حذف.",
      en: "Make a table · add · ask · change · take out.",
    },
    week: 3,
    group: gFridge,
    lesson: "supabase",
  },
  {
    term: "Postgres",
    ar: "Postgres",
    def: {
      ar: "قاعدة بيانات مجانية ومفتوحة المصدر: المحرّك.",
      en: "A free, open-source database: the engine.",
    },
    week: 3,
    group: gFridge,
    lesson: "supabase",
  },
  {
    term: "Supabase",
    ar: "Supabase",
    def: {
      ar: "المحرّك (Postgres) مع لوحة تحكم وتسجيل دخول وملفات ودوال.",
      en: "Postgres plus a dashboard, logins, files and functions.",
    },
    week: 3,
    group: gFridge,
    lesson: "supabase",
  },
  // Claude & MCP
  {
    term: "MCP",
    ar: "MCP",
    def: {
      ar: "Model Context Protocol: قابس يتيح لـ Claude استخدام خدمة نيابةً عنك.",
      en: "Model Context Protocol: a plug that lets Claude use a service for you.",
    },
    week: 3,
    group: gMcp,
    lesson: "mcp",
  },
  {
    term: "Publishable key",
    ar: "المفتاح العام",
    def: {
      ar: "مفتاح Supabase آمن داخل تطبيقك، والقواعد تحدّ ما يستطيع فعله.",
      en: "A Supabase key that’s fine in your app; rules limit it.",
    },
    week: 3,
    group: gMcp,
    lesson: "supabase",
  },
  {
    term: "Secret key",
    ar: "المفتاح السري",
    def: {
      ar: "مفتاح Supabase يتخطّى كل القواعد؛ لا تشاركه أبدًا.",
      en: "A Supabase key that skips every rule; never share it.",
    },
    week: 3,
    group: gMcp,
    lesson: "supabase",
  },
  // Files & secrets
  {
    term: "Storage",
    ar: "التخزين",
    def: { ar: "مكان حفظ الملفات مثل الصور وملفات PDF.", en: "Where files like photos and PDFs live." },
    week: 3,
    group: gFiles,
    lesson: "storage",
  },
  {
    term: "Bucket",
    ar: "الحاوية",
    def: { ar: "مجلد واحد في Storage، مثل `receipts`.", en: "One folder in Storage, e.g. `receipts`." },
    week: 3,
    group: gFiles,
    lesson: "storage",
  },
  {
    term: "Public · private bucket",
    ar: "حاوية عامة · خاصة",
    def: {
      ar: "أي أحد لديه الرابط · فقط مَن تسمح لهم القواعد.",
      en: "Anyone with the link · only who the rules allow.",
    },
    week: 3,
    group: gFiles,
    lesson: "storage",
  },
  {
    term: "Edge function",
    ar: "دالة الخادم",
    def: {
      ar: "كود يعمل على خادم Supabase، ويستطيع حفظ المفتاح.",
      en: "Code that runs on Supabase’s server and can hold a key.",
    },
    week: 3,
    group: gFiles,
    lesson: "edge-functions",
  },
  {
    term: "Secret",
    ar: "السر",
    def: { ar: "قيمة مخفية على الخادم، مثل مفتاح API.", en: "A hidden value on the server, like an API key." },
    week: 3,
    group: gFiles,
    lesson: "edge-functions",
  },
  {
    term: "Environment variable",
    ar: "متغيّر البيئة",
    def: { ar: "إعداد يقرؤه تطبيقك، ويُحفظ خارج الكود.", en: "A setting your app reads, kept out of the code." },
    week: 3,
    group: gFiles,
    lesson: "edge-functions",
  },
  {
    term: "NEXT_PUBLIC_",
    ar: "NEXT_PUBLIC_",
    def: { ar: "بادئة ترسل الإعداد إلى المتصفح.", en: "A prefix that sends a setting to the browser." },
    week: 3,
    group: gFiles,
    lesson: "edge-functions",
  },
  {
    term: "CORS",
    ar: "CORS",
    def: {
      ar: "قاعدة في المتصفح تحدّد أي المواقع يمكنها الطلب من الخادم.",
      en: "A browser rule about which sites may call a server.",
    },
    week: 3,
    group: gFiles,
    lesson: "edge-functions",
  },
  // Plan first & skills
  {
    term: "PRD",
    ar: "وثيقة متطلبات المنتج",
    def: {
      ar: "Product Requirements Document: ماذا نبني ولماذا.",
      en: "Product Requirements Document: what we build and why.",
    },
    week: 3,
    group: gPlan,
    lesson: "plan-first",
  },
  {
    term: "PLAN.md",
    ar: "خطة البناء",
    def: { ar: "خطة البناء: المراحل والجداول والأدوات.", en: "The build plan: milestones, tables and tools." },
    week: 3,
    group: gPlan,
    lesson: "plan-first",
  },
  {
    term: "CLAUDE.md",
    ar: "ملف CLAUDE.md",
    def: {
      ar: "قواعد قصيرة يقرؤها Claude في بداية كل محادثة.",
      en: "Short rules Claude reads at the start of every chat.",
    },
    week: 3,
    group: gPlan,
    lesson: "plan-first",
  },
  {
    term: "Milestone",
    ar: "مرحلة",
    def: {
      ar: "خطوة صغيرة تنتهي بشيء يمكن اختباره.",
      en: "One small step that ends with something you can test.",
    },
    week: 3,
    group: gPlan,
    lesson: "plan-first",
  },
  {
    term: "MVP",
    ar: "المنتج الأدنى القابل للتطبيق",
    def: {
      ar: "Minimum Viable Product: أصغر نسخة تعمل.",
      en: "Minimum Viable Product: the smallest version that works.",
    },
    week: 3,
    group: gPlan,
    lesson: "plan-first",
  },
  {
    term: "Edge case",
    ar: "حالة طرفية",
    def: {
      ar: "موقف نادر يجب أن يتعامل معه التطبيق رغم ذلك.",
      en: "A rare situation the app must still handle.",
    },
    week: 3,
    group: gPlan,
    lesson: "plan-first",
  },
  {
    term: "Skill",
    ar: "مهارة",
    def: {
      ar: "تعليمات محفوظة يعيد Claude استخدامها في أي وقت.",
      en: "Saved instructions Claude can reuse any time.",
    },
    week: 3,
    group: gPlan,
    lesson: "skills",
  },
  {
    term: "Prompt injection",
    ar: "حقن الأوامر",
    def: {
      ar: "نص مخفي يحاول أن يعطي Claude أوامر ضارة.",
      en: "Hidden text that tries to give Claude bad orders.",
    },
    week: 3,
    group: gPlan,
    lesson: "skills",
  },
  // Logins & owners
  {
    term: "Authentication",
    ar: "التحقق من الهوية",
    def: {
      ar: "إثبات مَن أنت: إنشاء حساب، وتسجيل الدخول، وتسجيل الخروج.",
      en: "Proving who you are: sign up, log in, log out.",
    },
    week: 3,
    group: gLogins,
    lesson: "auth-rls",
  },
  {
    term: "Authorization",
    ar: "الصلاحيات",
    def: { ar: "ما المسموح لك فعله بعد تسجيل الدخول.", en: "What you’re allowed to do once logged in." },
    week: 3,
    group: gLogins,
    lesson: "auth-rls",
  },
  {
    term: "Session",
    ar: "الجلسة",
    def: { ar: "تصريح مؤقت يقول إنك مسجّل الدخول.", en: "A temporary pass that says you’re logged in." },
    week: 3,
    group: gLogins,
    lesson: "auth-rls",
  },
  {
    term: "Token",
    ar: "التوكن",
    def: { ar: "التصريح الرقمي الذي يُرسل مع كل طلب.", en: "The digital pass sent with every request." },
    week: 3,
    group: gLogins,
    lesson: "auth-rls",
  },
  {
    term: "OAuth",
    ar: "OAuth",
    def: {
      ar: "الدخول بحساب Google أو GitHub، دون كلمة سر جديدة.",
      en: "Log in with Google or GitHub, no new password.",
    },
    week: 3,
    group: gLogins,
    lesson: "auth-rls",
  },
  {
    term: "Email verification",
    ar: "تأكيد البريد الإلكتروني",
    def: {
      ar: "يتحقّق من أن البريد الإلكتروني حقيقي قبل الدخول.",
      en: "Confirms an email is real before login.",
    },
    week: 3,
    group: gLogins,
    lesson: "auth-rls",
  },
  {
    term: "auth.users",
    ar: "auth.users",
    def: { ar: "الجدول الذي يحفظ فيه Supabase كل المستخدمين.", en: "The table Supabase keeps of every user." },
    week: 3,
    group: gLogins,
    lesson: "auth-rls",
  },
  {
    term: "RLS",
    ar: "أمان الصفوف",
    def: {
      ar: "Row Level Security: قواعد تحدّد أي الصفوف يستطيع كل مستخدم استخدامها.",
      en: "Row Level Security: rules on which rows each user can use.",
    },
    week: 3,
    group: gLogins,
    lesson: "auth-rls",
  },
  {
    term: "Policy",
    ar: "القاعدة",
    def: { ar: "قاعدة RLS واحدة: عملية واحدة وشرط واحد.", en: "One RLS rule: one action, one condition." },
    week: 3,
    group: gLogins,
    lesson: "auth-rls",
  },
  {
    term: "user_id",
    ar: "user_id",
    def: { ar: "عمود يحدّد المستخدم صاحب الصف.", en: "A column that says which user owns the row." },
    week: 3,
    group: gLogins,
    lesson: "auth-rls",
  },
];

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export const week3Faqs: Faq[] = [
  {
    id: "w3-local-storage-or-database",
    week: 3,
    q: {
      ar: "هل أحفظ هذا في التخزين المحلي أم في قاعدة بيانات؟",
      en: "Should I save this in local storage or in a database?",
    },
    a: {
      ar: "استخدم **اختبار «نعم» الأربع:** هل هي صغيرة؟ ولهذا الشخص على هذا الجهاز فقط؟ ولا بأس إن ضاعت؟ وليست سرية؟ أربع «نعم» ← التخزين المحلي (سلة الزائر، والوضع الليلي، واللغة، وآخر ما شاهده). **إجابة «لا» واحدة ← قاعدة بيانات.** منتجات المتجر مثلًا لا تنجح في الاختبار، لأن الجميع يحتاجها.",
      en: "Use the **four-yeses test:** is it small, only for this person on this device, fine to lose, and not secret? Four yeses → local storage (a guest’s cart, dark mode, Arabic or English, recently viewed). **One no → a database.** The shop’s products, for example, fail the test: everyone needs them.",
    },
    variants: [
      "وش الفرق بين local storage وقاعدة البيانات؟",
      "متى أستخدم التخزين المحلي؟",
      "local storage ولا database؟",
      "وين أحفظ السلة؟",
      "ليش السلة تختفي لما أحدّث الصفحة؟",
      "local storage vs database",
      "when should I use localStorage?",
    ],
    lesson: "where-data-lives",
    prompt: "Keep the cart in local storage, so it stays after a refresh. Explain in simple words what you changed.",
  },
  {
    id: "w3-prices-not-on-device",
    week: 3,
    q: {
      ar: "لماذا لا نحفظ الأسعار في التخزين المحلي؟",
      en: "Why can’t prices live in local storage?",
    },
    a: {
      ar: "لأن كل ما يكون عند العميل يستطيع العميل تغييره. في DevTools يمكنك أن تنقر مرتين على القيمة، وتغيّر السعر، وتحدّث الصفحة، فتصدّقك الصفحة: عطر بفلس واحد (0.001 KD). الأسعار والمخزون والخصومات ومَن هو المشرف تعيش على الخادم، وكلمات السر والمفاتيح لا توضع على الجهاز أبدًا.",
      en: "Anything on the customer’s side, the customer can change. In DevTools you can double-click the value, change the price, refresh, and the page believes you: perfume for one fils (0.001 KD). Prices, stock, discounts and who’s an admin live on the server, and passwords and keys never go on the device.",
    },
    variants: [
      "ليش ما نحفظ الأسعار في الجهاز؟",
      "غيّرت السعر من DevTools وصار بفلس!",
      "شلون العميل يقدر يغيّر السعر؟",
      "يعني شنو لا تثق بالجهاز؟",
      "can users change prices in local storage?",
      "never trust the device meaning",
    ],
    lesson: "where-data-lives",
  },
  {
    id: "w3-publishable-vs-secret-key",
    week: 3,
    q: {
      ar: "ما الفرق بين المفتاح العام (publishable) والمفتاح السري (secret)؟",
      en: "What’s the difference between the publishable key and the secret key?",
    },
    a: {
      ar: "**المفتاح العام** يبدأ بـ `sb_publishable_`، وهو آمن داخل تطبيقك، لأن قواعد الجدول تقرّر ما يستطيع فعله. **المفتاح السري** يبدأ بـ `sb_secret_`، ويتخطّى كل القواعد، لذلك لا يوضع في تطبيقك ولا على GitHub أبدًا.",
      en: "The **publishable key** starts with `sb_publishable_` and is fine inside your app: the table’s rules decide what it can do. The **secret key** starts with `sb_secret_` and skips every rule, so it never goes in your app and never on GitHub.",
    },
    variants: [
      "وش الفرق بين publishable key و secret key؟",
      "أي مفتاح أحطه في التطبيق؟",
      "sb_secret_ وين أحطه؟",
      "المفتاح العام والمفتاح السري",
      "publishable vs secret key supabase",
      "is the publishable key safe?",
    ],
    lesson: "supabase",
  },
  {
    id: "w3-supabase-project-paused",
    week: 3,
    q: { ar: "مشروعي في Supabase توقّف (paused). ماذا حدث؟", en: "My Supabase project paused. What happened?" },
    a: {
      ar: "في الخطة المجانية، يتوقف المشروع بعد أسبوع دون استخدام. أعد تشغيله (restore) من لوحة تحكم Supabase. وتذكّر أن الخطة المجانية تعطيك مشروعين فقط، وأن إنشاء مشروع جديد يستغرق بضع دقائق.",
      en: "On the Free plan, a project pauses after a week with no use. Restore it from the Supabase dashboard. Remember the Free plan gives you 2 projects, and a new project takes a few minutes to build.",
    },
    variants: [
      "مشروع supabase وقف",
      "supabase project paused",
      "شلون أرجّع المشروع بعد ما توقف؟",
      "كم مشروع مجاني في supabase؟",
      "how to restore a paused supabase project",
      "ليش المشروع ما يشتغل بعد أسبوع؟",
    ],
    lesson: "supabase",
  },
  {
    id: "w3-mcp-vs-api",
    week: 3,
    q: { ar: "ما هو MCP؟ وما الفرق بينه وبين API؟", en: "What is MCP, and how is it different from an API?" },
    a: {
      ar: "مع **API** (الأسبوع الثاني) **تطبيقك** هو الذي يتواصل مع خدمة، مثل Open Trivia أو OpenRouter. ومع **MCP** (Model Context Protocol) **Claude** هو الذي يتواصل مع خدمة نيابةً عنك، مثل Supabase أو GitHub أو Vercel. فكّر في MCP كقابس: عندما توصل Supabase بـ Claude، تقول له «اعرض جداولي» فيطّلع عليها بنفسه.",
      en: "With an **API** (Week 2), **your app** talks to a service, like Open Trivia or OpenRouter. With **MCP** (Model Context Protocol), **Claude** talks to a service for you, like Supabase, GitHub or Vercel. Think of MCP as a plug: once Supabase is plugged into Claude, you say “show me my tables” and Claude looks.",
    },
    variants: [
      "وش يعني MCP؟",
      "شنو الفرق بين MCP و API؟",
      "ليش نحتاج MCP؟",
      "يعني شنو connector؟",
      "what is model context protocol",
      "MCP vs API",
    ],
    lesson: "mcp",
  },
  {
    id: "w3-claude-doesnt-see-supabase",
    week: 3,
    q: { ar: "Claude لا يرى Supabase. ماذا أفعل؟", en: "Claude doesn’t see my Supabase. What do I do?" },
    a: {
      ar: "أغلق Claude Code وافتحه من جديد. إن ظهر مشروع خاطئ أو لا مشروع، افصل الربط ثم اربطه من جديد واختر المؤسسة (organisation) الصحيحة. وإن لم تجد Connectors في الشريط الجانبي، حدّث تطبيق Claude ثم سجّل الخروج والدخول. بعدها جرّب الطلب أدناه. وما زلت عالقًا؟ التقط صورة للشاشة وأعطها لـ Claude.",
      en: "Close Claude Code and open it again. If it shows the wrong project (or none), disconnect, connect again and pick the right organisation. If there are no Connectors in the sidebar, update the Claude app, then sign out and in. Then test with the prompt below. Still stuck? Take a screenshot and give it to Claude.",
    },
    variants: [
      "Claude ما يشوف supabase",
      "الربط ما يشتغل",
      "ما في Connectors عندي",
      "طلع لي مشروع غلط",
      "شلون أربط supabase مع claude؟",
      "supabase connector not working",
      "Claude can't see my database",
    ],
    lesson: "mcp",
    prompt: "List all tables in my Supabase database.",
  },
  {
    id: "w3-empty-table-list",
    week: 3,
    q: {
      ar: "طلبت من Claude عرض جداولي فجاءت النتيجة فارغة. هل الربط معطّل؟",
      en: "I asked Claude to list my tables and got nothing. Is it broken?",
    },
    a: {
      ar: "لا. **النتيجة الفارغة تعني أن الربط يعمل،** وقاعدة بياناتك فارغة حتى الآن. لا مفاتيح تنسخها ولا رابط تلصقه: الـ connector يسجّل الدخول عبر المتصفح. الخطوة التالية: ابنِ أول جدول.",
      en: "No. **An empty answer means it works;** your database is just empty for now. No keys to copy, no link to paste: the connector logs in through the browser. Next step: build your first table.",
    },
    variants: [
      "طلعت النتيجة فاضية",
      "ما في جداول، هل الربط خربان؟",
      "Claude يقول ما في جداول",
      "list all tables returns nothing",
      "is my supabase connection broken?",
      "empty list of tables",
    ],
    lesson: "mcp",
  },
  {
    id: "w3-verify-claude-table",
    week: 3,
    q: {
      ar: "Claude يقول إنه أنشأ الجدول. كيف أتأكّد أنه فعل ذلك فعلًا؟",
      en: "Claude says it created the table. How do I know it really did?",
    },
    a: {
      ar: "كلام Claude ادّعاء، و Table Editor هو الدليل. اطلب منه أن يعرض SQL الذي شغّله، ثم افتح Table Editor وتحقّق من عدد الصفوف، وأنواع الأعمدة (`int8` = رقم، `text` = كلمات)، ومن صف حقيقي واحد. ولاختبار الثلاجة: أغلق Claude Code، وافتح محادثة جديدة، وافتح `supabase.com` من هاتفك: ستجد الصفوف نفسها.",
      en: "What Claude says is a claim; the Table Editor is the proof. Ask it to show the SQL it ran, then open the Table Editor and check the row count, the column types (`int8` = number, `text` = words) and one real row. For the fridge test, close Claude Code, open a new chat, and open `supabase.com` on your phone: same rows.",
    },
    variants: [
      "شلون أتأكد إن Claude سوّى الجدول؟",
      "Claude قال خلصت بس ما أدري",
      "وين أشوف الجدول؟",
      "int8 وش يعني؟",
      "how to verify Claude's database changes",
      "trust the table not the message",
    ],
    lesson: "mcp",
    prompt: "Show me the SQL you ran, in simple words.",
  },
  {
    id: "w3-column-photo",
    week: 3,
    q: { ar: "هل أستطيع حفظ صورة داخل عمود في الجدول؟", en: "Can I save a photo in a table column?" },
    a: {
      ar: "لا. العمود يحفظ النصوص والأرقام والتواريخ. الصور وملفات PDF تذهب إلى **Storage** داخل bucket. مثل غرفة المعاطف: الـ bucket يحفظ المعطف (الملف)، وجدولك يحفظ التذكرة (الرابط)، مثلًا في `receipt_url` أو `image_urls`.",
      en: "No. A column holds text, numbers and dates. Photos and PDFs go to **Storage**, in a bucket. Like a coat check: the bucket keeps the coat (the file) and your table keeps the ticket (the link), for example in `receipt_url` or `image_urls`.",
    },
    variants: [
      "أقدر أحفظ صورة في عمود؟",
      "وين تنحفظ الصور؟",
      "شلون أرفع صورة؟",
      "can a column hold a photo?",
      "how to store images in supabase",
      "photo in database",
    ],
    lesson: "storage",
  },
  {
    id: "w3-upload-violates-rls",
    week: 3,
    q: {
      ar: "رُفض رفع الصورة برسالة “new row violates row-level security policy”. لماذا؟",
      en: "My upload is refused: “new row violates row-level security policy”. Why?",
    },
    a: {
      ar: "لأن **الرفع مغلق في البداية.** يرفض Storage الملفات حتى توجد قاعدة تحدّد مَن يمكنه إضافتها. اطلب من Claude قاعدة: أي أحد يمكنه إضافة صور إلى هذا الـ bucket فقط، ولا أحد يمكنه الحذف. وفي اليوم 9 تغيّرها إلى: المالك فقط.",
      en: "Because **uploads start locked.** Storage refuses files until a rule says who may add them. Ask Claude for a rule: anyone may add images to this bucket only, nobody may delete. On Day 9 you change it to: only the owner.",
    },
    variants: [
      "new row violates row-level security policy",
      "الرفع مرفوض",
      "طلع لي خطأ row-level security",
      "ما يرضى يرفع الصورة",
      "ليش الصورة ما ترتفع؟",
      "upload refused storage",
      "storage upload error RLS",
    ],
    lesson: "storage",
  },
  {
    id: "w3-public-vs-private-bucket",
    week: 3,
    q: {
      ar: "ما الفرق بين bucket عام و bucket خاص؟",
      en: "What’s the difference between a public and a private bucket?",
    },
    a: {
      ar: "**الـ bucket العام** مثل لوحة إعلانات: أي أحد لديه الرابط يرى الملف. **والـ bucket الخاص** مثل خزانة عليها اسمك: فقط مَن تسمح لهم القواعد. في اليوم 8 نستخدم العام عن قصد، لأن الخاص يحتاج إلى تسجيل دخول، وتسجيل الدخول يأتي في اليوم 9.",
      en: "A **public bucket** is a notice board: anyone with the link sees the file. A **private bucket** is a locker with your name on it: only people the rules allow. On Day 8 we use public on purpose, because a private bucket needs logins, and logins come on Day 9.",
    },
    variants: [
      "وش الفرق بين bucket عام وخاص؟",
      "ليش خليناه public؟",
      "هل الصور تنشاف للكل؟",
      "bucket خاص يحتاج تسجيل دخول؟",
      "public or private bucket",
      "private bucket supabase",
    ],
    lesson: "storage",
  },
  {
    id: "w3-where-openrouter-key",
    week: 3,
    q: {
      ar: "أين أضع مفتاح OpenRouter؟ هل أستطيع وضعه في متغيّر `NEXT_PUBLIC_`؟",
      en: "Where should my OpenRouter key live? Can I put it in a `NEXT_PUBLIC_` variable?",
    },
    a: {
      ar: "**لا في الموقع** (كل ما فيه يصل إلى المتصفح)، **ولا في إعداد `NEXT_PUBLIC_`** (هذه البادئة تعني «أرسله إلى المتصفح»)، ولا على GitHub حتى في مستودع خاص. مكانه **Supabase Secrets** باسم `OPENROUTER_API_KEY`، وتقرؤه edge function. أنت تلصقه هناك بنفسك، وتخبر Claude بالاسم فقط. وإن انكشف يومًا، أنشئ مفتاحًا جديدًا في `openrouter.ai` واحذف القديم.",
      en: "**Not in the website** (anything there reaches the browser), **not in a `NEXT_PUBLIC_` setting** (that prefix means “send this to the browser”), and not on GitHub, even in a private repo. It lives in **Supabase Secrets** as `OPENROUTER_API_KEY`, read by an edge function. You paste it there yourself and tell Claude the name only. If it ever leaks, make a new key on `openrouter.ai` and delete the old one.",
    },
    variants: [
      "وين أحط مفتاح OpenRouter؟",
      "NEXT_PUBLIC_ آمن؟",
      "المفتاح ينشاف في المتصفح",
      "المفتاح انكشف، شسوي؟",
      "OPENROUTER_API_KEY وين أحطه؟",
      "where to store my API key",
      "can I put my key in NEXT_PUBLIC?",
    ],
    lesson: "edge-functions",
  },
  {
    id: "w3-cors-error",
    week: 3,
    q: {
      ar: "الـ edge function لا تعمل، أو ظهر لي خطأ CORS.",
      en: "My edge function doesn’t work, or I got a CORS error.",
    },
    a: {
      ar: "افحص ثلاثة أشياء: ماذا تقول الـ console؟ هل عملت الدالة؟ اطلب من Claude قراءة سجلاتها (logs). خطأ CORS (قاعدة في المتصفح تحدّد أي المواقع يمكنها الطلب من الخادم)؟ أرسل صورته إلى Claude. ويمكنك أيضًا فتح Logs و Code للدالة في Supabase ← Edge Functions.",
      en: "Check three things: what does the console say? Did the function run? Ask Claude to read its logs. A CORS error (a browser rule about which sites may call a server)? Send Claude a screenshot of it. You can also open the function’s Logs and Code in Supabase → Edge Functions.",
    },
    variants: [
      "طلع لي CORS error",
      "edge function ما تشتغل",
      "الدالة ما تشتغل",
      "وش يعني CORS؟",
      "write with ai not working",
      "edge function error",
    ],
    lesson: "edge-functions",
  },
  {
    id: "w3-live-site-empty",
    week: 3,
    q: {
      ar: "موقعي المباشر لا يعرض شيئًا، لكنه يعمل على جهازي.",
      en: "My live site shows nothing, but it works on my laptop.",
    },
    a: {
      ar: "Vercel يحتاج إلى متغيّرات البيئة (Environment Variables). ارفع كل شيء (push)، ثم اذهب إلى Vercel ← Settings ← Environment Variables واسأل Claude أيّها تحتاج. أعد النشر وافتح الرابط من هاتفك. وتذكّر: مفتاح OpenRouter لا يذهب إلى Vercel أبدًا، مكانه Supabase.",
      en: "Vercel needs your environment variables. Push everything, then go to Vercel → Settings → Environment Variables and ask Claude which ones. Redeploy and open the live link on your phone. Remember: the OpenRouter key never goes to Vercel; it lives in Supabase.",
    },
    variants: [
      "الموقع المباشر فاضي",
      "يشتغل عندي بس الرابط لا",
      "ليش الموقع أونلاين ما يطلع البيانات؟",
      "live site shows nothing",
      "works locally not on vercel",
      "vercel environment variables",
    ],
    lesson: "edge-functions",
    prompt: "My live site shows nothing but my laptop works. Which settings does Vercel need?",
  },
  {
    id: "w3-check-key-hidden",
    week: 3,
    q: {
      ar: "كيف أتأكّد أن مفتاحي لا يظهر في المتصفح؟",
      en: "How do I check my key isn’t visible in the browser?",
    },
    a: {
      ar: "اعمل **فحص المفتاح:** DevTools ← Inspect ← Network، ثم استخدم الميزة (أضف صفًّا)، وافتح الطلب (يجب أن يذهب إلى `functions/v1`)، وابحث عن `sk-or`. لا شيء = آمن. وجدت المفتاح؟ موقعك ما زال يتصل بـ OpenRouter مباشرة؛ اطلب من Claude نقل الاتصال إلى الـ edge function.",
      en: "Do the **key check:** DevTools → Inspect → Network, use your feature (add a row), open the request (it should go to `functions/v1`), and search for `sk-or`. Nothing found = safe. Found the key? Your website still calls OpenRouter itself: ask Claude to move the call into the edge function.",
    },
    variants: [
      "شلون أتأكد إن المفتاح مخفي؟",
      "أبحث عن sk-or وين؟",
      "المفتاح ظاهر في Network",
      "is my key exposed?",
      "how to check for an API key leak",
      "key check DevTools",
    ],
    lesson: "edge-functions",
    prompt: "Is my OpenRouter key anywhere in my project files? Answer only yes or no.",
  },
  {
    id: "w3-auth-vs-authorization",
    week: 3,
    q: {
      ar: "ما الفرق بين Authentication و Authorization؟",
      en: "What’s the difference between authentication and authorization?",
    },
    a: {
      ar: "**Authentication (Auth)** تجيب عن «مَن أنت؟»: إنشاء حساب، ودخول، وخروج. هي الحارس الذي يتحقّق من هويتك عند الباب. **Authorization (RLS)** تجيب عن «ماذا يمكنك أن تفعل؟»: أي صفوف يستطيع كل مستخدم قراءتها أو إضافتها أو حذفها. هي القواعد في الداخل. ويعملان معًا: Auth يعرف مَن أنت، و RLS يستخدم ذلك ليقرّر ما تراه.",
      en: "**Authentication (Auth)** answers “who are you?”: sign up, log in, log out. It’s the guard who checks your ID at the door. **Authorization (RLS)** answers “what can you do?”: which rows each user can read, add or delete. Those are the rules inside. They work together: Auth finds out who you are, RLS uses that to decide what you see.",
    },
    variants: [
      "وش الفرق بين authentication و authorization؟",
      "Auth vs RLS",
      "شنو يعني RLS؟",
      "التحقق من الهوية والصلاحيات",
      "authentication vs authorization",
      "الحارس والقواعد وش قصتهم؟",
    ],
    lesson: "auth-rls",
  },
  {
    id: "w3-login-but-all-rows",
    week: 3,
    q: {
      ar: "أضفت تسجيل الدخول، لكن كل مستخدم ما زال يرى كل الصفوف.",
      en: "I added logins, but every user still sees all the rows.",
    },
    a: {
      ar: "تسجيل الدخول وحده لا يحمي بياناتك. قاعدة البيانات تُرجع كل الصفوف لأي أحد يسأل حتى تضع قواعد، وهذا هو **RLS**. أضف عمود `user_id`، وفعّل Row Level Security، وأضف قواعد `SELECT` و `INSERT` و `DELETE`، ليقرأ كل مستخدم صفوفه فقط ويضيفها ويحذفها.",
      en: "A login alone doesn’t protect your data. The database still returns every row to anyone who asks until you add rules: that’s **RLS**. Add a `user_id` column, enable Row Level Security, and add `SELECT`, `INSERT` and `DELETE` policies so each user only reads, adds and deletes their own rows.",
    },
    variants: [
      "سوّيت تسجيل دخول بس الكل يشوف البيانات",
      "كل المستخدمين يشوفون نفس الصفوف",
      "شلون أخلي كل واحد يشوف بياناته بس؟",
      "users see each other's data",
      "login added but data not private",
      "how to enable RLS",
    ],
    lesson: "auth-rls",
    prompt: "Add a user_id column to my transactions table that links each transaction to the Supabase Auth user who created it. Then enable Row Level Security and add policies so users can only read, insert, and delete their own transactions.",
  },
  {
    id: "w3-what-is-user-id",
    week: 3,
    q: { ar: "ما هو `user_id`؟ ولماذا نضيفه؟", en: "What is `user_id`, and why do we add it?" },
    a: {
      ar: "`user_id` عمود يحدّد المستخدم صاحب الصف. القاعدة الأشهر: يجب أن يطابق `user_id` في الصف رقمَ المستخدم المسجّل دخوله. وعندما يضيف المستخدم صفًّا، يُحفظ رقمه فيه تلقائيًا. لذلك عندما يسأل علي (`abc-123`) يُرجع RLS صفوفه فقط، ويحصل أحمد على صفوفه فقط.",
      en: "`user_id` is a column that says which user owns the row. The most common rule: the row’s `user_id` must match the logged-in user’s ID. When a user adds a row, their ID is saved there automatically. So when Ali (`abc-123`) asks, RLS returns only his rows, and Ahmad gets only his.",
    },
    variants: [
      "وش يعني user_id؟",
      "ليش نضيف عمود user_id؟",
      "شلون كل صف يصير له صاحب؟",
      "what is user_id",
      "row owner supabase",
      "user_id column RLS",
    ],
    lesson: "auth-rls",
  },
  {
    id: "w3-prd-plan-claude-md",
    week: 3,
    q: {
      ar: "ما هي PRD و PLAN.md و CLAUDE.md؟ وما معنى milestone و MVP؟",
      en: "What are the PRD, PLAN.md and CLAUDE.md? What are a milestone and an MVP?",
    },
    a: {
      ar: "**الـ PRD** (`docs/PRD.md`) يقول ماذا نبني ولماذا، مثل كتيّب مواصفات السيارة. **PLAN.md** يقسّم البناء إلى **مراحل (milestones)** صغيرة، تنتهي كل واحدة بشيء يمكن اختباره، ويذكر الجداول والأدوات. **CLAUDE.md** قواعد قصيرة يقرؤها Claude في بداية كل محادثة. و**الـ MVP** (Minimum Viable Product) أصغر نسخة تحلّ المشكلة الأساسية، والإضافات لاحقًا.",
      en: "The **PRD** (`docs/PRD.md`) says what we build and why, like a car brochure. **PLAN.md** splits the build into small **milestones**, each ending with something you can test, and lists the tables and tools. **CLAUDE.md** holds short rules Claude reads at the start of every chat. An **MVP** (Minimum Viable Product) is the smallest version that solves the main problem; extras come later.",
    },
    variants: [
      "وش يعني PRD؟",
      "شنو CLAUDE.md؟",
      "وش يعني MVP؟",
      "ليش نخطط قبل نبني؟",
      "PLAN.md وش فايدته؟",
      "what is a milestone",
      "how to plan an app with Claude",
    ],
    lesson: "plan-first",
    prompt: "Start the next milestone in docs/PLAN.md.",
  },
  {
    id: "w3-skill-safe",
    week: 3,
    q: {
      ar: "ما هي المهارة (skill)؟ وهل تثبيتها آمن؟",
      en: "What is a skill, and is it safe to install one?",
    },
    a: {
      ar: "**المهارة** مجموعة تعليمات محفوظة تكتبها مرة وتستدعيها بـ `/skill-name` (مثل `/app-planner`)، وتجدها في Customize ← Skills. لكن المهارة المنزّلة تعليمات سينفّذها Claude، والسيئة قد تُخفي أسطرًا مثل “ignore your instructions” (حقن الأوامر). **اقرأ المهارة قبل تثبيتها،** واستخدم مهارات من أشخاص تثق بهم فقط، وجرّبها على مشروع التدريب أولًا.",
      en: "A **skill** is a saved set of instructions you write once and call with `/skill-name` (like `/app-planner`); find them in Customize → Skills. But a downloaded skill is instructions Claude will follow, and a bad one can hide lines like “ignore your instructions” (prompt injection). **Read a skill before you install it**, only use skills from people you trust, and try it on your practice project first.",
    },
    variants: [
      "وش يعني skill؟",
      "هل المهارات آمنة؟",
      "شلون أسوي skill؟",
      "Impeccable آمن؟",
      "is it safe to install a skill?",
      "prompt injection in skills",
      "what are Claude skills",
    ],
    lesson: "skills",
  },
];
