import type { Faq, Term, Week } from "./types";

/**
 * Week 1 · The UI Architect · مهندس الواجهة
 * Handbook PDF pages 3–34 (cover = page 3, glossary = pages 30–34).
 */
export const week1: Week = {
  n: 1,
  slug: "ui-architect",
  emoji: "🎨",
  title: { ar: "مهندس الواجهة", en: "The UI Architect" },
  tagline: {
    ar: "ابنِ أول تطبيق لك. فكّر مثل صانع منتجات.",
    en: "Build your first app. Think like a product builder.",
  },
  goal: {
    ar: "بنهاية هذا الأسبوع، ستكون قد بنيت أول تطبيق حقيقي لك، وتعلّمت كيف توجّه الذكاء الاصطناعي بوضوح.",
    en: "By the end of this week, you will have built your first real application, and learned to direct AI with intention.",
  },
  skills: [
    { ar: "تشريح التطبيق وهيكله", en: "App anatomy & structure" },
    { ar: "البناء بتوجيه الذكاء الاصطناعي", en: "AI-directed building" },
    { ar: "هندسة الطلبات (Prompt engineering)", en: "Prompt engineering" },
    { ar: "تجربة المستخدم والتفكير التصميمي", en: "UX & design thinking" },
    { ar: "إدارة النسخ و GitHub", en: "Version control & GitHub" },
  ],
  pages: [3, 34],
  lessons: [
    // ─────────────────────────────────────────────────────────────
    // 1 · Meet Claude + Claude Code setup (pages 5–6)
    // ─────────────────────────────────────────────────────────────
    {
      slug: "meet-claude",
      emoji: "👋",
      title: { ar: "تعرّف على Claude وجهّز Claude Code", en: "Meet Claude & set up Claude Code" },
      summary: {
        ar: "أول نظرة على Claude: الأجزاء الستة في الشاشة، والنماذج الثلاثة، وأول محادثة لك. ثم افتح Code واختر مجلدًا لتبدأ البناء.",
        en: "Your first look at Claude: the six parts of the screen, the three models, and your first chat. Then open Code and pick a folder to start building.",
      },
      pages: [5, 6],
      keywords: [
        "Claude", "claude.ai", "chat", "محادثة", "Haiku", "Sonnet", "Opus", "model", "النموذج", "Projects",
        "Claude Code", "Cowork", "Accept edits", "permission mode", "environment", "البيئة", "Preview",
        "شلون ابدأ", "وين اكتب الطلب", "وش الفرق بين Chat و Code",
      ],
      blocks: [
        {
          kind: "lead",
          text: {
            ar: "**Claude** مساعد ذكاء اصطناعي من Anthropic تبني معه تطبيقاتك. في هذا الدرس تتعرّف على شاشته، وتكتب أول محادثة لك، ثم تجهّز **Claude Code**: المكان الذي يبني فيه Claude تطبيقك ويشغّله داخل مجلدك.",
            en: "**Claude** is Anthropic’s AI assistant you build with. In this lesson you get to know its screen, send your first chat, then set up **Claude Code**: where Claude builds and runs your app in your folder.",
          },
        },
        { kind: "heading", text: { ar: "أول نظرة على Claude", en: "Your first look at Claude" } },
        {
          kind: "text",
          text: {
            ar: "افتح `claude.ai/new`. هذه هي الأجزاء الستة التي ستستخدمها كل يوم:",
            en: "Open `claude.ai/new`. These are the six parts you’ll use every day:",
          },
        },
        {
          kind: "steps",
          title: { ar: "الأجزاء الستة في الشاشة", en: "The six parts of the screen" },
          items: [
            {
              title: { ar: "محادثة جديدة (New chat)", en: "New chat" },
              text: { ar: "محادثة جديدة لكل مهمة.", en: "One chat per task." },
            },
            {
              title: { ar: "خانة الرسالة (Message box)", en: "Message box" },
              text: { ar: "اكتب طلبك هنا.", en: "Type your prompt here." },
            },
            {
              title: { ar: "زر + (+ button)", en: "+ button" },
              text: { ar: "أضف ملفات وصورًا.", en: "Add files and images." },
            },
            {
              title: { ar: "اختيار النموذج (Model picker)", en: "Model picker" },
              text: { ar: "اختر النموذج: Haiku أو Sonnet أو Opus.", en: "Choose the model: Haiku · Sonnet · Opus." },
            },
            {
              title: { ar: "المشاريع (Projects)", en: "Projects" },
              text: {
                ar: "Claude يتذكّر تطبيقك: مساحة تحفظ ملفات تطبيقك وتعليماته ومحادثاته.",
                en: "Claude remembers your app: a space that keeps your app’s files, instructions and chats.",
              },
            },
            {
              title: { ar: "Code", en: "Code" },
              text: { ar: "هنا نبني.", en: "Where we build." },
            },
          ],
        },
        {
          kind: "cards",
          title: { ar: "النماذج الثلاثة: «عقل» Claude", en: "The three models: Claude’s “brain”" },
          items: [
            { emoji: "⚡", title: { ar: "Haiku", en: "Haiku" }, text: { ar: "للسرعة.", en: "Fast." } },
            {
              emoji: "🛠️",
              title: { ar: "Sonnet", en: "Sonnet" },
              text: { ar: "لمعظم المهام، ولأغلب البناء.", en: "Most work, and most building." },
            },
            { emoji: "🧠", title: { ar: "Opus", en: "Opus" }, text: { ar: "للمهام الأصعب.", en: "The hardest tasks." } },
          ],
        },
        { kind: "viz", id: "model-picker" },
        {
          kind: "callout",
          tone: "info",
          emoji: "🔋",
          text: {
            ar: "**مستوى الجهد (Effort)** هو مقدار تفكير Claude في كل إجابة. و**الاستهلاك (Usage)** هو رصيدك في Claude، ويتجدّد كل 5 ساعات.",
            en: "**Effort** is how hard Claude thinks on each answer. **Usage** is your Claude budget; it refills every 5 hours.",
          },
        },
        { kind: "heading", text: { ar: "Chat و Cowork و Claude Code", en: "Chat vs Cowork vs Claude Code" } },
        {
          kind: "cards",
          items: [
            {
              emoji: "💬",
              title: { ar: "Chat · المحادثة", en: "Chat" },
              text: {
                ar: "للأسئلة والتعلّم. يُجيب وينتظر، ولا يبني.",
                en: "Talk, ask and learn. Answers and waits; doesn’t build.",
              },
            },
            {
              emoji: "🤝",
              title: { ar: "Cowork · العمل المشترك", en: "Cowork" },
              text: {
                ar: "تعطيه مهمة كاملة، فيعيد إليك ملفًا جاهزًا.",
                en: "Hand off a whole task and get a finished file back.",
              },
            },
            {
              emoji: "💻",
              title: { ar: "Claude Code · بيئة البرمجة", en: "Claude Code" },
              text: {
                ar: "المكان الذي يبني فيه Claude تطبيقك ويشغّله داخل مجلدك.",
                en: "Where Claude builds and runs your app in your folder.",
              },
            },
          ],
        },
        {
          kind: "compare",
          title: { ar: "تسأل أم تبني؟", en: "Asking or building?" },
          left: {
            label: { ar: "Chat", en: "Chat" },
            emoji: "💬",
            tone: "neutral",
            points: [
              { ar: "تسأل وتتعلّم.", en: "You ask and learn." },
              { ar: "يُجيب وينتظر، ولا يبني.", en: "It answers and waits; it doesn’t build." },
            ],
          },
          right: {
            label: { ar: "Claude Code", en: "Claude Code" },
            emoji: "💻",
            tone: "good",
            points: [
              { ar: "يبني تطبيقك ويشغّله.", en: "It builds and runs your app." },
              { ar: "يعمل داخل مجلد على جهازك.", en: "It works inside a folder on your computer." },
            ],
          },
        },
        { kind: "heading", text: { ar: "جرّبها: أول محادثة لك", en: "Try it: your first chat" } },
        {
          kind: "steps",
          items: [
            { title: { ar: "اضغط New (1)", en: "Click New (1)" } },
            {
              title: { ar: "اكتب في الخانة (2)", en: "Type in the box (2)" },
              prompt: "Explain what a frontend is, like I’m new to this.",
            },
            {
              title: { ar: "اضغط Enter", en: "Press Enter" },
              text: { ar: "Chat يُجيب وينتظر.", en: "Chat answers and waits." },
            },
          ],
        },
        { kind: "heading", text: { ar: "التجهيز: افتح Code واختر مجلدًا", en: "Setup: open Code, pick a folder" } },
        {
          kind: "callout",
          tone: "info",
          emoji: "🖥️",
          text: {
            ar: "تحتاج **تطبيق Claude لسطح المكتب** واشتراك **Pro أو Max**.",
            en: "You need the **Claude desktop app** and a **Pro or Max plan**.",
          },
        },
        {
          kind: "steps",
          title: { ar: "الأجزاء الستة في Claude Code", en: "The six parts of Claude Code" },
          items: [
            {
              title: { ar: "Code", en: "Code" },
              text: { ar: "اضغط Code للانتقال إليه.", en: "Switch to Code." },
            },
            {
              title: { ar: "اختر البيئة (Choose environment)", en: "Choose environment" },
              text: {
                ar: "Choose environment ← Local ← Select folder ← اختر مجلدك، مثل `snake`.",
                en: "Choose environment → Local → Select folder → your folder, e.g. `snake`.",
              },
            },
            {
              title: { ar: "خانة الرسالة (Message box)", en: "Message box" },
              text: { ar: "اكتب طلبك: صِف المهمة.", en: "Describe the task." },
            },
            {
              title: { ar: "وضع الصلاحيات (Permission mode)", en: "Permission mode" },
              text: {
                ar: "الليلة اختر **Accept edits**: Claude يعدّل الملفات وأنت تراجع.",
                en: "Tonight: **Accept edits**. Claude edits, you review.",
              },
            },
            {
              title: { ar: "النموذج (Model)", en: "Model" },
              text: { ar: "اختر **Sonnet** لمعظم البناء.", en: "**Sonnet** for most building." },
            },
            {
              title: { ar: "المعاينة (Preview)", en: "Preview" },
              text: { ar: "جرّب تطبيقك داخل Claude.", en: "Try your app inside Claude." },
            },
          ],
        },
        {
          kind: "terms",
          title: { ar: "كلمات ستراها في Claude Code", en: "Words you’ll see in Claude Code" },
          items: [
            {
              term: "Environment",
              text: {
                ar: "البيئة: المكان الذي يعمل فيه Claude Code، أي جهازك ومجلدك.",
                en: "Where Claude Code works: your computer and folder.",
              },
            },
            {
              term: "Permission mode",
              text: {
                ar: "وضع الصلاحيات: طريقة تعديل الملفات. Accept edits تعني أن Claude يعدّل وأنت تراجع.",
                en: "How Claude changes files. Accept edits = it edits, you review.",
              },
            },
            {
              term: "Change counter (+ −)",
              text: {
                ar: "عدّاد التعديلات: يوضّح ما أضافه Claude وما حذفه.",
                en: "Shows what Claude added and removed.",
              },
              example: { ar: "راجعه في كل مرة.", en: "Check it every time." },
            },
            {
              term: "Preview",
              text: {
                ar: "المعاينة: تفتح تطبيقك وتجرّبه داخل Claude.",
                en: "Open and click your app inside Claude.",
              },
            },
          ],
        },
        {
          kind: "callout",
          tone: "tip",
          emoji: "💡",
          text: {
            ar: "مع **Accept edits** يعدّل Claude ملفاتك مباشرة، فراجع **عدّاد التعديلات (+ −)** في كل مرة لترى ما أضافه وما حذفه.",
            en: "With **Accept edits** Claude edits your files directly, so check the **change counter (+ −)** every time to see what it added and removed.",
          },
        },
        {
          kind: "quiz",
          question: {
            ar: "تريد أن يبني Claude تطبيقك ويشغّله داخل مجلد على جهازك. أين تعمل؟",
            en: "You want Claude to build and run your app inside a folder on your computer. Where do you work?",
          },
          options: [
            { ar: "Chat", en: "Chat" },
            { ar: "Projects", en: "Projects" },
            { ar: "اختيار النموذج (Model picker)", en: "Model picker" },
            { ar: "Claude Code", en: "Claude Code" },
          ],
          answer: 3,
          explain: {
            ar: "Chat يُجيب وينتظر ولا يبني. **Claude Code** هو المكان الذي يبني فيه Claude تطبيقك ويشغّله داخل مجلدك.",
            en: "Chat answers and waits; it doesn’t build. **Claude Code** is where Claude builds and runs your app in your folder.",
          },
        },
        {
          kind: "quiz",
          question: {
            ar: "اخترت وضع الصلاحيات **Accept edits**. ماذا يعني ذلك؟",
            en: "You chose the permission mode **Accept edits**. What does it mean?",
          },
          options: [
            { ar: "Claude يعدّل الملفات، وأنت تراجع.", en: "Claude edits the files, you review." },
            { ar: "Claude يقرأ الملفات فقط ولا يعدّل شيئًا.", en: "Claude only reads files and changes nothing." },
            { ar: "أنت تعدّل الملفات، و Claude يراجع.", en: "You edit the files, Claude reviews." },
          ],
          answer: 0,
          explain: {
            ar: "Accept edits = Claude يعدّل وأنت تراجع. لذلك راجع عدّاد التعديلات (+ −) في كل مرة.",
            en: "Accept edits = it edits, you review. That’s why you check the change counter (+ −) every time.",
          },
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────
    // 2 · Prompting (pages 7–8)
    // ─────────────────────────────────────────────────────────────
    {
  slug: "prompting",
  emoji: "✍️",
  title: { ar: "كتابة الطلب: طريقة CRAFTS", en: "Prompting: the CRAFTS method" },
  summary: {
    ar: "الطلب الغامض يجعل Claude يخمّن. بست قرارات (CRAFTS) أو أربعة أسئلة، تصبح أنت من يقرر كل شيء.",
    en: "A vague prompt makes Claude guess. With six decisions (CRAFTS) or four questions, every decision is yours.",
  },
  pages: [7, 8],
  keywords: [
    "prompt", "برومبت", "الطلب", "كتابة الطلب", "CRAFTS", "context", "request", "anatomy", "feel", "tech", "success",
    "4 questions", "الأسئلة الأربعة", "UI", "UX", "شلون اكتب برومبت", "طلب غامض", "تخمين", "وش يعني CRAFTS", "vague prompt",
  ],
  blocks: [
    {
      kind: "lead",
      text: {
        ar: "**طلب غامض = تخمين.** عندما تكتب لـ Claude خمس كلمات فقط، سيملأ هو كل الفراغات بنفسه. وعندما تحدد القرارات المهمة، تحصل على ما تريده بالضبط.",
        en: "**Vague prompt = a guess.** When you give Claude five words, it fills every gap on its own. When you make the key decisions, you get exactly what you want.",
      },
    },
    {
      kind: "compare",
      title: { ar: "اللعبة نفسها بطلبين", en: "Same game, two prompts" },
      left: {
        label: { ar: "5 كلمات", en: "5 words" },
        emoji: "🎲",
        tone: "bad",
        points: [
          { ar: "`make me a snake game`", en: "`make me a snake game`" },
          { ar: "Claude يخمّن كل شيء.", en: "Claude guesses everything." },
        ],
      },
      right: {
        label: { ar: "CRAFTS · 6 قرارات", en: "CRAFTS · 6 decisions" },
        emoji: "🎯",
        tone: "good",
        points: [
          { ar: "نقاط، ونهاية للعبة، وزر لإعادة اللعب.", en: "A score, a game-over, a restart." },
          { ar: "كل قرار منك أنت.", en: "Every decision is yours." },
        ],
      },
    },
    { kind: "heading", text: { ar: "الحروف الستة", en: "The six letters" } },
    {
      kind: "table",
      columns: [
        { ar: "الحرف", en: "Letter" },
        { ar: "المعنى", en: "Meaning" },
        { ar: "السؤال الذي تجيب عنه", en: "The question it answers" },
      ],
      rows: [
        [{ ar: "**C** · Context", en: "**C** · Context" }, { ar: "السياق", en: "Context" }, { ar: "لمن هذا التطبيق؟", en: "Who is it for?" }],
        [{ ar: "**R** · Request", en: "**R** · Request" }, { ar: "الطلب", en: "Request" }, { ar: "ما الشيء الوحيد الذي تبنيه الآن؟", en: "What is the one thing to build now?" }],
        [{ ar: "**A** · Anatomy", en: "**A** · Anatomy" }, { ar: "القطع", en: "Anatomy" }, { ar: "ما القطع التي يجب أن يحتويها؟", en: "What pieces must it have?" }],
        [{ ar: "**F** · Feel", en: "**F** · Feel" }, { ar: "الشكل", en: "Feel" }, { ar: "كيف يبدو وما أسلوبه؟", en: "What does it look like?" }],
        [{ ar: "**T** · Tech", en: "**T** · Tech" }, { ar: "التقنية", en: "Tech" }, { ar: "أين يعمل، وما الذي نؤجّله لاحقًا؟", en: "Where does it run, and what waits for later?" }],
        [{ ar: "**S** · Success", en: "**S** · Success" }, { ar: "معيار النجاح", en: "Success" }, { ar: "متى نقول «انتهينا»؟ و Claude يتحقق منه.", en: "What does “done” mean? Claude checks it." }],
      ],
    },
    { kind: "viz", id: "crafts" },
    {
      kind: "compare",
      title: { ar: "حرف S: معيار نجاح يمكن فحصه", en: "The S: a success you can check" },
      left: {
        label: { ar: "ضعيف", en: "Weak" },
        tone: "bad",
        points: [{ ar: "«It should work.»", en: "“It should work.”" }],
      },
      right: {
        label: { ar: "قوي", en: "Strong" },
        tone: "good",
        points: [
          {
            ar: "«الأسهم تحرّك الثعبان. الطعام +1. الجدار ينهي اللعبة. افحص كل واحدة.»",
            en: "“Arrows steer. Food +1. Wall ends it. Check each one.”",
          },
        ],
      },
    },
    { kind: "heading", text: { ar: "أو اختصرها في أربعة أسئلة", en: "Or keep it to four questions" } },
    {
      kind: "text",
      text: {
        ar: "مثال: «اعمل لي تطبيق غداء العائلة». بدل أن تترك Claude يخمّن، أجب عن الأسئلة الأربعة:",
        en: "Example: “make a family lunch app”. Instead of letting Claude guess, answer the four questions:",
      },
    },
    {
      kind: "steps",
      items: [
        {
          title: { ar: "ماذا أبني؟ — مَن، والمشكلة، وشيء واحد", en: "WHAT? — who, the problem, one thing" },
          text: {
            ar: "صفحة واحدة لغداء الجمعة عند الجدة: مَن سيحضر، وأي طبق سيجلب.",
            en: "One page for Friday lunch at grandma’s: who’s coming, which dish.",
          },
        },
        {
          title: { ar: "ماذا يحتوي؟ — القطع", en: "WHAT’S INSIDE? — the pieces" },
          text: { ar: "قائمة مع ملصق (Badge)، ونموذج صغير، وعدّاد.", en: "A list with a badge, a small form, a counter." },
        },
        {
          title: { ar: "كيف يبدو؟ — الشكل وأين يعمل", en: "HOW? — the look, where it runs" },
          text: { ar: "ألوان دافئة، أزرار كبيرة، خط كبير. على الهاتف.", en: "Warm, big buttons, large text. On a phone." },
        },
        {
          title: { ar: "متى ينتهي؟ — ما الذي نؤجله، وكيف نفحص", en: "DONE? — not yet, and how to check" },
          text: {
            ar: "لا تسجيل دخول الآن. أكتب اسمي ← يظهر في القائمة ← العدّاد +1.",
            en: "No login yet. I add my name → it shows → counter +1.",
          },
        },
      ],
    },
    {
      kind: "callout",
      tone: "warn",
      emoji: "🚫",
      text: {
        ar: "**تجنّب:** الطلب الكبير جدًا · الصفات بدل القطع («اجعله جميلًا» بدل «أضف بطاقة») · نهاية لا يمكن فحصها.",
        en: "**Avoid:** a request that’s too big · adjectives instead of pieces (“make it nice” instead of “add a card”) · a “done” you can’t check.",
      },
    },
    { kind: "heading", text: { ar: "الشكل والتجربة: UI و UX", en: "UI vs UX" } },
    {
      kind: "compare",
      title: { ar: "شيئان يجب أن يكونا صحيحين", en: "Two things must be right" },
      left: {
        label: { ar: "UI · الشكل", en: "UI · the look" },
        emoji: "🎨",
        tone: "neutral",
        points: [
          { ar: "كيف يبدو التطبيق؟", en: "How does it look?" },
          { ar: "الألوان والخطوط والمسافات.", en: "Colours, fonts, spacing." },
        ],
      },
      right: {
        label: { ar: "UX · التجربة (أولًا)", en: "UX · the experience (first)" },
        emoji: "🧭",
        tone: "good",
        points: [
          { ar: "هل يستطيع الشخص استخدامه؟", en: "Can a person use it?" },
          { ar: "هل يصل إلى هدفه بسهولة؟", en: "Do they reach their goal easily?" },
        ],
      },
    },
    {
      kind: "quiz",
      question: {
        ar: "أي معيار نجاح (S) هو الأقوى لتطبيق قائمة مهام؟",
        en: "Which success criterion (S) is the strongest for a to-do app?",
      },
      options: [
        { ar: "«يجب أن يعمل بشكل جيد»", en: "“It should work well”" },
        { ar: "«اجعله احترافيًا»", en: "“Make it professional”" },
        {
          ar: "«أكتب مهمة ← تظهر في القائمة ← أضغط عليها ← يُشطب عليها. افحص كل خطوة.»",
          en: "“I type a task → it shows in the list → I tap it → it’s crossed out. Check each step.”",
        },
      ],
      answer: 2,
      explain: {
        ar: "معيار النجاح الجيد خطوات يمكن فحصها واحدة واحدة، فيتحقق منها Claude بنفسه.",
        en: "A good success criterion is a set of steps you can check one by one, so Claude can verify them itself.",
      },
    },
  ],
    },

    // ─────────────────────────────────────────────────────────────
    // 3 · Components (pages 9–11)
    // ─────────────────────────────────────────────────────────────
    {
      slug: "components",
      emoji: "🧩",
      title: { ar: "المكوّنات: سمِّ كل قطعة", en: "Components: name every piece" },
      summary: {
        ar: "عندما تعرف اسم كل قطعة في الشاشة، تستطيع أن تطلبها من Claude بدقة: من البطاقة والقائمة إلى الحالات والتذييل.",
        en: "When you know the name of every piece on a screen, you can ask Claude for it exactly: from card and list to states and footer.",
      },
      pages: [9, 11],
      keywords: [
        "component", "مكون", "مكوّنات", "card", "بطاقة", "carousel", "chips", "badge", "stepper", "radio", "checkbox",
        "loading", "empty state", "error state", "navigation bar", "CTA", "hero section", "footer", "طلبات",
        "شنو اسم هالقطعة",
      ],
      blocks: [
        {
          kind: "lead",
          text: {
            ar: "**سمِّ كل قطعة.** عندما تقول لـ Claude «أضف بطاقة» بدل «اجعله جميلًا»، يعرف بالضبط ما تريد. هنا تتعلّم أسماء القطع التي تراها في كل تطبيق وموقع، من خلال تطبيق طلبات وموقعه.",
            en: "**Name every piece.** When you tell Claude “add a card” instead of “make it nice”, it knows exactly what you want. Here you learn the names of the pieces you see in every app and website, using the Talabat app and website.",
          },
        },
        { kind: "heading", text: { ar: "ابحث واختر", en: "Find & choose" } },
        {
          kind: "cards",
          items: [
            {
              emoji: "🔍",
              title: { ar: "Search input · خانة البحث", en: "Search input" },
              text: { ar: "خانة تكتب فيها لتبحث عن الأشياء.", en: "A box you type in to find things." },
            },
            {
              emoji: "📋",
              title: { ar: "List · قائمة", en: "List" },
              text: { ar: "بطاقات كثيرة متتالية.", en: "Many cards in a row." },
            },
            {
              emoji: "🃏",
              title: { ar: "Card · بطاقة", en: "Card" },
              text: {
                ar: "صندوق معلومات يُبنى مرة ويُملأ مرات عديدة.",
                en: "One box of information, built once and filled many times.",
              },
            },
            {
              emoji: "🎠",
              title: { ar: "Carousel · شريط متحرّك", en: "Carousel" },
              text: { ar: "صفّ من الشرائح أو البطاقات تسحبه.", en: "A row of slides or cards you swipe through." },
            },
            {
              emoji: "⚪",
              title: { ar: "Carousel dots · نقاط الشرائح", en: "Carousel dots" },
              text: { ar: "توضّح الشريحة التي أنت عليها.", en: "Show which slide you’re on." },
            },
            {
              emoji: "🧭",
              title: { ar: "Bottom tab bar · شريط التنقل السفلي", en: "Bottom tab bar" },
              text: { ar: "التنقّل الرئيسي أسفل التطبيق.", en: "Main navigation at the bottom of an app." },
            },
          ],
        },
        {
          kind: "analogy",
          emoji: "🧠",
          title: { ar: "بطاقة واحدة. 2,000 مطعم.", en: "One card. 2,000 restaurants." },
          text: {
            ar: "في تطبيق طلبات، بطاقة المطعم تُبنى **مرة واحدة**، ثم تُملأ ببيانات 2,000 مطعم. تبنيها مرة وتستخدمها مرات عديدة = **مكوّن (component)**.",
            en: "In the Talabat app, the restaurant card is built **once**, then filled with the data of 2,000 restaurants. Build once, reuse = **component**.",
          },
        },
        { kind: "viz", id: "anatomy" },
        { kind: "heading", text: { ar: "تفاعل", en: "Act" } },
        {
          kind: "cards",
          items: [
            {
              emoji: "🔘",
              title: { ar: "Radio · اختر واحدًا", en: "Radio · pick one" },
              text: {
                ar: "تختار خيارًا واحدًا فقط، مثل مشروب واحد مع الوجبة.",
                en: "Pick exactly one option, like one drink with your combo.",
              },
            },
            {
              emoji: "☑️",
              title: { ar: "Checkbox · اختر أكثر من واحد", en: "Checkbox · pick many" },
              text: {
                ar: "تختار أكثر من خيار، أو لا شيء، مثل الإضافات: جبن، خس، مخلل.",
                en: "Pick many options, or none, like add-ons: cheese, lettuce, pickle.",
              },
            },
            {
              emoji: "➖",
              title: { ar: "Stepper · الكمية (− 1 +)", en: "Stepper · − 1 +" },
              text: { ar: "لتغيير رقم، مثل الكمية.", en: "Change a number, like quantity." },
            },
          ],
        },
        { kind: "heading", text: { ar: "الحالات: اطلبها", en: "States: ask for them" } },
        {
          kind: "text",
          text: {
            ar: "كل مكوّن له **حالات**: وجوه مختلفة حسب الموقف. القاعدة في الكتيّب: **اطلبها** صراحةً في طلبك.",
            en: "Every component has **states**: different faces for different moments. The handbook’s rule: **ask for them** in your prompt.",
          },
        },
        {
          kind: "cards",
          items: [
            {
              emoji: "⏳",
              title: { ar: "Loading · تحميل", en: "Loading" },
              text: { ar: "تظهر حتى تصل البيانات.", en: "Shown while data is on its way." },
            },
            {
              emoji: "🛒",
              title: { ar: "Empty · فارغ", en: "Empty" },
              text: { ar: "تظهر عندما لا يوجد شيء بعد، مثل سلة فارغة.", en: "Shown when there is nothing yet, like an empty cart." },
            },
            {
              emoji: "⚠️",
              title: { ar: "Error · خطأ", en: "Error" },
              text: { ar: "تظهر عند حدوث خطأ.", en: "Shown when something goes wrong." },
            },
          ],
        },
        {
          kind: "callout",
          tone: "tip",
          emoji: "💡",
          text: {
            ar: "في مشروع هذا الأسبوع، يكون موقع نادي السباحة جاهزًا فقط عندما يكون **لكل موقف حالة**: تحميل / فارغة / خطأ.",
            en: "In this week’s project, the swim club site is only ready when it **has a loading / empty / error state**.",
          },
        },
        { kind: "heading", text: { ar: "قطع الموقع: موقع طلبات", en: "Website pieces: Talabat website" } },
        {
          kind: "steps",
          title: { ar: "أعلى الصفحة، من البداية", en: "The top of the page" },
          items: [
            {
              title: { ar: "شريط التنقل (Navigation bar)", en: "Navigation bar" },
              text: { ar: "شريط الروابط أعلى الموقع.", en: "The strip of links across the top of a website." },
            },
            {
              title: { ar: "الشعار (Logo)", en: "Logo" },
              text: {
                ar: "علامة العلامة التجارية، وتنقلك عادةً إلى الرئيسية.",
                en: "The brand mark, usually links home.",
              },
            },
            {
              title: { ar: "روابط التنقل (Nav items)", en: "Nav items" },
              text: { ar: "الروابط داخل شريط التنقل.", en: "The links inside the navigation bar." },
            },
            {
              title: { ar: "تغيير اللغة (Language switch)", en: "Language switch" },
              text: { ar: "لتغيير اللغة (English ↔ العربية).", en: "Change the language (English ↔ العربية)." },
            },
            {
              title: { ar: "زر رئيسي (Button · CTA)", en: "Button (CTA)" },
              text: {
                ar: "الزر الذي تريد من الناس الضغط عليه، مثل «Contact us».",
                en: "The button you want people to press, like “Contact us”.",
              },
            },
            {
              title: { ar: "القسم الرئيسي (Hero section)", en: "Hero section" },
              text: { ar: "أول وأكبر قسم تراه في الصفحة.", en: "The big first thing you see on a page." },
            },
            {
              title: { ar: "زر رئيسي (Button · CTA)", en: "Button (CTA)" },
              text: {
                ar: "زر رئيسي داخل القسم الرئيسي، مثل «Talk to our team».",
                en: "A main button inside the hero section, like “Talk to our team”.",
              },
            },
          ],
        },
        {
          kind: "cards",
          title: { ar: "الشريط المتحرّك: «The big moments»", en: "Carousel: “The big moments”" },
          items: [
            {
              emoji: "🎠",
              title: { ar: "Carousel · شريط متحرّك", en: "Carousel" },
              text: {
                ar: "صفّ من الشرائح تسحبه؛ هنا محطات طلبات عبر السنوات.",
                en: "A row of slides you swipe through; here, Talabat’s milestones over the years.",
              },
            },
            {
              emoji: "🔤",
              title: { ar: "Title · العنوان", en: "Title" },
              text: { ar: "عنوان القسم فوق الشريط.", en: "The section title above the carousel." },
            },
            {
              emoji: "🖼️",
              title: { ar: "Image · صورة", en: "Image" },
              text: { ar: "صورة في كل شريحة.", en: "An image on each slide." },
            },
          ],
        },
        { kind: "heading", text: { ar: "الأسئلة الشائعة والتذييل", en: "FAQ and footer" } },
        {
          kind: "cards",
          title: { ar: "قسم الأسئلة الشائعة", en: "The FAQ section" },
          items: [
            {
              emoji: "🪗",
              title: { ar: "Accordion · أكورديون (قائمة قابلة للفتح)", en: "Accordion" },
              text: { ar: "أسئلة تنفتح واحدًا تلو الآخر.", en: "Questions that open one at a time." },
            },
            {
              emoji: "🔤",
              title: { ar: "Section title · عنوان القسم", en: "Section title" },
              text: { ar: "عنوان فوق الأسئلة.", en: "The title above the questions." },
            },
            {
              emoji: "➕",
              title: { ar: "Expand button (+) · زر الفتح", en: "Expand button (+)" },
              text: { ar: "تضغط عليه ليفتح السؤال.", en: "Tap it to open a question." },
            },
          ],
        },
        {
          kind: "steps",
          title: { ar: "قطع التذييل (Footer)", en: "Footer pieces" },
          items: [
            {
              title: { ar: "التذييل (Footer)", en: "Footer" },
              text: { ar: "الجزء السفلي من كل صفحة.", en: "The bottom part of every page." },
            },
            { title: { ar: "الشعار (Logo)", en: "Logo" } },
            { title: { ar: "أيقونات التواصل (Social icons)", en: "Social icons" } },
            { title: { ar: "معلومات التواصل (Contact info)", en: "Contact info" } },
            { title: { ar: "روابط التذييل (Footer links)", en: "Footer links" } },
            { title: { ar: "أزرار تحميل التطبيق (App download buttons)", en: "App download buttons" } },
            { title: { ar: "تغيير اللغة (Language switch)", en: "Language switch" } },
            { title: { ar: "حقوق النشر (Copyright)", en: "Copyright" } },
          ],
        },
        { kind: "heading", text: { ar: "قطع أخرى ستحتاج أسماءها", en: "More pieces you’ll want to name" } },
        {
          kind: "table",
          columns: [
            { ar: "القطعة", en: "Piece" },
            { ar: "ماذا تفعل", en: "What it does" },
          ],
          rows: [
            [
              { ar: "**Chips** · شرائح الاختيار", en: "**Chips**" },
              { ar: "عوامل تصفية صغيرة تضغط عليها للاختيار.", en: "Small tap-to-choose filters." },
            ],
            [
              { ar: "**Badge** · ملصق / شارة", en: "**Badge**" },
              { ar: "ملصق صغير فوق عنصر.", en: "A small label on top of something." },
            ],
            [
              { ar: "**Button** · زر", en: "**Button**" },
              { ar: "ينفّذ إجراءً؛ زر رئيسي واحد في كل شاشة.", en: "The main action; one primary button per screen." },
            ],
            [
              { ar: "**Bottom sheet** · لوحة سفلية منزلقة", en: "**Bottom sheet**" },
              { ar: "لوحة تظهر من أسفل الشاشة.", en: "A panel that slides up from the bottom." },
            ],
            [
              { ar: "**Toast** · رسالة منبثقة قصيرة", en: "**Toast**" },
              { ar: "رسالة قصيرة تظهر ثم تختفي.", en: "A short message that appears, then disappears." },
            ],
            [
              { ar: "**Sticky tabs** · تبويبات ثابتة", en: "**Sticky tabs**" },
              { ar: "تبويبات تبقى في الأعلى للتنقّل بين الأقسام.", en: "Tabs that stay on top to jump between sections." },
            ],
            [
              { ar: "**Progress tracker** · مؤشر التقدّم", en: "**Progress tracker**" },
              { ar: "يوضّح مقدار تقدّمك.", en: "Shows how far along you are." },
            ],
          ],
        },
        {
          kind: "callout",
          tone: "tip",
          emoji: "👆",
          text: {
            ar: "**زر رئيسي واحد في كل شاشة.** زر الإجراء الرئيسي (CTA = Call to action) هو الزر الذي تريد من الناس الضغط عليه.",
            en: "**One primary button per screen.** The CTA (call to action) is the button you want people to press.",
          },
        },
        {
          kind: "quiz",
          question: {
            ar: "في تطبيق طلبات، البطاقة نفسها تظهر لـ 2,000 مطعم. ماذا نسمّي هذه القطعة التي تُبنى مرة وتُستخدم مرات عديدة؟",
            en: "In the Talabat app, the same card shows 2,000 restaurants. What do we call a piece built once and reused many times?",
          },
          options: [
            { ar: "صورة ثابتة", en: "A static image" },
            { ar: "حالة (state)", en: "A state" },
            { ar: "مكوّن (component)", en: "A component" },
            { ar: "شريط تنقل", en: "A navigation bar" },
          ],
          answer: 2,
          explain: {
            ar: "تبنيها مرة وتستخدمها مرات عديدة = **مكوّن**. أما الحالة فهي وجه من وجوه المكوّن: تحميل أو فارغ أو خطأ.",
            en: "Build once, reuse = **component**. A state is one face of a component: loading, empty or error.",
          },
        },
        {
          kind: "quiz",
          question: {
            ar: "تريد أن يختار وليّ الأمر **مجموعة واحدة فقط** لطفله. أي قطعة تطلبها من Claude؟",
            en: "You want a parent to pick **exactly one** group for their child. Which piece do you ask Claude for?",
          },
          options: [
            { ar: "Checkboxes", en: "Checkboxes" },
            { ar: "Stepper (− 1 +)", en: "Stepper (− 1 +)" },
            { ar: "Toast", en: "Toast" },
            { ar: "Radio buttons", en: "Radio buttons" },
          ],
          answer: 3,
          explain: {
            ar: "**Radio** لاختيار خيار واحد فقط. Checkboxes لاختيار أكثر من خيار، و Stepper لتغيير رقم، و Toast رسالة قصيرة تظهر ثم تختفي.",
            en: "**Radio** = pick exactly one. Checkboxes = pick many, Stepper = change a number, Toast = a short message that appears, then disappears.",
          },
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────
    // 4 · Plan the project: the swim club (pages 12–13)
    // ─────────────────────────────────────────────────────────────
    {
      slug: "swim-club",
      emoji: "🏊",
      title: { ar: "خطّط للمشروع: نادي السباحة", en: "Plan the project: the swim club" },
      summary: {
        ar: "خمس خطوات تأخذك من فكرة إلى موقع حقيقي مع Claude، وأول عميل حقيقي لك: موقع تسجيل لنادي سباحة.",
        en: "Five steps take you from an idea to a live website with Claude, and your first real client: a swim club enrollment website.",
      },
      pages: [12, 13],
      keywords: [
        "swim club", "نادي السباحة", "brief", "المطلوب", "5 steps", "الخطوات الخمس", "journey", "رحلة المستخدم",
        "discount", "خصم", "Ready when", "enrollment", "تسجيل", "prototype", "Next.js", "Vercel",
        "وش المطلوب بالمشروع", "شلون ابدأ المشروع",
      ],
      blocks: [
        {
          kind: "lead",
          text: {
            ar: "**من فكرة إلى موقع حقيقي، مع Claude.** بنينا موقع نادي السباحة معًا. اتبع الخطوات الخمس نفسها في كل موقع تبنيه.",
            en: "**From idea to a live website, with Claude.** We built the swim club together. Follow the same 5 steps.",
          },
        },
        {
          kind: "flow",
          title: { ar: "خطوة بخطوة", en: "Step by step" },
          nodes: [
            { emoji: "🎨", title: { ar: "صمّمه", en: "Design it" }, sub: { ar: "Claude Design", en: "Claude Design" } },
            { emoji: "👆", title: { ar: "جرّبه", en: "Click through" }, sub: { ar: "اختبر التجربة", en: "Check the UX" } },
            { emoji: "📦", title: { ar: "سلّمه", en: "Hand off" }, sub: { ar: "من Design إلى Code", en: "Design → Code" } },
            { emoji: "🛠️", title: { ar: "ابنه", en: "Build it" }, sub: { ar: "Claude Code · Next.js", en: "Claude Code · Next.js" } },
            { emoji: "🚀", title: { ar: "انشره", en: "Go live" }, sub: { ar: "Vercel", en: "Vercel" } },
          ],
          caption: {
            ar: "تبدأ بتصميم في Claude Design، وتنتهي بموقع حقيقي مبنيّ بـ Next.js ومنشور على Vercel.",
            en: "You start with a design in Claude Design and end with a live website built in Next.js and deployed on Vercel.",
          },
        },
        {
          kind: "compare",
          title: { ar: "من أين تبدأ، وإلى أين تصل", en: "Where you start, where you end" },
          left: {
            label: { ar: "التصميم · Claude Design", en: "Design · Claude Design" },
            emoji: "🎨",
            tone: "neutral",
            points: [
              { ar: "نموذج تجريبي (prototype) يمكنك الضغط عليه.", en: "A clickable prototype." },
              { ar: "ليس تطبيقًا حقيقيًا بعد.", en: "Not a real app yet." },
            ],
          },
          right: {
            label: { ar: "الموقع الحقيقي · Next.js · Vercel", en: "Live website · Next.js · Vercel" },
            emoji: "🌐",
            tone: "good",
            points: [
              { ar: "موقع حقيقي مبنيّ بـ Next.js.", en: "A real website built in Next.js." },
              { ar: "رابط عام يستطيع أي أحد فتحه.", en: "A public link anyone can open." },
            ],
          },
        },
        { kind: "heading", text: { ar: "المطلوب: نادي السباحة", en: "The brief: the swim club" } },
        {
          kind: "text",
          text: {
            ar: "أول عميل حقيقي لك: **موقع تسجيل لنادي سباحة**.",
            en: "Your first real client: **a swim club enrollment website**.",
          },
        },
        {
          kind: "flow",
          title: { ar: "الرحلة: وليّ أمر، هاتف، 30 ثانية", en: "Journey: a parent, a phone, 30 seconds" },
          nodes: [
            { emoji: "👀", title: { ar: "تصفّح", en: "Browse" } },
            { emoji: "👆", title: { ar: "اختر", en: "Pick" } },
            { emoji: "📝", title: { ar: "سجّل", en: "Enroll" } },
            { emoji: "🏷️", title: { ar: "خصم", en: "Discount" }, sub: { ar: "10% · 15%", en: "10% · 15%" } },
            { emoji: "💳", title: { ar: "ادفع", en: "Pay" } },
          ],
          caption: {
            ar: "المستخدم وليّ أمر مشغول، على هاتفه، ويريد أن يُنهي التسجيل في نحو 30 ثانية.",
            en: "The user is a busy parent, on a phone, who wants to finish in about 30 seconds.",
          },
        },
        {
          kind: "callout",
          tone: "info",
          emoji: "🏷️",
          text: {
            ar: "**الخصم:** 10% عند تسجيل طفلين، و 15% عند تسجيل 3 أطفال أو أكثر.",
            en: "**The discount:** 10% for 2 kids, 15% for 3+ kids.",
          },
        },
        { kind: "heading", text: { ar: "القطع: سمِّها في طلبك", en: "Pieces: name them in your prompt" } },
        {
          kind: "cards",
          items: [
            {
              emoji: "🃏",
              title: { ar: "Card · بطاقة", en: "Card" },
              text: { ar: "بطاقة لكل موسم.", en: "One for each season." },
            },
            {
              emoji: "🔘",
              title: { ar: "Chips · فلاتر", en: "Chips" },
              text: {
                ar: "فلاتر للفترة (period) والوقت (shift) والمجموعة (group).",
                en: "Period · shift · group.",
              },
            },
            {
              emoji: "➖",
              title: { ar: "Stepper · عدّاد", en: "Stepper" },
              text: { ar: "عدد الأطفال.", en: "Number of children." },
            },
            {
              emoji: "🏷️",
              title: { ar: "Badge · ملصق", en: "Badge" },
              text: {
                ar: "ملصق الخصم «10% off»، أو «Full» للمجموعة الممتلئة.",
                en: "“10% off” · “Full”.",
              },
            },
          ],
        },
        {
          kind: "checklist",
          title: { ar: "يكون جاهزًا عندما…", en: "Ready when…" },
          items: [
            { ar: "الرحلة كاملة تعمل.", en: "The whole journey works." },
            { ar: "الخطوة التالية واضحة دائمًا.", en: "Next step is always obvious." },
            { ar: "لكل موقف حالة: تحميل / فارغة / خطأ.", en: "Has a loading / empty / error state." },
          ],
        },
        {
          kind: "callout",
          tone: "tip",
          emoji: "🧭",
          text: {
            ar: "**التجربة (UX) أولًا.** قائمة «يكون جاهزًا عندما…» هي ما تفحصه في الخطوة 2 (جرّبه)، قبل أن تبني أي شيء.",
            en: "**UX first.** The “Ready when…” list is what you check in step 2 (Click through), before you build anything.",
          },
        },
        {
          kind: "quiz",
          question: {
            ar: "لماذا تأتي خطوة «جرّبه» (Click through) قبل خطوة «سلّمه» (Hand off)؟",
            en: "Why does “Click through” come before “Hand off”?",
          },
          options: [
            {
              ar: "لتفحص التجربة (UX) وتصلح المشاكل في التصميم قبل أن يبدأ البناء.",
              en: "To check the UX and fix problems in the design before the build starts.",
            },
            { ar: "لأن Vercel يحتاجها لكي ينشر الموقع.", en: "Because Vercel needs it to deploy." },
            { ar: "لكي يثبّت Claude برنامج Node.js.", en: "So Claude can install Node.js." },
            { ar: "لا يهم الترتيب.", en: "The order doesn’t matter." },
          ],
          answer: 0,
          explain: {
            ar: "تضغط على كل شاشة كأنك وليّ أمر، وتراجع التجربة قبل البناء: هل الرحلة كاملة تعمل؟ وهل الخطوة التالية واضحة دائمًا؟",
            en: "You click every screen like a parent would and check the UX before you build: does the whole journey work, and is the next step always obvious?",
          },
        },
        {
          kind: "quiz",
          question: {
            ar: "أي قطعة تُظهر «Full» على مجموعة ممتلئة، أو «10% off» عند الخصم؟",
            en: "Which piece shows “Full” on a full group, or “10% off” for the discount?",
          },
          options: [
            { ar: "Stepper (− 1 +)", en: "Stepper (− 1 +)" },
            { ar: "Chips", en: "Chips" },
            { ar: "Badge", en: "Badge" },
            { ar: "Carousel", en: "Carousel" },
          ],
          answer: 2,
          explain: {
            ar: "**Badge** ملصق صغير فوق عنصر. Chips فلاتر للاختيار، و Stepper لتغيير عدد الأطفال.",
            en: "A **badge** is a small label on top of something. Chips are tap-to-choose filters; the stepper changes the number of children.",
          },
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────
    // 5 · Design it & click through · Claude Design (pages 14–18)
    // ─────────────────────────────────────────────────────────────
    {
      slug: "claude-design",
      emoji: "🖌️",
      title: { ar: "صمّمه وجرّبه: Claude Design", en: "Design it & click through: Claude Design" },
      summary: {
        ar: "الخطوتان 1 و 2: افتح Claude Design، واكتب طلبك بالأسئلة الأربعة، وعدّل القطع بالتعليقات، ثم اضغط على كل شاشة كأنك وليّ أمر.",
        en: "Steps 1 and 2: open Claude Design, prompt with the four questions, change pieces with comments, then click every screen like a parent would.",
      },
      pages: [14, 18],
      keywords: [
        "Claude Design", "design", "تصميم", "صمم", "claude.ai/design", "Artifacts", "canvas", "Tweaks", "comment",
        "تعليق", "@Claude", "prototype", "نموذج تجريبي", "Play", "click through", "design system",
        "شلون اعدل التصميم", "Share",
      ],
      blocks: [
        {
          kind: "lead",
          text: {
            ar: "**الخطوة 1 من 5: صمّمه.** في Claude Design تصف الشاشة بالكلمات، فيرسم Claude تصميمًا يمكنك الضغط عليه. ثم في **الخطوة 2** تجرّبه بنفسك قبل أي بناء.",
            en: "**Step 1 of 5: Design it.** In Claude Design you describe a screen and Claude draws a clickable design. Then in **step 2** you click through it yourself, before any building.",
          },
        },
        { kind: "heading", text: { ar: "افتح Claude Design", en: "Open Claude Design" } },
        {
          kind: "text",
          text: {
            ar: "تطبيق Claude ← Artifacts ← Design. تصاميمك تُحفظ هنا. **Artifact** يعني عملًا محفوظًا: تصميم أو مستند أو شرائح أو صفحة.",
            en: "Claude app → Artifacts → Design. Your designs are saved here. An **Artifact** is a saved piece of work: design, doc, slides or page.",
          },
        },
        {
          kind: "steps",
          items: [
            {
              title: { ar: "Artifacts", en: "Artifacts" },
              text: { ar: "من القائمة الجانبية.", en: "In the sidebar." },
            },
            {
              title: { ar: "Design", en: "Design" },
              text: { ar: "ابدأ تصميمًا جديدًا.", en: "Start a new design." },
            },
            {
              title: { ar: "تصميمك (Your design)", en: "Your design" },
              text: { ar: "افتح تصميمك في أي وقت.", en: "Open it any time." },
            },
          ],
        },
        {
          kind: "callout",
          tone: "tip",
          emoji: "💡",
          text: {
            ar: "تجده أيضًا مباشرة على `claude.ai/design`.",
            en: "Also at `claude.ai/design`.",
          },
        },
        { kind: "heading", text: { ar: "صمّمه", en: "Design it" } },
        {
          kind: "steps",
          title: { ar: "شاشة Claude Design", en: "The Claude Design screen" },
          items: [
            {
              title: { ar: "الطلب (Prompt)", en: "Prompt" },
              text: {
                ar: "اكتب طلبك بالأسئلة الأربعة: ماذا؟ ماذا يحتوي؟ كيف يبدو؟ متى ينتهي؟",
                en: "Use the 4 questions: WHAT? WHAT’S INSIDE? HOW? DONE?",
              },
            },
            {
              title: { ar: "نظام التصميم (Design system)", en: "Design system" },
              text: { ar: "اختياري.", en: "Optional." },
            },
            { title: { ar: "أرسل (Send)", en: "Send" } },
            { title: { ar: "النموذج (Model)", en: "Model" } },
            {
              title: { ar: "اللوحة (Canvas)", en: "Canvas" },
              text: { ar: "هنا يظهر التصميم.", en: "Your design appears here." },
            },
            {
              title: { ar: "مشاركة (Share)", en: "Share" },
              text: { ar: "مشاركة وتسليم (تصدير).", en: "Export and hand off." },
            },
            {
              title: { ar: "تعديلات سريعة (Tweaks)", en: "Tweaks" },
              text: { ar: "تعديل سريع دون طلب جديد.", en: "Adjust without a new prompt." },
            },
          ],
        },
        {
          kind: "prompt",
          title: { ar: "طلب نادي السباحة بالأسئلة الأربعة", en: "The swim club prompt, with the 4 questions" },
          text: "WHAT: An enrollment website for a swim club, for a busy parent signing their kids up on a phone. WHAT'S INSIDE: Season cards, chips for period, shift and group, a stepper for number of children, a discount badge (2 kids 10% off, 3+ kids 15% off), a Pay button and a confirmation screen. HOW: Clean and friendly, teal and white, mobile first. DONE: The whole journey from seasons to payment confirmation is clickable, with one error state for a group that is full.",
          note: {
            ar: "هذا هو الطلب الظاهر في لقطة الشاشة في الكتيّب. لاحظ كيف يجيب عن الأسئلة الأربعة، ويسمّي كل قطعة، ويطلب حالة خطأ.",
            en: "This is the prompt shown in the handbook’s screenshot. See how it answers the four questions, names every piece, and asks for an error state.",
          },
        },
        { kind: "heading", text: { ar: "تصميمك جاهز", en: "Your design is ready" } },
        {
          kind: "text",
          text: {
            ar: "اقرأ **ملخص Claude** أولًا، ثم راجع التصميم على اللوحة.",
            en: "Read **Claude’s summary**, then check the design on the canvas.",
          },
        },
        {
          kind: "steps",
          items: [
            {
              title: { ar: "ملف التصميم (Design file)", en: "Design file" },
              text: { ar: "افتحه أو صدّره.", en: "Open or export it." },
            },
            { title: { ar: "تصدير (Export)", en: "Export" } },
            {
              title: { ar: "ملخص Claude (Claude’s summary)", en: "Claude’s summary" },
              text: { ar: "ماذا بنى، وماذا افترض من عنده.", en: "What it built and what it made up." },
            },
            {
              title: { ar: "الأدوات (Tools)", en: "Tools" },
              text: { ar: "تحديد، نص، تعليق، رسم.", en: "Select, text, comment, draw." },
            },
            {
              title: { ar: "تشغيل (Play)", en: "Play" },
              text: { ar: "شغّل النموذج التجريبي وجرّبه.", en: "Click through the prototype." },
            },
            {
              title: { ar: "تصميمك (Your design)", en: "Your design" },
              text: { ar: "تصميمك على شاشة هاتف.", en: "On a phone frame." },
            },
            {
              title: { ar: "مشاركة (Share)", en: "Share" },
              text: { ar: "مشاركة وتسليم.", en: "Export and hand off." },
            },
          ],
        },
        {
          kind: "text",
          text: {
            ar: "في مثال الكتيّب، قال Claude إنه بنى نموذجًا تجريبيًا واحدًا لهاتف: بطاقات للمواسم، وفلاتر (chips) وعدّادًا لعدد الأطفال، وملصق خصم (10% لطفلين و 15% لثلاثة أو أكثر)، وحالة خطأ لمجموعة ممتلئة، ثم ملخص دفع وشاشة «You’re all set!». ثم ذكر ما **افترضه** من عنده: الأسعار، وأوقات الحصص، والمجموعات، والأيام.",
            en: "In the handbook’s example, Claude says it built one clickable phone prototype: season cards, chips and a stepper for the number of children, a discount badge (10% for 2 kids, 15% for 3+), an error state for a full group, then a pay summary and a “You’re all set!” screen. Then it lists what it **made up**: prices, shift times, groups and days.",
          },
        },
        {
          kind: "callout",
          tone: "warn",
          emoji: "✏️",
          text: {
            ar: "Claude افترض الأسعار والأوقات. **غيّرها إلى القيم الحقيقية.**",
            en: "Claude made up prices and times. **Swap in the real ones.**",
          },
        },
        { kind: "heading", text: { ar: "علّق لتعدّل", en: "Comment to change it" } },
        {
          kind: "text",
          text: {
            ar: "عدّل قطعة واحدة دون إعادة كتابة الطلب كله.",
            en: "Change one piece without rewriting the whole prompt.",
          },
        },
        {
          kind: "steps",
          items: [
            { title: { ar: "اضغط على قطعة", en: "Click a piece" } },
            { title: { ar: "اكتب `@Claude` ثم التعديل", en: "Type `@Claude` + your change" } },
            { title: { ar: "أرسل إلى Claude", en: "Send to Claude" } },
            { title: { ar: "شغّل وجرّب (Play)", en: "Play · try it" } },
          ],
        },
        {
          kind: "prompt",
          title: { ar: "مثال: سمِّ القطعة في تعليقك", en: "Example: name the piece in your comment" },
          text: "@Claude add a “6 spots left” badge to this season card.",
        },
        {
          kind: "compare",
          left: {
            label: { ar: "غامض", en: "Vague" },
            tone: "bad",
            points: [{ ar: "«make it better»", en: "“make it better”" }],
          },
          right: {
            label: { ar: "واضح", en: "Clear" },
            tone: "good",
            points: [{ ar: "«add a badge to this card»", en: "“add a badge to this card”" }],
          },
        },
        { kind: "heading", text: { ar: "الخطوة 2 من 5: جرّبه بنفسك", en: "Step 2 of 5: Click through it" } },
        {
          kind: "text",
          text: {
            ar: "اضغط على كل شاشة كأنك وليّ أمر، وراجع التجربة (UX) **قبل** أن تبني.",
            en: "Click every screen like a parent would. Check the UX **before** you build.",
          },
        },
        {
          kind: "steps",
          title: { ar: "ما الذي تفحصه في النموذج", en: "What to check in the prototype" },
          items: [
            {
              title: { ar: "Chips · فلاتر الاختيار", en: "Chips · pick one option" },
              text: {
                ar: "اختر خيارًا واحدًا، مثل الفترة والوقت (Morning / Afternoon / Evening).",
                en: "Pick one option, like the period and the shift (Morning / Afternoon / Evening).",
              },
            },
            {
              title: { ar: "Badge · الأماكن المتبقية", en: "Badge · spots left" },
              text: { ar: "ملصق يوضّح الأماكن المتبقية، مثل «7 spots».", en: "A label with the spots left, like “7 spots”." },
            },
            {
              title: { ar: "خطأ: المجموعة ممتلئة", en: "Error · the group is full" },
              text: {
                ar: "مجموعة Sharks عليها «Full»، وتظهر رسالة تطلب منك اختيار مجموعة أخرى.",
                en: "The Sharks group shows “Full”, and a message asks you to pick another group.",
              },
            },
            {
              title: { ar: "Stepper + ملصق 10%", en: "Stepper + 10% badge" },
              text: {
                ar: "اجعل عدد الأطفال 2، فيظهر ملصق «10% off» ويقلّ المجموع (مثل $468 بدل $520).",
                en: "Set 2 children: the “10% off” badge appears and the total drops (e.g. $468 instead of $520).",
              },
            },
            {
              title: { ar: "الزر الرئيسي (Primary button)", en: "Primary button" },
              text: { ar: "مثل Continue: ينقلك إلى الخطوة التالية.", en: "Like Continue: it takes you to the next step." },
            },
            {
              title: { ar: "التأكيد: تم الدفع", en: "Confirmation · it worked" },
              text: {
                ar: "شاشة «You’re all set!» مع رقم الحجز.",
                en: "A “You’re all set!” screen with the booking reference.",
              },
            },
          ],
        },
        {
          kind: "callout",
          tone: "success",
          emoji: "✅",
          text: {
            ar: "إذا كانت الرحلة كاملة تعمل، والخطوة التالية واضحة دائمًا، ورأيت حالة الخطأ، فأنت جاهز للتسليم إلى Claude Code.",
            en: "If the whole journey works, the next step is always obvious, and you saw the error state, you’re ready to hand off to Claude Code.",
          },
        },
        {
          kind: "quiz",
          question: {
            ar: "تريد إضافة ملصق إلى بطاقة موسم واحدة فقط. ما الطريقة الأفضل؟",
            en: "You want to add a badge to one season card only. What’s the best way?",
          },
          options: [
            { ar: "أعيد كتابة الطلب كله من البداية.", en: "Rewrite the whole prompt from the start." },
            {
              ar: "أضغط على البطاقة وأكتب: @Claude add a badge to this card",
              en: "Click the card and type: @Claude add a badge to this card",
            },
            { ar: "أكتب: make it better", en: "Type: make it better" },
            { ar: "أنتقل مباشرة إلى Claude Code.", en: "Go straight to Claude Code." },
          ],
          answer: 1,
          explain: {
            ar: "التعليق يعدّل قطعة واحدة دون إعادة كتابة الطلب كله. وسمِّ القطعة بوضوح («badge»، «this card») بدل «make it better».",
            en: "A comment changes one piece without rewriting the whole prompt. Name the piece clearly (“badge”, “this card”) instead of “make it better”.",
          },
        },
        {
          kind: "quiz",
          question: {
            ar: "ظهرت في تصميمك أسعار وأوقات لم تكتبها أنت. ماذا تفعل؟",
            en: "Your design shows prices and times you never wrote. What do you do?",
          },
          options: [
            { ar: "أتركها؛ Claude يعرف أسعار النادي.", en: "Leave them; Claude knows the club’s prices." },
            { ar: "أحذف كل البطاقات.", en: "Delete all the cards." },
            {
              ar: "أغيّرها إلى القيم الحقيقية، لأن Claude افترضها من عنده.",
              en: "Swap in the real values, because Claude made them up.",
            },
          ],
          answer: 2,
          explain: {
            ar: "ملخص Claude يذكر ما بناه وما افترضه. الأسعار والأوقات من افتراضه، فغيّرها إلى القيم الحقيقية.",
            en: "Claude’s summary lists what it built and what it made up. Prices and times were made up, so swap in the real ones.",
          },
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────
    // 6 · Build it · Claude Code (pages 19–25)
    // ─────────────────────────────────────────────────────────────
    {
      slug: "claude-code",
      emoji: "🛠️",
      title: { ar: "سلّمه وابنه: Claude Code و Next.js", en: "Hand off & build it: Claude Code & Next.js" },
      summary: {
        ar: "جهّز Node.js و Vercel مرة واحدة، ثم سلّم تصميمك إلى Claude Code ليحوّله إلى موقع Next.js حقيقي، وشغّله وجرّبه على `localhost:3000`.",
        en: "Set up Node.js and Vercel once, then hand your design to Claude Code to turn it into a real Next.js website, and run and test it on `localhost:3000`.",
      },
      pages: [19, 25],
      keywords: [
        "Claude Code", "Next.js", "Node.js", "npm", "LTS", "node -v", "HTML", "export", "تصدير", "hand off", "تسليم",
        "environment", "البيئة", "localhost:3000", "dev server", "preview", "install", "تثبيت",
        "شلون اشغل الموقع", "swim-club",
      ],
      blocks: [
        {
          kind: "lead",
          text: {
            ar: "**الخطوتان 3 و 4 من 5: سلّمه، ثم ابنه.** تصميمك في Claude Design نموذج تجريبي. هنا يحوّله Claude Code إلى موقع حقيقي بـ Next.js، يعمل أولًا على جهازك.",
            en: "**Steps 3 and 4 of 5: hand it off, then build it.** Your Claude Design file is a prototype. Here Claude Code turns it into a real Next.js website that runs on your computer first.",
          },
        },
        { kind: "heading", text: { ar: "جهّز مرة واحدة", en: "Set up once" } },
        {
          kind: "flow",
          nodes: [
            { emoji: "🎨", title: { ar: "التصميم", en: "Design" } },
            { emoji: "💻", title: { ar: "Claude Code", en: "Claude Code" }, sub: { ar: "يبني", en: "builds" } },
            { emoji: "⚙️", title: { ar: "Node.js", en: "Node.js" }, sub: { ar: "يشغّل", en: "runs" } },
            { emoji: "🚀", title: { ar: "Vercel", en: "Vercel" }, sub: { ar: "ينشر", en: "publishes" } },
            { emoji: "🔗", title: { ar: "رابط حقيقي", en: "Live link" } },
          ],
        },
        {
          kind: "steps",
          title: { ar: "ثبّت مرة واحدة", en: "Install once" },
          items: [
            {
              title: { ar: "ثبّت Node.js: الصق هذا الطلب في Claude", en: "Install Node.js · paste this in Claude" },
              prompt:
                "Turn on computer use and install the latest LTS version of Node.js on my computer using the system package manager (winget on Windows, Homebrew on Mac; if Homebrew isn’t installed, use the official installer). Ask me before downloading, then confirm it worked by checking node -v and npm -v.",
              text: {
                ar: "أو ثبّته يدويًا من `nodejs.org` ← نسخة **LTS**.",
                en: "Or by hand: `nodejs.org` → **LTS**.",
              },
            },
            {
              title: { ar: "أنشئ حساب Vercel", en: "Create a Vercel account" },
              code: "vercel.com/signup",
              text: { ar: "اختر خطة **Hobby** (مجانية).", en: "Choose **Hobby** (free)." },
            },
          ],
        },
        {
          kind: "terms",
          title: { ar: "كلمات في طلب التثبيت", en: "Words in the install prompt" },
          items: [
            {
              term: "Node.js",
              text: {
                ar: "المحرّك الذي يشغّل تطبيقك على جهازك.",
                en: "The engine that runs your app on your computer.",
              },
              example: { ar: "تتحقّق منه بـ `node -v`.", en: "Check it with `node -v`." },
            },
            {
              term: "LTS",
              text: {
                ar: "دعم طويل المدى (Long-Term Support): النسخة المستقرة التي تثبّتها.",
                en: "Long-Term Support: the stable version to install.",
              },
            },
            {
              term: "npm",
              text: {
                ar: "الأداة التي تثبّت الحزم لتطبيقك.",
                en: "The tool that installs packages for your app.",
              },
              example: { ar: "تتحقّق منه بـ `npm -v`.", en: "Check it with `npm -v`." },
            },
          ],
        },
        { kind: "heading", text: { ar: "لماذا Next.js، وليس ملف HTML واحد؟", en: "Why Next.js, not one HTML file?" } },
        {
          kind: "cards",
          items: [
            {
              emoji: "♻️",
              title: { ar: "إعادة الاستخدام", en: "Reuse" },
              text: {
                ar: "ابنِ القطعة مرة واحدة واستخدمها في كل مكان.",
                en: "Build a piece once, use it everywhere.",
              },
            },
            {
              emoji: "🔗",
              title: { ar: "صفحات حقيقية", en: "Real pages" },
              text: { ar: "كل شاشة لها رابط.", en: "Every screen has its own link." },
            },
            {
              emoji: "🌱",
              title: { ar: "النمو", en: "Grow" },
              text: { ar: "جاهز للأسابيع 2–4.", en: "Ready for Weeks 2–4." },
            },
          ],
        },
        {
          kind: "terms",
          title: { ar: "ثلاث كلمات: HTML و Next.js والإطار", en: "Three words: HTML, Next.js, framework" },
          items: [
            {
              term: "HTML",
              text: {
                ar: "اللغة التي يقرؤها المتصفح ليعرض الصفحة. هذا هو الملف الذي تصدّره من Claude Design.",
                en: "What a browser reads to draw a page. It’s the file you export from Claude Design.",
              },
            },
            {
              term: "Framework",
              text: { ar: "إطار العمل: هيكل جاهز لبناء التطبيقات.", en: "A ready structure for building apps." },
            },
            {
              term: "Next.js",
              text: {
                ar: "الإطار الذي يحوّل تصميمك إلى موقع حقيقي.",
                en: "The framework that turns your design into a real website.",
              },
            },
          ],
        },
        {
          kind: "callout",
          tone: "info",
          emoji: "➡️",
          text: {
            ar: "**التالي:** اتبع خطوات بناء الموقع، خطوة بخطوة.",
            en: "**Next:** follow Build a website, step by step.",
          },
        },
        { kind: "heading", text: { ar: "الخطوة 3 من 5: سلّمه إلى Claude Code", en: "Step 3 of 5: Hand it to Claude Code" } },
        {
          kind: "steps",
          title: { ar: "في Claude Design: Share ← Export", en: "In Claude Design: Share → Export" },
          items: [
            { title: { ar: "مشاركة (Share)", en: "Share" } },
            { title: { ar: "تبويب التصدير (Export)", en: "Export tab" } },
            {
              title: { ar: "HTML", en: "HTML" },
              text: { ar: "حمّل ملف التصميم.", en: "Download the design file." },
            },
            {
              title: { ar: "More formats and apps ← Claude Code ← Send", en: "More formats and apps → Claude Code → Send" },
              text: { ar: "أرسل إلى Claude Code.", en: "Send it to Claude Code." },
            },
            {
              title: { ar: "Local agent", en: "Local agent" },
              text: { ar: "يبني على جهازك.", en: "Builds on your computer." },
            },
            {
              title: { ar: "التعليمات (Instructions)", en: "Instructions" },
              text: {
                ar: "تعليمات مثل «Build this in Next.js…». في مثال الكتيّب: «Build this as a real website using Next.js. Turn the repeated pieces into components. No database, login or real payments yet.»",
                en: "Instructions like “Build this in Next.js…”. In the handbook’s example: “Build this as a real website using Next.js. Turn the repeated pieces into components. No database, login or real payments yet.”",
              },
            },
            {
              title: { ar: "انسخ الطلب (Copy prompt)", en: "Copy prompt" },
              text: { ar: "انسخه والصقه في تبويب Code.", en: "Paste it in the Code tab." },
            },
          ],
        },
        {
          kind: "prompt",
          title: { ar: "الصقه مع ملف HTML في Claude Code", en: "Paste with the HTML file in Claude Code" },
          text: "I will give you an HTML and I want you to convert it to Next.js, I want you to keep in mind:\n1. Ensure we are using reusable components\n2. Ensure we have a responsive design\n3. Ensure proper state handling\n4. Keep in mind best scalability practice and maintenance",
          note: {
            ar: "النقاط الأربع هي ما يجعل موقعك سهل التعديل والنمو. معانيها في الأسفل.",
            en: "The four points are what make your site easy to change and grow. Their meanings are below.",
          },
        },
        {
          kind: "terms",
          title: { ar: "النقاط الأربع في الطلب", en: "The 4 points in the prompt" },
          items: [
            {
              term: "Reusable components",
              text: {
                ar: "مكوّنات قابلة لإعادة الاستخدام: قطع تبنيها مرة وتستخدمها في كل مكان.",
                en: "Pieces you build once and reuse everywhere.",
              },
            },
            {
              term: "Responsive design",
              text: {
                ar: "تصميم متجاوب: يعمل جيدًا على الهاتف والجهاز اللوحي والحاسوب.",
                en: "Works well on phone, tablet and desktop.",
              },
            },
            {
              term: "State handling",
              text: {
                ar: "إدارة الحالة: كيف يتذكّر التطبيق اختياراتك.",
                en: "How the app remembers what you picked.",
              },
            },
            {
              term: "Scalability",
              text: {
                ar: "قابلية التوسّع: التطبيق يكبر دون أن تبدأ من الصفر.",
                en: "The app can grow without starting again.",
              },
            },
          ],
        },
        { kind: "heading", text: { ar: "الخطوة 4 من 5: افتح Claude Code", en: "Step 4 of 5: Open Claude Code" } },
        {
          kind: "text",
          text: {
            ar: "تطبيق Claude ← Code. اختر المكان الذي سيبني فيه Claude.",
            en: "Claude app → Code. Pick where Claude builds.",
          },
        },
        {
          kind: "steps",
          items: [
            { title: { ar: "تبويب Code", en: "Code tab" } },
            {
              title: { ar: "البيئة (Environment)", en: "Environment" },
              text: { ar: "اضغط لتختار البيئة.", en: "Click to choose." },
            },
            {
              title: { ar: "Local ← This computer", en: "Local → This computer" },
              text: { ar: "على جهازك.", en: "On your computer." },
            },
            {
              title: { ar: "New environment ← مجلد", en: "New environment → folder" },
              text: { ar: "مجلد جديد، مثل `swim-club`.", en: "A new folder, like `swim-club`." },
            },
            { title: { ar: "النموذج (Model)", en: "Model" } },
          ],
        },
        {
          kind: "callout",
          tone: "tip",
          emoji: "📎",
          text: {
            ar: "أضف ملف HTML الذي نزّلته، ثم الصق الطلب من خطوة التسليم.",
            en: "Add the downloaded HTML file, then paste the prompt from the Hand off step.",
          },
        },
        { kind: "heading", text: { ar: "أنشئ البيئة", en: "Create your environment" } },
        {
          kind: "steps",
          title: { ar: "بعد الضغط على New environment", en: "After you click New environment" },
          items: [
            { title: { ar: "Local", en: "Local" }, text: { ar: "على جهازك.", en: "On your computer." } },
            { title: { ar: "سمِّ تطبيقك", en: "Name your app" } },
            { title: { ar: "اضغط Add واختر المجلد", en: "Add → pick your folder" } },
            { title: { ar: "أنشئ البيئة (Create environment)", en: "Create environment" } },
          ],
        },
        { kind: "heading", text: { ar: "أرسل الملف والطلب", en: "Send the HTML and prompt" } },
        {
          kind: "text",
          text: {
            ar: "أرفق ملف HTML الذي نزّلته، والصق الطلب، ثم أرسل. بعدها اقرأ **خطة Claude** في ردّه.",
            en: "Attach the HTML file you downloaded, paste the prompt, and send. Then read **Claude’s plan** in its reply.",
          },
        },
        {
          kind: "steps",
          items: [
            { title: { ar: "ملف HTML مرفق", en: "The HTML file · attached" } },
            { title: { ar: "الطلب", en: "The prompt" }, text: { ar: "من خطوة التسليم.", en: "From the Hand off step." } },
            { title: { ar: "زر +", en: "+" }, text: { ar: "أرفق ملفات.", en: "Attach files." } },
            { title: { ar: "أرسل ↵", en: "Send ↵" } },
            {
              title: { ar: "نسيت الملف؟ Claude سيطلبه", en: "Forgot the HTML? Claude asks for it" },
              text: {
                ar: "في مثال الكتيّب كان المجلد فارغًا، فقال Claude إنه جاهز للتحويل لكنه لا يملك ملف HTML بعد، وطلب أن تلصقه في المحادثة أو تحفظه في المجلد (مثل `index.html`).",
                en: "In the handbook’s example the folder was empty, so Claude said it was ready to convert but didn’t have the HTML yet, and asked you to paste it in the chat or save it in the folder (e.g. `index.html`).",
              },
            },
            {
              title: { ar: "كيف ينفّذ النقاط الأربع", en: "How it meets your 4 points" },
              text: {
                ar: "يشرح Claude خطته لكل نقطة: مكوّنات قابلة لإعادة الاستخدام، وتصميم متجاوب يبدأ بالهاتف، وإدارة الحالة، وهيكل مجلدات واضح يسهّل الصيانة. اقرأها قبل أن يبدأ.",
                en: "Claude explains its plan for each point: reusable components, a mobile-first responsive design, state handling, and a clear folder structure for easy maintenance. Read it before it starts.",
              },
            },
            {
              title: { ar: "بيئتك", en: "Your environment" },
              text: {
                ar: "تأكّد أن Claude يعمل في البيئة والمجلد الصحيحين.",
                en: "Check that Claude is working in the right environment and folder.",
              },
            },
          ],
        },
        { kind: "heading", text: { ar: "شغّله وجرّبه", en: "Run it. Test it." } },
        {
          kind: "prompt",
          title: { ar: "اطلب التشغيل والمعاينة", en: "Ask to run and preview" },
          text: "Run the app and open the preview so I can click through it.",
        },
        {
          kind: "steps",
          items: [
            {
              title: { ar: "الخادم المحلي (Dev server)", en: "Dev server" },
              text: { ar: "الموقع يعمل على جهازك.", en: "Your site running on your computer." },
              code: "localhost:3000",
            },
            {
              title: { ar: "تقرير الاختبار (Claude’s test report)", en: "Claude’s test report" },
              text: { ar: "ما الذي فحصه Claude.", en: "What it checked." },
            },
            {
              title: { ar: "العنوان (Address)", en: "Address" },
              text: { ar: "كل شاشة لها رابط.", en: "Each screen has its own link." },
            },
            {
              title: { ar: "موقعك الحقيقي", en: "Your real website" },
              text: { ar: "جرّبه بالضغط عليه.", en: "Click through it." },
            },
            {
              title: { ar: "الرسم على الصفحة (Annotate)", en: "Annotate" },
              text: { ar: "ارسم على الصفحة لتطلب تعديلًا.", en: "Draw on the page to request a change." },
            },
            {
              title: { ar: "المعاينة (Preview)", en: "Preview" },
              text: { ar: "افتح المعاينة أو أغلقها.", en: "Open or close the browser." },
            },
          ],
        },
        {
          kind: "text",
          text: {
            ar: "في مثال الكتيّب، مرّ Claude على تسجيل كامل: اختار Winter 2027 و Afternoon و Dolphins وطفلين، فظهر خصم الإخوة 10% (2 × $260 = $520، ناقص $52 = $468)، ثم دفع ببريد تجريبي ووصل إلى «You’re all set!». وقال إن المتصفح لم يُظهر أخطاء، وإنه ثبّت الحزم بـ `npm install` ليعمل الموقع.",
            en: "In the handbook’s example, Claude went through a whole enrollment: it picked Winter 2027, Afternoon, Dolphins and 2 children, the 10% sibling discount appeared (2 × $260 = $520, minus $52 = $468), then it paid with a test email and reached “You’re all set!”. It reported no errors in the browser, and that it installed the packages with `npm install` to get it running.",
          },
        },
        {
          kind: "callout",
          tone: "success",
          emoji: "✅",
          text: {
            ar: "إذا فتحت `localhost:3000` واستطعت إكمال الرحلة كلها، فموقعك يعمل على جهازك. الخطوة التالية: انشره.",
            en: "If `localhost:3000` opens and you can finish the whole journey, your site works on your computer. Next step: go live.",
          },
        },
        {
          kind: "quiz",
          question: {
            ar: "لماذا نحوّل التصميم إلى Next.js بدل ملف HTML واحد؟",
            en: "Why do we convert the design to Next.js instead of one HTML file?",
          },
          options: [
            { ar: "لأن ملف HTML لا يفتح في المتصفح.", en: "Because an HTML file can’t open in a browser." },
            { ar: "لكي لا نحتاج Node.js.", en: "So we don’t need Node.js." },
            { ar: "لأن Claude Design لا يصدّر إلا Next.js.", en: "Because Claude Design only exports Next.js." },
            {
              ar: "لنعيد استخدام القطع، ويكون لكل شاشة رابط، ويكون جاهزًا للنمو في الأسابيع القادمة.",
              en: "To reuse pieces, give every screen its own link, and be ready to grow in the next weeks.",
            },
          ],
          answer: 3,
          explain: {
            ar: "Reuse · Real pages · Grow: ابنِ القطعة مرة واستخدمها في كل مكان، ولكل شاشة رابط، وجاهز للأسابيع 2–4.",
            en: "Reuse · Real pages · Grow: build a piece once and use it everywhere, every screen has its own link, ready for Weeks 2–4.",
          },
        },
        {
          kind: "quiz",
          question: {
            ar: "طلبت من Claude Code تشغيل الموقع. أين تراه يعمل على جهازك قبل النشر؟",
            en: "You asked Claude Code to run the app. Where do you see it running on your computer before going live?",
          },
          options: [
            { ar: "`vercel.com/signup`", en: "`vercel.com/signup`" },
            { ar: "`claude.ai/design`", en: "`claude.ai/design`" },
            { ar: "`localhost:3000`", en: "`localhost:3000`" },
            { ar: "`nodejs.org`", en: "`nodejs.org`" },
          ],
          answer: 2,
          explain: {
            ar: "الخادم المحلي (dev server) يشغّل موقعك على جهازك على `localhost:3000`، وتفتحه المعاينة (Preview) داخل Claude.",
            en: "The dev server runs your site on your own computer at `localhost:3000`, and the Preview opens it inside Claude.",
          },
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────
    // 7 · Go live · Vercel (pages 26–29)
    // ─────────────────────────────────────────────────────────────
    {
      slug: "vercel",
      emoji: "🚀",
      title: { ar: "انشره: Vercel", en: "Go live: Vercel" },
      summary: {
        ar: "الخطوة 5 من 5: انشر موقعك على Vercel بطلبين في Claude Code أو بالأزرار من لوحة Vercel، واحصل على رابط يستطيع أي أحد فتحه.",
        en: "Step 5 of 5: deploy your site to Vercel with two prompts in Claude Code or by clicking in the Vercel dashboard, and get a link anyone can open.",
      },
      pages: [26, 29],
      keywords: [
        "Vercel", "deploy", "نشر", "انشر", "production", "production link", "الرابط", "live", "Hobby", "dashboard",
        "Domains", "Deployments", "Import Git Repository", "GitHub", "Git URL", "private window",
        "شلون انشر الموقع", "وين الرابط",
      ],
      blocks: [
        {
          kind: "lead",
          text: {
            ar: "**الخطوة 5 من 5: انشره.** Vercel هو المنصة التي تنشر تطبيقك على الإنترنت. بعد دقيقة تقريبًا يصبح لموقعك **رابط عام** يستطيع أي أحد فتحه.",
            en: "**Step 5 of 5: Go live.** Vercel is the home that puts your app online. In about a minute your site gets a **public link** anyone can open.",
          },
        },
        { kind: "heading", text: { ar: "انشره على Vercel من Claude Code", en: "Go live with Vercel from Claude Code" } },
        {
          kind: "text",
          text: {
            ar: "ارجع إلى Claude Code وأرسل هذين الطلبين:",
            en: "Back in Claude Code, send these two prompts.",
          },
        },
        {
          kind: "prompt",
          title: { ar: "الطلب 1: انشر", en: "Prompt 1: deploy" },
          text: "Deploy this project to Vercel production. If I need to log in, tell me what to do.",
        },
        {
          kind: "prompt",
          title: { ar: "الطلب 2: الرابط", en: "Prompt 2: the link" },
          text: "Give me the production link anyone can open.",
        },
        { kind: "viz", id: "deploy" },
        {
          kind: "steps",
          title: { ar: "لوحتك في `vercel.com`", en: "Your dashboard at `vercel.com`" },
          items: [
            { title: { ar: "Hobby", en: "Hobby" }, text: { ar: "الخطة المجانية.", en: "The free plan." } },
            {
              title: { ar: "Projects", en: "Projects" },
              text: { ar: "جميع المواقع التي نشرتها.", en: "Every site you deployed." },
            },
            {
              title: { ar: "Deployments", en: "Deployments" },
              text: { ar: "كل نسخة نشرتها.", en: "Every version." },
            },
            { title: { ar: "Domains", en: "Domains" }, text: { ar: "روابطك.", en: "Your links." } },
            { title: { ar: "Create New", en: "Create New" }, text: { ar: "إنشاء جديد.", en: "Create something new." } },
            {
              title: { ar: "بطاقة مشروعك", en: "Your project card" },
              text: { ar: "اضغط على مشروعك وانسخ الرابط.", en: "Click it to get the link." },
            },
          ],
        },
        {
          kind: "callout",
          tone: "tip",
          emoji: "🔗",
          text: {
            ar: "افتح الرابط القصير من هاتفك في **نافذة خاصة**. هذا ما يراه أي زائر.",
            en: "Open the short link on your phone in a **private window**. That’s what a stranger sees.",
          },
        },
        { kind: "heading", text: { ar: "أو انشر من Vercel", en: "Or deploy from Vercel" } },
        {
          kind: "text",
          text: {
            ar: "تفضّل الأزرار؟ انشر من لوحة Vercel.",
            en: "Prefer clicking? Deploy from the Vercel dashboard.",
          },
        },
        {
          kind: "steps",
          items: [
            { title: { ar: "Create New", en: "Create New" }, text: { ar: "جديد.", en: "New." } },
            { title: { ar: "Project", en: "Project" }, text: { ar: "مشروع.", en: "A project." } },
            {
              title: { ar: "Folder", en: "Folder" },
              text: { ar: "اختر مجلد مشروعك.", en: "Choose your project folder." },
            },
            {
              title: { ar: "Import Git Repository", en: "Import Git Repository" },
              text: { ar: "إذا كان كودك على GitHub.", en: "If your code is on GitHub." },
            },
            { title: { ar: "Import", en: "Import" }, text: { ar: "استيراد.", en: "Import it." } },
            { title: { ar: "أو الصق رابط Git", en: "Or paste a Git URL" } },
          ],
        },
        {
          kind: "callout",
          tone: "info",
          emoji: "📚",
          text: {
            ar: "**مستودع Git (Git repository)** هو المكان الذي يُحفظ فيه كودك ونسخه. ستحفظ كودك على Git و GitHub في الأسبوع 2.",
            en: "A **Git repository** is where your code and its versions are stored. You’ll save your code with Git & GitHub in Week 2.",
          },
        },
        { kind: "heading", text: { ar: "راجع وانشر", en: "Check and deploy" } },
        {
          kind: "text",
          text: {
            ar: "Vercel يقرأ مجلدك ويملأ الإعدادات تلقائيًا. راجعها، ثم انشر.",
            en: "Vercel reads your folder and fills in the settings. Check them, then deploy.",
          },
        },
        {
          kind: "steps",
          items: [
            { title: { ar: "ملفاتك", en: "Your files" } },
            { title: { ar: "الإطار: Next.js", en: "Framework: Next.js" } },
            { title: { ar: "Team: Hobby (مجانية)", en: "Team: Hobby (free)" } },
            { title: { ar: "اسم المشروع", en: "Project name" } },
            { title: { ar: "انشر (Deploy)", en: "Deploy" } },
          ],
        },
        {
          kind: "callout",
          tone: "info",
          emoji: "⏳",
          text: {
            ar: "انتظر دقيقة تقريبًا. عندما ينتهي، يعطيك Vercel الرابط.",
            en: "Wait about a minute. When it’s done, Vercel gives you the live link.",
          },
        },
        { kind: "heading", text: { ar: "أصبح موقعك حقيقيًا!", en: "It’s live!" } },
        {
          kind: "steps",
          items: [
            { title: { ar: "مبروك! أصبح موقعك متاحًا على الإنترنت", en: "Congratulations! It’s live" } },
            { title: { ar: "اضغط على الصورة لفتح موقعك", en: "Click the preview to open your site" } },
          ],
        },
        {
          kind: "callout",
          tone: "success",
          emoji: "🎉",
          text: {
            ar: "من فكرة إلى موقع حقيقي. افتحه من هاتفك، وأرسل الرابط إلى صديق.",
            en: "Idea to live website. Open it on your phone and send the link to a friend.",
          },
        },
        {
          kind: "quiz",
          question: {
            ar: "نشرت موقعك. كيف ترى ما يراه أي زائر غريب؟",
            en: "Your site is deployed. How do you see what a stranger sees?",
          },
          options: [
            {
              ar: "أفتح الرابط القصير من هاتفي في نافذة خاصة.",
              en: "Open the short link on my phone in a private window.",
            },
            { ar: "أفتح `localhost:3000` على حاسوبي.", en: "Open `localhost:3000` on my computer." },
            { ar: "أضغط Play في Claude Design.", en: "Press Play in Claude Design." },
          ],
          answer: 0,
          explain: {
            ar: "النافذة الخاصة على هاتفك تعرض الموقع كما يراه أي زائر. أما `localhost:3000` فيعمل على جهازك فقط.",
            en: "A private window on your phone shows the site the way any visitor sees it. `localhost:3000` only runs on your own computer.",
          },
        },
        {
          kind: "quiz",
          question: {
            ar: "ما الفرق بين `localhost:3000` والرابط العام (production link)؟",
            en: "What’s the difference between `localhost:3000` and the production link?",
          },
          options: [
            { ar: "لا فرق؛ كلاهما يفتحه أي أحد.", en: "No difference; anyone can open both." },
            {
              ar: "`localhost` يعمل على جهازك فقط، والرابط العام يستطيع أي أحد فتحه.",
              en: "`localhost` runs only on your computer; anyone can open the production link.",
            },
            { ar: "`localhost` هو رابط Vercel المجاني.", en: "`localhost` is Vercel’s free link." },
            { ar: "الرابط العام يعمل فقط داخل Claude.", en: "The production link only works inside Claude." },
          ],
          answer: 1,
          explain: {
            ar: "الخادم المحلي (localhost) هو تطبيقك يعمل على جهازك. أما الرابط العام فهو الرابط القصير الذي يعطيك إياه Vercel بعد النشر، ويستطيع أي أحد فتحه.",
            en: "The dev server (localhost) is your app running on your own computer. The production link is the short public link Vercel gives you after you deploy, and anyone can open it.",
          },
        },
      ],
    },
  ],
};

// ─────────────────────────────────────────────────────────────
// Glossary · Week 1 words (pages 30–34), in handbook order
// ─────────────────────────────────────────────────────────────
const G_CLAUDE = { ar: "Claude", en: "Claude" };
const G_PROMPTING = { ar: "كتابة الطلب", en: "Prompting" };
const G_HOW = { ar: "كيف تُبنى التطبيقات", en: "How apps are built" };
const G_COMPONENTS = { ar: "المكوّنات", en: "Components" };
const G_BUILD = { ar: "البناء والنشر", en: "Build and go live" };

export const week1Terms: Term[] = [
  // ── Claude ──
  {
    term: "Claude",
    ar: "Claude (المساعد الذكي)",
    def: { ar: "مساعد ذكاء اصطناعي من Anthropic تبني معه.", en: "Anthropic’s AI assistant you build with." },
    week: 1,
    group: G_CLAUDE,
    lesson: "meet-claude",
  },
  {
    term: "Chat",
    ar: "المحادثة",
    def: {
      ar: "للأسئلة والتعلّم؛ يُجيب وينتظر ولا يبني.",
      en: "Talk, ask and learn. Answers and waits; doesn’t build.",
    },
    week: 1,
    group: G_CLAUDE,
    lesson: "meet-claude",
  },
  {
    term: "Cowork",
    ar: "العمل المشترك",
    def: {
      ar: "تعطيه مهمة كاملة فيعيد إليك ملفًا جاهزًا.",
      en: "Hand off a whole task and get a finished file back.",
    },
    week: 1,
    group: G_CLAUDE,
    lesson: "meet-claude",
  },
  {
    term: "Projects",
    ar: "المشاريع",
    def: {
      ar: "مساحة تتذكّر ملفات تطبيقك وتعليماته ومحادثاته.",
      en: "A space that remembers your app’s files, instructions and chats.",
    },
    week: 1,
    group: G_CLAUDE,
    lesson: "meet-claude",
  },
  {
    term: "Claude Code",
    ar: "Claude Code (بيئة البرمجة)",
    def: {
      ar: "المكان الذي يبني فيه Claude تطبيقك ويشغّله داخل مجلدك.",
      en: "Where Claude builds and runs your app in your folder.",
    },
    week: 1,
    group: G_CLAUDE,
    lesson: "claude-code",
  },
  {
    term: "Claude Design",
    ar: "Claude Design (أداة التصميم)",
    def: {
      ar: "تصف شاشة فيرسم Claude تصميمًا يمكنك الضغط عليه.",
      en: "Describe a screen and Claude draws a clickable design.",
    },
    week: 1,
    group: G_CLAUDE,
    lesson: "claude-design",
  },
  {
    term: "Artifact",
    ar: "عمل محفوظ",
    def: {
      ar: "عمل محفوظ: تصميم أو مستند أو شرائح أو صفحة.",
      en: "A saved piece of work: design, doc, slides or page.",
    },
    week: 1,
    group: G_CLAUDE,
    lesson: "claude-design",
  },
  {
    term: "Model",
    ar: "النموذج",
    def: {
      ar: "عقل Claude: Haiku للسرعة، و Sonnet لمعظم المهام، و Opus للأصعب.",
      en: "The Claude “brain”: Haiku (fast), Sonnet (most work), Opus (hardest).",
    },
    week: 1,
    group: G_CLAUDE,
    lesson: "meet-claude",
  },
  {
    term: "Effort",
    ar: "مستوى الجهد",
    def: { ar: "مقدار تفكير Claude في كل إجابة.", en: "How hard Claude thinks on each answer." },
    week: 1,
    group: G_CLAUDE,
    lesson: "meet-claude",
  },
  {
    term: "Usage",
    ar: "الاستهلاك",
    def: { ar: "رصيدك في Claude، ويتجدّد كل 5 ساعات.", en: "Your Claude budget; refills every 5 hours." },
    week: 1,
    group: G_CLAUDE,
    lesson: "meet-claude",
  },
  {
    term: "Prompt",
    ar: "الطلب (البرومبت)",
    def: { ar: "ما تكتبه لتخبر Claude بما يبنيه.", en: "What you type to tell Claude what to build." },
    week: 1,
    group: G_CLAUDE,
    lesson: "prompting",
  },
  {
    term: "Permission mode",
    ar: "وضع الصلاحيات",
    def: {
      ar: "طريقة تعديل الملفات: Accept edits تعني أن Claude يعدّل وأنت تراجع.",
      en: "How Claude changes files; Accept edits = it edits, you review.",
    },
    week: 1,
    group: G_CLAUDE,
    lesson: "meet-claude",
  },
  {
    term: "Change counter (+ −)",
    ar: "عدّاد التعديلات",
    def: {
      ar: "يوضّح ما أضافه Claude وما حذفه؛ راجعه في كل مرة.",
      en: "Shows what Claude added and removed. Check it every time.",
    },
    week: 1,
    group: G_CLAUDE,
    lesson: "meet-claude",
  },
  {
    term: "Environment",
    ar: "البيئة",
    def: {
      ar: "المكان الذي يعمل فيه Claude Code: جهازك ومجلدك.",
      en: "Where Claude Code works: your computer and folder.",
    },
    week: 1,
    group: G_CLAUDE,
    lesson: "claude-code",
  },
  {
    term: "Hand off",
    ar: "التسليم",
    def: {
      ar: "إرسال التصميم من Claude Design إلى Claude Code.",
      en: "Send a design from Claude Design to Claude Code.",
    },
    week: 1,
    group: G_CLAUDE,
    lesson: "claude-code",
  },
  {
    term: "Tweaks",
    ar: "تعديلات سريعة",
    def: {
      ar: "أدوات سريعة لتعديل التصميم دون طلب جديد.",
      en: "Quick controls to adjust a design without a new prompt.",
    },
    week: 1,
    group: G_CLAUDE,
    lesson: "claude-design",
  },
  {
    term: "Preview",
    ar: "المعاينة",
    def: { ar: "تفتح تطبيقك وتجرّبه داخل Claude.", en: "Open and click your app inside Claude." },
    week: 1,
    group: G_CLAUDE,
    lesson: "claude-code",
  },
  {
    term: "Prototype",
    ar: "نموذج تجريبي",
    def: {
      ar: "تصميم يمكنك الضغط عليه، لكنه ليس تطبيقًا حقيقيًا بعد.",
      en: "A clickable design that isn’t a real app yet.",
    },
    week: 1,
    group: G_CLAUDE,
    lesson: "claude-design",
  },

  // ── Prompting ──
  {
    term: "CRAFTS",
    ar: "طريقة CRAFTS",
    def: {
      ar: "السياق، الطلب، القطع، الشكل، التقنية، معيار النجاح.",
      en: "Context, Request, Anatomy, Feel, Tech, Success.",
    },
    week: 1,
    group: G_PROMPTING,
    lesson: "prompting",
  },
  {
    term: "Context",
    ar: "السياق",
    def: { ar: "ما هو، ولِمَن.", en: "What it is and who it’s for." },
    week: 1,
    group: G_PROMPTING,
    lesson: "prompting",
  },
  {
    term: "Request",
    ar: "الطلب",
    def: { ar: "الشيء الوحيد الذي تبنيه الآن.", en: "The one thing to build now." },
    week: 1,
    group: G_PROMPTING,
    lesson: "prompting",
  },
  {
    term: "Anatomy",
    ar: "المكوّنات / القطع",
    def: { ar: "القطع التي يجب أن يحتويها.", en: "The pieces it must have." },
    week: 1,
    group: G_PROMPTING,
    lesson: "prompting",
  },
  {
    term: "Feel",
    ar: "الإحساس والشكل",
    def: { ar: "الشكل والأسلوب.", en: "The look and the tone." },
    week: 1,
    group: G_PROMPTING,
    lesson: "prompting",
  },
  {
    term: "Tech",
    ar: "التقنية",
    def: { ar: "أين يعمل، وما الذي لن نبنيه الآن.", en: "Where it runs, and what not to build yet." },
    week: 1,
    group: G_PROMPTING,
    lesson: "prompting",
  },
  {
    term: "Success",
    ar: "معيار النجاح",
    def: { ar: "معنى «انتهينا»، ويتحقّق منه Claude.", en: "What “done” means, and Claude checks it." },
    week: 1,
    group: G_PROMPTING,
    lesson: "prompting",
  },
  {
    term: "4 questions",
    ar: "الأسئلة الأربعة",
    def: {
      ar: "ماذا؟ ← ماذا يحتوي؟ ← كيف يبدو؟ ← متى ينتهي؟",
      en: "WHAT → WHAT’S INSIDE → HOW → DONE",
    },
    week: 1,
    group: G_PROMPTING,
    lesson: "prompting",
  },

  // ── How apps are built ──
  {
    term: "Front end",
    ar: "الواجهة الأمامية",
    def: {
      ar: "كل ما تراه وتضغط عليه (صالة المطعم).",
      en: "Everything you see and tap (the dining room).",
    },
    week: 1,
    group: G_HOW,
  },
  {
    term: "API",
    ar: "واجهة الربط (API)",
    def: {
      ar: "الوسيط بين الواجهة والخادم (النادل).",
      en: "The messenger between front end and back end (the waiter).",
    },
    week: 1,
    group: G_HOW,
  },
  {
    term: "Back end",
    ar: "الخادم / الواجهة الخلفية",
    def: {
      ar: "الخادم الذي يتحقّق من القواعد والدفع (المطبخ).",
      en: "The server that checks rules and payments (the kitchen).",
    },
    week: 1,
    group: G_HOW,
  },
  {
    term: "Database",
    ar: "قاعدة البيانات",
    def: {
      ar: "المكان الذي تُحفظ فيه البيانات للاستخدام لاحقًا (الثلاجة).",
      en: "Where data is saved for tomorrow (the fridge).",
    },
    week: 1,
    group: G_HOW,
  },
  {
    term: "UI",
    ar: "واجهة المستخدم (الشكل)",
    def: { ar: "شكل التطبيق: الألوان والخطوط والمسافات.", en: "How it looks: colours, fonts, spacing." },
    week: 1,
    group: G_HOW,
    lesson: "prompting",
  },
  {
    term: "UX",
    ar: "تجربة المستخدم",
    def: { ar: "هل يصل المستخدم إلى هدفه بسهولة؟", en: "Whether a person can reach their goal easily." },
    week: 1,
    group: G_HOW,
    lesson: "prompting",
  },
  {
    term: "Component",
    ar: "مكوّن",
    def: { ar: "قطعة تبنيها مرة وتستخدمها في كل مكان.", en: "A piece you build once and reuse everywhere." },
    week: 1,
    group: G_HOW,
    lesson: "components",
  },
  {
    term: "State",
    ar: "الحالة",
    def: { ar: "حالة القطعة: تحميل، فارغة، أو خطأ.", en: "A face of a component: loading, empty or error." },
    week: 1,
    group: G_HOW,
    lesson: "components",
  },
  {
    term: "Loading state",
    ar: "حالة التحميل",
    def: { ar: "تظهر حتى تصل البيانات.", en: "Shown while data is on its way." },
    week: 1,
    group: G_HOW,
    lesson: "components",
  },
  {
    term: "Empty state",
    ar: "الحالة الفارغة",
    def: { ar: "تظهر عندما لا يوجد شيء بعد.", en: "Shown when there is nothing yet." },
    week: 1,
    group: G_HOW,
    lesson: "components",
  },
  {
    term: "Error state",
    ar: "حالة الخطأ",
    def: { ar: "تظهر عند حدوث خطأ.", en: "Shown when something goes wrong." },
    week: 1,
    group: G_HOW,
    lesson: "components",
  },

  // ── Components ──
  {
    term: "Card",
    ar: "بطاقة",
    def: {
      ar: "صندوق معلومات يُبنى مرة ويُملأ مرات عديدة.",
      en: "One box of information, built once and filled many times.",
    },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "List",
    ar: "قائمة",
    def: { ar: "بطاقات كثيرة متتالية.", en: "Many cards in a row." },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "Chips",
    ar: "شرائح الاختيار",
    def: { ar: "عوامل تصفية صغيرة تضغط عليها للاختيار.", en: "Small tap-to-choose filters." },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "Badge",
    ar: "ملصق / شارة",
    def: { ar: "ملصق صغير فوق عنصر.", en: "A small label on top of something." },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "Button",
    ar: "زر",
    def: {
      ar: "ينفّذ إجراءً؛ زر رئيسي واحد في كل شاشة.",
      en: "The main action; one primary button per screen.",
    },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "CTA",
    ar: "زر الإجراء الرئيسي",
    def: {
      ar: "دعوة لاتخاذ إجراء (Call to action): الزر الذي تريد من الناس الضغط عليه.",
      en: "Call to action: the button you want people to press.",
    },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "Stepper (− 1 +)",
    ar: "عدّاد الكمية",
    def: { ar: "لتغيير رقم، مثل الكمية.", en: "Change a number, like quantity." },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "Radio buttons",
    ar: "أزرار اختيار واحد",
    def: { ar: "تختار خيارًا واحدًا فقط.", en: "Pick exactly one option." },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "Checkboxes",
    ar: "مربعات اختيار متعدد",
    def: { ar: "تختار أكثر من خيار، أو لا شيء.", en: "Pick many options, or none." },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "Bottom sheet",
    ar: "لوحة سفلية منزلقة",
    def: { ar: "لوحة تظهر من أسفل الشاشة.", en: "A panel that slides up from the bottom." },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "Toast",
    ar: "رسالة منبثقة قصيرة",
    def: { ar: "رسالة قصيرة تظهر ثم تختفي.", en: "A short message that appears, then disappears." },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "Search input",
    ar: "خانة البحث",
    def: { ar: "خانة تكتب فيها لتبحث.", en: "A box you type in to find things." },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "Carousel",
    ar: "شريط متحرك (كاروسيل)",
    def: { ar: "صفّ من الشرائح أو البطاقات تسحبه.", en: "A row of slides or cards you swipe through." },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "Carousel dots",
    ar: "نقاط الشرائح",
    def: { ar: "توضّح الشريحة التي أنت عليها.", en: "Show which slide you’re on." },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "Bottom tab bar",
    ar: "شريط التنقل السفلي",
    def: { ar: "التنقّل الرئيسي أسفل التطبيق.", en: "Main navigation at the bottom of an app." },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "Sticky tabs",
    ar: "تبويبات ثابتة",
    def: {
      ar: "تبويبات تبقى في الأعلى للتنقّل بين الأقسام.",
      en: "Tabs that stay on top to jump between sections.",
    },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "Progress tracker",
    ar: "مؤشر التقدّم",
    def: { ar: "يوضّح مقدار تقدّمك.", en: "Shows how far along you are." },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "Navigation bar",
    ar: "شريط التنقل",
    def: { ar: "شريط الروابط أعلى الموقع.", en: "The strip of links across the top of a website." },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "Logo",
    ar: "الشعار",
    def: {
      ar: "علامة العلامة التجارية، وتنقلك عادةً إلى الرئيسية.",
      en: "The brand mark, usually links home.",
    },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "Language switch",
    ar: "تغيير اللغة",
    def: { ar: "لتغيير اللغة (English ↔ العربية).", en: "Change the language (e.g. English ↔ العربية)." },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "Hero section",
    ar: "القسم الرئيسي",
    def: { ar: "أول وأكبر قسم تراه في الصفحة.", en: "The big first thing you see on a page." },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "Accordion",
    ar: "قائمة قابلة للطي",
    def: { ar: "أسئلة تنفتح واحدًا تلو الآخر.", en: "Questions that open one at a time." },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },
  {
    term: "Footer",
    ar: "تذييل الصفحة",
    def: { ar: "الجزء السفلي من كل صفحة.", en: "The bottom part of every page." },
    week: 1,
    group: G_COMPONENTS,
    lesson: "components",
  },

  // ── Build and go live ──
  {
    term: "HTML",
    ar: "لغة HTML",
    def: { ar: "اللغة التي يقرؤها المتصفح ليعرض الصفحة.", en: "What a browser reads to draw a page." },
    week: 1,
    group: G_BUILD,
    lesson: "claude-code",
  },
  {
    term: "Next.js",
    ar: "إطار Next.js",
    def: {
      ar: "الإطار الذي يحوّل تصميمك إلى موقع حقيقي.",
      en: "The framework that turns your design into a real website.",
    },
    week: 1,
    group: G_BUILD,
    lesson: "claude-code",
  },
  {
    term: "Framework",
    ar: "إطار العمل",
    def: { ar: "هيكل جاهز لبناء التطبيقات.", en: "A ready structure for building apps." },
    week: 1,
    group: G_BUILD,
    lesson: "claude-code",
  },
  {
    term: "Node.js",
    ar: "Node.js (محرك التشغيل)",
    def: { ar: "المحرّك الذي يشغّل تطبيقك على جهازك.", en: "The engine that runs your app on your computer." },
    week: 1,
    group: G_BUILD,
    lesson: "claude-code",
  },
  {
    term: "LTS",
    ar: "النسخة المستقرة",
    def: {
      ar: "دعم طويل المدى: النسخة المستقرة التي تثبّتها.",
      en: "Long-Term Support: the stable version to install.",
    },
    week: 1,
    group: G_BUILD,
    lesson: "claude-code",
  },
  {
    term: "npm",
    ar: "مدير الحزم npm",
    def: { ar: "الأداة التي تثبّت الحزم لتطبيقك.", en: "The tool that installs packages for your app." },
    week: 1,
    group: G_BUILD,
    lesson: "claude-code",
  },
  {
    term: "Dev server / localhost",
    ar: "الخادم المحلي",
    def: { ar: "تطبيقك يعمل على جهازك.", en: "Your app running on your own computer." },
    week: 1,
    group: G_BUILD,
    lesson: "claude-code",
  },
  {
    term: "Responsive design",
    ar: "تصميم متجاوب",
    def: {
      ar: "يعمل جيدًا على الهاتف والجهاز اللوحي والحاسوب.",
      en: "Works well on phone, tablet and desktop.",
    },
    week: 1,
    group: G_BUILD,
    lesson: "claude-code",
  },
  {
    term: "State handling",
    ar: "إدارة الحالة",
    def: { ar: "كيف يتذكّر التطبيق اختياراتك.", en: "How the app remembers what you picked." },
    week: 1,
    group: G_BUILD,
    lesson: "claude-code",
  },
  {
    term: "Scalability",
    ar: "قابلية التوسّع",
    def: { ar: "التطبيق يكبر دون أن تبدأ من الصفر.", en: "The app can grow without starting again." },
    week: 1,
    group: G_BUILD,
    lesson: "claude-code",
  },
  {
    term: "Vercel",
    ar: "Vercel (منصة النشر)",
    def: { ar: "المنصة التي تنشر تطبيقك على الإنترنت.", en: "The home that puts your app online." },
    week: 1,
    group: G_BUILD,
    lesson: "vercel",
  },
  {
    term: "Hobby plan",
    ar: "الخطة المجانية",
    def: { ar: "خطة Vercel المجانية.", en: "Vercel’s free plan." },
    week: 1,
    group: G_BUILD,
    lesson: "vercel",
  },
  {
    term: "Deploy",
    ar: "النشر",
    def: { ar: "تنشر تطبيقك على الإنترنت برابط حقيقي.", en: "Send your app online to a live link." },
    week: 1,
    group: G_BUILD,
    lesson: "vercel",
  },
  {
    term: "Production link",
    ar: "الرابط العام",
    def: {
      ar: "الرابط القصير العام الذي يستطيع أي أحد فتحه.",
      en: "The short public link anyone can open.",
    },
    week: 1,
    group: G_BUILD,
    lesson: "vercel",
  },
  {
    term: "Git repository",
    ar: "مستودع Git",
    def: { ar: "المكان الذي يُحفظ فيه كودك ونسخه.", en: "Where your code and its versions are stored." },
    week: 1,
    group: G_BUILD,
    lesson: "vercel",
  },
];

// ─────────────────────────────────────────────────────────────
// FAQ · questions students ask during Week 1
// ─────────────────────────────────────────────────────────────
export const week1Faqs: Faq[] = [
  {
    id: "w1-which-model",
    week: 1,
    q: { ar: "أي نموذج أختار: Haiku أم Sonnet أم Opus؟", en: "Which model should I choose: Haiku, Sonnet or Opus?" },
    a: {
      ar: "**Haiku** للسرعة، و**Sonnet** لمعظم المهام، و**Opus** للمهام الأصعب. للبناء في هذا الأسبوع اختر **Sonnet**؛ الكتيّب يقول: «Sonnet لمعظم البناء». تختاره من قائمة النموذج (Model picker) في Chat وفي Claude Code.",
      en: "**Haiku** is fast, **Sonnet** is for most work, and **Opus** is for the hardest tasks. For building this week, choose **Sonnet** — the handbook says “Sonnet for most building”. You pick it in the model picker, in Chat and in Claude Code.",
    },
    variants: [
      "اي موديل اختار",
      "وش الفرق بين Haiku و Sonnet و Opus",
      "أي نموذج أستخدم للبناء؟",
      "شنو أحسن موديل في Claude",
      "which Claude model is best for building",
      "Sonnet or Opus?",
    ],
    lesson: "meet-claude",
  },
  {
    id: "w1-chat-vs-claude-code",
    week: 1,
    q: {
      ar: "ما الفرق بين Chat و Cowork و Claude Code؟",
      en: "What’s the difference between Chat, Cowork and Claude Code?",
    },
    a: {
      ar: "**Chat** للأسئلة والتعلّم: يُجيب وينتظر، ولا يبني. **Cowork** تعطيه مهمة كاملة فيعيد إليك ملفًا جاهزًا. **Claude Code** هو المكان الذي يبني فيه Claude تطبيقك ويشغّله داخل مجلد على جهازك، ولذلك نبني فيه مشروع هذا الأسبوع.",
      en: "**Chat** is for talking, asking and learning: it answers and waits, and doesn’t build. **Cowork** takes a whole task and hands you back a finished file. **Claude Code** is where Claude builds and runs your app inside a folder on your computer — that’s where we build this week’s project.",
    },
    variants: [
      "وش الفرق بين الشات و Claude Code",
      "ليش ما ابني في المحادثة العادية",
      "متى استخدم Cowork",
      "الفرق بين Chat و Cowork و Code",
      "Chat vs Claude Code",
      "Can Chat build my app?",
    ],
    lesson: "meet-claude",
  },
  {
    id: "w1-accept-edits",
    week: 1,
    q: { ar: "ماذا يعني Accept edits؟", en: "What does Accept edits mean?" },
    a: {
      ar: "هو أحد **أوضاع الصلاحيات (Permission mode)**، أي طريقة تعديل Claude لملفاتك. مع **Accept edits** يعدّل Claude الملفات وأنت تراجع. اختره في هذا الأسبوع، وراجع **عدّاد التعديلات (+ −)** في كل مرة لترى ما أضافه Claude وما حذفه.",
      en: "It’s a **permission mode** — how Claude changes your files. With **Accept edits**, Claude edits the files and you review. Choose it this week, and check the **change counter (+ −)** every time to see what Claude added and removed.",
    },
    variants: [
      "وش يعني Accept edits",
      "شنو permission mode",
      "وضع الصلاحيات أي واحد اختار",
      "شنو عداد التعديلات + -",
      "what is permission mode in Claude Code",
      "Claude يعدل ملفاتي بدون ما يسألني",
    ],
    lesson: "meet-claude",
  },
  {
    id: "w1-usage",
    week: 1,
    q: { ar: "ما هو Usage؟ ولماذا توقّف Claude؟", en: "What is Usage, and why did Claude stop?" },
    a: {
      ar: "**Usage (الاستهلاك)** هو رصيدك في Claude، ويتجدّد **كل 5 ساعات**. إذا انتهى الرصيد، انتظر حتى يتجدّد ثم أكمل. أما **Effort (مستوى الجهد)** فشيء آخر: هو مقدار تفكير Claude في كل إجابة.",
      en: "**Usage** is your Claude budget, and it refills **every 5 hours**. If you run out, wait for it to refill, then continue. **Effort** is something else: how hard Claude thinks on each answer.",
    },
    variants: [
      "خلص الرصيد شسوي",
      "وش يعني Usage",
      "متى يتجدد الاستهلاك",
      "Claude وقف عن الرد",
      "usage limit reached",
      "ran out of Claude usage",
    ],
    lesson: "meet-claude",
  },
  {
    id: "w1-crafts",
    week: 1,
    q: { ar: "ماذا تعني CRAFTS؟", en: "What does CRAFTS stand for?" },
    a: {
      ar: "6 قرارات تتخذها أنت بدل أن يخمّن Claude: **C** · Context (لمن هذا التطبيق؟)، **R** · Request (الشيء الوحيد الذي تبنيه الآن)، **A** · Anatomy (القطع)، **F** · Feel (الشكل)، **T** · Tech (أين يعمل، وما الذي نؤجّله)، **S** · Success (متى نقول «انتهينا»، و Claude يتحقق منه). وإذا أردت طريقة أقصر، استخدم الأسئلة الأربعة: ماذا؟ ← ماذا يحتوي؟ ← كيف يبدو؟ ← متى ينتهي؟",
      en: "Six decisions you make so Claude doesn’t guess: **C** · Context (who is it for?), **R** · Request (the one thing to build now), **A** · Anatomy (the pieces), **F** · Feel (the look), **T** · Tech (where it runs, and what waits for later), **S** · Success (what “done” means — Claude checks it). For a shorter version, use the four questions: WHAT → WHAT’S INSIDE → HOW → DONE.",
    },
    variants: [
      "وش يعني CRAFTS",
      "شنو معنى كرافتس",
      "حروف CRAFTS",
      "طريقة كتابة البرومبت",
      "CRAFTS meaning",
      "what is the CRAFTS method",
    ],
    lesson: "prompting",
  },
  {
    id: "w1-claude-guessed",
    week: 1,
    q: {
      ar: "Claude صنع شيئًا مختلفًا عمّا أردت. ما المشكلة؟",
      en: "Claude made something different from what I wanted. What went wrong?",
    },
    a: {
      ar: "غالبًا كان طلبك غامضًا، فخمّن Claude. اتخذ القرارات بنفسك بطريقة CRAFTS أو الأسئلة الأربعة. تجنّب ثلاثة أشياء: الطلب الكبير جدًا، والصفات بدل القطع («اجعله جميلًا» بدل «أضف بطاقة»)، والنهاية التي لا يمكن فحصها. ولتعديل قطعة واحدة في Claude Design، علّق عليها بدل إعادة كتابة الطلب كله.",
      en: "Your prompt was probably vague, so Claude guessed. Make the decisions yourself with CRAFTS or the four questions. Avoid three things: a request that’s too big, adjectives instead of pieces (“make it nice” instead of “add a card”), and a “done” you can’t check. To change one piece in Claude Design, comment on it instead of rewriting the whole prompt.",
    },
    variants: [
      "Claude سوى شي غير اللي ابيه",
      "النتيجة مو مثل ما ابي",
      "ليش Claude يخمن",
      "شلون اكتب طلب واضح",
      "Claude guessed wrong",
      "my prompt didn't work",
    ],
    lesson: "prompting",
  },
  {
    id: "w1-ui-vs-ux",
    week: 1,
    q: { ar: "ما الفرق بين UI و UX؟", en: "What’s the difference between UI and UX?" },
    a: {
      ar: "**UI** هو الشكل: الألوان والخطوط والمسافات. **UX** هو التجربة: هل يستطيع الشخص استخدامه ويصل إلى هدفه بسهولة؟ الاثنان يجب أن يكونا صحيحين، لكن **UX أولًا**؛ لذلك تجرّب التصميم كأنك وليّ أمر قبل أن تبني.",
      en: "**UI** is how it looks: colours, fonts, spacing. **UX** is the experience: can a person use it and reach their goal easily? Both must be right, but **UX comes first** — that’s why you click through the design like a parent before you build.",
    },
    variants: [
      "وش الفرق بين UI و UX",
      "شنو يعني UX",
      "تجربة المستخدم وش هي",
      "الشكل ولا التجربة أول",
      "UI vs UX",
      "what is UX",
    ],
    lesson: "prompting",
  },
  {
    id: "w1-what-is-component",
    week: 1,
    q: { ar: "ما هو المكوّن (component)؟", en: "What is a component?" },
    a: {
      ar: "قطعة تبنيها **مرة واحدة** وتستخدمها في كل مكان. مثال: طلبات تبني بطاقة مطعم واحدة، ثم تملؤها لـ 2,000 مطعم. تبنيها مرة وتستخدمها مرات عديدة = مكوّن. وهذا أحد أسباب تحويل التصميم إلى Next.js: إعادة استخدام القطع.",
      en: "A piece you build **once** and reuse everywhere. Example: Talabat builds one restaurant card and fills it for 2,000 restaurants. Build once, reuse = component. That’s one reason we convert the design to Next.js: reuse.",
    },
    variants: [
      "وش يعني component",
      "شنو المكون",
      "ما هو المكوّن؟",
      "ليش نقول مكونات",
      "what's a reusable component",
      "component meaning",
    ],
    lesson: "components",
  },
  {
    id: "w1-why-states",
    week: 1,
    q: {
      ar: "لماذا أطلب حالات التحميل والفراغ والخطأ؟",
      en: "Why should I ask for loading, empty and error states?",
    },
    a: {
      ar: "لأن الشاشة لا تكون دائمًا جاهزة. **حالة التحميل** تظهر حتى تصل البيانات، و**الحالة الفارغة** عندما لا يوجد شيء بعد، و**حالة الخطأ** عند حدوث خطأ. قاعدة الكتيّب: اطلبها في طلبك. وموقع نادي السباحة لا يكون جاهزًا إلا إذا كان لكل موقف حالة، مثل خطأ «المجموعة ممتلئة».",
      en: "Because a screen isn’t always ready. The **loading state** shows while data is on its way, the **empty state** when there is nothing yet, and the **error state** when something goes wrong. The handbook’s rule: ask for them in your prompt. The swim club site is only ready when it has a loading / empty / error state, like the “group is full” error.",
    },
    variants: [
      "ليش احتاج حالة الخطأ",
      "وش يعني empty state",
      "شنو loading state",
      "حالات التحميل والخطأ",
      "why do I need an error state",
      "what are states in UI",
    ],
    lesson: "components",
  },
  {
    id: "w1-prototype-vs-real-app",
    week: 1,
    q: {
      ar: "تصميمي في Claude Design يعمل عند الضغط عليه. لماذا أبنيه مرة أخرى؟",
      en: "My Claude Design already clicks through. Why build it again?",
    },
    a: {
      ar: "لأنه **نموذج تجريبي (prototype)**: تصميم يمكنك الضغط عليه، لكنه ليس تطبيقًا حقيقيًا بعد. الموقع الحقيقي يبنيه Claude Code بـ Next.js، ويعمل أولًا على جهازك على `localhost:3000`، ثم تنشره على Vercel برابط عام يستطيع أي أحد فتحه.",
      en: "Because it’s a **prototype**: a clickable design that isn’t a real app yet. The real website is built by Claude Code in Next.js, runs first on your computer at `localhost:3000`, then goes live on Vercel with a public link anyone can open.",
    },
    variants: [
      "وش الفرق بين التصميم والموقع الحقيقي",
      "ليش التصميم مو موقع",
      "شنو النموذج التجريبي",
      "التصميم يشتغل ليش ابنيه مرة ثانية",
      "prototype vs real app",
      "is my Claude Design a website?",
    ],
    lesson: "swim-club",
  },
  {
    id: "w1-change-one-piece",
    week: 1,
    q: {
      ar: "كيف أعدّل قطعة واحدة فقط في Claude Design؟",
      en: "How do I change just one piece in Claude Design?",
    },
    a: {
      ar: "بالتعليق. اضغط على القطعة، واكتب `@Claude` ثم التعديل، وأرسله إلى Claude، ثم اضغط Play لتجرّب. سمِّ القطعة بوضوح: «add a badge to this card» تعمل، أما «make it better» فلا. وللتعديلات الصغيرة يمكنك استخدام **Tweaks** دون طلب جديد.",
      en: "Use a comment. Click the piece, type `@Claude` and your change, send it to Claude, then press Play to try it. Name the piece: “add a badge to this card” works; “make it better” doesn’t. For small adjustments you can also use **Tweaks**, without a new prompt.",
    },
    variants: [
      "شلون اعدل قطعة وحدة بالتصميم",
      "ابي اغير البطاقة بس",
      "كيف أعدّل التصميم دون إعادة الطلب؟",
      "التعديل ما يطلع صح",
      "how to edit one element in Claude Design",
      "@Claude comment",
    ],
    lesson: "claude-design",
    prompt: "@Claude add a “6 spots left” badge to this season card.",
  },
  {
    id: "w1-made-up-prices",
    week: 1,
    q: {
      ar: "ظهرت في تصميمي أسعار وأوقات لم أكتبها. هل هذا خطأ؟",
      en: "My design has prices and times I never gave Claude. Is that a mistake?",
    },
    a: {
      ar: "ليس خطأ. عندما لا تعطيه التفاصيل، يفترضها Claude من عنده. ملخص Claude يذكر ما بناه وما **افترضه**. غيّر الأسعار والأوقات إلى القيم الحقيقية قبل التسليم، مثلًا بتعليق `@Claude` على القطعة.",
      en: "No. When you don’t give the details, Claude makes them up. Claude’s summary lists what it built and what it **made up**. Swap in the real prices and times before you hand off — for example with an `@Claude` comment on the piece.",
    },
    variants: [
      "ليش Claude حط أسعار من عنده",
      "الأسعار غلط بالتصميم",
      "من وين جاب الأوقات",
      "شلون أغيّر الأسعار",
      "Claude made up prices",
      "wrong prices in my design",
    ],
    lesson: "claude-design",
  },
  {
    id: "w1-why-nextjs",
    week: 1,
    q: {
      ar: "لماذا نحوّل التصميم إلى Next.js بدل ملف HTML واحد؟",
      en: "Why convert to Next.js instead of keeping one HTML file?",
    },
    a: {
      ar: "لثلاثة أسباب: **Reuse** (ابنِ القطعة مرة واحدة واستخدمها في كل مكان)، و**Real pages** (كل شاشة لها رابط)، و**Grow** (جاهز للأسابيع 2–4). Next.js هو الإطار الذي يحوّل تصميمك إلى موقع حقيقي.",
      en: "Three reasons: **Reuse** (build a piece once, use it everywhere), **Real pages** (every screen has its own link), and **Grow** (ready for Weeks 2–4). Next.js is the framework that turns your design into a real website.",
    },
    variants: [
      "ليش Next.js",
      "ليش ما نرفع ملف HTML على طول",
      "وش فايدة Next.js",
      "لماذا نستخدم إطار عمل؟",
      "why not just HTML",
      "Next.js vs HTML file",
    ],
    lesson: "claude-code",
  },
  {
    id: "w1-node-npm-lts",
    week: 1,
    q: { ar: "ما هي Node.js و npm و LTS؟", en: "What are Node.js, npm and LTS?" },
    a: {
      ar: "**Node.js** هو المحرّك الذي يشغّل تطبيقك على جهازك. **npm** هي الأداة التي تثبّت الحزم لتطبيقك. **LTS** تعني دعم طويل المدى (Long-Term Support): النسخة المستقرة التي تثبّتها. تثبّت Node.js مرة واحدة، وتتحقق من نجاح التثبيت بـ `node -v` و `npm -v`.",
      en: "**Node.js** is the engine that runs your app on your computer. **npm** is the tool that installs packages for your app. **LTS** means Long-Term Support: the stable version to install. You install Node.js once, and check it worked with `node -v` and `npm -v`.",
    },
    variants: [
      "وش يعني Node.js",
      "شنو npm",
      "وش يعني LTS",
      "ليش احتاج نود",
      "what is npm",
      "what is Node.js used for",
    ],
    lesson: "claude-code",
  },
  {
    id: "w1-install-node",
    week: 1,
    q: {
      ar: "كيف أثبّت Node.js؟ الأمر `node -v` لا يعمل عندي.",
      en: "How do I install Node.js? `node -v` doesn’t work.",
    },
    a: {
      ar: "الصق طلب التثبيت في Claude: يشغّل computer use، ويثبّت آخر نسخة **LTS** عبر مدير الحزم في نظامك (winget في Windows، و Homebrew في Mac)، ويسألك قبل التنزيل، ثم يتحقق بـ `node -v` و `npm -v`. أو ثبّته يدويًا من `nodejs.org` ← LTS.",
      en: "Paste the install prompt in Claude: it turns on computer use, installs the latest **LTS** with your system package manager (winget on Windows, Homebrew on Mac), asks you before downloading, then checks `node -v` and `npm -v`. Or install it by hand from `nodejs.org` → LTS.",
    },
    variants: [
      "شلون اثبت نود",
      "node -v ما يشتغل",
      "طلع لي خطأ node",
      "كيف أثبّت Node.js على ماك",
      "install Node.js on Windows",
      "npm not working",
    ],
    lesson: "claude-code",
    prompt:
      "Turn on computer use and install the latest LTS version of Node.js on my computer using the system package manager (winget on Windows, Homebrew on Mac; if Homebrew isn’t installed, use the official installer). Ask me before downloading, then confirm it worked by checking node -v and npm -v.",
  },
  {
    id: "w1-forgot-html",
    week: 1,
    q: {
      ar: "Claude Code يقول إنه لا يملك ملف HTML. ماذا أفعل؟",
      en: "Claude Code says it doesn’t have the HTML file. What do I do?",
    },
    a: {
      ar: "هذا يعني أنك أرسلت الطلب دون الملف، فطلبه Claude منك. حمّل الملف من Claude Design (Share ← Export ← HTML)، ثم أرفقه بزر **+** في Claude Code، أو احفظه في مجلد المشروع، وأرسل الطلب مرة أخرى.",
      en: "It means you sent the prompt without the file, so Claude asked for it. Download it from Claude Design (Share → Export → HTML), attach it with the **+** button in Claude Code, or save it in your project folder, then send the prompt again.",
    },
    variants: [
      "نسيت ملف HTML",
      "Claude يقول ما عنده الملف",
      "وين القى ملف التصميم",
      "طلب مني ملف HTML",
      "forgot the HTML file",
      "where do I get the HTML file",
    ],
    lesson: "claude-code",
    prompt:
      "I will give you an HTML and I want you to convert it to Next.js, I want you to keep in mind:\n1. Ensure we are using reusable components\n2. Ensure we have a responsive design\n3. Ensure proper state handling\n4. Keep in mind best scalability practice and maintenance",
  },
  {
    id: "w1-where-local-site",
    week: 1,
    q: {
      ar: "أين أرى موقعي على جهازي قبل نشره؟",
      en: "Where do I see my website before it’s live?",
    },
    a: {
      ar: "اطلب من Claude Code تشغيله وفتح المعاينة. الخادم المحلي (dev server) يشغّل موقعك على جهازك على `localhost:3000`، والمعاينة (Preview) تفتحه داخل Claude، ولكل شاشة رابطها. هذا الموقع على جهازك فقط؛ ليراه الآخرون، انشره على Vercel.",
      en: "Ask Claude Code to run it and open the preview. The dev server runs your site on your own computer at `localhost:3000`, the Preview opens it inside Claude, and each screen has its own address. It’s only on your computer — to let others see it, deploy to Vercel.",
    },
    variants: [
      "وين اشوف موقعي",
      "شلون اشغل الموقع",
      "وش يعني localhost:3000",
      "المعاينة ما تفتح",
      "how to run my app locally",
      "localhost 3000",
    ],
    lesson: "claude-code",
    prompt: "Run the app and open the preview so I can click through it.",
  },
  {
    id: "w1-how-deploy",
    week: 1,
    q: { ar: "كيف أنشر موقعي على الإنترنت؟", en: "How do I deploy my site?" },
    a: {
      ar: "بطريقتين. في Claude Code أرسل طلب النشر، ثم «Give me the production link anyone can open.». أو من لوحة Vercel: Create New ← Project ← اختر مجلدك (أو Import Git Repository)، وراجع الإعدادات (Framework: Next.js، و Team: Hobby)، ثم Deploy. انتظر دقيقة تقريبًا حتى يعطيك Vercel الرابط.",
      en: "Two ways. In Claude Code, send the deploy prompt, then “Give me the production link anyone can open.” Or from the Vercel dashboard: Create New → Project → pick your folder (or Import Git Repository), check the settings (Framework: Next.js, Team: Hobby), then Deploy. Wait about a minute for Vercel to give you the link.",
    },
    variants: [
      "شلون انشر الموقع",
      "ابي انشر موقعي اونلاين",
      "كيف أنشر على Vercel؟",
      "deploy to vercel",
      "how to go live",
      "how do I publish my website",
    ],
    lesson: "vercel",
    prompt: "Deploy this project to Vercel production. If I need to log in, tell me what to do.",
  },
  {
    id: "w1-production-link",
    week: 1,
    q: { ar: "أين رابط موقعي العام؟", en: "Where’s my production link?" },
    a: {
      ar: "اطلبه من Claude Code بالطلب أدناه. أو افتح لوحتك في Vercel، واضغط على بطاقة مشروعك وانسخ الرابط (تبويب Domains فيه روابطك). ثم افتح الرابط القصير من هاتفك في **نافذة خاصة**؛ هذا ما يراه أي زائر.",
      en: "Ask Claude Code with the prompt below. Or open your Vercel dashboard, click your project card and copy the link (Domains lists your links). Then open the short link on your phone in a **private window** — that’s what a stranger sees.",
    },
    variants: [
      "وين الرابط",
      "وين لينك موقعي",
      "ما لقيت رابط الموقع",
      "شلون اخذ رابط الموقع",
      "where is my live link",
      "production link",
    ],
    lesson: "vercel",
    prompt: "Give me the production link anyone can open.",
  },
];
