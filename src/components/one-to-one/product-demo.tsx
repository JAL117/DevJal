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
import { cn } from "@/lib/utils";
import { CAMPAIGN_STEPS, CampaignScene } from "./scene-campaign";
import { EMPLOYEE_STEPS, EmployeeScene } from "./scene-employee";
import { HELP_STEPS, HelpScene } from "./scene-help";
import { MANAGER_STEPS, ManagerScene } from "./scene-manager";
import { SALE_STEPS, SaleScene } from "./scene-sale";

type Scene = {
  id: string;
  title: string;
  summary: string;
  steps: readonly number[];
  Component: ComponentType<{ step: number }>;
};

const SCENES: readonly Scene[] = [
  {
    id: "venta",
    title: "Vende por WhatsApp",
    summary:
      "Una clienta pregunta, el empleado AI responde, cobra y confirma. En el tablero, la conversación avanza sola de columna.",
    steps: SALE_STEPS,
    Component: SaleScene,
  },
  {
    id: "ayuda",
    title: "Pide ayuda",
    summary:
      "Cuando no sabe qué responder, le pregunta a una persona. Con una indicación corta, redacta la respuesta y sigue.",
    steps: HELP_STEPS,
    Component: HelpScene,
  },
  {
    id: "manager",
    title: "Manager AI",
    summary:
      "Un chat que revisa las conversaciones, explica qué pasa en el negocio y propone cambios. La persona decide si se aplican.",
    steps: MANAGER_STEPS,
    Component: ManagerScene,
  },
  {
    id: "empleado",
    title: "Se configura escribiendo",
    summary:
      "Las instrucciones van en lenguaje natural y ahí mismo se indica qué puede hacer. El negocio elige cuántas conversaciones le pasa.",
    steps: EMPLOYEE_STEPS,
    Component: EmployeeScene,
  },
  {
    id: "campana",
    title: "Campañas",
    summary:
      "Un mensaje llega a muchos clientes, la IA atiende a quienes responden y las ventas se reportan a los anuncios.",
    steps: CAMPAIGN_STEPS,
    Component: CampaignScene,
  },
];

export function ProductDemo() {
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
        aria-label={`Mock-up animado de 1 to 1 AI. ${current.title}: ${current.summary}`}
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
                {item.title}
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
            aria-label={paused ? "Reanudar la animación" : "Pausar la animación"}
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
        {current.summary}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Mock-up hecho para este portafolio. No es el producto real: el negocio,
        los clientes y las cifras son inventados.
      </p>
    </div>
  );
}
