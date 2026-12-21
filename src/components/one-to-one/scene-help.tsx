"use client";

import { motion } from "framer-motion";
import { Bot, CircleCheck, LifeBuoy, SendHorizontal } from "lucide-react";
import { useLocale } from "@/components/i18n/locale-provider";
import { cn } from "@/lib/utils";
import { AppShell, Avatar, Bubble, EASE, Tag, Typed, TypingBubble } from "./ui";

export const HELP_STEPS = [1500, 2300, 2700, 1400, 3200] as const;

const TEXT = {
  es: {
    title: "Conversaciones",
    clear: "Sin pendientes",
    waiting: "1 necesita ayuda",
    client: "Oficina Lago",
    byAi: "Atendido por IA",
    hello: "Hola, buenas tardes",
    greeting: "¡Buenas tardes! ¿En qué les ayudo?",
    question: "Somos una oficina. ¿Nos hacen precio por 10 kilos?",
    answer:
      "¡Claro! Por 10 kilos les doy 10% de descuento si confirman esta semana. ¿Les preparo el pedido?",
    solved: "Resuelto",
    needsHelp: "Necesito tu ayuda",
    request:
      "Piden precio por 10 kilos y no tengo esa regla. ¿Qué les respondo?",
    hint: "sí, 10% si pagan esta semana",
    writing: "La IA está redactando…",
    placeholder: "Dile qué hacer…",
  },
  en: {
    title: "Conversations",
    clear: "All caught up",
    waiting: "1 needs help",
    client: "Lago Office",
    byAi: "Handled by AI",
    hello: "Hi, good afternoon",
    greeting: "Good afternoon! How can I help you?",
    question: "We're an office. Is there a discount for 10 kilos?",
    answer:
      "Of course! For 10 kilos, you get 10% off if you confirm this week. Shall I prepare your order?",
    solved: "Solved",
    needsHelp: "I need your help",
    request:
      "They want a price for 10 kilos and I don't have a rule for that. What should I say?",
    hint: "yes, 10% if they pay this week",
    writing: "The AI is writing…",
    placeholder: "Tell it what to do…",
  },
};

export function HelpScene({ step }: { step: number }) {
  const t = TEXT[useLocale()];
  const solved = step >= 4;

  return (
    <AppShell
      section="messages"
      title={t.title}
      actions={
        <Tag key={solved ? "listo" : "ayuda"} tone={solved ? "ok" : "warn"}>
          {solved ? t.clear : t.waiting}
        </Tag>
      }
    >
      <div className="grid h-full grid-rows-[1fr_auto] @2xl:grid-cols-[1fr_20rem] @2xl:grid-rows-1">
        <div className="flex min-h-0 flex-col">
          <div className="flex h-14 shrink-0 items-center gap-2.5 border-b border-p-line px-4">
            <Avatar name={t.client} />
            <div className="leading-tight">
              <p className="text-sm font-medium">{t.client}</p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-p-muted">
                <Bot className="size-3 text-p-accent" />
                {t.byAi}
              </p>
            </div>
          </div>
          <div className="flex min-h-0 flex-1 flex-col justify-end gap-2.5 overflow-hidden p-4">
            <Bubble from="client">{t.hello}</Bubble>
            <Bubble from="ai">{t.greeting}</Bubble>
            <Bubble from="client">{t.question}</Bubble>
            {step === 3 ? <TypingBubble from="ai" /> : null}
            {solved ? <Bubble from="ai">{t.answer}</Bubble> : null}
          </div>
        </div>

        <div className="flex flex-col justify-end gap-3 border-t border-p-line bg-p-card p-4 @2xl:border-t-0 @2xl:border-l">
          {step >= 1 ? (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className={cn(
                "rounded-lg border p-3.5 transition-colors duration-200",
                solved
                  ? "border-transparent bg-p-ok-soft"
                  : "border-transparent bg-p-warn-soft",
              )}
            >
              <p
                className={cn(
                  "flex items-center gap-2 text-sm font-semibold",
                  solved ? "text-p-ok" : "text-p-warn",
                )}
              >
                {solved ? (
                  <CircleCheck className="size-4" />
                ) : (
                  <LifeBuoy className="size-4" />
                )}
                {solved ? t.solved : t.needsHelp}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed">{t.request}</p>
            </motion.div>
          ) : null}
          <div className="flex min-h-12 items-center gap-2 rounded-xl border border-p-line bg-p-bg px-3.5 py-2.5 text-sm">
            <span className="flex-1">
              {step === 2 ? (
                <Typed text={t.hint} seconds={1.9} />
              ) : (
                <span className="text-p-muted">
                  {step === 3 ? t.writing : t.placeholder}
                </span>
              )}
            </span>
            <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-p-primary text-p-on-primary">
              <SendHorizontal className="size-3.5" />
            </span>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
