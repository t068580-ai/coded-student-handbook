import type { Faq, Lesson, Term, Week } from "./types";

/**
 * Week 2 · The API Connector · موصّل الـ API
 * Handbook pages 35–69 (cover p35, contents p36, lessons p37–66, glossary p67–69).
 */

/* ───────────────────────── 1 · Overview (p37) ───────────────────────── */

const overview: Lesson = {
  slug: "overview",
  emoji: "🗺️",
  title: { ar: "الأسبوع خطوة بخطوة", en: "This week, step by step" },
  summary: {
    ar: "سبع خطوات: محادثة جديدة، ثم مفتاح SSH، ثم GitHub، ثم أسئلة مباشرة من Open Trivia DB، ثم ذكاء اصطناعي يكتب الأسئلة بنفسه.",
    en: "Seven steps: a new chat, an SSH key, GitHub, live questions from Open Trivia DB, then an AI that writes the questions itself.",
  },
  pages: [37, 37],
  keywords: [
    "overview", "نظرة عامة", "خطوات الأسبوع", "week 2", "الأسبوع الثاني", "SSH", "GitHub", "Open Trivia DB",
    "trivia app", "تطبيق الأسئلة", "OpenRouter", "LLM", "شنو نسوي هالأسبوع", "وش الخطوات", "screenshot",
    "سكرين شوت", "commit", "push",
  ],
  blocks: [
    {
      kind: "lead",
      text: {
        ar: "هذا الأسبوع ينتقل تطبيقك من **عرض ثابت** إلى تطبيق **يتصل بالعالم**: تحفظ كودك على GitHub، وتجلب أسئلة مباشرة من الإنترنت، ثم تجعل الذكاء الاصطناعي يكتب الأسئلة بنفسه.",
        en: "This week your app goes from a **static display** to an app that **talks to the world**: you save your code on GitHub, fetch live questions from the internet, then let AI write the questions itself.",
      },
    },
    {
      kind: "flow",
      title: { ar: "خمس محطات", en: "Five stops" },
      nodes: [
        { emoji: "💬", title: { ar: "محادثة جديدة", en: "New chat" }, sub: { ar: "Claude Code", en: "Claude Code" } },
        { emoji: "🔑", title: { ar: "مفتاح SSH", en: "SSH key" }, sub: { ar: "Claude يصنعه", en: "Claude makes it" } },
        { emoji: "🐙", title: { ar: "GitHub", en: "GitHub" }, sub: { ar: "اربط المفتاح به", en: "connect the key" } },
        { emoji: "❓", title: { ar: "Trivia DB", en: "Trivia DB" }, sub: { ar: "أسئلة مباشرة", en: "live questions" } },
        { emoji: "🧠", title: { ar: "LLM", en: "LLM" }, sub: { ar: "الذكاء الاصطناعي يكتبها", en: "AI writes them" } },
      ],
    },
    {
      kind: "steps",
      title: { ar: "الخطوات السبع", en: "The seven steps" },
      items: [
        { title: { ar: "افتح محادثة جديدة في Claude Code", en: "Open a new chat in Claude Code" } },
        {
          title: { ar: "اطلب من Claude إنشاء مفتاح SSH", en: "Ask Claude to create an SSH key" },
          prompt: "Make an SSH key for GitHub with my email, with no passphrase, and show me the public part.",
        },
        {
          title: { ar: "الصق المفتاح في GitHub", en: "Paste the key in GitHub" },
          text: { ar: "GitHub ← Settings ← SSH keys.", en: "GitHub → Settings → SSH keys." },
        },
        {
          title: { ar: "جرّب الاتصال", en: "Test the connection" },
          prompt: "Test my SSH connection to GitHub.",
        },
        {
          title: {
            ar: "أنشئ المشروع واربطه: مستودع جديد باسم `trivia-app`، ثم اربط مجلدك به",
            en: "Create the project: new repo `trivia-app`, then connect your folder",
          },
          prompt: "Set up Git in this folder and connect it to my GitHub repository at [my SSH address].",
        },
        {
          title: { ar: "اربط قاعدة أسئلة Open Trivia", en: "Link the Open Trivia Database" },
          prompt: "Get the questions from this database and here is the API: [your API link]. Use it.",
        },
        {
          title: { ar: "اربط نموذج ذكاء اصطناعي عبر OpenRouter", en: "Connect an LLM through OpenRouter" },
          prompt:
            "Use OpenRouter so the user picks a category and the LLM writes the questions. Create the .env so I can paste my key in it.",
        },
      ],
    },
    {
      kind: "callout",
      tone: "tip",
      emoji: "💾",
      text: {
        ar: "**بعد كل خطوة تعمل: نفّذ commit ثم push.** هكذا لا تضيع أي خطوة نجحت.",
        en: "**After every step that works: commit and push.** That way no working step is ever lost.",
      },
    },
    {
      kind: "callout",
      tone: "info",
      emoji: "📸",
      text: {
        ar: "**علقت؟ أرسل صورة الشاشة إلى Claude.** سيقرؤها ويحلّ المشكلة.",
        en: "**Stuck? Send Claude a screenshot.** It reads it and fixes it.",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "نجحت خطوة للتو، والتطبيق يعمل. ماذا تفعل الآن قبل الخطوة التالية؟",
        en: "A step just worked and the app runs. What do you do before the next step?",
      },
      options: [
        { ar: "أفتح محادثة جديدة وأبدأ من الصفر", en: "Open a new chat and start from zero" },
        { ar: "أنفّذ commit ثم push", en: "Commit and push" },
        { ar: "أصنع مفتاح SSH جديدًا", en: "Make a new SSH key" },
        { ar: "لا شيء، أكمل مباشرة", en: "Nothing, just carry on" },
      ],
      answer: 1,
      explain: {
        ar: "القاعدة هذا الأسبوع: بعد كل خطوة تعمل، احفظها بـ commit وارفعها بـ push. إن خرب شيء بعدها، تبقى النسخة العاملة محفوظة على GitHub.",
        en: "This week’s rule: after every step that works, save it with a commit and send it with a push. If something breaks later, the working version is safe on GitHub.",
      },
    },
  ],
};

/* ───────────────────────── 2 · Git & GitHub (p38–39) ───────────────────────── */

const gitGithub: Lesson = {
  slug: "git-github",
  emoji: "💾",
  title: { ar: "احفظ كودك: Git و GitHub", en: "Save your code: Git & GitHub" },
  summary: {
    ar: "النشر ليس حفظًا. Git يأخذ نقاط حفظ، و GitHub يخزّنها على الإنترنت، و Vercel ينشر كل push. وتعرف الفرق بين Clone و Fork.",
    en: "Live is not saved. Git takes save points, GitHub keeps them online, Vercel publishes every push. Plus: clone vs fork.",
  },
  pages: [38, 39],
  keywords: [
    "Git", "GitHub", "repo", "مستودع", "commit", "نقطة حفظ", "push", "رفع", "SSH key", "clone", "fork",
    "استنساخ", "تفرّع", "save points", "backup", "نسخة احتياطية", "وين ينحفظ الكود", "شنو الفرق بين clone و fork",
    "Vercel",
  ],
  blocks: [
    {
      kind: "lead",
      text: {
        ar: "**النشر ليس حفظًا.** موقعك يعمل على Vercel، لكن هذا لا يعني أن كودك محفوظ. هنا تتعلم كيف تحفظ كل تعديل على GitHub، وكيف ينشره Vercel تلقائيًا.",
        en: "**Live is not saved.** Your site runs on Vercel, but that doesn’t mean your code is safe. Here you learn how to save every change on GitHub, and how Vercel publishes it by itself.",
      },
    },
    {
      kind: "callout",
      tone: "warn",
      emoji: "💻",
      text: {
        ar: "**لو تعطّل جهازك الليلة، أين سيكون موقع نادي السباحة؟** Vercel يشغّل نسخة فقط. أما مشروعك وكل تعديلاتك فموجودة على جهاز واحد: بلا سجل، وبلا نسخة احتياطية، وبلا زملاء.",
        en: "**Your laptop dies tonight. Where is your swim club?** Vercel runs a copy. Your project and every change live on one laptop: no history, no backup, no teammates.",
      },
    },
    {
      kind: "flow",
      title: { ar: "احفظ، خزّن، انشر.", en: "Save. Store. Publish." },
      nodes: [
        { emoji: "💻", title: { ar: "مشروعك", en: "Your project" }, sub: { ar: "على جهازك", en: "on your laptop" } },
        { emoji: "📸", title: { ar: "Git", en: "Git" }, sub: { ar: "يأخذ نقاط حفظ", en: "takes save points" } },
        { emoji: "🗂️", title: { ar: "GitHub", en: "GitHub" }, sub: { ar: "يخزّنها على الإنترنت", en: "keeps them online" } },
        { emoji: "🪟", title: { ar: "Vercel", en: "Vercel" }, sub: { ar: "ينشر مع كل push", en: "publishes every push" } },
        { emoji: "🔗", title: { ar: "الرابط المباشر", en: "Live link" }, sub: { ar: "يتحدّث تلقائيًا", en: "updates itself" } },
      ],
    },
    {
      kind: "analogy",
      emoji: "📸",
      title: { ar: "الكاميرا، والألبوم المشترك، وواجهة المتجر", en: "The camera, the shared album, the shop window" },
      text: {
        ar: "**Git هو الكاميرا**: يلتقط نقطة حفظ لمشروعك. **GitHub هو الألبوم المشترك**: يحفظ كل الصور على الإنترنت. **Vercel هو واجهة المتجر**: يعرض آخر نسخة للجميع.",
        en: "**Git is the camera**: it takes a save point of your project. **GitHub is the shared album**: it keeps every photo online. **Vercel is the shop window**: it shows the latest version to everyone.",
      },
    },
    { kind: "viz", id: "git-flow" },
    {
      kind: "terms",
      title: { ar: "أربع كلمات سيستخدمها Claude", en: "Four words Claude will use" },
      items: [
        {
          term: "Repo",
          text: { ar: "المستودع: مشروعك مع كل نقاط الحفظ.", en: "Your project, plus all its save points." },
          example: { ar: "`swim-club`", en: "`swim-club`" },
        },
        {
          term: "Commit",
          text: { ar: "نقطة حفظ واحدة مع ملاحظة قصيرة.", en: "One save point, with a short note." },
          example: { ar: "«Changed the heading» (غيّرت العنوان)", en: "“Changed the heading”" },
        },
        {
          term: "Push",
          text: { ar: "ترفع نقاط الحفظ إلى GitHub.", en: "Send your save points up to GitHub." },
          example: { ar: "لا شيء يصل إلى الإنترنت قبل أن تنفّذ push.", en: "Nothing is online until you push." },
        },
        {
          term: "SSH key",
          text: { ar: "مفتاح يُثبت لـ GitHub أن هذا الجهاز لك.", en: "How GitHub knows this laptop is yours." },
          example: { ar: "تجهّزه مرة واحدة لكل جهاز.", en: "Set it up once per laptop." },
        },
      ],
    },
    {
      kind: "callout",
      tone: "info",
      emoji: "🤖",
      text: {
        ar: "**Claude يشغّل أوامر Git عنك.** وأنت تقرأ ما فعله.",
        en: "**Claude runs Git for you.** You read what it did.",
      },
    },
    { kind: "heading", text: { ar: "Clone و Fork: النسخ والتفرّع", en: "Clone vs fork" } },
    {
      kind: "flow",
      title: { ar: "من مستودع شخص آخر إلى جهازك", en: "From someone else’s repo to your laptop" },
      nodes: [
        { emoji: "👤", title: { ar: "Repo A", en: "Repo A" }, sub: { ar: "GitHub · شخص آخر", en: "GitHub · someone else" } },
        {
          emoji: "🍴",
          title: { ar: "Repo B (نسختك)", en: "Repo B (your copy)" },
          sub: { ar: "بعد Fork · GitHub، في حسابك", en: "after Fork · GitHub, your account" },
        },
        { emoji: "💻", title: { ar: "مجلد محلي", en: "Local folder" }, sub: { ar: "بعد Clone · على جهازك", en: "after Clone · your laptop" } },
      ],
      caption: {
        ar: "Fork ينسخ المستودع إلى حسابك، و Clone ينزّله إلى جهازك. ويمكنك أيضًا أن تنفّذ Clone لـ Repo A مباشرة، فقط لتقرأه أو تشغّله.",
        en: "Fork copies the repo into your account; Clone downloads it to your laptop. Or clone Repo A directly, just to read or run it.",
      },
    },
    {
      kind: "table",
      columns: [
        { ar: "الكلمة", en: "Word" },
        { ar: "ماذا تفعل", en: "What it does" },
        { ar: "متى تستخدمها", en: "When" },
      ],
      rows: [
        [
          { ar: "**Fork**", en: "**Fork**" },
          { ar: "تنسخ مستودع شخص آخر إلى حسابك على GitHub", en: "Copies someone’s repo into your GitHub" },
          { ar: "تريد نسختك الخاصة لتعدّل عليها", en: "You want your own version to change" },
        ],
        [
          { ar: "**Clone**", en: "**Clone**" },
          { ar: "تنزّل المستودع إلى جهازك", en: "Downloads a repo to your laptop" },
          { ar: "تريد أن تعمل عليه على جهازك", en: "You want to work on it locally" },
        ],
      ],
    },
    {
      kind: "prompt",
      title: { ar: "استنسخ مستودعًا", en: "Clone a repo" },
      text: "Clone this repository into a new folder: [repo address]",
    },
    {
      kind: "callout",
      tone: "tip",
      emoji: "🔁",
      text: {
        ar: "**أنشئ Fork أولًا إن أردت رفع تعديلاتك.** لا يمكنك تنفيذ push إلا إلى مستودع تملكه.",
        en: "**Fork first if you plan to push your changes.** You can only push to repos you own.",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "تفتح رابط Vercel وموقع نادي السباحة يعمل. هل كودك محفوظ؟",
        en: "You open your Vercel link and the swim club site works. Is your code saved?",
      },
      options: [
        { ar: "نعم، Vercel يحفظ كل السجل", en: "Yes, Vercel keeps your full history" },
        { ar: "نعم، ما دام جهازي يعمل", en: "Yes, as long as my laptop stays on" },
        {
          ar: "لا. Vercel يشغّل نسخة فقط. يصبح كودك محفوظًا عندما تنفّذ commit ثم push إلى GitHub",
          en: "No. Vercel only runs a copy. Your code is saved once you commit and push to GitHub",
        },
      ],
      answer: 2,
      explain: {
        ar: "النشر ليس حفظًا. Git يأخذ نقاط الحفظ، و GitHub يخزّنها على الإنترنت. بدون push، كل شيء على جهاز واحد فقط.",
        en: "Live is not saved. Git takes the save points and GitHub keeps them online. Without a push, everything lives on one laptop.",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "وجدت مستودع زميلك وتريد نسختك الخاصة لتعدّل عليها وترفعها. ماذا تفعل أولًا؟",
        en: "You found a classmate’s repo and want your own version to change and push. What do you do first?",
      },
      options: [
        { ar: "أنشئ Fork إلى حسابي على GitHub", en: "Fork it into my GitHub" },
        { ar: "أنفّذ Clone لمستودعه ثم push إليه مباشرة", en: "Clone their repo and push straight to it" },
        { ar: "أنسخ رابطه المباشر على Vercel", en: "Copy their live Vercel link" },
      ],
      answer: 0,
      explain: {
        ar: "لا يمكنك الرفع إلا إلى مستودع تملكه. Fork يعطيك نسخة في حسابك، ثم تنفّذ Clone لها وتعمل وترفع.",
        en: "You can only push to repos you own. A fork gives you a copy in your account; then you clone it, work, and push.",
      },
    },
  ],
};

/* ───────────────────────── 3 · SSH key → push → Vercel (p40–44) ───────────────────────── */

const sshPush: Lesson = {
  slug: "ssh-push",
  emoji: "🔑",
  title: { ar: "مفتاح SSH، ثم الرفع والربط بـ Vercel", en: "SSH key, push, and link to Vercel" },
  summary: {
    ar: "أنشئ مفتاح SSH وأضفه إلى GitHub، ثم أنشئ مستودع `trivia-app` واربطه، ونفّذ أول push، واجعل Vercel ينشر كل push تلقائيًا.",
    en: "Create an SSH key, add it to GitHub, make a `trivia-app` repo and connect it, do your first push, and let Vercel publish every push.",
  },
  pages: [40, 44],
  keywords: [
    "SSH", "ssh-ed25519", "مفتاح SSH", "public key", "private key", "المفتاح العام", "المفتاح الخاص",
    "new repository", "git@github.com", "first push", "git push -u origin main", "Vercel", "deployment",
    "build log", "شلون ارفع على GitHub", "التعديل ما طلع", "الموقع ما يتحدث", "Hi [your name]",
  ],
  blocks: [
    {
      kind: "lead",
      text: {
        ar: "أربع مهام قصيرة تربط جهازك بـ GitHub: **اصنع مفتاحًا، أعطِ GitHub القفل، أنشئ مكانًا لكودك، ثم اربطه.** بعدها يحفظ push واحد عملك، و Vercel ينشره.",
        en: "Four short jobs connect your laptop to GitHub: **make a key, give GitHub the lock, make a home for your code, connect it.** Then one push saves your work, and Vercel publishes it.",
      },
    },
    { kind: "heading", text: { ar: "أنشئ مفتاح SSH", en: "Create your SSH key" } },
    {
      kind: "text",
      text: {
        ar: "افتح محادثة جديدة في Claude Code وأرسل:",
        en: "Open a new chat in Claude Code and send:",
      },
    },
    {
      kind: "prompt",
      title: { ar: "اصنع المفتاح", en: "Make the key" },
      text: "Make an SSH key with my email. Show me the public key.",
    },
    {
      kind: "steps",
      title: { ar: "ما الذي ستراه", en: "What you’ll see" },
      items: [
        { title: { ar: "طلبك", en: "Your prompt" } },
        {
          title: { ar: "المفتاح العام", en: "The public key" },
          text: { ar: "يبدأ بـ `ssh-ed25519`. اضغط نسخ.", en: "It starts with `ssh-ed25519`. Click copy." },
        },
        {
          title: { ar: "المفتاح العام · آمن للمشاركة", en: "Public key · safe to share" },
          text: { ar: "هذا هو الذي تضعه في GitHub.", en: "This one goes to GitHub." },
        },
        { title: { ar: "المفتاح الخاص · لا تشاركه أبدًا", en: "Private key · never share it" } },
      ],
    },
    {
      kind: "analogy",
      emoji: "🔐",
      title: { ar: "القفل والمفتاح", en: "The lock and the key" },
      text: {
        ar: "**المفتاح العام = القفل الذي تعطيه لـ GitHub. المفتاح الخاص = المفتاح الذي يبقى على جهازك.** الجهاز الذي يحمل المفتاح المطابق فقط يستطيع فتح القفل.",
        en: "**Public = the lock you give GitHub. Private = the key that stays on your laptop.** Only the laptop holding the matching key can open that lock.",
      },
    },
    { kind: "heading", text: { ar: "أضف المفتاح إلى GitHub", en: "Add the key to GitHub" } },
    {
      kind: "steps",
      items: [
        { title: { ar: "صورتك (أعلى اليمين) ← Settings", en: "Your photo (top right) → Settings" } },
        { title: { ar: "SSH and GPG keys", en: "SSH and GPG keys" }, text: { ar: "قسم مفاتيح SSH.", en: "The SSH keys section." } },
        { title: { ar: "New SSH key", en: "New SSH key" }, text: { ar: "مفتاح جديد.", en: "A new key." } },
        { title: { ar: "Title · اسم لهذا الجهاز", en: "Title · a name for this laptop" } },
        { title: { ar: "Key type · اختر Authentication Key", en: "Key type · Authentication Key" } },
        { title: { ar: "Key · الصق المفتاح العام", en: "Key · paste the public key" } },
        { title: { ar: "اضغط Add SSH key", en: "Add SSH key" } },
      ],
    },
    {
      kind: "prompt",
      title: { ar: "ثم اختبر الاتصال", en: "Then test the connection" },
      text: "Test my SSH connection to GitHub.",
    },
    {
      kind: "callout",
      tone: "success",
      emoji: "✅",
      text: {
        ar: "**نجح إذا ظهرت لك عبارة «Hi» مع اسمك:** “Hi [your name]!”",
        en: "**It worked if you see “Hi [your name]!”**",
      },
    },
    { kind: "heading", text: { ar: "أنشئ مكانًا لكودك", en: "Make a home for your code" } },
    {
      kind: "steps",
      items: [
        { title: { ar: "زر + (أعلى اليمين)", en: "+ (top right)" } },
        { title: { ar: "New repository", en: "New repository" }, text: { ar: "مستودع جديد.", en: "A new repo." } },
        { title: { ar: "Repository name · `trivia-app`", en: "Repository name · `trivia-app`" } },
        { title: { ar: "اختر Public (عام)", en: "Public" } },
        { title: { ar: "README · اتركه مطفأً (Off)", en: "README · leave it Off" } },
        { title: { ar: "Create repository", en: "Create repository" } },
        { title: { ar: "اختر SSH", en: "SSH" } },
        {
          title: { ar: "انسخ العنوان", en: "Copy the address" },
          text: { ar: "يبدأ بـ `git@github.com:…`", en: "It starts with `git@github.com:…`" },
        },
      ],
    },
    { kind: "heading", text: { ar: "اربط مستودعك", en: "Connect your repo" } },
    {
      kind: "text",
      text: {
        ar: "ارجع إلى المحادثة نفسها في Claude Code، والصق عنوان SSH:",
        en: "Back in the same Claude Code chat, paste your SSH address:",
      },
    },
    {
      kind: "prompt",
      title: { ar: "اربط المستودع", en: "Connect the repo" },
      text: "I want to connect to my repo through my SSH: [your SSH address]",
    },
    {
      kind: "steps",
      title: { ar: "ما الذي يحدث", en: "What happens" },
      items: [
        { title: { ar: "طلبك مع عنوان SSH", en: "Your prompt, with the SSH address" } },
        {
          title: { ar: "Claude يسأل: هل أضفت المفتاح؟", en: "Claude asks if you added the key" },
          text: { ar: "أجب: **Key added**", en: "Answer: **Key added**" },
        },
        {
          title: { ar: "تم الربط", en: "You’re connected" },
          text: { ar: "GitHub قبِل مفتاحك.", en: "GitHub accepted your key." },
        },
        {
          title: { ar: "أمر الرفع الأول (لاحقًا)", en: "The command for your first push, later" },
          code: "git push -u origin main",
        },
      ],
    },
    { kind: "heading", text: { ar: "ارفعه واربطه بـ Vercel", en: "Push it. Link it." } },
    {
      kind: "steps",
      title: { ar: "أول push", en: "Your first push" },
      items: [
        {
          title: { ar: "أرسل هذا الطلب", en: "Send this prompt" },
          prompt:
            "Save this project with Git as the first save point, with the message ‘Swim club from Week 1’. Then push it to my GitHub repository at [my SSH address]. Don’t include any secret files.",
        },
        {
          title: { ar: "اقرأ ما فعله Claude", en: "Read what Claude did" },
          text: { ar: "commit أولًا، ثم push.", en: "Commit, then push." },
        },
        {
          title: { ar: "حدّث صفحة GitHub", en: "Refresh GitHub" },
          text: { ar: "اضغط على الـ commit: هذه نقطة حفظك.", en: "Click the commit: that’s your save point." },
        },
      ],
    },
    {
      kind: "compare",
      title: { ar: "اجعل Vercel يتابع GitHub", en: "Tell Vercel to watch GitHub" },
      left: {
        label: { ar: "نشرته من قبل؟", en: "Already live?" },
        emoji: "🟢",
        tone: "neutral",
        points: [
          {
            ar: "Vercel ← مشروعك ← Settings ← Git ← Connect Git Repository.",
            en: "Vercel → your project → Settings → Git → Connect Git Repository.",
          },
          { ar: "ثبّت تطبيق Vercel، واختر `swim-club` فقط.", en: "Install the Vercel app, choose only `swim-club`." },
        ],
      },
      right: {
        label: { ar: "لم تنشره بعد؟", en: "Not live yet?" },
        emoji: "🆕",
        tone: "neutral",
        points: [
          {
            ar: "Vercel ← Add New ← Project ← Import `swim-club` ← Deploy.",
            en: "Vercel → Add New → Project → Import `swim-club` → Deploy.",
          },
        ],
      },
    },
    { kind: "heading", text: { ar: "جرّب: ارفع، ثم راقب، ثم حدّث", en: "Prove it: push, watch, refresh" } },
    {
      kind: "prompt",
      title: { ar: "غيّر شيئًا وارفعه", en: "Change something and push" },
      text: "Change the main heading on the home page to ‘Swim Club — Season 2’. Save it with Git and push it to GitHub.",
    },
    {
      kind: "flow",
      nodes: [
        { emoji: "⬆️", title: { ar: "Push", en: "Push" }, sub: { ar: "من Claude", en: "from Claude" } },
        { emoji: "🏗️", title: { ar: "Building", en: "Building" }, sub: { ar: "Vercel ← Deployments", en: "Vercel → Deployments" } },
        { emoji: "✅", title: { ar: "Ready", en: "Ready" }, sub: { ar: "نسخة جديدة", en: "a new version" } },
        { emoji: "🔄", title: { ar: "حدّث", en: "Refresh" }, sub: { ar: "رابطك المباشر", en: "your live link" } },
      ],
      caption: {
        ar: "من الآن، كل push يصنع نسخة منشورة جديدة (deployment) تلقائيًا.",
        en: "From now on, every push makes a new deployment by itself.",
      },
    },
    {
      kind: "callout",
      tone: "tip",
      emoji: "🔍",
      text: {
        ar: "**لم يظهر التعديل؟ تتبّع الخطوات بالعكس:** هل نُفّذ commit؟ هل نُفّذ push (افحص GitHub)؟ هل بدأ Vercel نسخة منشورة جديدة؟ هل نجحت (الصق سجل البناء build log لـ Claude)؟",
        en: "**Not showing? Work backwards:** did it commit? Did it push (check GitHub)? Did Vercel start a deployment? Did it succeed (paste the build log to Claude)?",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "أي جزء من مفتاح SSH تلصقه في GitHub؟",
        en: "Which part of the SSH key do you paste into GitHub?",
      },
      options: [
        { ar: "المفتاح الخاص", en: "The private key" },
        { ar: "كلمة سر GitHub", en: "Your GitHub password" },
        { ar: "بريدك الإلكتروني", en: "Your email" },
        { ar: "المفتاح العام الذي يبدأ بـ `ssh-ed25519`", en: "The public key that starts with `ssh-ed25519`" },
      ],
      answer: 3,
      explain: {
        ar: "المفتاح العام هو القفل الذي تعطيه لـ GitHub، وهو آمن للمشاركة. المفتاح الخاص يبقى على جهازك ولا تشاركه أبدًا.",
        en: "The public key is the lock you give GitHub, and it’s safe to share. The private key stays on your laptop and is never shared.",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "نفّذت push، لكن الرابط المباشر ما زال يعرض العنوان القديم. ماذا تفعل؟",
        en: "You pushed, but the live link still shows the old heading. What do you do?",
      },
      options: [
        { ar: "أصنع مفتاح SSH جديدًا", en: "Make a new SSH key" },
        {
          ar: "أتتبّع بالعكس: commit؟ push (في GitHub)؟ هل بدأ Vercel نسخة جديدة؟ هل نجحت؟",
          en: "Work backwards: commit? push (on GitHub)? did Vercel start a deployment? did it succeed?",
        },
        { ar: "أحذف المستودع وأبدأ من جديد", en: "Delete the repo and start again" },
      ],
      answer: 1,
      explain: {
        ar: "التعديل يمر بسلسلة: commit ← push ← Building ← Ready. افحص كل حلقة بالترتيب، وإن فشل البناء الصق سجل البناء لـ Claude.",
        en: "A change travels a chain: commit → push → Building → Ready. Check each link in order; if the build failed, paste the build log to Claude.",
      },
    },
  ],
};

/* ───────────────────────── 4 · Your first phone app (p45–50) ───────────────────────── */

const phoneApp: Lesson = {
  slug: "phone-app",
  emoji: "📱",
  title: { ar: "أول تطبيق للهاتف", en: "Your first phone app" },
  summary: {
    ar: "ابنِ تطبيق أسئلة بـ React Native و Expo، ثم افتحه على هاتفك بـ Expo Go. وإن لم يتصل، استخدم النفق (tunnel).",
    en: "Build a trivia app with React Native and Expo, then open it on your own phone with Expo Go. Won’t connect? Use a tunnel.",
  },
  pages: [45, 50],
  keywords: [
    "React Native", "Expo", "Expo Go", "phone app", "تطبيق جوال", "تطبيق للهاتف", "QR", "npx expo start",
    "tunnel", "نفق", "ngrok", "npx expo login", "SDK 58", "Wi-Fi", "واي فاي", "ما يشتغل على تلفوني",
    "تطبيق الأسئلة", "You're not logged in",
  ],
  blocks: [
    {
      kind: "lead",
      text: {
        ar: "**Claude Code نفسه، لكن الهدف الجديد هاتفك.** تصف تطبيق أسئلة، و Claude يبنيه بـ React Native و Expo، ثم تفتحه على هاتفك بتطبيق Expo Go.",
        en: "**Same Claude Code, new target: your phone.** You describe a trivia app, Claude builds it with React Native and Expo, and you open it on your phone with Expo Go.",
      },
    },
    {
      kind: "cards",
      title: { ar: "ثلاثة أسماء تحتاجها", en: "Three names to know" },
      items: [
        {
          emoji: "⚛️",
          title: { ar: "React Native", en: "React Native" },
          text: { ar: "يبني تطبيقات الهاتف من مكوّنات، مثل Next.js.", en: "Builds phone apps from components, like Next.js." },
        },
        {
          emoji: "▶️",
          title: { ar: "Expo", en: "Expo" },
          text: { ar: "يشغّل تطبيقك وأنت تبني.", en: "Runs your app while you build." },
        },
        {
          emoji: "📱",
          title: { ar: "Expo Go", en: "Expo Go" },
          text: {
            ar: "يعرض تطبيقك على هاتفك. حمّله من App Store أو Google Play.",
            en: "Shows your app on your phone. Get it from the App Store / Google Play.",
          },
        },
      ],
    },
    {
      kind: "callout",
      tone: "info",
      emoji: "🔁",
      text: {
        ar: "**Claude Code نفسه، والأسئلة الأربعة نفسها، لكن الهدف هذه المرة هاتفك.**",
        en: "**Same Claude Code. Same four questions. New target: your phone.**",
      },
    },
    {
      kind: "steps",
      title: { ar: "جهّز هاتفك", en: "Get your phone ready" },
      items: [
        { title: { ar: "ثبّت Expo Go من App Store أو Google Play", en: "Install Expo Go from the App Store or Google Play" } },
        {
          title: { ar: "حدّثه إن كان قديمًا", en: "Update it if it’s old" },
          text: {
            ar: "يجب أن يطابق إصدار SDK في مشروعك (هنا SDK 58).",
            en: "It must match your project’s SDK (here SDK 58).",
          },
        },
        { title: { ar: "سجّل الدخول بحساب Expo", en: "Sign in with your Expo account" } },
        { title: { ar: "الهاتف والحاسوب على شبكة الواي فاي نفسها", en: "Phone and laptop on the same Wi-Fi" } },
      ],
    },
    { kind: "heading", text: { ar: "ابنِ تطبيق الأسئلة", en: "Build the trivia app" } },
    {
      kind: "text",
      text: { ar: "في المحادثة نفسها، صِف التطبيق:", en: "Same chat. Describe the app:" },
    },
    {
      kind: "prompt",
      title: { ar: "صِف التطبيق", en: "Describe the app" },
      text:
        "I want to create a Trivia Questions Application. It should have two screens.\n\n" +
        "The first screen should display a list of trivia questions in a card layout. At the top, there should be a search bar to search questions by keywords or categories. Each card should display the question, category, difficulty level, and question type.\n\n" +
        "When I tap on a question, it should take me to the second screen, which contains the full details of the trivia question. Display the question at the top, followed by multiple-choice answer options. The user should be able to select an answer and submit it to see whether their answer is correct or incorrect. After answering, display the correct answer and a short explanation (if available).\n\n" +
        "Include a score tracker to keep track of the user’s correct answers and overall progress.\n\n" +
        "Build it using React Native with Expo.",
    },
    {
      kind: "steps",
      title: { ar: "ما الذي يحدث", en: "What happens" },
      items: [
        {
          title: { ar: "`npx expo start` يشغّل التطبيق", en: "`npx expo start` runs the app" },
          code: "npx expo start",
        },
        { title: { ar: "Claude يسأل: **Commit and push?**", en: "Claude asks: **Commit and push?**" } },
        { title: { ar: "أجب: **Commit and push**", en: "Answer **Commit and push**" } },
        { title: { ar: "**Pushed** · رُفع إلى GitHub", en: "**Pushed** · it’s on GitHub" } },
      ],
    },
    { kind: "heading", text: { ar: "شغّله على هاتفك", en: "Run it on your phone" } },
    {
      kind: "prompt",
      title: { ar: "اطلب من Claude", en: "Ask Claude" },
      text: "I want to run it on my mobile.",
    },
    {
      kind: "steps",
      items: [
        { title: { ar: "طلبك", en: "Your prompt" } },
        {
          title: { ar: "الخطوات", en: "The steps" },
          text: {
            ar: "ثبّت Expo Go، واتصل بالواي فاي نفسه، ثم امسح رمز QR.",
            en: "Install Expo Go, same Wi-Fi, scan the QR code.",
          },
        },
        {
          title: { ar: "تبويب **Expo dev server**", en: "The **Expo dev server** tab" },
          text: { ar: "هنا تجد رمز QR.", en: "The QR code is here." },
        },
        {
          title: { ar: "لم يتصل؟ Claude يعطيك أمر النفق", en: "Won’t connect? Claude gives you a tunnel command" },
          code: "npx expo start --tunnel",
        },
      ],
    },
    {
      kind: "callout",
      tone: "tip",
      emoji: "📱",
      text: {
        ar: "**آيفون:** امسح الرمز بتطبيق الكاميرا. **أندرويد:** امسحه من داخل Expo Go.",
        en: "**iPhone:** scan with the Camera app. **Android:** scan inside Expo Go.",
      },
    },
    { kind: "heading", text: { ar: "لم يعمل؟ ثلاثة حلول", en: "Can’t connect? Three options" } },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "الواي فاي نفسه، بدون نفق · جرّبه أولًا", en: "Same Wi-Fi, no tunnel · try first" },
          code: "npx expo start",
        },
        {
          title: { ar: "نفق ngrok · بدون حساب Expo", en: "ngrok tunnel · no Expo account" },
          code: "npx expo start --tunnel ngrok",
        },
        {
          title: { ar: "نفق Expo · سجّل الدخول أولًا", en: "Expo tunnel · log in first" },
          text: {
            ar: "سجّل الدخول بـ `npx expo login`، ثم شغّل بـ `--tunnel` (`npx expo start --tunnel`).",
            en: "Log in with `npx expo login`, then run with `--tunnel` (`npx expo start --tunnel`).",
          },
          code: "npx expo login",
        },
      ],
    },
    {
      kind: "callout",
      tone: "warn",
      emoji: "⚠️",
      text: {
        ar: "**الخطأ: “You’re not logged in to your Expo account”** يعني أنك لم تسجّل الدخول إلى Expo. نفق Expo يحتاج تسجيل الدخول أولًا (الخطوات بالأسفل)، أو استخدم نفق ngrok.",
        en: "**The error “You’re not logged in to your Expo account”** means you haven’t logged in to Expo. The Expo tunnel needs you to log in first (steps below), or use the ngrok tunnel.",
      },
    },
    {
      kind: "prompt",
      title: { ar: "علقت؟ أرسل صورة الشاشة", en: "Stuck? Send a screenshot" },
      text: "What does this mean, and how do I fix it?",
      note: {
        ar: "التقط صورة للشاشة، والصقها في المحادثة مع هذا السؤال. Claude يقرؤها ويحلّ المشكلة.",
        en: "Take a screenshot, paste the picture in the chat with this question. Claude reads it and solves it.",
      },
    },
    { kind: "heading", text: { ar: "سجّل الدخول إلى Expo", en: "Log in to Expo" } },
    {
      kind: "text",
      text: {
        ar: "سجّل الدخول **بحساب Expo نفسه** على الحاسوب وفي Expo Go على هاتفك.",
        en: "Log in with **the same Expo account** on your computer and in Expo Go on your phone.",
      },
    },
    {
      kind: "steps",
      items: [
        { title: { ar: "البريد الإلكتروني أو اسم المستخدم", en: "Email or username" } },
        { title: { ar: "كلمة السر", en: "Password" } },
        { title: { ar: "Log in", en: "Log in" }, text: { ar: "تسجيل الدخول.", en: "Sign in." } },
        { title: { ar: "أو **Continue with GitHub**", en: "Or **Continue with GitHub**" } },
        { title: { ar: "أرسل لـ Claude صورة لصفحة Expo", en: "Send Claude a screenshot of your Expo page" } },
        { title: { ar: "أخبره: **I logged in**", en: "Tell it **I logged in**" } },
        { title: { ar: "Claude يتحقّق ويشغّل النفق", en: "Claude checks and starts the tunnel" } },
      ],
    },
    {
      kind: "callout",
      tone: "danger",
      emoji: "🔑",
      text: {
        ar: "**اكتب كلمة السر بنفسك.** لا تلصقها في المحادثة أبدًا.",
        en: "**Type your password yourself.** Never paste it into the chat.",
      },
    },
    { kind: "heading", text: { ar: "أصبح على هاتفك!", en: "It’s on your phone!" } },
    {
      kind: "checklist",
      title: { ar: "ما الذي يجب أن تراه", en: "What you should see" },
      items: [
        { ar: "خانة بحث بالكلمات أو التصنيفات", en: "A search bar for keywords or categories" },
        { ar: "بطاقات أسئلة فيها التصنيف والصعوبة والنوع", en: "Question cards with category, difficulty and type" },
        { ar: "عدّاد النقاط", en: "A score tracker" },
        { ar: "تضغط بطاقة ← تجيب ← ترى إن كانت إجابتك صحيحة", en: "Tap a card → answer it → see if you’re right" },
      ],
    },
    {
      kind: "prompt",
      title: { ar: "احفظ وارفع", en: "Save and push" },
      text: "Save my changes with a clear commit message, then push them to GitHub.",
    },
    {
      kind: "quiz",
      question: {
        ar: "مسحت رمز QR لكن التطبيق لا يفتح على هاتفك. ماذا تجرّب أولًا؟",
        en: "You scan the QR code but the app won’t open on your phone. What do you try first?",
      },
      options: [
        { ar: "ألصق كلمة سر Expo في المحادثة ليسجّل Claude الدخول", en: "Paste my Expo password into the chat so Claude logs in" },
        { ar: "أحذف المشروع وأبدأ من جديد", en: "Delete the project and start again" },
        {
          ar: "أتأكد أن الهاتف والحاسوب على الواي فاي نفسه مع `npx expo start`؛ وإن لم ينجح، أستخدم نفقًا",
          en: "Check phone and laptop share the same Wi-Fi with `npx expo start`; still nothing? Use a tunnel",
        },
      ],
      answer: 2,
      explain: {
        ar: "الحل الأول: الواي فاي نفسه بدون نفق. بعده نفق ngrok (بدون حساب) أو نفق Expo (بعد تسجيل الدخول). وكلمة السر تكتبها بنفسك، لا في المحادثة.",
        en: "First option: same Wi-Fi, no tunnel. Then the ngrok tunnel (no account) or the Expo tunnel (after logging in). And you type your password yourself, never in the chat.",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "هاتفك أندرويد. كيف تمسح رمز QR؟",
        en: "You have an Android phone. How do you scan the QR code?",
      },
      options: [
        { ar: "من داخل تطبيق Expo Go", en: "Inside the Expo Go app" },
        { ar: "بتطبيق الكاميرا العادي", en: "With the normal Camera app" },
        { ar: "لا يمكن، فقط الآيفون يعمل", en: "You can’t; only iPhone works" },
      ],
      answer: 0,
      explain: {
        ar: "على أندرويد تمسح من داخل Expo Go. على آيفون تمسح بتطبيق الكاميرا.",
        en: "On Android you scan inside Expo Go. On iPhone you scan with the Camera app.",
      },
    },
  ],
};

/* ───────────────────────── 5 · APIs (p51–52) ───────────────────────── */

const apis: Lesson = {
  slug: "apis",
  emoji: "🍽️",
  title: { ar: "الـ API مثل النادل", en: "An API is a waiter" },
  summary: {
    ar: "تطبيقك لا يعرف إلا ما كتبته فيه. الـ API يتيح له أن يطلب المزيد: يذهب الطلب، ويعود الرد بصيغة JSON مع رمز الحالة.",
    en: "Your app only knows what you typed into it. An API lets it ask for more: a request goes out, a response comes back as JSON with a status code.",
  },
  pages: [51, 52],
  keywords: [
    "API", "واجهة الربط", "النادل", "waiter", "request", "response", "الطلب", "الرد", "GET", "POST", "PUT",
    "DELETE", "CRUD", "status code", "رمز الحالة", "200", "404", "500", "Open Trivia DB", "وش يعني API",
  ],
  blocks: [
    {
      kind: "lead",
      text: {
        ar: "**الأسئلة الخمسة نفسها إلى الأبد.** تطبيقك لا يعرف إلا ما كتبته فيه. والـ **API** يتيح له أن يطلب المزيد.",
        en: "**Same five questions. Forever.** Your app only knows what you typed into it. An **API** lets it ask for more.",
      },
    },
    {
      kind: "analogy",
      emoji: "🍽️",
      title: { ar: "النادل", en: "The waiter" },
      text: {
        ar: "تطبيقك هو **صالة المطعم** (front end). الخادم هو **المطبخ** (back end)، والبيانات في **الثلاجة** (database). والـ **API هو النادل**: يأخذ طلبك إلى المطبخ ويعود إليك بالطبق. أنت لا تدخل المطبخ بنفسك.",
        en: "Your app is the **dining room** (front end). The server is the **kitchen** (back end), and the data sits in the **fridge** (database). The **API is the waiter**: it takes your order to the kitchen and brings back the dish. You never walk into the kitchen yourself.",
      },
    },
    { kind: "viz", id: "restaurant" },
    {
      kind: "flow",
      nodes: [
        { emoji: "📱", title: { ar: "تطبيقك", en: "Your app" }, sub: { ar: "يطلب", en: "asks" } },
        { emoji: "🗄️", title: { ar: "Open Trivia DB", en: "Open Trivia DB" }, sub: { ar: "آلاف الأسئلة", en: "thousands of questions" } },
        { emoji: "🧾", title: { ar: "JSON", en: "JSON" }, sub: { ar: "الرد", en: "the answer" } },
        { emoji: "✨", title: { ar: "أسئلة جديدة", en: "New questions" }, sub: { ar: "على شاشتك", en: "on your screen" } },
      ],
    },
    {
      kind: "terms",
      title: { ar: "الطلب، والرد، وشكل الرد", en: "Ask. Answer. Shape." },
      items: [
        {
          term: "Request",
          text: { ar: "الطلب: تطبيقك يسأل.", en: "Your app asks." },
          example: { ar: "«5 أسئلة رياضية من فضلك»", en: "“5 sports questions, please”" },
        },
        {
          term: "Response",
          text: { ar: "الرد: الخادم يُجيب.", en: "The server answers." },
          example: { ar: "«تفضّل، هذه 5 أسئلة»", en: "“Here are 5 questions”" },
        },
        {
          term: "JSON",
          text: { ar: "الشكل المرتّب الذي يأتي به الرد.", en: "The labelled shape the answer comes in." },
          example: { ar: "`question` · `correct_answer`", en: "`question` · `correct_answer`" },
        },
      ],
    },
    { kind: "heading", text: { ar: "جرّب: افتح باب المطبخ", en: "Try it: open the kitchen door" } },
    {
      kind: "code",
      title: { ar: "افتح هذا الرابط في المتصفح", en: "Open this link in your browser" },
      lang: "text",
      text: "opentdb.com/api.php?amount=1&type=multiple",
    },
    {
      kind: "callout",
      tone: "tip",
      emoji: "⏱️",
      text: {
        ar: "افتحه في المتصفح. **انتظر 5 ثوانٍ، ثم حدّث الصفحة.** سيظهر سؤال جديد في كل مرة.",
        en: "Open it in your browser. **Wait 5 seconds, then refresh.** A new question every time.",
      },
    },
    { kind: "heading", text: { ar: "رحلة الطلب", en: "How a request travels" } },
    {
      kind: "flow",
      nodes: [
        { emoji: "🖥️", title: { ar: "Front end", en: "Front end" }, sub: { ar: "Next.js · تطبيقك", en: "Next.js · your app" } },
        { emoji: "🤵", title: { ar: "API", en: "API" }, sub: { ar: "النادل", en: "the waiter" } },
        {
          emoji: "🍳",
          title: { ar: "Back end", en: "Back end" },
          sub: { ar: "خادم · Python، JavaScript · يتحقق من القواعد", en: "server · Python, JavaScript · checks the rules" },
        },
        { emoji: "🧊", title: { ar: "Database", en: "Database" }, sub: { ar: "تخزّن البيانات", en: "stores the data" } },
      ],
    },
    { kind: "viz", id: "request" },
    {
      kind: "cards",
      items: [
        {
          emoji: "📤",
          title: { ar: "① الطلب (Request)", en: "① Request" },
          text: { ar: "بإحدى الطرق: `GET` · `POST` · `PUT` · `DELETE`.", en: "With a method: `GET` · `POST` · `PUT` · `DELETE`." },
        },
        {
          emoji: "📥",
          title: { ar: "② الرد (Response)", en: "② Response" },
          text: { ar: "بيانات (JSON) + رمز الحالة (status code).", en: "Data (JSON) + a status code." },
        },
      ],
    },
    {
      kind: "callout",
      tone: "info",
      emoji: "ℹ️",
      text: {
        ar: "**API = Application Programming Interface**، أي واجهة برمجة التطبيقات.",
        en: "**API = Application Programming Interface.**",
      },
    },
    {
      kind: "table",
      title: { ar: "CRUD: أربعة أشياء يطلبها التطبيق", en: "CRUD: four things an app can ask" },
      columns: [
        { ar: "الطريقة", en: "Method" },
        { ar: "ماذا تفعل", en: "Does" },
        { ar: "CRUD", en: "CRUD" },
        { ar: "مثال", en: "Example" },
      ],
      rows: [
        [
          { ar: "`GET`", en: "`GET`" },
          { ar: "تجلب البيانات", en: "Retrieve" },
          { ar: "Read", en: "Read" },
          { ar: "تحميل الأسئلة", en: "Load the questions" },
        ],
        [
          { ar: "`POST`", en: "`POST`" },
          { ar: "تضيف عنصرًا جديدًا", en: "Create" },
          { ar: "Create", en: "Create" },
          { ar: "تسجيل مستخدم جديد", en: "Register a new user" },
        ],
        [
          { ar: "`PUT`", en: "`PUT`" },
          { ar: "تعدّل", en: "Edit" },
          { ar: "Update", en: "Update" },
          { ar: "تعديل ملفك الشخصي", en: "Change your profile" },
        ],
        [
          { ar: "`DELETE`", en: "`DELETE`" },
          { ar: "تحذف", en: "Remove" },
          { ar: "Delete", en: "Delete" },
          { ar: "حذف تعليق", en: "Delete a comment" },
        ],
      ],
    },
    {
      kind: "table",
      title: { ar: "رمز الحالة: الرقم الذي يعود", en: "Status: the number that comes back" },
      columns: [
        { ar: "الرمز", en: "Code" },
        { ar: "المعنى", en: "Meaning" },
      ],
      rows: [
        [{ ar: "`200` · OK", en: "`200` · OK" }, { ar: "نجح", en: "It worked" }],
        [{ ar: "`201` · Created", en: "`201` · Created" }, { ar: "أُضيف عنصر جديد (بعد `POST`)", en: "A new thing was made (after `POST`)" }],
        [{ ar: "`401` / `402`", en: "`401` / `402`" }, { ar: "لا يوجد مفتاح، أو لا يوجد رصيد", en: "No key, or no credit" }],
        [{ ar: "`404` · Not found", en: "`404` · Not found" }, { ar: "العنوان خاطئ", en: "Wrong address" }],
        [{ ar: "`500` · Server error", en: "`500` · Server error" }, { ar: "تعطّل الخادم، والخطأ ليس منك", en: "The server broke. Not you" }],
      ],
    },
    {
      kind: "quiz",
      question: {
        ar: "في صورة المطعم، ما هو الـ API؟",
        en: "In the restaurant picture, what is the API?",
      },
      options: [
        { ar: "الثلاجة", en: "The fridge" },
        { ar: "النادل الذي ينقل الطلب ويعود بالرد", en: "The waiter that carries the request and brings back the response" },
        { ar: "صالة المطعم", en: "The dining room" },
        { ar: "المطبخ", en: "The kitchen" },
      ],
      answer: 1,
      explain: {
        ar: "صالة المطعم هي الـ front end، والمطبخ هو الـ back end، والثلاجة هي قاعدة البيانات. والـ API هو النادل بينها.",
        en: "The dining room is the front end, the kitchen is the back end, the fridge is the database. The API is the waiter in between.",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "تطبيقك سجّل مستخدمًا جديدًا بـ `POST`، والخادم ردّ بـ `201`. ماذا يعني ذلك؟",
        en: "Your app registers a new user with `POST` and the server answers `201`. What does it mean?",
      },
      options: [
        { ar: "المفتاح ناقص", en: "The key is missing" },
        { ar: "العنوان خاطئ", en: "Wrong address" },
        { ar: "الخادم تعطّل", en: "The server broke" },
        { ar: "أُضيف عنصر جديد", en: "A new thing was made" },
      ],
      answer: 3,
      explain: {
        ar: "`201 · Created` يعني أن عنصرًا جديدًا أُضيف، وغالبًا يأتي بعد `POST`.",
        en: "`201 · Created` means a new thing was made, usually after a `POST`.",
      },
    },
  ],
};

/* ───────────────────────── 6 · JSON (p53–57) ───────────────────────── */

const json: Lesson = {
  slug: "json",
  emoji: "🧾",
  title: { ar: "JSON: شكل البيانات", en: "JSON: the shape of data" },
  summary: {
    ar: "JSON هو الطريقة التي تتبادل بها التطبيقات والخوادم البيانات: `{ }` عنصر واحد من أزواج مفتاح وقيمة، و `[ ]` قائمة. اقرأ رد Open Trivia DB، واحصل على الرابط، وأعطه لـ Claude.",
    en: "JSON is how apps and servers send data: `{ }` is one thing made of key : value pairs, `[ ]` is a list. Read the Open Trivia DB response, get the API link, and give it to Claude.",
  },
  pages: [53, 57],
  keywords: [
    "JSON", "object", "array", "key value", "مفتاح وقيمة", "قائمة", "عنصر", "أقواس", "{ }", "[ ]", "boolean",
    "&quot;", "correct_answer", "incorrect_answers", "opentdb", "API link", "رابط الـ API", "Get new questions",
    "شنو JSON",
  ],
  blocks: [
    {
      kind: "lead",
      text: {
        ar: "**JSON = JavaScript Object Notation.** هو الطريقة التي تتبادل بها التطبيقات والخوادم البيانات. لن تكتبه بنفسك؛ ستتعلم أن **تقرأ شكله**.",
        en: "**JSON = JavaScript Object Notation.** It’s the way apps and servers send data to each other. You won’t write it yourself; you learn to **read its shape**.",
      },
    },
    { kind: "heading", text: { ar: "عنصر واحد { }", en: "One object { }" } },
    {
      kind: "code",
      title: { ar: "عنصر واحد", en: "One object" },
      lang: "json",
      text: `{
  "name": "Hawraa",
  "age": 26,
  "favColor": "Pink",
  "isStudent": false
}`,
    },
    {
      kind: "callout",
      tone: "info",
      emoji: "🔑",
      text: {
        ar: "**مفتاح : قيمة (key : value).** كل سطر زوج: اسم (المفتاح) وقيمته، مثل `\"age\": 26`.",
        en: "**Key : value.** Every line is a pair: a label (the key) and its value, e.g. `\"age\": 26`.",
      },
    },
    {
      kind: "table",
      title: { ar: "أنواع القيم", en: "Value types" },
      columns: [
        { ar: "القيمة", en: "Value" },
        { ar: "النوع", en: "Type" },
      ],
      rows: [
        [{ ar: "`\"Hawraa\"`", en: "`\"Hawraa\"`" }, { ar: "نص (بين علامتي تنصيص)", en: "Text (in quotes)" }],
        [{ ar: "`26`", en: "`26`" }, { ar: "رقم", en: "Number" }],
        [{ ar: "`false`", en: "`false`" }, { ar: "Boolean: صح (`true`) أو خطأ (`false`)", en: "Boolean: `true` or `false`" }],
      ],
    },
    { kind: "heading", text: { ar: "القائمة [ ]", en: "Array [ ]" } },
    {
      kind: "text",
      text: {
        ar: "الـ **array** قائمة من العناصر بين قوسين مربعين `[ ]`.",
        en: "An **array** is a list of objects inside square brackets `[ ]`.",
      },
    },
    {
      kind: "code",
      title: { ar: "قائمة (Array / List)", en: "Array / list" },
      lang: "json",
      text: `[ { "question": "…" }, { "question": "…" }, { "question": "…" } ]`,
    },
    {
      kind: "callout",
      tone: "tip",
      emoji: "🧠",
      text: {
        ar: "الأقواس المتعرّجة `{ }` = **عنصر واحد**. الأقواس المربعة `[ ]` = **قائمة**. والـ API الخاص بالأسئلة يرسل قائمة من الأسئلة.",
        en: "Curly `{ }` = **one thing**. Square `[ ]` = **a list of things**. The trivia API sends a list of questions.",
      },
    },
    { kind: "viz", id: "json" },
    { kind: "heading", text: { ar: "اقرأ الرد", en: "Read the response" } },
    {
      kind: "code",
      title: { ar: "opentdb.com · الرد", en: "opentdb.com · the response" },
      lang: "json",
      text: `{
  "response_code": 0,
  "results": [
    {
      "type": "multiple",
      "difficulty": "easy",
      "category": "Sports",
      "question": "Which English football club is nicknamed &quot;The Red Devils&quot;?",
      "correct_answer": "Manchester United",
      "incorrect_answers": ["Liverpool", "Arsenal", "Chelsea"]
    }
  ]
}`,
    },
    {
      kind: "table",
      title: { ar: "ابحث عنه", en: "Find it" },
      columns: [
        { ar: "ماذا تبحث عنه", en: "What" },
        { ar: "الاسم في الرد", en: "Label" },
      ],
      rows: [
        [{ ar: "السؤال", en: "The question" }, { ar: "`question`", en: "`question`" }],
        [{ ar: "الإجابة الصحيحة", en: "The right answer" }, { ar: "`correct_answer`", en: "`correct_answer`" }],
        [{ ar: "الإجابات الخاطئة الثلاث", en: "The 3 wrong answers" }, { ar: "`incorrect_answers` (قائمة)", en: "`incorrect_answers` (a list)" }],
        [{ ar: "التصنيف", en: "The category" }, { ar: "`category`", en: "`category`" }],
        [
          { ar: "الرمز الغريب", en: "The strange symbol" },
          { ar: "`&quot;` يجب أن يتحوّل إلى علامة تنصيص `\"`", en: "`&quot;` should be `\"`" },
        ],
      ],
    },
    {
      kind: "callout",
      tone: "tip",
      emoji: "✍️",
      text: {
        ar: "**هذا هو الشكل الذي تصفه لـ Claude.** Claude يكتب الكود، وأنت تقرأ الشكل.",
        en: "**This shape is what you describe to Claude.** Claude writes the code; you read the shape.",
      },
    },
    { kind: "heading", text: { ar: "احصل على رابط الـ API", en: "Get the API link" } },
    {
      kind: "text",
      text: {
        ar: "ادخل إلى `opentdb.com` ← **API**. الخدمة مجانية ولا تحتاج مفتاحًا.",
        en: "Go to `opentdb.com` → **API**. It’s free and needs no key.",
      },
    },
    {
      kind: "steps",
      items: [
        { title: { ar: "عدد الأسئلة", en: "Number of questions" }, text: { ar: "مثلًا 10.", en: "e.g. 10." } },
        { title: { ar: "التصنيف", en: "Category" }, text: { ar: "أي تصنيف، أو اختر واحدًا.", en: "Any, or pick one." } },
        { title: { ar: "الصعوبة", en: "Difficulty" } },
        {
          title: { ar: "النوع", en: "Type" },
          text: { ar: "اختيار من متعدد أو صح/خطأ.", en: "Multiple choice or true/false." },
        },
        { title: { ar: "اضغط **Generate API URL**", en: "**Generate API URL**" } },
        { title: { ar: "رابط الـ API الخاص بك · انسخه", en: "Your API link · copy it" } },
      ],
    },
    { kind: "heading", text: { ar: "أعطِ الرابط إلى Claude", en: "Give the API to Claude" } },
    {
      kind: "prompt",
      title: { ar: "الصق رابطك", en: "Paste your link" },
      text: "Get the questions from this database and here is the API: https://opentdb.com/api.php?amount=10\nUse it.",
      note: {
        ar: "ضع رابطك أنت الذي نسخته في الخطوة السابقة.",
        en: "Use your own link from the step above.",
      },
    },
    {
      kind: "steps",
      title: { ar: "ما الذي يحدث", en: "What happens" },
      items: [
        { title: { ar: "طلبك مع الرابط", en: "Your prompt with the link" } },
        { title: { ar: "ما الذي تغيّر", en: "What changed" }, text: { ar: "اضغط لتراه.", en: "Click to see it." } },
        { title: { ar: "أسئلة مباشرة من Open Trivia DB", en: "Live questions from Open Trivia DB" } },
        { title: { ar: "زر جديد: **Get new questions**", en: "A new **Get new questions** button" } },
      ],
    },
    {
      kind: "cards",
      title: { ar: "قبل وبعد", en: "Before and after" },
      items: [
        {
          emoji: "✍️",
          title: { ar: "قبل", en: "Before" },
          text: { ar: "الأسئلة التي كُتبت يدويًا داخل التطبيق.", en: "The questions written by hand inside the app." },
        },
        {
          emoji: "🌐",
          title: { ar: "أسئلة مباشرة", en: "Live questions" },
          text: {
            ar: "أسئلة جديدة من Open Trivia DB، مع زر **Get new questions**.",
            en: "Fresh questions from Open Trivia DB, with a **Get new questions** button.",
          },
        },
        {
          emoji: "⏳",
          title: { ar: "تحميل…", en: "Loading…" },
          text: {
            ar: "الزر يعرض **Loading…** بينما الأسئلة الجديدة في الطريق.",
            en: "The button shows **Loading…** while new questions are on the way.",
          },
        },
      ],
    },
    {
      kind: "quiz",
      question: {
        ar: "طلبت 10 أسئلة. بأي شكل تصل في الرد؟",
        en: "You asked for 10 questions. What shape do they arrive in?",
      },
      options: [
        { ar: "قائمة `[ ]` فيها 10 عناصر `{ }`", en: "A list `[ ]` of 10 objects `{ }`" },
        { ar: "عنصر واحد `{ }` فيه 10 مفاتيح اسمها `question`", en: "One object `{ }` with 10 keys called `question`" },
        { ar: "صفحة ويب", en: "A web page" },
        { ar: "صورة", en: "A picture" },
      ],
      answer: 0,
      explain: {
        ar: "`{ }` = شيء واحد، و `[ ]` = قائمة. الرد يضع الأسئلة في `results`، وهي قائمة كل عنصر فيها سؤال واحد.",
        en: "`{ }` = one thing, `[ ]` = a list. The response puts the questions in `results`: a list where each object is one question.",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "يظهر سؤالك هكذا: `&quot;The Red Devils&quot;`. ما المشكلة؟",
        en: "Your question shows `&quot;The Red Devils&quot;`. What’s going on?",
      },
      options: [
        { ar: "الـ API معطّل", en: "The API is broken" },
        { ar: "السؤال نفسه خاطئ", en: "The question itself is wrong" },
        {
          ar: "`&quot;` رمز يعني علامة تنصيص، ويجب أن يتحوّل إلى `\"`",
          en: "`&quot;` is a code for a quote mark; it should become `\"`",
        },
      ],
      answer: 2,
      explain: {
        ar: "الرد يرسل علامات التنصيص بهذا الرمز. اطلب من Claude أن يحوّله إلى `\"` ليظهر السؤال بشكل سليم.",
        en: "The response sends quote marks as this code. Ask Claude to turn it into `\"` so the question displays cleanly.",
      },
    },
  ],
};

/* ───────────────────────── 7 · When it goes wrong (p58) ───────────────────────── */

const errorsStates: Lesson = {
  slug: "errors-states",
  emoji: "🚦",
  title: { ar: "عندما يحدث خطأ", en: "When it goes wrong" },
  summary: {
    ar: "Open Trivia DB يسمح بطلب واحد كل 5 ثوانٍ لكل اتصال. اقرأ الرقم الأول من رمز الحالة، وأعطِ تطبيقك ثلاث حالات إضافية: تحميل، وخطأ، وفارغ.",
    en: "Open Trivia DB allows one request every 5 seconds per connection. Read the first digit of the status code, and give your app three more faces: Loading, Error, Empty.",
  },
  pages: [58, 58],
  keywords: [
    "error", "خطأ", "rate limit", "حد الطلبات", "too many requests", "2xx", "4xx", "5xx", "loading", "تحميل",
    "empty", "فاضي", "Try again", "حاول مرة أخرى", "ليش يطلع خطأ", "ما تطلع الأسئلة", "الفصل كله", "5 seconds",
  ],
  blocks: [
    {
      kind: "lead",
      text: {
        ar: "الـ API لا يُجيب دائمًا. **التطبيق الجيد يتوقّع المشاكل**، ويعرض للمستخدم شيئًا لطيفًا بدل أن يتعطّل.",
        en: "An API doesn’t always answer. **A good app expects problems** and shows the user something friendly instead of breaking.",
      },
    },
    {
      kind: "callout",
      tone: "warn",
      emoji: "📶",
      text: {
        ar: "**Open Trivia DB يسمح بطلب واحد كل 5 ثوانٍ، لكل اتصال إنترنت.** والفصل كله يُعدّ اتصالًا واحدًا.",
        en: "**Open Trivia DB allows one request every 5 seconds, per internet connection.** A whole classroom is one connection.",
      },
    },
    {
      kind: "cards",
      title: { ar: "الرقم الأول: ممّن المشكلة؟", en: "First number: whose problem is it?" },
      items: [
        { emoji: "✅", title: { ar: "2xx", en: "2xx" }, text: { ar: "نجح.", en: "It worked." } },
        {
          emoji: "🙋",
          title: { ar: "4xx", en: "4xx" },
          text: { ar: "التطبيق طلب بشكل خاطئ، أو بسرعة كبيرة.", en: "The app asked wrong, or too fast." },
        },
        {
          emoji: "🔥",
          title: { ar: "5xx", en: "5xx" },
          text: { ar: "الخادم تعطّل، والخطأ ليس منك.", en: "The server broke. Not you." },
        },
      ],
    },
    {
      kind: "cards",
      title: { ar: "ثلاث حالات إضافية لتطبيقك", en: "Three more faces for your app" },
      items: [
        {
          emoji: "⏳",
          title: { ar: "التحميل (Loading)", en: "Loading" },
          text: {
            ar: "شيء يظهر على الشاشة بينما الأسئلة في الطريق.",
            en: "Something on screen while the questions are on the way.",
          },
        },
        {
          emoji: "⚠️",
          title: { ar: "الخطأ (Error)", en: "Error" },
          text: {
            ar: "رسالة لطيفة وزر **Try again** (حاول مرة أخرى). طلبات كثيرة جدًا؟ ينتظر ثم يعيد المحاولة وحده.",
            en: "A friendly message and **Try again**. Too many requests? Wait, then retry by itself.",
          },
        },
        {
          emoji: "📭",
          title: { ar: "فارغ (Empty)", en: "Empty" },
          text: {
            ar: "«No questions found» (لا توجد أسئلة)، مع خيار بديل.",
            en: "“No questions found”, and another choice.",
          },
        },
      ],
    },
    { kind: "viz", id: "ui-states" },
    {
      kind: "callout",
      tone: "tip",
      emoji: "🧪",
      text: {
        ar: "**اطلب من Claude الحالات الثلاث بكلام بسيط.** جرّب كل واحدة على هاتفك، ثم نفّذ commit و push.",
        en: "**Ask Claude for all three, in friendly words.** Test each one on your phone, then commit and push.",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "كل الطلاب في الفصل ضغطوا «Get new questions» في الوقت نفسه، وظهر خطأ عند بعضهم. لماذا؟",
        en: "Everyone in class taps “Get new questions” at the same time, and some get an error. Why?",
      },
      options: [
        { ar: "كودهم خاطئ", en: "Their code is wrong" },
        { ar: "يحتاجون مفتاح API", en: "They need an API key" },
        {
          ar: "الفصل كله اتصال واحد، و Open Trivia DB يسمح بطلب واحد كل 5 ثوانٍ لكل اتصال",
          en: "The whole classroom is one connection, and Open Trivia DB allows one request every 5 seconds per connection",
        },
        { ar: "الخادم توقف إلى الأبد", en: "The server is down forever" },
      ],
      answer: 2,
      explain: {
        ar: "هذا حد الطلبات (rate limit)، وهو خطأ من نوع 4xx: طلبات كثيرة بسرعة. لهذا تحتاج حالة خطأ لطيفة تنتظر ثم تعيد المحاولة وحدها.",
        en: "That’s the rate limit, a 4xx kind of error: too many requests too fast. That’s why you need a friendly Error face that waits, then retries by itself.",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "رمز الحالة يبدأ بالرقم 5. ممّن المشكلة؟",
        en: "The status code starts with 5. Whose problem is it?",
      },
      options: [
        { ar: "منك: طلبت بشكل خاطئ", en: "Yours: you asked wrong" },
        { ar: "من الخادم: تعطّل، والخطأ ليس منك", en: "The server’s: it broke, not you" },
        { ar: "لا مشكلة: الطلب نجح", en: "Nobody’s: it worked" },
      ],
      answer: 1,
      explain: {
        ar: "2xx = نجح، 4xx = التطبيق طلب خطأ أو بسرعة، 5xx = الخادم تعطّل.",
        en: "2xx = it worked, 4xx = the app asked wrong or too fast, 5xx = the server broke.",
      },
    },
  ],
};

/* ───────────────────────── 8 · AI in your app (p59–64) ───────────────────────── */

const aiInApp: Lesson = {
  slug: "ai-in-app",
  emoji: "🧠",
  title: { ar: "الذكاء الاصطناعي في تطبيقك", en: "AI in your app" },
  summary: {
    ar: "الـ API الخاص بالذكاء الاصطناعي يحتاج مفتاحًا. احصل على مفتاح مجاني من OpenRouter، واحفظه في `.env`، واجعل نموذجًا لغويًا (LLM) يكتب 10 أسئلة عن أي موضوع.",
    en: "An AI API needs a key. Get a free OpenRouter key, keep it in `.env`, and let an LLM write 10 questions on any topic the user picks.",
  },
  pages: [59, 64],
  keywords: [
    "AI", "الذكاء الاصطناعي", "LLM", "OpenRouter", "API key", "مفتاح", "sk-or-v1", ".env", ".gitignore", ":free",
    "نموذج مجاني", "401", "402", "429", "subscription", "اشتراك", "طلبات", "Talabat", "وين أحط المفتاح",
    "ضاع المفتاح",
  ],
  blocks: [
    {
      kind: "lead",
      text: {
        ar: "**أصبح لتطبيقك عقل.** بدل أن يجلب فقط أسئلة كتبها شخص آخر، يطلب تطبيقك من نموذج ذكاء اصطناعي أن يكتب أسئلة جديدة عن أي موضوع. ولهذا يحتاج إلى **مفتاح**.",
        en: "**Your app gets a brain.** Instead of only fetching questions someone wrote, your app asks an AI model to write new ones on any topic. For that, it needs a **key**.",
      },
    },
    {
      kind: "callout",
      tone: "info",
      emoji: "🔒",
      text: {
        ar: "`401` · **«مَن أنت؟»** الـ API الخاص بالذكاء الاصطناعي يحتاج مفتاحًا. المفتاح يخبر الخادم **مَن يطلب، ومَن يدفع**.",
        en: "`401` · **“Who are you?”** An AI API needs a key. It tells the server **who is asking, and who pays**.",
      },
    },
    {
      kind: "compare",
      title: { ar: "اشتراكك ليس هو الـ API", en: "Your subscription is not the API" },
      left: {
        label: { ar: "الاشتراك", en: "Subscription" },
        emoji: "💬",
        tone: "neutral",
        points: [
          { ar: "أنت، في تطبيق المحادثة.", en: "You, in the chat app." },
          { ar: "Claude Pro أو Max · ChatGPT Plus.", en: "Claude Pro or Max · ChatGPT Plus." },
          { ar: "سعر ثابت كل شهر.", en: "A fixed price every month." },
        ],
      },
      right: {
        label: { ar: "الـ API", en: "API" },
        emoji: "🔌",
        tone: "neutral",
        points: [
          { ar: "تطبيقك، لمستخدميه.", en: "Your app, for its users." },
          { ar: "تدفع حسب الاستخدام.", en: "Paid per use." },
          { ar: "له حسابه ومفتاحه الخاص.", en: "With its own account and key." },
        ],
      },
    },
    {
      kind: "analogy",
      emoji: "🛵",
      title: { ar: "OpenRouter مثل «طلبات» للنماذج", en: "OpenRouter is Talabat for AI models" },
      text: {
        ar: "في «طلبات» لا تحتاج حسابًا عند كل مطعم: تطبيق واحد يوصلك بكل المطاعم. وكذلك **OpenRouter**: تطبيقك له **حساب واحد ومفتاح واحد**، ويستطيع أن يطلب من OpenAI و Anthropic و Google ومئات النماذج الأخرى.",
        en: "With Talabat you don’t need an account at every restaurant: one app reaches them all. **OpenRouter** is the same: your app has **one account and one key**, and it can order from OpenAI, Anthropic, Google and hundreds more.",
      },
    },
    {
      kind: "flow",
      title: { ar: "باب واحد", en: "One door" },
      nodes: [
        { emoji: "📱", title: { ar: "تطبيقك", en: "Your app" }, sub: { ar: "طلب واحد", en: "one request" } },
        { emoji: "🚪", title: { ar: "OpenRouter", en: "OpenRouter" }, sub: { ar: "حساب واحد · مفتاح واحد", en: "one account · one key" } },
        {
          emoji: "🤖",
          title: { ar: "OpenAI · Anthropic · Google", en: "OpenAI · Anthropic · Google" },
          sub: { ar: "ومئات غيرها", en: "and hundreds more" },
        },
      ],
    },
    {
      kind: "compare",
      title: { ar: "الفائدة والتكلفة", en: "What you get, what it costs" },
      left: {
        label: { ar: "ما الفائدة", en: "What you get" },
        emoji: "✅",
        tone: "good",
        points: [
          { ar: "مفتاح واحد لمئات النماذج.", en: "One key for hundreds of models." },
          { ar: "تغيّر كلمة واحدة لتغيّر النموذج.", en: "Change one word to change the model." },
          { ar: "نماذج مجانية ينتهي اسمها بـ `:free`.", en: "Free models ending in `:free`." },
          { ar: "بديل جاهز عندما يتوقف أحد المزوّدين.", en: "A backup when a provider is down." },
        ],
      },
      right: {
        label: { ar: "ما التكلفة", en: "What it costs" },
        emoji: "💸",
        tone: "bad",
        points: [
          { ar: "رسوم صغيرة على الاستخدام المدفوع (5.5%).", en: "A small fee on paid use (5.5%)." },
          { ar: "حدود مجانية منخفضة: 20 طلبًا في الدقيقة، و 50 في اليوم.", en: "Low free limits: 20 a minute, 50 a day." },
          {
            ar: "بعض أحدث الميزات لا تأتي إلا عندما تتعامل مع المزوّد مباشرة.",
            en: "Some newest features only come when you go direct.",
          },
        ],
      },
    },
    { kind: "heading", text: { ar: "احصل على مفتاحك", en: "Get your key" } },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "Sign Up في `openrouter.ai`", en: "Sign Up at `openrouter.ai`" },
          text: { ar: "مجاني، ولا يحتاج بطاقة.", en: "Free, no card." },
        },
        { title: { ar: "Get API Key", en: "Get API Key" } },
        { title: { ar: "سجّل بـ GitHub أو Google", en: "Sign in with GitHub or Google" } },
        { title: { ar: "أو ببريدك الإلكتروني ← Continue", en: "Or with your email → Continue" } },
        { title: { ar: "API keys", en: "API keys" }, text: { ar: "صفحة مفاتيح الـ API.", en: "The API keys page." } },
        { title: { ar: "New key", en: "New key" }, text: { ar: "مفتاح جديد.", en: "A new key." } },
      ],
    },
    { kind: "heading", text: { ar: "أنشئ مفتاحك", en: "Create your key" } },
    {
      kind: "steps",
      items: [
        { title: { ar: "Name · اسم المفتاح", en: "Name" }, text: { ar: "مثلًا Trivia App.", en: "e.g. Trivia App." } },
        { title: { ar: "Expiration · مدة الصلاحية", en: "Expiration" } },
        {
          title: { ar: "Credit limit · حد الصرف", en: "Credit limit" },
          text: { ar: "ضع حدًا إن أضفت مالًا في أي وقت.", en: "Set one if you ever add money." },
        },
        {
          title: { ar: "اقرأ التحذير", en: "Read the warning" },
          text: { ar: "المفتاح المكشوف يمكن أن يصرف رصيدك.", en: "A leaked key can spend your balance." },
        },
        { title: { ar: "Create", en: "Create" }, text: { ar: "أنشئ.", en: "Create it." } },
      ],
    },
    {
      kind: "callout",
      tone: "tip",
      emoji: "🆓",
      text: {
        ar: "**اختر نموذجًا مجانيًا** (ينتهي اسمه بـ `:free`)، **ولا تُضف بطاقة.**",
        en: "**Pick a free model** (its name ends in `:free`) **and don’t add a card.**",
      },
    },
    {
      kind: "table",
      title: { ar: "عندما يرفض OpenRouter", en: "When OpenRouter says no" },
      columns: [
        { ar: "الرمز", en: "Code" },
        { ar: "المعنى", en: "Meaning" },
        { ar: "الحل", en: "Fix" },
      ],
      rows: [
        [
          { ar: "`401`", en: "`401`" },
          { ar: "المفتاح خاطئ أو ناقص", en: "The key is wrong or missing" },
          { ar: "افحص المفتاح الذي أعطيته لـ Claude (الموجود في `.env`)", en: "Check the key you gave Claude (the one in `.env`)" },
        ],
        [
          { ar: "`402`", en: "`402`" },
          { ar: "نموذج مدفوع ولا يوجد رصيد", en: "A paid model, and no credit" },
          { ar: "اختر نموذجًا ينتهي بـ `:free`", en: "Choose a `:free` model" },
        ],
        [
          { ar: "`404`", en: "`404`" },
          { ar: "اسم النموذج خاطئ", en: "Wrong model name" },
          { ar: "انسخ الاسم مرة أخرى", en: "Copy the name again" },
        ],
        [
          { ar: "`429`", en: "`429`" },
          { ar: "طلبات كثيرة جدًا", en: "Too many requests" },
          { ar: "انتظر دقيقة، أو بدّل النموذج", en: "Wait a minute, or swap model" },
        ],
      ],
    },
    { kind: "heading", text: { ar: "احفظ مفتاحك الآن", en: "Save your key now" } },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "مفتاحك الجديد", en: "Your new key" },
          text: { ar: "يبدأ بـ `sk-or-v1-`", en: "It starts with `sk-or-v1-`" },
        },
        { title: { ar: "انسخه (Copy)", en: "Copy" } },
        { title: { ar: "لن تتمكّن من رؤيته مرة أخرى", en: "You will not be able to see it again" } },
      ],
    },
    {
      kind: "callout",
      tone: "warn",
      emoji: "📝",
      text: {
        ar: "**احفظه في ملاحظاتك الآن.** OpenRouter يعرضه مرة واحدة فقط. إن ضاع؟ احذفه وأنشئ مفتاحًا جديدًا.",
        en: "**Save it in your notes right now.** OpenRouter shows it only once. Lost it? Delete it and make a new one.",
      },
    },
    {
      kind: "callout",
      tone: "danger",
      emoji: "🤫",
      text: {
        ar: "**أبقِه سرًا.** لا تلصقه أبدًا في أي محادثة ذكاء اصطناعي (Claude، ChatGPT…)، ولا في واتساب، ولا في صورة شاشة. مكانه الوحيد: ملف `.env`.",
        en: "**Keep it secret.** Never paste it into any AI chat (Claude, ChatGPT…), WhatsApp or a screenshot. It goes in one place only: your `.env` file.",
      },
    },
    { kind: "heading", text: { ar: "أضف الذكاء الاصطناعي", en: "Add the AI" } },
    {
      kind: "prompt",
      title: { ar: "أضف الذكاء الاصطناعي", en: "Add the AI" },
      text: "I want to use OpenRouter API so the user can pick the category that he wants and the LLM generates the questions based on the user entry. Create the game and the .env so I can paste the API key in it.",
    },
    {
      kind: "steps",
      title: { ar: "ما الذي يحدث", en: "What happens" },
      items: [
        { title: { ar: "Claude ينشئ ملف `.env` · افتحه", en: "Claude creates the `.env` file · open it" } },
        {
          title: { ar: "الصق مفتاحك بعد علامة `=`، ثم أعد التشغيل", en: "Paste your key after the `=` sign, then restart" },
          code: "npx expo start",
        },
        {
          title: { ar: "`.gitignore` يمنع رفع `.env` إلى GitHub", en: "`.gitignore` keeps `.env` off GitHub" },
        },
        {
          title: { ar: "اقرأ تحذيرات Claude قبل أن تشارك التطبيق", en: "Read Claude’s warnings before you share the app" },
        },
        { title: { ar: "أخبر Claude: استخدم نموذجًا مجانيًا", en: "Tell Claude: use a free model" } },
      ],
    },
    {
      kind: "callout",
      tone: "danger",
      emoji: "🤫",
      text: {
        ar: "الصق المفتاح في ملف `.env` **بنفسك**. لا تلصقه أبدًا في المحادثة مع Claude.",
        en: "Paste your key in the `.env` file **yourself**. Never paste it into the chat with Claude.",
      },
    },
    { kind: "heading", text: { ar: "الذكاء الاصطناعي يكتب أسئلتك", en: "AI writes your questions" } },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "اختر موضوعًا", en: "Pick a category" },
          text: { ar: "اكتب أي موضوع، أو اضغط خيارًا جاهزًا مثل **Space**.", en: "Type any topic, or tap a chip like **Space**." },
        },
        { title: { ar: "انتظر **Writing questions…**", en: "Wait for **Writing questions…**" } },
        { title: { ar: "أجب عن الأسئلة العشرة التي كتبها الذكاء الاصطناعي", en: "Play the 10 questions the AI wrote" } },
        {
          title: { ar: "يعمل؟ احفظ وارفع", en: "Works? Commit and push" },
          prompt: "Save my changes with a clear commit message, then push them to GitHub.",
        },
      ],
    },
    {
      kind: "callout",
      tone: "warn",
      emoji: "⚠️",
      text: {
        ar: "**قد يخطئ الذكاء الاصطناعي بثقة.** تحقّق من الإجابة إن بدت غريبة.",
        en: "**AI can be confidently wrong.** Check an answer if it looks strange.",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "أنت مشترك في Claude Pro. هل يستطيع تطبيقك استخدام هذا الاشتراك ليكلّم الذكاء الاصطناعي؟",
        en: "You pay for Claude Pro. Can your app use that subscription to call the AI?",
      },
      options: [
        { ar: "نعم، الاشتراك يغطّي كل شيء", en: "Yes, the subscription covers everything" },
        {
          ar: "لا. الاشتراك لك أنت في تطبيق المحادثة؛ تطبيقك يحتاج API بحساب ومفتاح خاصين، ويُدفع حسب الاستخدام",
          en: "No. The subscription is for you in the chat app; your app needs an API with its own account and key, paid per use",
        },
        { ar: "نعم، إذا وضعت كلمة سرّي في `.env`", en: "Yes, if I put my password in `.env`" },
      ],
      answer: 1,
      explain: {
        ar: "الاشتراك = أنت في المحادثة بسعر ثابت. الـ API = تطبيقك لمستخدميه، بمفتاح خاص وتدفع حسب الاستخدام. لهذا تنشئ مفتاحًا في OpenRouter.",
        en: "Subscription = you in the chat, at a fixed price. API = your app for its users, with its own key, paid per use. That’s why you create an OpenRouter key.",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "OpenRouter ردّ بـ `402`. ما الحل؟",
        en: "OpenRouter answers `402`. What’s the fix?",
      },
      options: [
        { ar: "ألصق المفتاح في المحادثة", en: "Paste the key into the chat" },
        { ar: "أنسخ اسم النموذج مرة أخرى", en: "Copy the model name again" },
        { ar: "أنتظر دقيقة", en: "Wait a minute" },
        { ar: "أختار نموذجًا ينتهي بـ `:free`", en: "Choose a `:free` model" },
      ],
      answer: 3,
      explain: {
        ar: "`402` = نموذج مدفوع ولا يوجد رصيد. الحل: نموذج مجاني. (`404` = اسم النموذج خاطئ، و `429` = طلبات كثيرة.)",
        en: "`402` = a paid model and no credit. Fix: a free model. (`404` = wrong model name, `429` = too many requests.)",
      },
    },
  ],
};

/* ───────────────────────── 9 · Fetch vs generate · keep your key safe (p65–66) ───────────────────────── */

const fetchVsGenerate: Lesson = {
  slug: "fetch-vs-generate",
  emoji: "⚖️",
  title: { ar: "جلب أو توليد · احمِ مفتاحك", en: "Fetch vs generate · keep your key safe" },
  summary: {
    ar: "الجلب يأتيك بأسئلة كتبها شخص ما، والتوليد يجعل الذكاء الاصطناعي يكتب أسئلة جديدة. تعامل مع الردود غير النظيفة، واحمِ مفتاحك، واكتشف ما يفعله الذكاء الاصطناعي أبعد من النص.",
    en: "Fetching gets questions someone wrote; generating has AI write new ones. Handle replies that aren’t clean JSON, protect your key, and see what AI can do beyond text.",
  },
  pages: [65, 66],
  keywords: [
    "fetch", "generate", "جلب", "توليد", "clean JSON", "JSON only", "improvise", "يرتجل", "DevTools", "Network",
    "key safe", "احمي المفتاح", "ElevenLabs", "Whisper", "Groq", "Higgsfield", "video", "فيديو", "المفتاح مكشوف",
  ],
  blocks: [
    {
      kind: "lead",
      text: {
        ar: "هناك طريقتان للحصول على الأسئلة: أن **تجلبها** من قاعدة بيانات، أو أن **يولّدها** الذكاء الاصطناعي. لكل طريقة ثمن. وعندما يدخل الذكاء الاصطناعي تطبيقك، يصبح **مفتاحك** بحاجة إلى حماية.",
        en: "Two ways to get questions: **fetch** them from a database, or **generate** them with AI. Each has a price. And once AI is in your app, your **key** needs protecting.",
      },
    },
    { kind: "heading", text: { ar: "النموذج يرتجل", en: "A model improvises" } },
    {
      kind: "compare",
      title: { ar: "انتبه", en: "Watch out" },
      left: {
        label: { ar: "طلبت", en: "You asked" },
        emoji: "🙋",
        tone: "neutral",
        points: [
          {
            ar: "“5 questions about Kuwaiti football. Reply with JSON only.” (5 أسئلة عن الكرة الكويتية، والرد بـ JSON فقط)",
            en: "“5 questions about Kuwaiti football. Reply with JSON only.”",
          },
        ],
      },
      right: {
        label: { ar: "ردّ", en: "It replied" },
        emoji: "🤖",
        tone: "bad",
        points: [
          {
            ar: "“Sure! Here are 5 fun questions ⚽ [ { … } Hope you enjoy!”",
            en: "“Sure! Here are 5 fun questions ⚽ [ { … } Hope you enjoy!”",
          },
        ],
      },
    },
    {
      kind: "callout",
      tone: "warn",
      emoji: "💥",
      text: {
        ar: "**هذا ليس JSON نظيفًا، فيتعطّل تطبيقك.**",
        en: "**Not clean JSON. Your app breaks.**",
      },
    },
    {
      kind: "prompt",
      title: { ar: "تعامل مع الرد غير النظيف", en: "Handle messy replies" },
      text: "Sometimes the AI’s reply isn’t clean JSON. Make my app handle that: try to read it, and if it can’t, show a friendly error and a Try again button.",
    },
    {
      kind: "table",
      title: { ar: "جلب أو توليد", en: "Fetch vs generate" },
      columns: [
        { ar: "", en: "" },
        { ar: "جلب (Open Trivia DB)", en: "Fetch (Open Trivia DB)" },
        { ar: "توليد (AI)", en: "Generate (AI)" },
      ],
      rows: [
        [
          { ar: "المصدر", en: "Source" },
          { ar: "سؤال كتبه شخص ما", en: "A question someone wrote" },
          { ar: "يكتب سؤالًا جديدًا", en: "Writes a new one" },
        ],
        [
          { ar: "في كل مرة", en: "Every time" },
          { ar: "الإجابة نفسها", en: "Same answer" },
          { ar: "مختلف", en: "Different" },
        ],
        [
          { ar: "المواضيع", en: "Topics" },
          { ar: "تصنيفاته الـ 24 فقط", en: "Only its 24 categories" },
          { ar: "أي موضوع", en: "Any topic" },
        ],
        [
          { ar: "الدقة", en: "Accuracy" },
          { ar: "نادرًا ما يخطئ", en: "Rarely wrong" },
          { ar: "قد يخطئ بثقة", en: "Can be confidently wrong" },
        ],
      ],
    },
    { kind: "heading", text: { ar: "احمِ مفتاحك", en: "Keep your key safe" } },
    {
      kind: "callout",
      tone: "danger",
      emoji: "🔓",
      text: {
        ar: "**المفتاح داخل تطبيقك مفتاح يستطيع أي أحد رؤيته.** افتح تطبيقًا منشورًا في المتصفح ← DevTools (أدوات المطوّر) ← Network، وستجد المفتاح أمامك.",
        en: "**A key inside your app is a key anyone can see.** Open a published app in the browser → DevTools → Network, and the key is right there.",
      },
    },
    {
      kind: "steps",
      title: { ar: "أربع قواعد للمفاتيح", en: "Four rules for keys" },
      items: [
        {
          title: { ar: "ضع المفتاح في ملف إعدادات لا يُرفع إلى GitHub", en: "The key lives in a settings file that isn’t pushed to GitHub" },
          text: { ar: "مثل `.env`.", en: "Like `.env`." },
        },
        { title: { ar: "لا تضع مفتاحًا مدفوعًا في موقع منشور", en: "Never put a paid key in a published website" } },
        { title: { ar: "قبل أن تدفع، ضع حدًا للصرف على المفتاح", en: "Before you pay, set a spending limit on the key" } },
        { title: { ar: "انكشف المفتاح؟ احذفه وأنشئ مفتاحًا جديدًا", en: "A key leaked? Delete it and make a new one" } },
      ],
    },
    {
      kind: "callout",
      tone: "info",
      emoji: "🛡️",
      text: {
        ar: "**الحل الحقيقي خادم يحفظ المفتاح.** ستتعلمه لاحقًا في البرنامج.",
        en: "**The real fix is a server that holds the key.** That comes later in the course.",
      },
    },
    { kind: "heading", text: { ar: "الذكاء الاصطناعي أكثر من نص", en: "AI can do more than text" } },
    {
      kind: "table",
      columns: [
        { ar: "من ← إلى", en: "From → to" },
        { ar: "الخدمة", en: "Service" },
        { ar: "التكلفة", en: "Cost" },
      ],
      rows: [
        [
          { ar: "نص ← نص", en: "text → text" },
          { ar: "OpenRouter", en: "OpenRouter" },
          { ar: "نماذج مجانية", en: "Free models" },
        ],
        [
          { ar: "نص ← صوت، موسيقى", en: "text → voice, music" },
          { ar: "ElevenLabs", en: "ElevenLabs" },
          { ar: "قرابة 10 دقائق مجانية شهريًا", en: "~10 free minutes a month" },
        ],
        [
          { ar: "صوت ← نص", en: "voice → text" },
          { ar: "Whisper على Groq", en: "Whisper on Groq" },
          { ar: "خطة مجانية", en: "A free plan" },
        ],
        [
          { ar: "نص أو صورة ← فيديو", en: "text or picture → video" },
          { ar: "Higgsfield", en: "Higgsfield" },
          { ar: "تدفع لكل ثانية", en: "Pay per second" },
        ],
      ],
    },
    {
      kind: "analogy",
      emoji: "🎫",
      title: { ar: "الوسائط بطيئة: جهاز الانتظار في المقهى", en: "Media is slow: the café buzzer" },
      text: {
        ar: "توليد الصوت أو الفيديو يأخذ وقتًا. يأخذ التطبيق **تذكرة**، ثم يعود ليسأل حتى يجهز الطلب، مثل جهاز الانتظار الذي يهتز في المقهى. والتكلفة تتراكم: **10 ثوانٍ من الفيديو لـ 1,000 مستخدم ≈ 700$.**",
        en: "Making voice or video takes time. The app gets a **ticket**, then checks back until it’s ready, like the buzzer at a café. And it adds up: **10 seconds of video for 1,000 users ≈ $700.**",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "تريد أسئلة عن أي موضوع يكتبه المستخدم. أيهما تختار؟",
        en: "You want questions on any topic the user types. Which do you pick?",
      },
      options: [
        { ar: "التوليد بالذكاء الاصطناعي", en: "Generate with AI" },
        { ar: "الجلب من Open Trivia DB", en: "Fetch from Open Trivia DB" },
        { ar: "لا هذا ولا ذاك", en: "Neither" },
      ],
      answer: 0,
      explain: {
        ar: "Open Trivia DB فيه 24 تصنيفًا فقط. التوليد يكتب عن أي موضوع، لكنه قد يخطئ بثقة، فتحقّق من الإجابات الغريبة.",
        en: "Open Trivia DB only has its 24 categories. Generating covers any topic, but it can be confidently wrong, so check strange answers.",
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "وضعت مفتاحك داخل تطبيق منشور. أين يستطيع شخص غريب رؤيته؟",
        en: "You put your key inside a published app. Where can a stranger see it?",
      },
      options: [
        { ar: "لا مكان، إنه مخفي", en: "Nowhere, it’s hidden" },
        { ar: "فقط في GitHub", en: "Only on GitHub" },
        { ar: "في المتصفح: DevTools ← Network", en: "In the browser: DevTools → Network" },
      ],
      answer: 2,
      explain: {
        ar: "أي مفتاح داخل التطبيق يظهر في DevTools ← Network. لا تضع مفتاحًا مدفوعًا في موقع منشور؛ والحل الحقيقي خادم يحفظ المفتاح، وستتعلمه لاحقًا.",
        en: "Any key inside the app shows up in DevTools → Network. Never put a paid key in a published site; the real fix is a server that holds the key, which comes later.",
      },
    },
  ],
};

/* ───────────────────────── Week ───────────────────────── */

export const week2: Week = {
  n: 2,
  slug: "api-connector",
  emoji: "🔌",
  title: { ar: "موصّل الـ API", en: "The API Connector" },
  tagline: { ar: "اجعل تطبيقك يتواصل مع العالم.", en: "Make your app talk to the world." },
  goal: {
    ar: "بنهاية هذا الأسبوع، لن يكون تطبيقك مجرد عرض ثابت؛ بل سيتصل بالعالم، ويجلب بيانات مباشرة، ويفكّر، باستخدام واجهات API وذكاء اصطناعي ربطتها بنفسك.",
    en: "By the end of this week, your app will no longer be a static display. It will connect to the outside world, fetch live data, and think, powered by real APIs and AI you integrated yourself.",
  },
  skills: [
    { ar: "واجهات API وربط الأنظمة", en: "APIs & system connectivity" },
    { ar: "طرق HTTP والطلبات", en: "HTTP methods & requests" },
    { ar: "هياكل بيانات JSON", en: "JSON data structures" },
    { ar: "ربط البيانات المباشرة", en: "Live data integration" },
    { ar: "ربط API للذكاء الاصطناعي", en: "AI API integration" },
    { ar: "هندسة تعليمات النظام (System prompt)", en: "System prompt engineering" },
    { ar: "التعامل مع الأخطاء وحالات البيانات", en: "Error handling & data states" },
  ],
  pages: [35, 69],
  lessons: [overview, gitGithub, sshPush, phoneApp, apis, json, errorsStates, aiInApp, fetchVsGenerate],
};

/* ───────────────────────── Glossary (p67–69) ───────────────────────── */

const SAVE: Term["group"] = { ar: "الحفظ", en: "Save it" };
const PHONE: Term["group"] = { ar: "تطبيقات الهاتف", en: "Phone apps" };
const APIS: Term["group"] = { ar: "واجهات الربط", en: "APIs" };
const AI: Term["group"] = { ar: "الذكاء الاصطناعي في تطبيقك", en: "AI in your app" };

export const week2Terms: Term[] = [
  // Save it
  {
    term: "Git",
    ar: "Git",
    def: { ar: "يأخذ نقاط حفظ لمشروعك.", en: "Takes save points of your project." },
    week: 2,
    group: SAVE,
    lesson: "git-github",
  },
  {
    term: "GitHub",
    ar: "GitHub",
    def: { ar: "يخزّن نقاط الحفظ على الإنترنت.", en: "Keeps your save points online." },
    week: 2,
    group: SAVE,
    lesson: "git-github",
  },
  {
    term: "Repo (repository)",
    ar: "المستودع",
    def: { ar: "مشروعك مع جميع نقاط الحفظ.", en: "Your project plus all its save points." },
    week: 2,
    group: SAVE,
    lesson: "git-github",
  },
  {
    term: "Commit",
    ar: "نقطة حفظ",
    def: { ar: "نقطة حفظ واحدة مع ملاحظة قصيرة.", en: "One save point, with a short note." },
    week: 2,
    group: SAVE,
    lesson: "git-github",
  },
  {
    term: "Push",
    ar: "رفع",
    def: { ar: "ترسل نقاط الحفظ إلى GitHub.", en: "Send your save points up to GitHub." },
    week: 2,
    group: SAVE,
    lesson: "git-github",
  },
  {
    term: "SSH key",
    ar: "مفتاح SSH",
    def: { ar: "يُثبت لـ GitHub أن هذا الجهاز لك.", en: "How GitHub knows this laptop is yours." },
    week: 2,
    group: SAVE,
    lesson: "ssh-push",
  },
  {
    term: "Deployment",
    ar: "نسخة منشورة",
    def: { ar: "نسخة واحدة من تطبيقك منشورة على الإنترنت.", en: "One published version of your app." },
    week: 2,
    group: SAVE,
    lesson: "ssh-push",
  },
  {
    term: "Build log",
    ar: "سجل البناء",
    def: { ar: "تقرير Vercel عن سير عملية النشر.", en: "Vercel’s report of how a deployment went." },
    week: 2,
    group: SAVE,
    lesson: "ssh-push",
  },
  {
    term: "Clone",
    ar: "استنساخ",
    def: { ar: "تنزيل المستودع إلى جهازك.", en: "Download a repo to your laptop." },
    week: 2,
    group: SAVE,
    lesson: "git-github",
  },
  {
    term: "Fork",
    ar: "تفرّع",
    def: { ar: "نسخة من مستودع شخص آخر في حسابك على GitHub.", en: "Copy someone’s repo into your GitHub." },
    week: 2,
    group: SAVE,
    lesson: "git-github",
  },
  // Phone apps
  {
    term: "React Native",
    ar: "React Native",
    def: { ar: "يبني تطبيقات الهاتف من مكوّنات.", en: "Builds phone apps from components." },
    week: 2,
    group: PHONE,
    lesson: "phone-app",
  },
  {
    term: "Expo",
    ar: "Expo",
    def: { ar: "يشغّل تطبيق الهاتف وأنت تبني.", en: "Runs your phone app while you build." },
    week: 2,
    group: PHONE,
    lesson: "phone-app",
  },
  {
    term: "Expo Go",
    ar: "Expo Go",
    def: { ar: "تطبيق على الهاتف يعرض تطبيقك.", en: "The phone app that shows your app." },
    week: 2,
    group: PHONE,
    lesson: "phone-app",
  },
  // APIs
  {
    term: "API",
    ar: "واجهة الربط",
    def: { ar: "النادل بين تطبيقك والخادم.", en: "A waiter between your app and a server." },
    week: 2,
    group: APIS,
    lesson: "apis",
  },
  {
    term: "Request",
    ar: "الطلب",
    def: { ar: "تطبيقك يطلب شيئًا.", en: "Your app asks for something." },
    week: 2,
    group: APIS,
    lesson: "apis",
  },
  {
    term: "Response",
    ar: "الرد",
    def: { ar: "الخادم يُجيب.", en: "The server answers." },
    week: 2,
    group: APIS,
    lesson: "apis",
  },
  {
    term: "JSON",
    ar: "JSON",
    def: {
      ar: "JavaScript Object Notation: الشكل المرتّب الذي تأتي به البيانات.",
      en: "JavaScript Object Notation: the shape data comes in.",
    },
    week: 2,
    group: APIS,
    lesson: "json",
  },
  {
    term: "Key : value",
    ar: "مفتاح : قيمة",
    def: { ar: "معلومة واحدة باسمها، مثل `\"age\": 26`.", en: "One labelled piece of data, e.g. `\"age\": 26`." },
    week: 2,
    group: APIS,
    lesson: "json",
  },
  {
    term: "Object { }",
    ar: "عنصر",
    def: { ar: "شيء واحد يتكوّن من أزواج مفتاح : قيمة.", en: "One thing, made of key : value pairs." },
    week: 2,
    group: APIS,
    lesson: "json",
  },
  {
    term: "Array [ ]",
    ar: "قائمة",
    def: { ar: "قائمة من العناصر.", en: "A list of things." },
    week: 2,
    group: APIS,
    lesson: "json",
  },
  {
    term: "Boolean",
    ar: "منطقي",
    def: { ar: "صح أو خطأ: `true` أو `false`.", en: "`true` or `false`." },
    week: 2,
    group: APIS,
    lesson: "json",
  },
  {
    term: "CRUD",
    ar: "CRUD",
    def: { ar: "إضافة، قراءة، تعديل، حذف (Create, Read, Update, Delete).", en: "Create, Read, Update, Delete." },
    week: 2,
    group: APIS,
    lesson: "apis",
  },
  {
    term: "GET · POST · PUT · DELETE",
    ar: "أوامر HTTP",
    def: { ar: "جلب · إضافة · تعديل · حذف.", en: "Retrieve · create · update · delete." },
    week: 2,
    group: APIS,
    lesson: "apis",
  },
  {
    term: "Status code",
    ar: "رمز الحالة",
    def: { ar: "رقم يوضّح نتيجة الطلب.", en: "A number that says how a request went." },
    week: 2,
    group: APIS,
    lesson: "apis",
  },
  {
    term: "200 · OK",
    ar: "200",
    def: { ar: "نجح.", en: "It worked." },
    week: 2,
    group: APIS,
    lesson: "apis",
  },
  {
    term: "201 · Created",
    ar: "201",
    def: { ar: "أُضيف عنصر جديد.", en: "A new thing was made." },
    week: 2,
    group: APIS,
    lesson: "apis",
  },
  {
    term: "401 · Unauthorized",
    ar: "401",
    def: { ar: "المفتاح خاطئ أو ناقص.", en: "The key is wrong or missing." },
    week: 2,
    group: APIS,
    lesson: "ai-in-app",
  },
  {
    term: "402 · Payment required",
    ar: "402",
    def: { ar: "نموذج مدفوع ولا يوجد رصيد.", en: "A paid model with no credit." },
    week: 2,
    group: APIS,
    lesson: "ai-in-app",
  },
  {
    term: "404 · Not found",
    ar: "404",
    def: { ar: "العنوان أو الاسم خاطئ.", en: "The address or name is wrong." },
    week: 2,
    group: APIS,
    lesson: "apis",
  },
  {
    term: "429 · Too many requests",
    ar: "429",
    def: { ar: "طلبت بسرعة كبيرة؛ تمهّل.", en: "Asked too fast; slow down." },
    week: 2,
    group: APIS,
    lesson: "ai-in-app",
  },
  {
    term: "500 · Server error",
    ar: "500",
    def: { ar: "تعطّل الخادم، والخطأ ليس منك.", en: "The server broke, not you." },
    week: 2,
    group: APIS,
    lesson: "apis",
  },
  {
    term: "Rate limit",
    ar: "حد الطلبات",
    def: {
      ar: "عدد الطلبات المسموح لك بإرسالها خلال وقت معيّن.",
      en: "How many requests you may send in a time.",
    },
    week: 2,
    group: APIS,
    lesson: "errors-states",
  },
  // AI in your app
  {
    term: "API key",
    ar: "مفتاح الـ API",
    def: { ar: "يخبر الخادم مَن يطلب ومَن يدفع.", en: "Tells the server who is asking, and who pays." },
    week: 2,
    group: AI,
    lesson: "ai-in-app",
  },
  {
    term: "LLM",
    ar: "نموذج لغوي",
    def: {
      ar: "Large language model: الذكاء الاصطناعي الذي يكتب النصوص.",
      en: "Large language model: the AI that writes text.",
    },
    week: 2,
    group: AI,
    lesson: "ai-in-app",
  },
  {
    term: "OpenRouter",
    ar: "OpenRouter",
    def: { ar: "باب واحد لمئات نماذج الذكاء الاصطناعي.", en: "One door to hundreds of AI models." },
    week: 2,
    group: AI,
    lesson: "ai-in-app",
  },
  {
    term: ":free model",
    ar: "نموذج مجاني",
    def: { ar: "نموذج تستخدمه دون أن تدفع.", en: "A model you can use without paying." },
    week: 2,
    group: AI,
    lesson: "ai-in-app",
  },
  {
    term: "System prompt",
    ar: "التعليمات المخفية",
    def: { ar: "تعليمات مخفية يعطيها تطبيقك للنموذج.", en: "Hidden instructions your app gives the AI." },
    week: 2,
    group: AI,
  },
  {
    term: "Fetch",
    ar: "جلب",
    def: { ar: "تجلب بيانات صنعها شخص آخر مسبقًا.", en: "Get data someone already made." },
    week: 2,
    group: AI,
    lesson: "fetch-vs-generate",
  },
  {
    term: "Generate",
    ar: "توليد",
    def: { ar: "الذكاء الاصطناعي يصنع شيئًا جديدًا.", en: "Have AI make something new." },
    week: 2,
    group: AI,
    lesson: "fetch-vs-generate",
  },
  {
    term: "Token",
    ar: "رمز (توكن)",
    def: { ar: "الوحدة التي يُحسب بها سعر نص الذكاء الاصطناعي.", en: "The unit AI text is priced by." },
    week: 2,
    group: AI,
  },
  {
    term: "DevTools",
    ar: "أدوات المطوّر",
    def: { ar: "أدوات في المتصفح تُظهر ما ترسله الصفحة.", en: "Browser tools that show what a page sends." },
    week: 2,
    group: AI,
    lesson: "fetch-vs-generate",
  },
];

/* ───────────────────────── FAQ ───────────────────────── */

export const week2Faqs: Faq[] = [
  {
    id: "w2-commit-vs-push",
    week: 2,
    q: { ar: "ما الفرق بين commit و push؟", en: "What’s the difference between commit and push?" },
    a: {
      ar: "الـ **commit** نقطة حفظ واحدة لمشروعك مع ملاحظة قصيرة، وتبقى على جهازك. الـ **push** يرفع نقاط الحفظ إلى GitHub. لا شيء يصل إلى الإنترنت قبل أن تنفّذ push. القاعدة: بعد كل خطوة تعمل، commit ثم push.",
      en: "A **commit** is one save point of your project, with a short note, on your laptop. A **push** sends your save points up to GitHub. Nothing is online until you push. The rule: after every step that works, commit, then push.",
    },
    variants: [
      "شنو الفرق بين commit و push",
      "وش يعني commit",
      "ليش لازم push بعد commit",
      "الفرق بين نقطة الحفظ والرفع",
      "commit vs push",
      "is a commit enough to save my code",
    ],
    lesson: "git-github",
  },
  {
    id: "w2-live-is-not-saved",
    week: 2,
    q: {
      ar: "موقعي منشور على Vercel. أليس كودي محفوظًا أصلًا؟",
      en: "My site is live on Vercel. Isn’t my code already saved?",
    },
    a: {
      ar: "لا. **النشر ليس حفظًا.** Vercel يشغّل نسخة فقط، أما مشروعك وكل تعديلاتك فعلى جهاز واحد: بلا سجل ولا نسخة احتياطية. Git يأخذ نقاط الحفظ، و GitHub يخزّنها على الإنترنت، ثم ينشر Vercel كل push.",
      en: "No. **Live is not saved.** Vercel only runs a copy; your project and every change live on one laptop, with no history and no backup. Git takes save points, GitHub keeps them online, and Vercel publishes every push.",
    },
    variants: [
      "الموقع منشور ليش احتاج GitHub",
      "لو خرب اللابتوب يروح المشروع؟",
      "هل Vercel يحفظ الكود",
      "do I need GitHub if I have Vercel",
      "is my code backed up on Vercel",
      "وين ينحفظ كودي",
    ],
    lesson: "git-github",
  },
  {
    id: "w2-clone-vs-fork",
    week: 2,
    q: { ar: "ما الفرق بين Clone و Fork؟", en: "What’s the difference between clone and fork?" },
    a: {
      ar: "**Fork** ينسخ مستودع شخص آخر إلى حسابك على GitHub، وتستخدمه عندما تريد نسختك الخاصة لتعدّل عليها. **Clone** ينزّل المستودع إلى جهازك لتعمل عليه. إن كنت ستنفّذ push لتعديلاتك، أنشئ Fork أولًا، لأنك لا تستطيع الرفع إلا إلى مستودع تملكه.",
      en: "**Fork** copies someone’s repo into your GitHub; use it when you want your own version to change. **Clone** downloads a repo to your laptop so you can work on it locally. If you plan to push your changes, fork first: you can only push to repos you own.",
    },
    variants: [
      "شنو الفرق بين clone و fork",
      "وش يعني fork",
      "ابي انسخ مشروع زميلي",
      "ما اقدر اسوي push لمستودع غيري",
      "clone vs fork",
      "how do I copy someone's repo",
    ],
    lesson: "git-github",
    prompt: "Clone this repository into a new folder: [repo address]",
  },
  {
    id: "w2-ssh-which-key",
    week: 2,
    q: {
      ar: "أي جزء من مفتاح SSH أضعه في GitHub؟",
      en: "Which part of my SSH key goes to GitHub?",
    },
    a: {
      ar: "**المفتاح العام** (يبدأ بـ `ssh-ed25519`) هو الذي تلصقه في GitHub ← Settings ← SSH and GPG keys، وهو آمن للمشاركة. **المفتاح الخاص** يبقى على جهازك ولا تشاركه أبدًا. العام هو القفل، والخاص هو المفتاح. بعد الإضافة، اطلب من Claude اختبار الاتصال؛ يجب أن ترى “Hi [your name]!”.",
      en: "The **public key** (it starts with `ssh-ed25519`) is the one you paste in GitHub → Settings → SSH and GPG keys; it’s safe to share. The **private key** stays on your laptop and is never shared. Public is the lock, private is the key. Then ask Claude to test the connection; you should see “Hi [your name]!”.",
    },
    variants: [
      "وين احط مفتاح SSH",
      "أي مفتاح أعطي GitHub",
      "المفتاح العام ولا الخاص",
      "شلون اتأكد ان SSH شغال",
      "public or private key GitHub",
      "how do I test my SSH connection",
    ],
    lesson: "ssh-push",
    prompt: "Test my SSH connection to GitHub.",
  },
  {
    id: "w2-change-not-on-live-link",
    week: 2,
    q: {
      ar: "عدّلت الموقع لكن التعديل لا يظهر على الرابط المباشر. لماذا؟",
      en: "My change doesn’t show on the live link. Why?",
    },
    a: {
      ar: "تتبّع الخطوات بالعكس: هل نُفّذ **commit**؟ هل نُفّذ **push** (افحص GitHub)؟ هل بدأ Vercel نسخة منشورة جديدة (Vercel ← Deployments)؟ هل نجحت؟ إن فشلت، الصق سجل البناء (build log) لـ Claude. وتأكد أن Vercel مربوط بـ GitHub أصلًا.",
      en: "Work backwards: did it **commit**? Did it **push** (check GitHub)? Did Vercel start a deployment (Vercel → Deployments)? Did it succeed? If it failed, paste the build log to Claude. And check Vercel is actually connected to GitHub.",
    },
    variants: [
      "التعديل ما طلع في الموقع",
      "الموقع ما يتحدث بعد push",
      "ليش الرابط يطلع النسخة القديمة",
      "سويت push وما تغير شي",
      "my change isn't showing on Vercel",
      "live site not updating",
    ],
    lesson: "ssh-push",
  },
  {
    id: "w2-vercel-watch-github",
    week: 2,
    q: {
      ar: "كيف أجعل Vercel ينشر تلقائيًا مع كل push؟",
      en: "How do I make Vercel publish every push automatically?",
    },
    a: {
      ar: "اجعل Vercel يتابع GitHub. **إن نشرته من قبل:** Vercel ← مشروعك ← Settings ← Git ← Connect Git Repository، ثم ثبّت تطبيق Vercel واختر المستودع فقط. **إن لم تنشره بعد:** Vercel ← Add New ← Project ← Import ← Deploy. بعدها كل push يمر بـ Building ثم Ready.",
      en: "Tell Vercel to watch GitHub. **Already live:** Vercel → your project → Settings → Git → Connect Git Repository, then install the Vercel app and choose only that repo. **Not live yet:** Vercel → Add New → Project → Import → Deploy. After that, every push goes Building → Ready.",
    },
    variants: [
      "شلون اربط Vercel مع GitHub",
      "ابي الموقع يتحدث لحاله",
      "Connect Git Repository وين",
      "ربط Vercel بالمستودع",
      "how to connect Vercel to GitHub",
      "auto deploy on push",
    ],
    lesson: "ssh-push",
  },
  {
    id: "w2-expo-wont-connect",
    week: 2,
    q: {
      ar: "مسحت رمز QR لكن التطبيق لا يفتح على هاتفي. ماذا أفعل؟",
      en: "Expo won’t connect: I scan the QR code and nothing happens. What do I do?",
    },
    a: {
      ar: "تأكد أولًا أن الهاتف والحاسوب على **الواي فاي نفسه**، وأن Expo Go محدّث ويطابق SDK المشروع، وأنك تمسح بالطريقة الصحيحة (آيفون: الكاميرا، أندرويد: من داخل Expo Go). جرّب `npx expo start`. إن لم ينجح، استخدم نفقًا: `npx expo start --tunnel ngrok` بدون حساب، أو سجّل الدخول بـ `npx expo login` ثم `--tunnel`. وإن علقت، أرسل صورة الشاشة لـ Claude.",
      en: "First check phone and laptop are on the **same Wi-Fi**, Expo Go is updated to match the project’s SDK, and you scan the right way (iPhone: Camera, Android: inside Expo Go). Try `npx expo start`. Still nothing? Use a tunnel: `npx expo start --tunnel ngrok` with no account, or log in with `npx expo login` and use `--tunnel`. Stuck? Send Claude a screenshot.",
    },
    variants: [
      "Expo ما يشتغل على تلفوني",
      "الكود QR ما يسوي شي",
      "التطبيق ما يفتح في Expo Go",
      "شلون اشغل التطبيق على الجوال",
      "Expo Go won't connect",
      "QR code does nothing",
      "طلع لي خطأ في Expo",
    ],
    lesson: "phone-app",
    prompt: "What does this mean, and how do I fix it?",
  },
  {
    id: "w2-expo-not-logged-in",
    week: 2,
    q: {
      ar: "ظهر لي: “You’re not logged in to your Expo account”. ما الحل؟",
      en: "I get “You’re not logged in to your Expo account”. What’s the fix?",
    },
    a: {
      ar: "نفق Expo يحتاج تسجيل الدخول. شغّل `npx expo login`، وسجّل بالبريد أو اسم المستخدم وكلمة السر (أو Continue with GitHub)، **بحساب Expo نفسه** على الحاسوب وفي Expo Go. ثم أرسل لـ Claude صورة لصفحة Expo وأخبره **I logged in**، فيتحقق ويشغّل النفق. اكتب كلمة السر بنفسك ولا تلصقها في المحادثة. أو استخدم نفق ngrok الذي لا يحتاج حسابًا.",
      en: "The Expo tunnel needs you to log in. Run `npx expo login` and sign in with email or username and password (or Continue with GitHub), using **the same Expo account** on your computer and in Expo Go. Then send Claude a screenshot of your Expo page and tell it **I logged in**; it checks and starts the tunnel. Type your password yourself, never in the chat. Or use the ngrok tunnel, which needs no account.",
    },
    variants: [
      "You're not logged in to your Expo account",
      "Expo يقول ما سجلت دخول",
      "شلون اسجل دخول Expo",
      "npx expo login وش يسوي",
      "expo tunnel login error",
      "خطأ تسجيل الدخول في Expo",
    ],
    lesson: "phone-app",
  },
  {
    id: "w2-expo-go-version",
    week: 2,
    q: {
      ar: "Expo Go يشتكي من الإصدار ولا يفتح مشروعي. لماذا؟",
      en: "Expo Go complains about the version and won’t open my project. Why?",
    },
    a: {
      ar: "Expo Go يجب أن **يطابق SDK مشروعك** (في الكتيّب: SDK 58). إن كان التطبيق على هاتفك قديمًا، حدّثه من App Store أو Google Play، ثم امسح رمز QR من جديد.",
      en: "Expo Go must **match your project’s SDK** (in the handbook: SDK 58). If the app on your phone is old, update it from the App Store or Google Play, then scan the QR code again.",
    },
    variants: [
      "Expo Go قديم",
      "SDK 58 وش يعني",
      "Expo Go يقول الإصدار غلط",
      "لازم احدث Expo Go؟",
      "Expo Go SDK mismatch",
      "project uses a newer SDK",
    ],
    lesson: "phone-app",
  },
  {
    id: "w2-status-codes",
    week: 2,
    q: {
      ar: "ماذا تعني رموز الحالة 401 و 402 و 404 و 429 و 500؟",
      en: "What do the status codes 401, 402, 404, 429 and 500 mean?",
    },
    a: {
      ar: "`401`: المفتاح خاطئ أو ناقص. `402`: نموذج مدفوع ولا يوجد رصيد، فاختر نموذج `:free`. `404`: العنوان أو اسم النموذج خاطئ، فانسخه مرة أخرى. `429`: طلبات كثيرة جدًا، فانتظر دقيقة أو بدّل النموذج. `500`: الخادم تعطّل، والخطأ ليس منك. القاعدة العامة: 2xx نجح، 4xx التطبيق طلب خطأ أو بسرعة، 5xx الخادم تعطّل.",
      en: "`401`: the key is wrong or missing. `402`: a paid model and no credit, so choose a `:free` model. `404`: wrong address or model name, so copy it again. `429`: too many requests, so wait a minute or swap model. `500`: the server broke, not you. Rule of thumb: 2xx worked, 4xx the app asked wrong or too fast, 5xx the server broke.",
    },
    variants: [
      "طلع لي خطأ 401",
      "وش يعني 402",
      "خطأ 404 شنو معناه",
      "429 too many requests",
      "500 server error ليش",
      "what does status code 401 mean",
      "رموز الحالة",
    ],
    lesson: "apis",
  },
  {
    id: "w2-trivia-rate-limit",
    week: 2,
    q: {
      ar: "لماذا يعطيني API الأسئلة أخطاء ونحن في الفصل؟",
      en: "Why does the trivia API return errors when we’re in class?",
    },
    a: {
      ar: "Open Trivia DB يسمح بـ **طلب واحد كل 5 ثوانٍ لكل اتصال إنترنت**، و**الفصل كله يُعدّ اتصالًا واحدًا**. عندما يطلب الجميع معًا، تُرفض بعض الطلبات (حد الطلبات). اطلب من Claude حالة خطأ لطيفة مع زر Try again، تنتظر ثم تعيد المحاولة وحدها.",
      en: "Open Trivia DB allows **one request every 5 seconds per internet connection**, and **a whole classroom is one connection**. When everyone asks at once, some requests get refused (the rate limit). Ask Claude for a friendly Error state with a Try again button that waits, then retries by itself.",
    },
    variants: [
      "الأسئلة ما تطلع في الكلاس",
      "ليش API الأسئلة يعطي خطأ",
      "too many requests opentdb",
      "rate limit وش يعني",
      "يشتغل في البيت وما يشتغل في الفصل",
      "trivia API not working in class",
    ],
    lesson: "errors-states",
  },
  {
    id: "w2-what-is-json",
    week: 2,
    q: {
      ar: "ما هو JSON، وما الفرق بين { } و [ ]؟",
      en: "What is JSON, and what’s the difference between { } and [ ]?",
    },
    a: {
      ar: "**JSON** (JavaScript Object Notation) هو الطريقة التي تتبادل بها التطبيقات والخوادم البيانات. الأقواس المتعرّجة `{ }` = **عنصر واحد** يتكوّن من أزواج مفتاح : قيمة، مثل `\"age\": 26`. الأقواس المربعة `[ ]` = **قائمة** من العناصر. الـ API الخاص بالأسئلة يرسل قائمة من الأسئلة، كل سؤال فيها عنصر.",
      en: "**JSON** (JavaScript Object Notation) is the way apps and servers send data to each other. Curly `{ }` = **one thing**, made of key : value pairs like `\"age\": 26`. Square `[ ]` = **a list** of things. The trivia API sends a list of questions, each one an object.",
    },
    variants: [
      "شنو JSON",
      "وش الفرق بين الأقواس المتعرجة والمربعة",
      "الفرق بين { } و [ ]",
      "key value وش يعني",
      "شلون اقرأ JSON",
      "what is an array in JSON",
      "curly vs square brackets",
    ],
    lesson: "json",
  },
  {
    id: "w2-what-is-quot",
    week: 2,
    q: {
      ar: "لماذا تظهر `&quot;` داخل الأسئلة؟",
      en: "Why does `&quot;` show up inside my questions?",
    },
    a: {
      ar: "`&quot;` رمز يرسله الـ API بدل **علامة التنصيص** `\"`. مثال: `&quot;The Red Devils&quot;` يجب أن يظهر \"The Red Devils\". اطلب من Claude أن يحوّل هذه الرموز إلى علامات تنصيص قبل عرض السؤال.",
      en: "`&quot;` is how the API sends a **quote mark** `\"`. For example, `&quot;The Red Devils&quot;` should show as \"The Red Devils\". Ask Claude to turn these codes into quote marks before showing the question.",
    },
    variants: [
      "شنو &quot;",
      "رموز غريبة في الأسئلة",
      "الأسئلة فيها علامات غريبة",
      "strange symbols in trivia questions",
      "quot in API response",
      "ليش يطلع quot",
    ],
    lesson: "json",
  },
  {
    id: "w2-subscription-vs-api",
    week: 2,
    q: {
      ar: "أنا مشترك في Claude Pro. لماذا أحتاج مفتاح API؟",
      en: "I already pay for Claude Pro. Why do I need an API key?",
    },
    a: {
      ar: "**اشتراكك ليس هو الـ API.** الاشتراك (Claude Pro أو Max، ChatGPT Plus) لك أنت في تطبيق المحادثة بسعر ثابت شهريًا. الـ API لتطبيقك ومستخدميه، تدفع حسب الاستخدام، وله حسابه ومفتاحه الخاص. المفتاح يخبر الخادم مَن يطلب ومَن يدفع؛ وبدونه تحصل على `401`.",
      en: "**Your subscription is not the API.** A subscription (Claude Pro or Max, ChatGPT Plus) is for you in the chat app, at a fixed monthly price. The API is for your app and its users, paid per use, with its own account and key. The key tells the server who is asking and who pays; without it you get `401`.",
    },
    variants: [
      "عندي اشتراك ليش احتاج API",
      "الاشتراك نفس الـ API؟",
      "ChatGPT Plus يكفي للتطبيق؟",
      "subscription vs API",
      "why do I need an API key if I pay for Claude",
      "الفرق بين الاشتراك والـ API",
    ],
    lesson: "ai-in-app",
  },
  {
    id: "w2-what-is-openrouter",
    week: 2,
    q: { ar: "ما هو OpenRouter، ولماذا نستخدمه؟", en: "What is OpenRouter, and why do we use it?" },
    a: {
      ar: "OpenRouter مثل **«طلبات» للنماذج**: باب واحد بحساب واحد ومفتاح واحد لمئات النماذج (OpenAI و Anthropic و Google وغيرها). تغيّر كلمة واحدة لتغيّر النموذج، وفيه نماذج مجانية تنتهي بـ `:free`، وبديل عندما يتوقف مزوّد. التكلفة: رسوم 5.5% على الاستخدام المدفوع، وحدود مجانية منخفضة (20 طلبًا في الدقيقة، 50 في اليوم)، وبعض أحدث الميزات لا تأتي إلا مباشرة من المزوّد.",
      en: "OpenRouter is **Talabat for AI models**: one door, one account and one key for hundreds of models (OpenAI, Anthropic, Google and more). Change one word to change the model, use free models ending in `:free`, and get a backup when a provider is down. The cost: a 5.5% fee on paid use, low free limits (20 a minute, 50 a day), and some newest features only come when you go direct.",
    },
    variants: [
      "شنو OpenRouter",
      "ليش OpenRouter مو OpenAI مباشرة",
      "OpenRouter مجاني؟",
      "وش يعني :free",
      "what is OpenRouter",
      "OpenRouter limits",
    ],
    lesson: "ai-in-app",
  },
  {
    id: "w2-where-do-i-put-my-key",
    week: 2,
    q: { ar: "أين أضع مفتاح OpenRouter؟", en: "Where do I put my OpenRouter key?" },
    a: {
      ar: "في **مكان واحد فقط**: ملف `.env`. Claude ينشئ الملف، وأنت تفتحه وتلصق المفتاح **بنفسك** بعد علامة `=`، ثم تعيد تشغيل `npx expo start`. ملف `.gitignore` يمنع رفع `.env` إلى GitHub. لا تلصق المفتاح أبدًا في محادثة Claude أو ChatGPT أو واتساب أو صورة شاشة.",
      en: "In **one place only**: your `.env` file. Claude creates it; you open it and paste the key **yourself** after the `=` sign, then restart `npx expo start`. The `.gitignore` keeps `.env` off GitHub. Never paste the key into a Claude or ChatGPT chat, WhatsApp or a screenshot.",
    },
    variants: [
      "وين احط المفتاح",
      "أعطي Claude المفتاح؟",
      "شلون استخدم ملف .env",
      "where do I paste my API key",
      "can I paste my key in the chat",
      "sk-or-v1 وين يروح",
    ],
    lesson: "ai-in-app",
    prompt:
      "I want to use OpenRouter API so the user can pick the category that he wants and the LLM generates the questions based on the user entry. Create the game and the .env so I can paste the API key in it.",
  },
  {
    id: "w2-lost-or-leaked-key",
    week: 2,
    q: {
      ar: "ضاع مفتاحي، أو أظن أنه انكشف. ماذا أفعل؟",
      en: "I lost my key, or I think it leaked. What do I do?",
    },
    a: {
      ar: "OpenRouter يعرض المفتاح **مرة واحدة فقط**، فلا يمكنك رؤيته مرة أخرى. إن ضاع أو انكشف: **احذفه وأنشئ مفتاحًا جديدًا**، ثم ضع الجديد في `.env`. المفتاح المكشوف يمكن أن يصرف رصيدك، ولهذا ضع حدًا للصرف قبل أن تضيف أي مال.",
      en: "OpenRouter shows a key **only once**, so you can’t see it again. If it’s lost or leaked: **delete it and make a new one**, then put the new one in `.env`. A leaked key can spend your balance, which is why you set a spending limit before you ever add money.",
    },
    variants: [
      "ضاع المفتاح",
      "نسيت انسخ المفتاح",
      "المفتاح انكشف شسوي",
      "ما اقدر اشوف المفتاح مرة ثانية",
      "lost my OpenRouter key",
      "API key leaked",
    ],
    lesson: "ai-in-app",
  },
  {
    id: "w2-ai-reply-not-json",
    week: 2,
    q: {
      ar: "طلبت JSON فقط، لكن رد الذكاء الاصطناعي فيه كلام إضافي وتطبيقي يتعطّل. ما الحل؟",
      en: "I asked for JSON only, but the AI’s reply has extra text and my app breaks. What’s the fix?",
    },
    a: {
      ar: "النموذج **يرتجل** أحيانًا: يكتب “Sure! Here are…” قبل الـ JSON و “Hope you enjoy!” بعده، فلا يكون JSON نظيفًا. اطلب من Claude أن يجعل التطبيق يتعامل مع ذلك: يحاول قراءة الرد، وإن لم يستطع يعرض رسالة خطأ لطيفة وزر Try again.",
      en: "A model **improvises** sometimes: it writes “Sure! Here are…” before the JSON and “Hope you enjoy!” after, so it isn’t clean JSON. Ask Claude to make your app handle that: try to read the reply, and if it can’t, show a friendly error and a Try again button.",
    },
    variants: [
      "الذكاء الاصطناعي ما يرد JSON",
      "التطبيق يخرب بعد رد AI",
      "الرد فيه كلام زيادة",
      "AI reply not clean JSON",
      "JSON parse error from LLM",
      "ليش التطبيق يطيح لما AI يرد",
    ],
    lesson: "fetch-vs-generate",
    prompt:
      "Sometimes the AI’s reply isn’t clean JSON. Make my app handle that: try to read it, and if it can’t, show a friendly error and a Try again button.",
  },
  {
    id: "w2-fetch-vs-generate",
    week: 2,
    q: {
      ar: "أيهما أفضل: جلب الأسئلة من Open Trivia DB أم توليدها بالذكاء الاصطناعي؟",
      en: "Which is better: fetching questions from Open Trivia DB or generating them with AI?",
    },
    a: {
      ar: "**الجلب** يأتيك بسؤال كتبه شخص ما: الإجابة نفسها كل مرة، ونادرًا ما يخطئ، لكنه محدود بتصنيفاته الـ 24. **التوليد** يكتب سؤالًا جديدًا ومختلفًا كل مرة عن أي موضوع، لكنه قد يخطئ بثقة. اختر حسب حاجتك، وتحقّق من أي إجابة تبدو غريبة.",
      en: "**Fetching** gets a question someone wrote: the same answer every time, rarely wrong, but limited to its 24 categories. **Generating** writes a new, different question every time on any topic, but it can be confidently wrong. Pick what you need, and check any answer that looks strange.",
    },
    variants: [
      "الفرق بين fetch و generate",
      "جلب ولا توليد",
      "الذكاء الاصطناعي يغلط في الأجوبة",
      "fetch vs generate",
      "is AI accurate for trivia",
      "ليش AI يعطي جواب غلط",
    ],
    lesson: "fetch-vs-generate",
  },
  {
    id: "w2-key-visible-in-app",
    week: 2,
    q: {
      ar: "هل يستطيع أحد رؤية مفتاحي في التطبيق المنشور؟",
      en: "Is my key visible in the published app?",
    },
    a: {
      ar: "نعم. **المفتاح داخل تطبيقك مفتاح يستطيع أي أحد رؤيته**: افتح تطبيقًا منشورًا في المتصفح ← DevTools ← Network، وستجد المفتاح هناك. القواعد: المفتاح في ملف إعدادات لا يُرفع إلى GitHub، ولا تضع مفتاحًا مدفوعًا في موقع منشور، وضع حدًا للصرف قبل الدفع، وإن انكشف فاحذفه وأنشئ غيره. الحل الحقيقي خادم يحفظ المفتاح، وستتعلمه لاحقًا.",
      en: "Yes. **A key inside your app is a key anyone can see**: open a published app in the browser → DevTools → Network, and the key is right there. The rules: keep it in a settings file that isn’t pushed to GitHub, never put a paid key in a published website, set a spending limit before you pay, and if it leaks, delete it and make a new one. The real fix is a server that holds the key, which comes later in the course.",
    },
    variants: [
      "المفتاح يبين في الموقع؟",
      "أحد يقدر يسرق مفتاحي",
      "DevTools يطلع المفتاح",
      "is my API key safe in the app",
      "can people see my key in the browser",
      "شلون احمي المفتاح",
    ],
    lesson: "fetch-vs-generate",
  },
];
