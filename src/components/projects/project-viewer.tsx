"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLocale } from "@/components/i18n/locale-provider";
import { cn } from "@/lib/utils";

export type GalleryItem = {
  id: string;
  title: string;
  caption: string;
  note: string;
  /** Ancho entre alto. */
  ratio: number;
  preview: ReactNode;
  full: ReactNode;
};

export const isTall = (item: { ratio: number }) => item.ratio < 1;

const TEXT = {
  es: {
    screensOf: "Pantallas de",
    position: (at: number, total: number) => `Pantalla ${at} de ${total}.`,
    close: "Cerrar",
    previous: "Pantalla anterior",
    next: "Pantalla siguiente",
  },
  en: {
    screensOf: "Screens from",
    position: (at: number, total: number) => `Screen ${at} of ${total}.`,
    close: "Close",
    previous: "Previous screen",
    next: "Next screen",
  },
};

type Viewer = { open: (id: string) => void };

const ViewerContext = createContext<Viewer | null>(null);

/** Abre el visor desde cualquier parte de la página del proyecto; `null` fuera de un `ProjectViewer`. */
export function useProjectViewer() {
  return useContext(ViewerContext);
}

/** Un solo visor para la portada y la galería: las dos abren la misma lista de pantallas. */
export function ProjectViewer({
  items,
  project,
  children,
}: {
  items: readonly GalleryItem[];
  /** Nombre del proyecto, para quien usa lector de pantalla. */
  project: string;
  children: ReactNode;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const viewer = useMemo<Viewer>(
    () => ({
      open: (id) => {
        const at = items.findIndex((item) => item.id === id);
        if (at >= 0) setIndex(at);
      },
    }),
    [items],
  );

  return (
    <ViewerContext.Provider value={viewer}>
      {children}
      <Lightbox
        items={items}
        project={project}
        index={index}
        onChange={setIndex}
      />
    </ViewerContext.Provider>
  );
}

function Lightbox({
  items,
  project,
  index,
  onChange,
}: {
  items: readonly GalleryItem[];
  project: string;
  index: number | null;
  onChange: (index: number | null) => void;
}) {
  const t = TEXT[useLocale()];
  const ref = useRef<HTMLDialogElement>(null);
  const [direction, setDirection] = useState(0);
  const isOpen = index !== null;
  const item = isOpen ? items[index] : null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
    document.documentElement.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  function move(step: number) {
    if (index === null) return;
    setDirection(step);
    onChange((index + step + items.length) % items.length);
  }

  return (
    <dialog
      ref={ref}
      aria-label={`${t.screensOf} ${project}`}
      onClose={() => onChange(null)}
      onClick={(event) => {
        if (event.target === event.currentTarget) onChange(null);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") move(1);
        if (event.key === "ArrowLeft") move(-1);
      }}
      className="visor m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-transparent p-0 text-foreground"
    >
      {item ? (
        <div className="pointer-events-none flex min-h-full flex-col items-center justify-center gap-5 px-4 py-16 sm:px-20">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="pointer-events-auto"
              style={
                {
                  width: `min(92vw, 72rem, calc(70dvh * ${item.ratio}))`,
                } as CSSProperties
              }
            >
              <div
                className={cn(
                  "overflow-hidden shadow-2xl shadow-black/50",
                  isTall(item) ? "rounded-[2rem]" : "rounded-xl",
                )}
              >
                {item.full}
              </div>
            </motion.div>
          </AnimatePresence>
          <div
            aria-live="polite"
            className="pointer-events-auto max-w-[60ch] text-center"
          >
            <p className="text-lg font-semibold">{item.title}</p>
            <p className="mt-1 leading-relaxed text-pretty text-muted-foreground">
              {item.caption}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {item.note} {t.position((index ?? 0) + 1, items.length)}
            </p>
          </div>
        </div>
      ) : null}
      <button
        type="button"
        aria-label={t.close}
        onClick={() => onChange(null)}
        className="group fixed top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full border border-border bg-card transition-colors hover:bg-accent sm:top-5 sm:right-5"
      >
        <X
          className="size-5 transition-transform duration-300 group-hover:rotate-90"
          aria-hidden
        />
      </button>
      <button
        type="button"
        aria-label={t.previous}
        onClick={() => move(-1)}
        className="fixed bottom-3 left-3 grid size-11 cursor-pointer place-items-center rounded-full border border-border bg-card transition-colors hover:bg-accent sm:top-1/2 sm:bottom-auto sm:left-5 sm:-translate-y-1/2"
      >
        <ChevronLeft className="size-5" aria-hidden />
      </button>
      <button
        type="button"
        aria-label={t.next}
        onClick={() => move(1)}
        className="fixed right-3 bottom-3 grid size-11 cursor-pointer place-items-center rounded-full border border-border bg-card transition-colors hover:bg-accent sm:top-1/2 sm:right-5 sm:bottom-auto sm:-translate-y-1/2"
      >
        <ChevronRight className="size-5" aria-hidden />
      </button>
    </dialog>
  );
}
