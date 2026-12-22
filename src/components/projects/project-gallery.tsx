"use client";

import {
  useEffect,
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

type ProjectGalleryProps = {
  items: readonly GalleryItem[];
  /** Nombre del proyecto, para quien usa lector de pantalla. */
  project: string;
  /** `strip`: una fila que se desliza con la página. `grid`: todas a la vista. */
  layout: "strip" | "grid";
};

const TEXT = {
  es: {
    screensOf: "Pantallas de",
    enlarge: "Ampliar",
    position: (at: number, total: number) => `Pantalla ${at} de ${total}.`,
    close: "Cerrar",
    previous: "Pantalla anterior",
    next: "Pantalla siguiente",
  },
  en: {
    screensOf: "Screens from",
    enlarge: "Enlarge",
    position: (at: number, total: number) => `Screen ${at} of ${total}.`,
    close: "Close",
    previous: "Previous screen",
    next: "Next screen",
  },
};

const isTall = (item: GalleryItem) => item.ratio < 1;

export function ProjectGallery({ items, project, layout }: ProjectGalleryProps) {
  const t = TEXT[useLocale()];
  const [open, setOpen] = useState<number | null>(null);

  const thumbnail = (item: GalleryItem, className?: string) => (
    <button
      type="button"
      onClick={() => setOpen(items.indexOf(item))}
      aria-label={`${t.enlarge}: ${item.title}`}
      className={cn(
        "group block w-full cursor-zoom-in text-left transition-transform duration-300 ease-out hover:-translate-y-1.5",
        isTall(item) ? "rounded-[1.4rem]" : "rounded-xl",
        className,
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
  );

  return (
    <>
      {layout === "strip" ? (
        <Strip label={`${t.screensOf} ${project}`}>
          {items.map((item) => (
            <li
              key={item.id}
              className="captura shrink-0"
              style={{
                width: `calc(var(--alto) * ${item.ratio})`,
                height: "var(--alto)",
              }}
            >
              {thumbnail(item)}
            </li>
          ))}
        </Strip>
      ) : (
        <Grid items={items} thumbnail={thumbnail} />
      )}
      <Lightbox
        items={items}
        project={project}
        index={open}
        onChange={setOpen}
      />
    </>
  );
}

/** Mientras nadie la toque, la fila avanza con el desplazamiento de la página. */
function Strip({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const strip = ref.current;
    if (!strip) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let visible = false;
    // Medidas guardadas: leerlas en cada cuadro obliga al navegador a recalcular la página.
    let pageTop = 0;
    let height = 0;
    let travel = 0;
    const measure = () => {
      const box = strip.getBoundingClientRect();
      pageTop = box.top + window.scrollY;
      height = box.height;
      travel = strip.scrollWidth - strip.clientWidth;
    };

    const follow = () => {
      if (!visible || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const top = pageTop - window.scrollY;
        const progress =
          (window.innerHeight - top) / (window.innerHeight + height);
        const eased = Math.min(1, Math.max(0, (progress - 0.2) / 0.6));
        strip.scrollLeft = eased * travel;
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) return;
      measure();
      follow();
    });

    const release = () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", follow);
      window.removeEventListener("resize", measure);
    };
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) release();
    };

    observer.observe(strip);
    window.addEventListener("scroll", follow, { passive: true });
    window.addEventListener("resize", measure);
    strip.addEventListener("wheel", onWheel, { passive: true });
    strip.addEventListener("pointerdown", release);
    strip.addEventListener("focusin", release);
    return () => {
      release();
      strip.removeEventListener("wheel", onWheel);
      strip.removeEventListener("pointerdown", release);
      strip.removeEventListener("focusin", release);
    };
  }, []);

  return (
    <ul
      ref={ref}
      aria-label={label}
      className="tira -mx-5 flex items-center gap-4 overflow-x-auto px-5 py-6 [--alto:15rem] sm:-mx-6 sm:gap-5 sm:px-6 sm:[--alto:21rem]"
    >
      {children}
    </ul>
  );
}

function Grid({
  items,
  thumbnail,
}: {
  items: readonly GalleryItem[];
  thumbnail: (item: GalleryItem, className?: string) => ReactNode;
}) {
  const tall = items.filter(isTall);
  const wide = items.filter((item) => !isTall(item));

  const figure = (item: GalleryItem, i: number, columns: number) => (
    <motion.li
      key={item.id}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.55,
        delay: (i % columns) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {thumbnail(item)}
      <p className="mt-3.5 font-semibold">{item.title}</p>
      <p className="mt-1 text-[15px] leading-relaxed text-pretty text-muted-foreground">
        {item.caption}
      </p>
    </motion.li>
  );

  return (
    <div className="space-y-12">
      {tall.length > 0 ? (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-4">
          {tall.map((item, i) => figure(item, i, 4))}
        </ul>
      ) : null}
      {wide.length > 0 ? (
        <ul className="grid items-start gap-x-6 gap-y-10 md:grid-cols-2">
          {wide.map((item, i) => figure(item, i, 2))}
        </ul>
      ) : null}
    </div>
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
