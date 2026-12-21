"use client";

import { motion } from "framer-motion";
import { Check, LoaderCircle, SendHorizontal } from "lucide-react";
import { AppShell, Bubble, EASE, MockButton, Tag, Typed } from "./ui";

export const MANAGER_STEPS = [2500, 900, 1500, 1500, 3400, 2200, 3000] as const;

const QUESTION = "¿Por qué se enfrían las conversaciones?";

const TASKS = [
  { label: "Revisa las conversaciones del mes", from: 2 },
  { label: "Compara las que sí terminaron en venta", from: 3 },
] as const;

export function ManagerScene({ step }: { step: number }) {
  const approved = step >= 6;

  return (
    <AppShell section="manager" title="Manager AI">
      <div className="flex h-full flex-col">
        <div className="mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col justify-end gap-3.5 overflow-hidden p-4">
          {step === 0 ? (
            <div className="my-auto text-center">
              <p className="text-xl font-semibold">Hola, ¿qué revisamos hoy?</p>
              <p className="mt-1.5 text-sm text-p-muted">
                Pregunta por tu negocio o pide un cambio.
              </p>
            </div>
          ) : null}
          {step >= 1 ? <Bubble from="person">{QUESTION}</Bubble> : null}
          {step >= 2 ? (
            <motion.ul layout="position" className="space-y-1.5 text-sm text-p-muted">
              {TASKS.filter((task) => step >= task.from).map((task) => (
                <motion.li
                  key={task.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2"
                >
                  {step > task.from ? (
                    <Check className="size-4 text-p-ok" />
                  ) : (
                    <LoaderCircle className="size-4 animate-spin text-p-accent" />
                  )}
                  {task.label}
                </motion.li>
              ))}
            </motion.ul>
          ) : null}
          {step >= 4 ? (
            <motion.p layout="position" className="max-w-[54ch] text-sm leading-relaxed">
              <Typed
                text="La mayoría se enfría justo después del precio. Cuando tu empleado AI manda una foto del producto, los clientes siguen platicando y compran más."
                seconds={2.8}
                caret={false}
              />
            </motion.p>
          ) : null}
          {step >= 5 ? (
            <motion.div
              layout="position"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="rounded-lg border border-p-line bg-p-card p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold">
                  Cambio para tu empleado AI
                </p>
                <Tag key={String(approved)} tone={approved ? "ok" : "warn"}>
                  {approved ? "Aprobado" : "Por aprobar"}
                </Tag>
              </div>
              <p className="mt-3 rounded-md bg-p-ok-soft px-3 py-2 text-sm text-p-ok">
                Al dar el precio, manda también la foto del café.
              </p>
              <div className="mt-3.5 flex gap-2">
                <MockButton primary pressed={approved}>
                  {approved ? (
                    <>
                      <Check className="size-3.5" />
                      Listo
                    </>
                  ) : (
                    "Aprobar"
                  )}
                </MockButton>
                {approved ? null : <MockButton>Descartar</MockButton>}
              </div>
            </motion.div>
          ) : null}
        </div>
        <div className="mx-auto w-full max-w-2xl px-4 pb-4">
          <div className="flex min-h-12 items-center gap-2 rounded-xl border border-p-line bg-p-card px-4 py-2.5 text-sm">
            <span className="flex-1">
              {step === 0 ? (
                <Typed text={QUESTION} seconds={1.8} />
              ) : (
                <span className="text-p-muted">Pide lo que necesites…</span>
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
