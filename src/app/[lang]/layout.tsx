import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Alexandria, JetBrains_Mono, Readex_Pro } from "next/font/google";
import { lang as rootLang } from "next/root-params";
import "../globals.css";
import { weeks } from "@/content";
import { dirOf, isLang, LANGS, ui } from "@/lib/i18n";
import { Header, type NavWeek } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";

const body = Readex_Pro({ subsets: ["arabic", "latin"], variable: "--font-body", display: "swap" });
const display = Alexandria({
  subsets: ["arabic", "latin"],
  variable: "--font-display-face",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});
const code = JetBrains_Mono({ subsets: ["latin"], variable: "--font-code", display: "swap" });

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const lang = await rootLang();
  if (!isLang(lang)) return {};
  return {
    title: {
      default: `${ui.brand[lang]} · CODED`,
      template: `%s · ${ui.brand[lang]} · CODED`,
    },
    description: ui.footer[lang],
    icons: { icon: "/icon.svg" },
  };
}

export const viewport: Viewport = {
  themeColor: "#020d15",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await rootLang();
  if (!isLang(lang)) notFound();

  const navWeeks: NavWeek[] = weeks.map((w) => ({
    n: w.n,
    emoji: w.emoji,
    title: w.title[lang],
    tagline: w.tagline[lang],
    lessons: w.lessons.length,
  }));

  return (
    <html lang={lang} dir={dirOf(lang)} data-scroll-behavior="smooth" className={`${body.variable} ${display.variable} ${code.variable}`}>
      <body className="flex min-h-dvh flex-col bg-background text-foreground">
        <Providers lang={lang}>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:rounded-lg focus:bg-teal-400 focus:px-4 focus:py-2 focus:text-ink-950"
          >
            {lang === "ar" ? "انتقل إلى المحتوى" : "Skip to content"}
          </a>
          <Header lang={lang} weeks={navWeeks} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer lang={lang} />
        </Providers>
      </body>
    </html>
  );
}
