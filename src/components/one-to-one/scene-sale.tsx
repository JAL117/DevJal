"use client";

import { LayoutGroup, motion } from "framer-motion";
import {
  Bot,
  CircleCheck,
  Clock,
  Inbox,
  Link2,
  MessageSquarePlus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AppShell,
  Avatar,
  Bubble,
  EASE,
  MockButton,
  Tag,
  TypingBubble,
  type Tone,
} from "./ui";

/** Cuánto dura cada paso, en milisegundos. */
export const SALE_STEPS = [
  900, 1200, 1300, 1300, 2100, 1500, 1100, 2100, 1500, 3000,
] as const;

type Card = {
  name: string;
  preview: string;
  time: string;
  tags: readonly { label: string; tone: Tone }[];
  pending?: boolean;
  unread?: number;
  active?: boolean;
};

const COLUMNS = ["Nuevos", "Por pagar", "Pagados"] as const;

const OTHERS: readonly (readonly Card[])[] = [
  [
    {
      name: "Luis Cano",
      preview: "¿Hacen envíos a otro estado?",
      time: "4 min",
      tags: [{ label: "Envíos", tone: "neutral" }],
      pending: true,
    },
    {
      name: "Irene Paz",
      preview: "Nota de voz, 0:12",
      time: "9 min",
      tags: [{ label: "Interesada", tone: "blue" }],
    },
    {
      name: "Hugo Rey",
      preview: "¿Tienen descafeinado?",
      time: "15 min",
      tags: [{ label: "Interesado", tone: "blue" }],
    },
  ],
  [
    {
      name: "Marta Solís",
      preview: "Al rato lo pago, gracias",
      time: "22 min",
      tags: [{ label: "Seguimiento", tone: "warn" }],
    },
    {
      name: "Raúl Ibarra",
      preview: "Link de pago, $760",
      time: "40 min",
      tags: [{ label: "Interesado", tone: "blue" }],
    },
  ],
  [
    {
      name: "Pedro Nava",
      preview: "Ya me llegó, está buenísimo",
      time: "1 h",
      tags: [{ label: "Venta", tone: "ok" }],
    },
    {
      name: "Sofía Prado",
      preview: "Gracias, quedo al pendiente",
      time: "2 h",
      tags: [{ label: "Venta", tone: "ok" }],
    },
    {
      name: "Diego Mora",
      preview: "Tu pedido ya va en camino",
      time: "3 h",
      tags: [{ label: "Venta", tone: "ok" }],
    },
  ],
];

function ana(step: number): Card {
  if (step >= 9)
    return {
      name: "Ana Robles",
      preview: "¡Listo, Ana! Tu pago quedó confirmado",
      time: "ahora",
      tags: [{ label: "Venta", tone: "ok" }],
      active: true,
    };
  if (step >= 7)
    return {
      name: "Ana Robles",
      preview: "Link de pago, $380",
      time: "ahora",
      tags: [{ label: "Interesada", tone: "blue" }],
      active: true,
    };
  return {
    name: "Ana Robles",
    preview:
      step >= 5
        ? "Sí, por favor. ¿Cómo pago?"
        : step >= 4
          ? "El kilo está en $380 y el envío es gratis…"
          : "Hola, ¿cuánto cuesta el kilo de café?",
    time: "ahora",
    tags: step >= 4 ? [{ label: "Interesada", tone: "blue" }] : [],
    pending: step < 4,
    unread: step < 4 ? 1 : undefined,
    active: step >= 2,
  };
}

function ConversationCard({ card }: { card: Card }) {
  return (
    <motion.div
      layout
      layoutId={`tarjeta-${card.name}`}
      initial={{ opacity: 0, y: -24, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease: EASE }}
      className={cn(
        "rounded-lg border border-p-line bg-p-card p-3",
        card.active && "ring-2 ring-p-primary",
      )}
    >
      <div className="flex gap-2.5">
        <Avatar name={card.name} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="truncate text-sm font-medium">{card.name}</p>
            <Bot className="size-3.5 shrink-0 text-p-accent" />
            {card.pending ? (
              <Clock className="size-3.5 shrink-0 text-p-warn" />
            ) : (
              <CircleCheck className="size-3.5 shrink-0 text-p-ok" />
            )}
            {card.unread ? (
              <span className="ml-auto grid h-4.5 min-w-4.5 place-items-center rounded-full bg-p-primary px-1 text-[10px] font-semibold text-p-on-primary">
                {card.unread}
              </span>
            ) : null}
          </div>
          <p className="mt-0.5 truncate text-xs text-p-muted">{card.preview}</p>
          <div className="mt-2 flex min-h-5 items-center gap-1">
            {card.tags.map((tag) => (
              <Tag key={tag.label} tone={tag.tone}>
                {tag.label}
              </Tag>
            ))}
            <span className="ml-auto text-[11px] text-p-muted">{card.time}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

const columnOf = (step: number) => (step >= 9 ? 2 : step >= 7 ? 1 : 0);

export function SaleScene({ step }: { step: number }) {
  const column = columnOf(step);

  return (
    <AppShell
      section="messages"
      title="Conversaciones"
      actions={
        <>
          <span className="hidden @3xl:inline-flex">
            <MockButton>
              <Inbox className="size-3.5" />
              Ventas
            </MockButton>
          </span>
          <MockButton primary>
            <MessageSquarePlus className="size-3.5" />
            <span className="hidden @lg:inline">Nueva conversación</span>
          </MockButton>
        </>
      }
    >
      <div className="flex h-full">
        <LayoutGroup id="tablero">
          <div className="hidden min-w-0 flex-1 grid-cols-3 gap-3 p-3 @3xl:grid">
            {COLUMNS.map((title, i) => (
              <div key={title} className="flex min-w-0 flex-col">
                <p className="flex items-center justify-between px-1 pb-2.5 text-xs font-medium">
                  {title}
                  <span className="text-p-muted tabular-nums">
                    {OTHERS[i].length + (step >= 1 && column === i ? 1 : 0)}
                  </span>
                </p>
                <div className="space-y-2">
                  {step >= 1 && column === i ? (
                    <ConversationCard card={ana(step)} />
                  ) : null}
                  {OTHERS[i].map((card) => (
                    <ConversationCard key={card.name} card={card} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </LayoutGroup>

        <div className="flex w-full flex-col border-p-line bg-p-card @3xl:w-[21rem] @3xl:border-l">
          <div className="flex h-14 shrink-0 items-center gap-2.5 border-b border-p-line px-4">
            <Avatar name="Ana Robles" />
            <div className="min-w-0 leading-tight">
              <p className="truncate text-sm font-medium">Ana Robles</p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-p-muted">
                <Bot className="size-3 text-p-accent" />
                Atendido por IA
              </p>
            </div>
            {/* En pantallas chicas no cabe el tablero: aquí se ve en qué columna va. */}
            <span className="ml-auto @3xl:hidden">
              <Tag
                key={column}
                tone={column === 2 ? "ok" : column === 1 ? "warn" : "blue"}
              >
                {COLUMNS[column]}
              </Tag>
            </span>
          </div>
          <div className="flex min-h-0 flex-1 flex-col justify-end gap-2.5 overflow-hidden p-4">
            {step >= 2 ? (
              <Bubble from="client">
                Hola, ¿cuánto cuesta el kilo de café?
              </Bubble>
            ) : null}
            {step === 3 ? <TypingBubble from="ai" /> : null}
            {step >= 4 ? (
              <Bubble from="ai">
                ¡Hola, Ana! El kilo está en $380 y el envío es gratis en tu
                ciudad. ¿Te aparto uno?
              </Bubble>
            ) : null}
            {step >= 5 ? (
              <Bubble from="client">Sí, por favor. ¿Cómo pago?</Bubble>
            ) : null}
            {step === 6 ? <TypingBubble from="ai" /> : null}
            {step >= 7 ? (
              <Bubble from="ai">
                <span className="flex items-center gap-2 rounded-md bg-black/15 px-2.5 py-2 font-medium">
                  <Link2 className="size-4 shrink-0" />
                  Link de pago, $380
                </span>
                <span className="mt-2 block">Aquí lo puedes pagar.</span>
              </Bubble>
            ) : null}
            {step >= 8 ? (
              <motion.p
                layout="position"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mx-auto flex items-center gap-1.5 rounded-full bg-p-ok-soft px-3 py-1 text-xs font-medium text-p-ok"
              >
                <CircleCheck className="size-3.5" />
                Pago confirmado, $380
              </motion.p>
            ) : null}
            {step >= 9 ? (
              <Bubble from="ai">
                ¡Listo, Ana! Tu pago quedó confirmado. Hoy sale tu pedido.
              </Bubble>
            ) : null}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
