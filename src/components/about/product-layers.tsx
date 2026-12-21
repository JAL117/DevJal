"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  Database,
  LayoutTemplate,
  Server,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useLocale } from "@/components/i18n/locale-provider";
import type { Text } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** De arriba hacia abajo, como se apilan en un producto. */
const LAYERS: readonly {
  name: Text;
  text: Text;
  tools: string;
  Icon: LucideIcon;
}[] = [
  {
    name: { es: "La interfaz", en: "The interface" },
    text: {
      es: "Lo que la persona ve y toca, en web o en el teléfono.",
      en: "What people see and touch, on the web or on their phone.",
    },
    tools: "Next.js, React, TypeScript, Tailwind CSS, Flutter",
    Icon: LayoutTemplate,
  },
  {
    name: { es: "La inteligencia artificial", en: "The artificial intelligence" },
    text: {
      es: "Los modelos que leen, deciden o redactan.",
      en: "The models that read, decide or write.",
    },
    tools: "Claude, Gemini, Vercel AI SDK, MCP, scikit-learn",
    Icon: Sparkles,
  },
  {
    name: { es: "El servidor", en: "The server" },
    text: {
      es: "Las reglas del negocio y la conexión con otros sistemas.",
      en: "The business rules and the connection to other systems.",
    },
    tools: "Node.js, Vercel, Python, WhatsApp Cloud API",
    Icon: Server,
  },
  {
    name: { es: "La base de datos", en: "The database" },
    text: {
      es: "Donde vive la información, con permisos por persona.",
      en: "Where the information lives, with permissions for each person.",
    },
    tools: "PostgreSQL, Supabase, MySQL",
    Icon: Database,
  },
];

const GAP = 84;
/** Cuánto sale de la pila la capa elegida, según su propio tamaño. */
const SLIDE = "30%";
const PASS_MS = 1700;

export function ProductLayers() {
  const lang = useLocale();
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.45 });
  const reduced = useReducedMotion() ?? false;
  const [selected, setSelected] = useState(0);
  const [touring, setTouring] = useState(true);

  // La primera vez recorre las capas de arriba a abajo; después manda la persona.
  useEffect(() => {
    if (!inView || !touring || reduced) return;
    const timer = setTimeout(() => {
      if (selected === LAYERS.length - 1) setTouring(false);
      else setSelected(selected + 1);
    }, PASS_MS);
    return () => clearTimeout(timer);
  }, [inView, touring, reduced, selected]);

  function choose(index: number) {
    setTouring(false);
    setSelected(index);
  }

  const open = inView || !touring || reduced;

  return (
    <div
      ref={rootRef}
      className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16"
    >
      <div
        aria-hidden
        className="relative mx-auto h-88 w-full max-w-md [perspective:1400px] sm:h-[27rem]"
      >
        <div
          className="absolute top-1/2 left-[39%] size-40 [transform-style:preserve-3d] sm:left-[44%] sm:size-52"
          style={{
            transform:
              "translate(-50%, -34%) rotateX(60deg) rotateZ(-45deg) translateZ(-90px)",
          }}
        >
          {LAYERS.map(({ name, Icon }, i) => {
            const active = i === selected;
            const level = LAYERS.length - 1 - i;
            return (
              <motion.span
                key={name.es}
                onPointerEnter={() => choose(i)}
                className={cn(
                  "absolute inset-0 grid place-items-center rounded-3xl border-2 transition-[background-color,color,border-color] duration-300",
                  active ? "text-electric-ink" : "text-foreground/70",
                )}
                style={{
                  borderColor: `color-mix(in oklab, var(--brand) ${100 - i * 33}%, var(--electric))`,
                  backgroundColor: active
                    ? `color-mix(in oklab, var(--brand) ${100 - i * 33}%, var(--electric))`
                    : `color-mix(in oklab, color-mix(in oklab, var(--brand) ${100 - i * 33}%, var(--electric)) 16%, var(--card))`,
                }}
                initial={false}
                animate={{
                  z: open ? level * GAP : level * 8,
                  x: open && active ? SLIDE : "0%",
                  y: open && active ? SLIDE : "0%",
                }}
                transition={{
                  type: "spring",
                  stiffness: 130,
                  damping: 17,
                  delay: touring && selected === 0 ? level * 0.06 : 0,
                }}
              >
                <Icon className="size-14 sm:size-16" strokeWidth={1.4} />
              </motion.span>
            );
          })}
        </div>
      </div>

      <ul className="space-y-2">
        {LAYERS.map((layer, i) => {
          const active = i === selected;
          return (
            <li key={layer.name.es}>
              <button
                type="button"
                aria-expanded={active}
                onClick={() => choose(i)}
                className={cn(
                  "w-full cursor-pointer rounded-2xl border px-5 py-4 text-left transition-colors",
                  active
                    ? "border-brand bg-brand-muted"
                    : "border-transparent hover:bg-accent",
                )}
              >
                <span className="flex items-center gap-3 text-lg font-semibold">
                  <layer.Icon
                    aria-hidden
                    className={cn(
                      "size-5 transition-colors",
                      active ? "text-brand" : "text-muted-foreground",
                    )}
                  />
                  {layer.name[lang]}
                </span>
                <motion.span
                  className="block overflow-hidden"
                  initial={false}
                  animate={{
                    height: active ? "auto" : 0,
                    opacity: active ? 1 : 0,
                    visibility: active ? "visible" : "hidden",
                  }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="block pt-2 pl-8 leading-relaxed">
                    {layer.text[lang]}
                  </span>
                  <span className="mt-1 block pl-8 text-[15px] leading-relaxed text-muted-foreground">
                    {layer.tools}
                  </span>
                </motion.span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
