"use client";

import dynamic from "next/dynamic";
import type { Lang, VizId } from "@/content/types";

const load = (fn: () => Promise<{ default: React.ComponentType<{ lang: Lang }> }>) =>
  dynamic(fn, { ssr: false, loading: () => <div className="h-72 animate-pulse rounded-2xl bg-paper-2" /> });

const registry: Record<VizId, React.ComponentType<{ lang: Lang }>> = {
  restaurant: load(() => import("./Restaurant")),
  request: load(() => import("./RequestViz")),
  json: load(() => import("./JsonViz")),
  "git-flow": load(() => import("./GitFlow")),
  "data-places": load(() => import("./DataPlaces")),
  "coat-check": load(() => import("./CoatCheck")),
  "bank-teller": load(() => import("./BankTeller")),
  rls: load(() => import("./RlsViz")),
  payment: load(() => import("./PaymentViz")),
  "price-tamper": load(() => import("./PriceTamper")),
  "prompt-injection": load(() => import("./PromptInjection")),
  "sentry-loop": load(() => import("./SentryLoop")),
  crafts: load(() => import("./Crafts")),
  "model-picker": load(() => import("./ModelPicker")),
  anatomy: load(() => import("./Anatomy")),
  deploy: load(() => import("./Deploy")),
  "ui-states": load(() => import("./UiStates")),
  "sandbox-live": load(() => import("./SandboxLive")),
};

export function VizBlock({ id, lang }: { id: VizId; lang: Lang }) {
  const C = registry[id];
  return C ? <C lang={lang} /> : null;
}
