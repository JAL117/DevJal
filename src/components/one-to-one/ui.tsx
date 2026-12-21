"use client";

import { useEffect, useState, type ReactNode } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";
import {
  Bot,
  Landmark,
  Megaphone,
  MessageSquare,
  Settings,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useLocale } from "@/components/i18n/locale-provider";
import { cn } from "@/lib/utils";

/*
 * Piezas del mock-up de 1 to 1 AI. Se parecen al producto, pero no copian su código,
 * su logo ni sus datos: el negocio, los clientes y las cifras son inventados.
 */

export const EASE = [0.22, 1, 0.36, 1] as const;

export type Section = "manager" | "messages" | "employees" | "campaigns";

const NAV: readonly { id: Section | "payments" | "settings"; Icon: LucideIcon }[] = [
  { id: "manager", Icon: Sparkles },
  { id: "messages", Icon: MessageSquare },
  { id: "employees", Icon: Bot },
  { id: "campaigns", Icon: Megaphone },
  { id: "payments", Icon: Landmark },
  { id: "settings", Icon: Settings },
];

export function AppShell({
  section,
  title,
  actions,
  children,
}: {
  section: Section;
  title: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex h-full">
      <div className="hidden w-14 shrink-0 flex-col items-center gap-1.5 border-r border-p-line bg-p-card py-4 @2xl:flex">
        <span className="mb-3 grid size-8 place-items-center rounded-lg bg-p-primary text-xs font-bold text-p-on-primary">
          CC
        </span>
        {NAV.map(({ id, Icon }) => (
          <span
            key={id}
            className="relative grid size-10 place-items-center rounded-lg"
          >
            {id === section ? (
              <motion.span
                layoutId="nav-activo"
                className="absolute inset-0 rounded-lg bg-p-soft"
                transition={{ duration: 0.35, ease: EASE }}
              />
            ) : null}
            <Icon
              className={cn(
                "relative size-5",
                id === section ? "text-p-accent" : "text-p-muted",
              )}
            />
          </span>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-13 shrink-0 items-center justify-between gap-3 border-b border-p-line bg-p-card px-4">
          <p className="truncate text-sm font-semibold">{title}</p>
          <div className="flex shrink-0 items-center gap-2">{actions}</div>
        </div>
        <div className="relative min-h-0 flex-1">{children}</div>
      </div>
    </div>
  );
}

const TONES = {
  neutral: "bg-p-soft text-p-ink",
  blue: "bg-p-soft text-p-accent",
  ok: "bg-p-ok-soft text-p-ok",
  warn: "bg-p-warn-soft text-p-warn",
} as const;

export type Tone = keyof typeof TONES;

export function Tag({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <motion.span
      layout
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 420, damping: 24 }}
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap",
        TONES[tone],
      )}
    >
      {children}
    </motion.span>
  );
}

export function Avatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
  return (
    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-p-soft text-xs font-medium">
      {initials}
    </span>
  );
}

export function MockButton({
  pressed = false,
  primary = false,
  children,
}: {
  /** Se ve como si alguien lo acabara de presionar. */
  pressed?: boolean;
  primary?: boolean;
  children: ReactNode;
}) {
  return (
    <motion.span
      animate={{ scale: pressed ? [1, 0.9, 1] : 1 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs font-medium whitespace-nowrap transition-shadow",
        primary
          ? "bg-p-primary text-p-on-primary"
          : "border border-p-line bg-p-card",
        pressed && "ring-4 ring-p-primary/30",
      )}
    >
      {children}
    </motion.span>
  );
}

export function Bubble({
  from,
  children,
}: {
  from: "client" | "ai" | "person";
  children: ReactNode;
}) {
  const mine = from !== "client";
  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: 14, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: EASE }}
      className={cn(
        "w-fit max-w-[82%] rounded-lg px-3 py-2.5 text-sm leading-relaxed",
        mine
          ? "ml-auto rounded-tr-none bg-p-primary text-p-on-primary"
          : "rounded-tl-none bg-p-soft",
      )}
    >
      {children}
    </motion.div>
  );
}

export function TypingBubble({ from }: { from: "ai" | "client" }) {
  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "flex w-fit gap-1 rounded-lg px-3.5 py-3.5",
        from === "ai"
          ? "ml-auto rounded-tr-none bg-p-primary text-p-on-primary"
          : "rounded-tl-none bg-p-soft",
      )}
    >
      {[0, 1, 2].map((dot) => (
        <motion.span
          key={dot}
          className="size-1.5 rounded-full bg-current"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: dot * 0.15 }}
        />
      ))}
    </motion.div>
  );
}

/** Texto que se escribe solo. Con «reducir movimiento» aparece completo. */
export function Typed({
  text,
  seconds,
  caret = true,
}: {
  text: string;
  seconds: number;
  caret?: boolean;
}) {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const typing = animate(0, text.length, {
      duration: seconds,
      ease: "linear",
      onUpdate: (value) => setCount(Math.round(value)),
    });
    return () => typing.stop();
  }, [text, seconds, reduced]);

  const shown = reduced ? text.length : count;
  return (
    <>
      {text.slice(0, shown)}
      {caret && shown < text.length ? (
        <span className="ml-px inline-block h-[1.1em] w-0.5 translate-y-[0.2em] bg-p-accent" />
      ) : null}
    </>
  );
}

export function Counter({ to, seconds }: { to: number; seconds: number }) {
  const lang = useLocale();
  const reduced = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const counting = animate(0, to, {
      duration: seconds,
      ease: "easeOut",
      onUpdate: (current) => setValue(Math.round(current)),
    });
    return () => counting.stop();
  }, [to, seconds, reduced]);

  const shown = reduced ? to : value;
  return <>{shown.toLocaleString(lang === "es" ? "es-MX" : "en-US")}</>;
}
