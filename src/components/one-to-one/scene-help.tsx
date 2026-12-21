"use client";

import { motion } from "framer-motion";
import { Bot, CircleCheck, LifeBuoy, SendHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { AppShell, Avatar, Bubble, EASE, Tag, Typed, TypingBubble } from "./ui";

export const HELP_STEPS = [1500, 2300, 2700, 1400, 3200] as const;

export function HelpScene({ step }: { step: number }) {
  const solved = step >= 4;

  return (
    <AppShell
      section="messages"
      title="Conversaciones"
      actions={
        <Tag key={solved ? "listo" : "ayuda"} tone={solved ? "ok" : "warn"}>
          {solved ? "Sin pendientes" : "1 necesita ayuda"}
        </Tag>
      }
    >
      <div className="grid h-full grid-rows-[1fr_auto] @2xl:grid-cols-[1fr_20rem] @2xl:grid-rows-1">
        <div className="flex min-h-0 flex-col">
          <div className="flex h-14 shrink-0 items-center gap-2.5 border-b border-p-line px-4">
            <Avatar name="Oficina Lago" />
            <div className="leading-tight">
              <p className="text-sm font-medium">Oficina Lago</p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-p-muted">
                <Bot className="size-3 text-p-accent" />
                Atendido por IA
              </p>
            </div>
          </div>
          <div className="flex min-h-0 flex-1 flex-col justify-end gap-2.5 overflow-hidden p-4">
            <Bubble from="client">Hola, buenas tardes</Bubble>
            <Bubble from="ai">¡Buenas tardes! ¿En qué les ayudo?</Bubble>
            <Bubble from="client">
              Somos una oficina. ¿Nos hacen precio por 10 kilos?
            </Bubble>
            {step === 3 ? <TypingBubble from="ai" /> : null}
            {solved ? (
              <Bubble from="ai">
                ¡Claro! Por 10 kilos les doy 10% de descuento si confirman esta
                semana. ¿Les preparo el pedido?
              </Bubble>
            ) : null}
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
                {solved ? "Resuelto" : "Necesito tu ayuda"}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed">
                Piden precio por 10 kilos y no tengo esa regla. ¿Qué les
                respondo?
              </p>
            </motion.div>
          ) : null}
          <div className="flex min-h-12 items-center gap-2 rounded-xl border border-p-line bg-p-bg px-3.5 py-2.5 text-sm">
            <span className="flex-1">
              {step === 2 ? (
                <Typed text="sí, 10% si pagan esta semana" seconds={1.9} />
              ) : (
                <span className="text-p-muted">
                  {step === 3 ? "La IA está redactando…" : "Dile qué hacer…"}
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
