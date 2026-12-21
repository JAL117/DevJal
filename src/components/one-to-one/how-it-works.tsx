"use client";

import { motion } from "framer-motion";
import {
  Brain,
  ChartNoAxesColumnIncreasing,
  Hand,
  MessageCircle,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useLocale } from "@/components/i18n/locale-provider";
import type { Text } from "@/lib/i18n";

const STEPS: readonly { Icon: LucideIcon; title: Text; text: Text }[] = [
  {
    Icon: MessageCircle,
    title: { es: "Llega un mensaje", en: "A message arrives" },
    text: {
      es: "Un cliente escribe por WhatsApp, a cualquier hora.",
      en: "A customer writes on WhatsApp, at any time of day.",
    },
  },
  {
    Icon: Brain,
    title: { es: "Lo entiende", en: "It understands" },
    text: {
      es: "El empleado AI lee toda la conversación y las instrucciones del negocio.",
      en: "The AI employee reads the whole conversation and the business's instructions.",
    },
  },
  {
    Icon: Zap,
    title: { es: "Actúa", en: "It acts" },
    text: {
      es: "Responde, etiqueta, manda archivos, cobra o deja un seguimiento.",
      en: "It replies, tags, sends files, takes payments or schedules a follow-up.",
    },
  },
  {
    Icon: Hand,
    title: { es: "Pide ayuda si duda", en: "It asks when unsure" },
    text: {
      es: "Una persona del equipo decide y la conversación continúa.",
      en: "Someone on the team decides, and the conversation goes on.",
    },
  },
  {
    Icon: ChartNoAxesColumnIncreasing,
    title: { es: "Mejora", en: "It improves" },
    text: {
      es: "El Manager AI revisa los resultados y propone cómo atender mejor.",
      en: "The AI Manager reviews the results and suggests how to serve customers better.",
    },
  },
];

const STAGGER = 0.35;

export function HowItWorks() {
  const lang = useLocale();

  return (
    <motion.ol
      initial="oculto"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className="grid gap-8 md:grid-cols-5 md:gap-5"
    >
      {STEPS.map(({ Icon, title, text }, i) => (
        <li key={title.es} className="relative pl-16 md:pl-0">
          {i < STEPS.length - 1 ? (
            <span
              aria-hidden
              className="absolute top-12 -bottom-8 left-[1.4375rem] w-0.5 overflow-hidden bg-border md:top-[1.4375rem] md:right-[-1.25rem] md:bottom-auto md:left-12 md:h-0.5 md:w-auto"
            >
              <motion.span
                className="absolute inset-0 origin-top bg-linear-to-b from-electric to-brand md:origin-left md:bg-linear-to-r"
                variants={{
                  oculto: { clipPath: "inset(0 100% 100% 0)" },
                  visible: {
                    clipPath: "inset(0 0% 0% 0)",
                    transition: { duration: 0.6, delay: i * STAGGER + 0.25 },
                  },
                }}
              />
            </span>
          ) : null}
          <motion.span
            aria-hidden
            className="absolute top-0 left-0 grid size-12 place-items-center rounded-full border border-border bg-card md:relative"
            variants={{
              oculto: { opacity: 0, scale: 0.5 },
              visible: {
                opacity: 1,
                scale: 1,
                transition: {
                  type: "spring",
                  stiffness: 300,
                  damping: 18,
                  delay: i * STAGGER,
                },
              },
            }}
          >
            <Icon className="size-5 text-brand" />
          </motion.span>
          <motion.div
            variants={{
              oculto: { opacity: 0, y: 14 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, delay: i * STAGGER + 0.1 },
              },
            }}
          >
            <p className="font-semibold md:mt-4">{title[lang]}</p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-pretty text-muted-foreground">
              {text[lang]}
            </p>
          </motion.div>
        </li>
      ))}
    </motion.ol>
  );
}
