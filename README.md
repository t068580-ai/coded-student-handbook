# CODED · Interactive Student Handbook

Bilingual (Arabic RTL default · English) interactive reference for the CODED **AI App Developer Bootcamp**,
built from the 148-page *Student Handbook* (4 weeks · 36 lessons · 181 terms · 79 FAQs · 47 prompts).

**Stack:** Next.js 16.5 (App Router, Cache Components, Partial Prefetching) · React 19 · Tailwind CSS 4 ·
shadcn/ui (Radix, RTL) · Three.js via React Three Fiber + Drei · Motion · lucide-react.

```bash
npm install
npm run dev      # http://localhost:3000  → redirects to /ar
npm run build    # 108 static pages
npm run lint
```

## How it is organised

```
src/
  content/            ← ALL course content (typed data, no UI)
    types.ts          ← the schema: Week → Lesson → Block, Term, Faq
    week1..4.ts       ← one file per week (bilingual { ar, en } strings)
    index.ts          ← aggregates weeks, terms, FAQs, prompts; lookup helpers
  app/[lang]/         ← routes: home, week/[n], week/[n]/[lesson], glossary, prompts, ask
  components/
    ui/               ← shadcn/ui components (generated, RTL-ready) — reuse these first
    blocks/           ← renders every Block kind (steps, prompt, table, compare, quiz…)
    viz/              ← 18 interactive diagrams + VizBlock registry (lazy-loaded)
    three/            ← Three.js scenes (hero + one per week), client-only, lazy; SceneCanvas owns all input
    motion/           ← the motion system: Reveal, PageTransition, Count, Confetti, PointerFx, Typewriter, Marquee…
    search/           ← "Ask the handbook" dialog + page (with loading / empty / error states)
    filters/          ← shared week-tab + text filter for glossary & prompts
    progress/         ← lesson progress UI
  lib/
    search.ts         ← Arabic-aware offline search engine (no AI, no network)
    text.ts           ← normalisation, light Arabic stemming, block → text
    progress.ts       ← progress store (useSyncExternalStore + localStorage)
    i18n.ts           ← UI strings + language helpers
    media.ts          ← which illustration belongs to which lesson
    transitions.ts    ← FORWARD / BACK direction hints for page transitions
public/media/         ← KIE-generated art (nano-banana-pro) + hero loop (Kling 4.0), WebP/MP4
(The handbook PDF is not published; lessons show their page numbers instead.)
```

## Common changes

- **Fix or add content** → edit `src/content/weekN.ts`. Every visible string is `{ ar, en }`;
  inside strings use `**bold**` and `` `code` ``. Prompts stay in English, verbatim.
  New lessons appear automatically in navigation, search, prompts and the sitemap of pages.
- **Add an FAQ** → append to `weekNFaqs`; add 4–8 `variants` (MSA, Gulf dialect, English) — they drive search.
- **Add a diagram** → create `src/components/viz/MyViz.tsx` (use `VizFrame`, `Choice`, `ActionButton`),
  add its id to `VizId` in `types.ts` and to the registry in `viz/VizBlock.tsx`, then use `{ kind: "viz", id }`.
- **Add an illustration** → put a WebP in `public/media/` and map it in `src/lib/media.ts`.
- **Add a UI component** → `npx shadcn@latest add <name>` (RTL is enabled in `components.json`).
- **Tune search** → synonyms live in `CONCEPTS_RAW`, stopwords in `STOP_RAW` (`src/lib/search.ts`).

## Motion system

Everything that moves is in `src/components/motion/` plus the **MOTION SYSTEM** block at the end of `globals.css`.
Three rules hold everywhere: content is visible without JavaScript, motion never blocks reading, and every effect is
off under `prefers-reduced-motion`.

| You want… | Use |
|---|---|
| a block to arrive as it scrolls into view | `<Reveal>` — or `<Reveal as="ul" stagger>` to bring the children in one by one. It never hides content in the server HTML: only what is still below the fold after hydration. |
| something to animate in on page load | the `enter` class + `style={{ "--i": n }}` for the order (pure CSS) |
| a number that counts up | `<Count to={36} />` inside `.count-now` (on load) or inside a `<Reveal>` |
| a card that glows / leans toward the cursor | `data-spot` (needs `relative overflow-hidden`) / `data-tilt="4"` — one listener in `PointerFx` handles all of them |
| a page that slides the right way | `<Link transitionTypes={FORWARD}>` or `{BACK}` from `lib/transitions`. Pages are wrapped in `<PageTransition>` / `<StreamedPage>` (React `<ViewTransition>`); untyped links cross-fade |
| a celebration | mount `<Confetti key={n} />` in a `relative` parent **from a click handler** (never on load) |
| an image that drifts as you scroll | the `parallax` class (CSS scroll timeline; static where unsupported) |

**3D input** lives in one place, `three/SceneCanvas.tsx`: the scene leans toward the mouse, spins when dragged
(mouse or touch; `touch-action: pan-y` keeps vertical swipes scrolling the page), pops on a tap and drifts on scroll.
A scene reads it with `useSceneInput()` (`inputRef.current.impulse` is 1 right after a tap and decays to 0). For the
canvas to receive the pointer, the text above it must be `pointer-events-none` with `pointer-events-auto` on the
column that holds the text (see the hero in `app/[lang]/page.tsx`).

**Arabic and page transitions:** the `::view-transition` rule marked "RTL fix" in `globals.css` must stay. Without
it Chrome draws the transition one screen to the right in right-to-left pages and the page goes blank mid-navigation.

## Design rules

Colours come from shadcn tokens mapped to the CODED palette in `globals.css` (`:root` = light reading
surfaces, `.dark` = ink/teal islands: header, covers, diagrams, code). Use logical properties
(`ps-*`, `ms-*`, `start-*`, `text-start`) and `rtl:rotate-180` on directional icons.
Motion respects `prefers-reduced-motion`; 3D canvases pause off-screen and cap pixel ratio.

## Deploy

Live at https://coded-student-handbook.vercel.app. Code: https://github.com/t068580-ai/coded-student-handbook

The Vercel project `coded-student-handbook` is connected to that GitHub repository:

- **Push to `master` → the live site updates automatically** (Vercel builds and deploys in about a minute).
- Push any other branch → Vercel builds a private preview link for it, and the live site is untouched.

```bash
npm run lint && npm run build   # check locally first
git push                        # master = production
```

A manual deploy from this folder still works if ever needed: `npx vercel deploy --prod`.

No environment variables are needed — the site has no secrets. The KIE key used to generate media lives in
`../.env` (outside this app) and is never deployed; `.vercelignore` keeps `.env*` out of the upload.
