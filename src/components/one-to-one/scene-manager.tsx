"use client";

import { motion } from "framer-motion";
import { Check, LoaderCircle, SendHorizontal } from "lucide-react";
import { useLocale } from "@/components/i18n/locale-provider";
import { AppShell, Bubble, EASE, MockButton, Tag, Typed } from "./ui";

export const MANAGER_STEPS = [2500, 900, 1500, 1500, 3400, 2200, 3000] as const;

const TEXT = {
  es: {
    title: "Manager AI",
    welcome: "Hola, ¿qué revisamos hoy?",
    welcomeDetail: "Pregunta por tu negocio o pide un cambio.",
    question: "¿Por qué se enfrían las conversaciones?",
    tasks: [
      { label: "Revisa las conversaciones del mes", from: 2 },
      { label: "Compara las que sí terminaron en venta", from: 3 },
    ],
    answer:
      "La mayoría se enfría justo después del precio. Cuando tu empleado AI manda una foto del producto, los clientes siguen platicando y compran más.",
    change: "Cambio para tu empleado AI",
    approved: "Aprobado",
    toApprove: "Por aprobar",
    proposal: "Al dar el precio, manda también la foto del café.",
    done: "Listo",
    approve: "Aprobar",
    discard: "Descartar",
    placeholder: "Pide lo que necesites…",
  },
  en: {
    title: "AI Manager",
    welcome: "Hi, what are we looking at today?",
    welcomeDetail: "Ask about your business or request a change.",
    question: "Why do conversations go cold?",
    tasks: [
      { label: "Reviews this month's conversations", from: 2 },
      { label: "Compares the ones that ended in a sale", from: 3 },
    ],
    answer:
      "Most of them go cold right after the price. When your AI employee sends a photo of the product, customers keep talking and buy more.",
    change: "Change for your AI employee",
    approved: "Approved",
    toApprove: "To approve",
    proposal: "When giving the price, also send the photo of the coffee.",
    done: "Done",
    approve: "Approve",
    discard: "Discard",
    placeholder: "Ask for whatever you need…",
  },
};

export function ManagerScene({ step }: { step: number }) {
  const t = TEXT[useLocale()];
  const approved = step >= 6;

  return (
    <AppShell section="manager" title={t.title}>
      <div className="flex h-full flex-col">
        <div className="mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col justify-end gap-3.5 overflow-hidden p-4">
          {step === 0 ? (
            <div className="my-auto text-center">
              <p className="text-xl font-semibold">{t.welcome}</p>
              <p className="mt-1.5 text-sm text-p-muted">
                {t.welcomeDetail}
              </p>
            </div>
          ) : null}
          {step >= 1 ? <Bubble from="person">{t.question}</Bubble> : null}
          {step >= 2 ? (
            <motion.ul layout="position" className="space-y-1.5 text-sm text-p-muted">
              {t.tasks.filter((task) => step >= task.from).map((task) => (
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
                text={t.answer}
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
                <p className="text-sm font-semibold">{t.change}</p>
                <Tag key={String(approved)} tone={approved ? "ok" : "warn"}>
                  {approved ? t.approved : t.toApprove}
                </Tag>
              </div>
              <p className="mt-3 rounded-md bg-p-ok-soft px-3 py-2 text-sm text-p-ok">
                {t.proposal}
              </p>
              <div className="mt-3.5 flex gap-2">
                <MockButton primary pressed={approved}>
                  {approved ? (
                    <>
                      <Check className="size-3.5" />
                      {t.done}
                    </>
                  ) : (
                    t.approve
                  )}
                </MockButton>
                {approved ? null : <MockButton>{t.discard}</MockButton>}
              </div>
            </motion.div>
          ) : null}
        </div>
        <div className="mx-auto w-full max-w-2xl px-4 pb-4">
          <div className="flex min-h-12 items-center gap-2 rounded-xl border border-p-line bg-p-card px-4 py-2.5 text-sm">
            <span className="flex-1">
              {step === 0 ? (
                <Typed text={t.question} seconds={1.8} />
              ) : (
                <span className="text-p-muted">{t.placeholder}</span>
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
