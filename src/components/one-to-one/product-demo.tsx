"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useLocale } from "@/components/i18n/locale-provider";
import type { Text } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { CAMPAIGN_STEPS, CampaignScene } from "./scene-campaign";
import { EMPLOYEE_STEPS, EmployeeScene } from "./scene-employee";
import { HELP_STEPS, HelpScene } from "./scene-help";
import { MANAGER_STEPS, ManagerScene } from "./scene-manager";
import { SALE_STEPS, SaleScene } from "./scene-sale";

type Scene = {
  id: string;
  title: Text;
  summary: Text;
  steps: readonly number[];
  Component: ComponentType<{ step: number }>;
};

const SCENES: readonly Scene[] = [
  {
    id: "venta",
    title: { es: "Vende por WhatsApp", en: "Sells on WhatsApp" },
    summary: {
      es: "Una clienta pregunta, el empleado AI responde, cobra y confirma. En el tablero, la conversación avanza sola de columna.",
      en: "A customer asks, and the AI employee answers, takes the payment and confirms it. On the board, the conversation moves from column to column by itself.",
    },
    steps: SALE_STEPS,
    Component: SaleScene,
  },
  {
    id: "ayuda",
    title: { es: "Pide ayuda", en: "Asks for help" },
    summary: {
      es: "Cuando no sabe qué responder, le pregunta a una persona. Con una indicación corta, redacta la respuesta y sigue.",
      en: "When it doesn't know what to say, it asks a person. With one short hint, it writes the reply and carries on.",
    },
    steps: HELP_STEPS,
    Component: HelpScene,
  },
  {
    id: "manager",
    title: { es: "Manager AI", en: "AI Manager" },
    summary: {
      es: "Un chat que revisa las conversaciones, explica qué pasa en el negocio y propone cambios. La persona decide si se aplican.",
      en: "A chat that reviews conversations, explains what is happening in the business and suggests changes. A person decides whether to apply them.",
    },
    steps: MANAGER_STEPS,
    Component: ManagerScene,
  },
  {
    id: "empleado",
    title: { es: "Se configura escribiendo", en: "Set up by writing" },
    summary: {
      es: "Las instrucciones van en lenguaje natural y ahí mismo se indica qué puede hacer. El negocio elige cuántas conversaciones le pasa.",
      en: "Instructions are written in plain language, and what it can do is set right there. The business chooses how many conversations to give it.",
    },
    steps: EMPLOYEE_STEPS,
    Component: EmployeeScene,
  },
  {
    id: "campana",
    title: { es: "Campañas", en: "Campaigns" },
    summary: {
      es: "Un mensaje llega a muchos clientes, la IA atiende a quienes responden y las ventas se reportan a los anuncios.",
      en: "One message reaches many customers, the AI helps those who reply, and the sales are reported back to the ads.",
    },
    steps: CAMPAIGN_STEPS,
    Component: CampaignScene,
  },
];

const TEXT = {
  es: {
    label: "Mock-up animado de 1 to 1 AI.",
    play: "Reanudar la animación",
    pause: "Pausar la animación",
    note: "Mock-up hecho para este portafolio. No es el producto real: el negocio, los clientes y las cifras son inventados.",
  },
  en: {
    label: "Animated mock-up of 1 to 1 AI.",
    play: "Resume the animation",
    pause: "Pause the animation",
    note: "Mock-up made for this portfolio. It isn't the real product: the business, the customers and the figures are made up.",
  },
};

export function ProductDemo() {
  const lang = useLocale();
  const t = TEXT[lang];
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.35 });
  const reduced = useReducedMotion() ?? false;
  const [paused, setPaused] = useState(false);
  const [{ scene, step }, setPosition] = useState({ scene: 0, step: 0 });

  const current = SCENES[scene];
  const lastStep = current.steps.length - 1;
  // Sin movimiento, cada escena se muestra ya terminada.
  const shownStep = reduced ? lastStep : step;
  const playing = inView && !paused && !reduced;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      setPosition((at) =>
        at.step < SCENES[at.scene].steps.length - 1
          ? { scene: at.scene, step: at.step + 1 }
          : { scene: (at.scene + 1) % SCENES.length, step: 0 },
      );
    }, current.steps[step]);
    return () => clearTimeout(timer);
  }, [playing, current, step]);

  return (
    <div ref={rootRef}>
      <div
        role="img"
        aria-label={`${t.label} ${current.title[lang]}: ${current.summary[lang]}`}
        className="@container relative h-[35rem] overflow-hidden rounded-2xl border border-p-line bg-p-bg text-p-ink shadow-2xl shadow-brand/20 select-none sm:h-[37rem]"
      >
        <LayoutGroup id="demo">
          {/* Las dos escenas se enciman un momento: el menú se queda quieto y solo cambia lo demás. */}
          <AnimatePresence initial={false}>
            <motion.div
              key={current.id}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <current.Component step={shownStep} />
            </motion.div>
          </AnimatePresence>
        </LayoutGroup>
      </div>

      <div className="mt-5 flex items-start gap-3">
        <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {SCENES.map((item, i) => {
            const active = i === scene;
            const progress = active ? (shownStep + 1) / item.steps.length : 0;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setPosition({ scene: i, step: 0 })}
                className={cn(
                  "relative cursor-pointer overflow-hidden rounded-xl border px-3.5 py-3 text-left text-[15px] leading-tight font-medium transition-colors",
                  active
                    ? "border-brand bg-brand-muted"
                    : "border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground",
                )}
              >
                {item.title[lang]}
                <motion.span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand"
                  initial={false}
                  animate={{ scaleX: progress }}
                  transition={{ duration: active ? 0.6 : 0 }}
                />
              </button>
            );
          })}
        </div>
        {reduced ? null : (
          <button
            type="button"
            aria-label={paused ? t.play : t.pause}
            onClick={() => setPaused((value) => !value)}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl border border-border bg-card transition-colors hover:bg-accent"
          >
            {paused ? (
              <Play className="size-4.5" aria-hidden />
            ) : (
              <Pause className="size-4.5" aria-hidden />
            )}
          </button>
        )}
      </div>
      <p className="mt-4 min-h-14 max-w-[70ch] text-lg leading-relaxed text-pretty">
        {current.summary[lang]}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        {t.note}
      </p>
    </div>
  );
}
