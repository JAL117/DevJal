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
import { useLocale } from "@/components/i18n/locale-provider";
import { localize, type Locale, type Localizable } from "@/lib/i18n";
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

const TEXT = {
  es: {
    title: "Conversaciones",
    inbox: "Ventas",
    newChat: "Nueva conversación",
    columns: ["Nuevos", "Por pagar", "Pagados"],
    byAi: "Atendido por IA",
    asks: "Hola, ¿cuánto cuesta el kilo de café?",
    price:
      "¡Hola, Ana! El kilo está en $380 y el envío es gratis en tu ciudad. ¿Te aparto uno?",
    pricePreview: "El kilo está en $380 y el envío es gratis…",
    accepts: "Sí, por favor. ¿Cómo pago?",
    link: "Link de pago, $380",
    linkText: "Aquí lo puedes pagar.",
    paid: "Pago confirmado, $380",
    done: "¡Listo, Ana! Tu pago quedó confirmado. Hoy sale tu pedido.",
    donePreview: "¡Listo, Ana! Tu pago quedó confirmado",
    now: "ahora",
    interested: "Interesada",
    sale: "Venta",
  },
  en: {
    title: "Conversations",
    inbox: "Sales",
    newChat: "New conversation",
    columns: ["New", "To pay", "Paid"],
    byAi: "Handled by AI",
    asks: "Hi, how much is a kilo of coffee?",
    price:
      "Hi, Ana! A kilo is $22, and shipping is free in your city. Shall I set one aside for you?",
    pricePreview: "A kilo is $22, and shipping is free…",
    accepts: "Yes, please. How do I pay?",
    link: "Payment link, $22",
    linkText: "You can pay here.",
    paid: "Payment confirmed, $22",
    done: "All set, Ana! Your payment is confirmed. Your order ships today.",
    donePreview: "All set, Ana! Your payment is confirmed",
    now: "now",
    interested: "Interested",
    sale: "Sale",
  },
};

type Columns = readonly (readonly Card[])[];

const OTHERS: Localizable<Columns> = [
  [
    {
      name: "Luis Cano",
      preview: {
        es: "¿Hacen envíos a otro estado?",
        en: "Do you ship to other states?",
      },
      time: "4 min",
      tags: [{ label: { es: "Envíos", en: "Shipping" }, tone: "neutral" }],
      pending: true,
    },
    {
      name: "Irene Paz",
      preview: { es: "Nota de voz, 0:12", en: "Voice note, 0:12" },
      time: "9 min",
      tags: [{ label: { es: "Interesada", en: "Interested" }, tone: "blue" }],
    },
    {
      name: "Hugo Rey",
      preview: { es: "¿Tienen descafeinado?", en: "Do you have decaf?" },
      time: "15 min",
      tags: [{ label: { es: "Interesado", en: "Interested" }, tone: "blue" }],
    },
  ],
  [
    {
      name: "Marta Solís",
      preview: { es: "Al rato lo pago, gracias", en: "I'll pay later, thanks" },
      time: "22 min",
      tags: [{ label: { es: "Seguimiento", en: "Follow-up" }, tone: "warn" }],
    },
    {
      name: "Raúl Ibarra",
      preview: { es: "Link de pago, $760", en: "Payment link, $44" },
      time: "40 min",
      tags: [{ label: { es: "Interesado", en: "Interested" }, tone: "blue" }],
    },
  ],
  [
    {
      name: "Pedro Nava",
      preview: {
        es: "Ya me llegó, está buenísimo",
        en: "It arrived, it's delicious",
      },
      time: "1 h",
      tags: [{ label: { es: "Venta", en: "Sale" }, tone: "ok" }],
    },
    {
      name: "Sofía Prado",
      preview: {
        es: "Gracias, quedo al pendiente",
        en: "Thanks, I'll keep an eye out",
      },
      time: "2 h",
      tags: [{ label: { es: "Venta", en: "Sale" }, tone: "ok" }],
    },
    {
      name: "Diego Mora",
      preview: {
        es: "Tu pedido ya va en camino",
        en: "Your order is on its way",
      },
      time: "3 h",
      tags: [{ label: { es: "Venta", en: "Sale" }, tone: "ok" }],
    },
  ],
];

function ana(step: number, lang: Locale): Card {
  const t = TEXT[lang];
  if (step >= 9)
    return {
      name: "Ana Robles",
      preview: t.donePreview,
      time: t.now,
      tags: [{ label: t.sale, tone: "ok" }],
      active: true,
    };
  if (step >= 7)
    return {
      name: "Ana Robles",
      preview: t.link,
      time: t.now,
      tags: [{ label: t.interested, tone: "blue" }],
      active: true,
    };
  return {
    name: "Ana Robles",
    preview:
      step >= 5
        ? t.accepts
        : step >= 4
          ? t.pricePreview
          : t.asks,
    time: t.now,
    tags: step >= 4 ? [{ label: t.interested, tone: "blue" }] : [],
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
  const lang = useLocale();
  const t = TEXT[lang];
  const others = localize<Columns>(OTHERS, lang);
  const column = columnOf(step);

  return (
    <AppShell
      section="messages"
      title={t.title}
      actions={
        <>
          <span className="hidden @3xl:inline-flex">
            <MockButton>
              <Inbox className="size-3.5" />
              {t.inbox}
            </MockButton>
          </span>
          <MockButton primary>
            <MessageSquarePlus className="size-3.5" />
            <span className="hidden @lg:inline">{t.newChat}</span>
          </MockButton>
        </>
      }
    >
      <div className="flex h-full">
        <LayoutGroup id="tablero">
          <div className="hidden min-w-0 flex-1 grid-cols-3 gap-3 p-3 @3xl:grid">
            {t.columns.map((title, i) => (
              <div key={title} className="flex min-w-0 flex-col">
                <p className="flex items-center justify-between px-1 pb-2.5 text-xs font-medium">
                  {title}
                  <span className="text-p-muted tabular-nums">
                    {others[i].length + (step >= 1 && column === i ? 1 : 0)}
                  </span>
                </p>
                <div className="space-y-2">
                  {step >= 1 && column === i ? (
                    <ConversationCard card={ana(step, lang)} />
                  ) : null}
                  {others[i].map((card) => (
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
                {t.byAi}
              </p>
            </div>
            {/* En pantallas chicas no cabe el tablero: aquí se ve en qué columna va. */}
            <span className="ml-auto @3xl:hidden">
              <Tag
                key={column}
                tone={column === 2 ? "ok" : column === 1 ? "warn" : "blue"}
              >
                {t.columns[column]}
              </Tag>
            </span>
          </div>
          <div className="flex min-h-0 flex-1 flex-col justify-end gap-2.5 overflow-hidden p-4">
            {step >= 2 ? (
              <Bubble from="client">{t.asks}</Bubble>
            ) : null}
            {step === 3 ? <TypingBubble from="ai" /> : null}
            {step >= 4 ? (
              <Bubble from="ai">{t.price}</Bubble>
            ) : null}
            {step >= 5 ? (
              <Bubble from="client">{t.accepts}</Bubble>
            ) : null}
            {step === 6 ? <TypingBubble from="ai" /> : null}
            {step >= 7 ? (
              <Bubble from="ai">
                <span className="flex items-center gap-2 rounded-md bg-black/15 px-2.5 py-2 font-medium">
                  <Link2 className="size-4 shrink-0" />
                  {t.link}
                </span>
                <span className="mt-2 block">{t.linkText}</span>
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
                {t.paid}
              </motion.p>
            ) : null}
            {step >= 9 ? (
              <Bubble from="ai">{t.done}</Bubble>
            ) : null}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
