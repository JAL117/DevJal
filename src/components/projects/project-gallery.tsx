"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLocale } from "@/components/i18n/locale-provider";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";
import { actionClass } from "@/components/ui/action";
import { isTall, useProjectViewer, type GalleryItem } from "./project-viewer";

const TEXT = {
  es: {
    enlarge: "Ampliar",
    more: (n: number) =>
      n === 1 ? "Ver la otra pantalla" : `Ver las otras ${n} pantallas`,
  },
  en: {
    enlarge: "Enlarge",
    more: (n: number) =>
      n === 1 ? "See the other screen" : `See the other ${n} screens`,
  },
};

/** Lo que se ve antes de abrir: una fila de cada tipo. */
const FIRST_TALL = 4;
const FIRST_WIDE = 2;

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectGallery({ items }: { items: readonly GalleryItem[] }) {
  const t = TEXT[useLocale()];
  const viewer = useProjectViewer();
  const reduced = usePrefersReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const firstNew = useRef<HTMLButtonElement>(null);

  const tall = items.filter(isTall);
  const wide = items.filter((item) => !isTall(item));
  const hidden =
    Math.max(0, tall.length - FIRST_TALL) + Math.max(0, wide.length - FIRST_WIDE);
  const firstNewId =
    tall.length > FIRST_TALL ? tall[FIRST_TALL].id : wide[FIRST_WIDE]?.id;

  // Quien abrió con teclado sigue desde la primera pantalla nueva.
  useEffect(() => {
    if (expanded) firstNew.current?.focus();
  }, [expanded]);

  const figure = (item: GalleryItem, i: number, columns: number) => (
    <motion.li
      key={item.id}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={
        reduced
          ? { duration: 0 }
          : { duration: 0.55, delay: (i % columns) * 0.08, ease: EASE }
      }
    >
      <button
        ref={item.id === firstNewId ? firstNew : undefined}
        type="button"
        onClick={() => viewer?.open(item.id)}
        aria-label={`${t.enlarge}: ${item.title}`}
        className={cn(
          "group block w-full cursor-zoom-in text-left transition-transform duration-300 ease-out hover:-translate-y-1.5",
          isTall(item) ? "rounded-[1.4rem]" : "rounded-xl",
        )}
      >
        <span
          className={cn(
            "block overflow-hidden shadow-lg shadow-black/25 ring-1 ring-border transition-shadow duration-300 group-hover:shadow-xl group-hover:shadow-brand/25 group-hover:ring-brand",
            isTall(item) ? "rounded-[1.4rem]" : "rounded-xl",
          )}
        >
          {item.preview}
        </span>
      </button>
      <p className="mt-3.5 font-semibold">{item.title}</p>
      <p className="mt-1 text-[15px] leading-relaxed text-pretty text-muted-foreground">
        {item.caption}
      </p>
    </motion.li>
  );

  /** Una fila a la vista y el resto en un bloque que crece al abrir. */
  const group = (
    list: readonly GalleryItem[],
    first: number,
    columns: number,
    grid: string,
  ) => {
    const rest = list.slice(first);
    return (
      <div>
        <ul className={grid}>
          {list.slice(0, first).map((item, i) => figure(item, i, columns))}
        </ul>
        <AnimatePresence initial={false}>
          {expanded && rest.length > 0 ? (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              transition={{ duration: reduced ? 0 : 0.5, ease: EASE }}
              className="overflow-hidden"
            >
              <ul className={cn(grid, "pt-8")}>
                {rest.map((item, i) => figure(item, i, columns))}
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="space-y-12">
      {tall.length > 0
        ? group(
            tall,
            FIRST_TALL,
            4,
            "grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-4",
          )
        : null}
      {wide.length > 0
        ? group(
            wide,
            FIRST_WIDE,
            2,
            "grid items-start gap-x-6 gap-y-10 md:grid-cols-2",
          )
        : null}
      {hidden > 0 && !expanded ? (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className={cn(
            "group cursor-pointer",
            actionClass({ variant: "secondary", size: "sm" }),
          )}
        >
          {t.more(hidden)}
          <ChevronDown
            className="size-4 transition-transform duration-200 group-hover:translate-y-0.5"
            aria-hidden
          />
        </button>
      ) : null}
    </div>
  );
}
