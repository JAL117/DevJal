"use client";

import { motion } from "framer-motion";
import { Check, CircleCheck, Megaphone } from "lucide-react";
import { cn } from "@/lib/utils";
import { AppShell, Avatar, Counter, EASE, Tag } from "./ui";

export const CAMPAIGN_STEPS = [1400, 2700, 1900, 2100, 3200] as const;

const REPLIES = [
  { name: "Sofía Prado", text: "¡Sí quiero! ¿Todavía hay?" },
  { name: "Diego Mora", text: "¿Me apartas dos kilos?" },
  { name: "Carla Nieto", text: "¿Cuánto cuesta el envío?" },
  { name: "Irene Paz", text: "Va, mándame el link" },
] as const;

export function CampaignScene({ step }: { step: number }) {
  return (
    <AppShell
      section="campaigns"
      title="Campañas"
      actions={
        <Tag key={step >= 2 ? "enviada" : "envio"} tone={step >= 2 ? "ok" : "blue"}>
          {step >= 2 ? "Enviada" : step >= 1 ? "Enviando" : "Lista para enviar"}
        </Tag>
      }
    >
      <div className="grid h-full content-start gap-4 overflow-hidden p-4 @2xl:grid-cols-[1fr_19rem] @2xl:p-5">
        <div className="min-w-0 space-y-4">
          <div className="rounded-lg border border-p-line bg-p-card p-4">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Megaphone className="size-4 text-p-accent" />
              Cosecha nueva
            </p>
            <div className="mt-3.5 h-2 overflow-hidden rounded-full bg-p-soft">
              <motion.div
                className="h-full rounded-full bg-p-primary"
                initial={false}
                animate={{ width: step >= 1 ? "100%" : "0%" }}
                transition={{ duration: 2.3, ease: "easeInOut" }}
              />
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
              {[
                { label: "Enviados", to: 1200, from: 1, seconds: 2.3 },
                { label: "Respondieron", to: 214, from: 2, seconds: 1.4 },
                { label: "Compraron", to: 38, from: 4, seconds: 1.2 },
              ].map((item) => (
                <div key={item.label}>
                  <dt className="text-xs text-p-muted">{item.label}</dt>
                  <dd className="mt-0.5 text-xl font-semibold tabular-nums">
                    {step >= item.from ? (
                      <Counter to={item.to} seconds={item.seconds} />
                    ) : (
                      "0"
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="space-y-2">
            {step >= 3
              ? REPLIES.map((reply, i) => (
                  <motion.div
                    key={reply.name}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: i * 0.25, ease: EASE }}
                    className={cn(
                      "flex items-center gap-3 rounded-lg border border-p-line bg-p-card p-3",
                      i > 1 && "hidden @2xl:flex",
                    )}
                  >
                    <Avatar name={reply.name} />
                    <div className="min-w-0 flex-1 leading-tight">
                      <p className="text-sm font-medium">{reply.name}</p>
                      <p className="mt-0.5 truncate text-xs text-p-muted">
                        {reply.text}
                      </p>
                    </div>
                    <Tag tone="blue">Con la IA</Tag>
                  </motion.div>
                ))
              : null}
          </div>
        </div>

        <div className="min-w-0 space-y-4">
          <div className="hidden rounded-lg border border-p-line bg-p-card p-4 @2xl:block">
            <p className="text-xs text-p-muted">Mensaje</p>
            <p className="mt-2.5 rounded-lg rounded-tl-none bg-p-soft px-3 py-2.5 text-sm leading-relaxed">
              ¡Hola! Ya llegó la cosecha nueva de altura. ¿Te aparto un kilo
              antes de que se acabe?
            </p>
          </div>
          {step >= 4 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="rounded-lg bg-p-ok-soft p-4 text-p-ok"
            >
              <p className="flex items-center gap-2 text-sm font-semibold">
                <CircleCheck className="size-4" />
                Ventas reportadas a Meta Ads
              </p>
              <p className="mt-1.5 flex items-start gap-2 text-sm leading-relaxed">
                <Check className="mt-1 size-3.5 shrink-0" />
                Tus anuncios aprenden de quien sí compró.
              </p>
            </motion.div>
          ) : null}
        </div>
      </div>
    </AppShell>
  );
}
