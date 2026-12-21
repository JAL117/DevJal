"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Check,
  CreditCard,
  History,
  ImageIcon,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AppShell, EASE, MockButton, Tag, Typed } from "./ui";

export const EMPLOYEE_STEPS = [1000, 2300, 1200, 1700, 2300, 3000] as const;

/** Lo que el empleado puede hacer, y el paso en el que se agrega a las instrucciones. */
const ABILITIES: readonly { label: string; Icon: LucideIcon; from: number }[] = [
  { label: "Dar seguimiento", Icon: History, from: 0 },
  { label: "Pedir ayuda", Icon: LifeBuoy, from: 0 },
  { label: "Enviar foto", Icon: ImageIcon, from: 2 },
  { label: "Cobrar", Icon: CreditCard, from: 3 },
];

function Power({ children }: { children: ReactNode }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 380, damping: 20 }}
      className="mx-1 inline-flex items-center gap-1 rounded-md bg-p-soft px-1.5 py-0.5 text-[13px] font-medium text-p-accent"
    >
      {children}
    </motion.span>
  );
}

export function EmployeeScene({ step }: { step: number }) {
  const share = step >= 4 ? 50 : 20;
  const published = step >= 5;

  return (
    <AppShell
      section="employees"
      title="Empleados AI"
      actions={
        <>
          <Tag key={String(published)} tone={published ? "ok" : "warn"}>
            {published ? "Publicado" : "Borrador"}
          </Tag>
          <MockButton primary pressed={published}>
            {published ? <Check className="size-3.5" /> : null}
            Publicar
          </MockButton>
        </>
      }
    >
      <div className="grid h-full grid-rows-[1fr_auto] gap-4 overflow-hidden p-4 @2xl:grid-cols-[1fr_17rem] @2xl:grid-rows-1 @2xl:p-5">
        <div className="min-w-0 rounded-lg border border-p-line bg-p-card p-5">
          <p className="text-sm font-semibold">Instrucciones</p>
          <div className="mt-3 space-y-3.5 text-sm leading-[1.9]">
            <p>
              Eres Ceiba, del equipo de Café Ceibal. Saluda por su nombre y
              responde en mensajes cortos.
            </p>
            <p>Si no contestan, retoma la conversación al día siguiente.</p>
            <p>Si hay una queja o no sabes algo, pide ayuda antes de responder.</p>
            {step >= 1 ? (
              <p>
                <Typed
                  text="Si preguntan por un café, dales el precio y"
                  seconds={1.7}
                />
                {step >= 2 ? (
                  <Power>
                    <ImageIcon className="size-3.5" />
                    Enviar foto
                  </Power>
                ) : null}
                {step >= 3 ? (
                  <>
                    <Typed text=". Cuando digan que sí," seconds={0.7} />
                    <Power>
                      <CreditCard className="size-3.5" />
                      Cobrar
                    </Power>
                  </>
                ) : null}
              </p>
            ) : null}
          </div>
        </div>

        <div className="space-y-4">
          <div className="hidden rounded-lg border border-p-line bg-p-card p-4 @2xl:block">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-p-soft">
                <Bot className="size-5 text-p-accent" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold">Ceiba</p>
                <p className="mt-0.5 text-xs text-p-muted">Ventas</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-p-line bg-p-card p-4">
            <p className="flex items-baseline justify-between text-sm">
              Conversaciones que atiende
              <motion.span
                key={share}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-lg font-semibold tabular-nums"
              >
                {share}%
              </motion.span>
            </p>
            <div className="relative mt-3.5 h-1.5 rounded-full bg-p-soft">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-p-primary"
                initial={false}
                animate={{ width: `${share}%` }}
                transition={{ duration: 1.1, ease: EASE }}
              />
              <motion.span
                className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-p-primary bg-p-card"
                initial={false}
                animate={{ left: `${share}%` }}
                transition={{ duration: 1.1, ease: EASE }}
              />
            </div>
            <p className="mt-3 text-xs text-p-muted">
              Las demás las atiende tu equipo.
            </p>
          </div>
          <div className="hidden rounded-lg border border-p-line bg-p-card p-4 @2xl:block">
            <p className="text-sm font-semibold">Puede hacer</p>
            <ul className="mt-3 space-y-2.5 text-sm">
              {ABILITIES.map(({ label, Icon, from }) => {
                const on = step >= from;
                return (
                  <li
                    key={label}
                    className={cn(
                      "flex items-center gap-2.5 transition-colors duration-300",
                      on ? "text-p-ink" : "text-p-muted",
                    )}
                  >
                    <Icon className={cn("size-4", on && "text-p-accent")} />
                    {label}
                    {on ? (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="ml-auto text-p-ok"
                      >
                        <Check className="size-4" />
                      </motion.span>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
