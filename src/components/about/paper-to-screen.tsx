"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
} from "framer-motion";
import localFont from "next/font/local";
import { Check, ChevronsLeftRight, Clock } from "lucide-react";
import { useLocale } from "@/components/i18n/locale-provider";
import { cn } from "@/lib/utils";

// Caveat va en el repo (licencia en `fonts/OFL.txt`): el build ya no la descarga de Google Fonts, que falló en un
// deploy a producción. Es la versión variable del subconjunto latin (cubre todo el español). Se declara del 500 al 700,
// como se cargaba antes: un texto en 400 se sigue viendo en 500.
const handwriting = localFont({
  src: "./fonts/caveat-latin.woff2",
  weight: "500 700",
  display: "swap",
});

/** Un ejemplo inventado: los pedidos de café de una semana. */
const TEXT = {
  es: {
    orders: [
      { name: "Doña Carmen", what: "2 kilos, molido", paid: true },
      { name: "Luis, del taller", what: "1 kilo, en grano", paid: false },
      { name: "Fonda El Río", what: "5 kilos, molido", paid: true },
      { name: "Maestra Rosi", what: "1 kilo, en grano", paid: false },
    ],
    title: "Pedidos de la semana",
    noteDone: "ya",
    noteOwes: "¡debe!",
    noteTotal: "van 9 kilos… creo",
    count: "4 pedidos",
    paid: "Pagado",
    pending: "Pendiente",
    total: "Total de la semana",
    totalValue: "9 kilos",
    compare: "Comparar la lista de pedidos en una libreta y en una app",
    caption:
      "Arrastra para pasar de la libreta a la app. Es un ejemplo inventado.",
  },
  en: {
    orders: [
      { name: "Doña Carmen", what: "2 kilos, ground", paid: true },
      { name: "Luis, the mechanic", what: "1 kilo, whole bean", paid: false },
      { name: "Fonda El Río", what: "5 kilos, ground", paid: true },
      { name: "Rosi, the teacher", what: "1 kilo, whole bean", paid: false },
    ],
    title: "This week's orders",
    noteDone: "done",
    noteOwes: "owes!",
    noteTotal: "9 kilos so far… I think",
    count: "4 orders",
    paid: "Paid",
    pending: "Pending",
    total: "Total this week",
    totalValue: "9 kilos",
    compare: "Compare the order list in a notebook and in an app",
    caption: "Drag to go from the notebook to the app. It's a made-up example.",
  },
};

/** Descansa donde se lee el nombre en la libreta y su estado en la app. */
const REST = 65;

function Paper() {
  const t = TEXT[useLocale()];

  return (
    <div
      className={cn(
        handwriting.className,
        "absolute inset-0 bg-[#f3eedf] text-[#26326e]",
      )}
      style={{
        backgroundImage:
          "linear-gradient(to right, transparent 2.4rem, #d98b86 2.4rem, #d98b86 calc(2.4rem + 1.5px), transparent calc(2.4rem + 1.5px)), repeating-linear-gradient(to bottom, transparent 0, transparent calc(4rem - 1.5px), #a9bcd6 calc(4rem - 1.5px), #a9bcd6 4rem)",
      }}
    >
      <p className="flex h-16 items-end pb-1.5 pl-14 text-3xl font-bold">
        {t.title}
      </p>
      {t.orders.map((order, i) => (
        <p
          key={order.name}
          className="flex h-16 items-end gap-3 pr-5 pb-1.5 pl-14 text-2xl font-medium"
          style={{ rotate: `${i % 2 ? 0.7 : -0.6}deg` }}
        >
          <span className={cn(order.paid && "line-through decoration-2")}>
            {order.name}, {order.what.split(",")[0]}
          </span>
          <span className={cn("ml-auto", !order.paid && "text-[#b3322b]")}>
            {order.paid ? t.noteDone : t.noteOwes}
          </span>
        </p>
      ))}
      <p className="flex h-16 items-end pb-1.5 pl-14 text-2xl font-bold">
        {t.noteTotal}
      </p>
    </div>
  );
}

function Screen() {
  const t = TEXT[useLocale()];

  return (
    <div className="absolute inset-0 bg-card">
      <div className="flex h-16 items-center justify-between border-b border-border px-5">
        <p className="text-lg font-semibold">{t.title}</p>
        <span className="rounded-full bg-brand-muted px-2.5 py-1 text-xs font-medium text-brand">
          {t.count}
        </span>
      </div>
      {t.orders.map((order) => (
        <div
          key={order.name}
          className="flex h-16 items-center gap-3 border-b border-border px-5"
        >
          <div className="min-w-0 leading-tight">
            <p className="truncate font-medium">{order.name}</p>
            <p className="mt-0.5 truncate text-sm text-muted-foreground">
              {order.what}
            </p>
          </div>
          <span
            className={cn(
              "ml-auto inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium",
              order.paid ? "bg-p-ok-soft text-p-ok" : "bg-p-warn-soft text-p-warn",
            )}
          >
            {order.paid ? (
              <Check className="size-3.5" />
            ) : (
              <Clock className="size-3.5" />
            )}
            {order.paid ? t.paid : t.pending}
          </span>
        </div>
      ))}
      <div className="flex h-16 items-center justify-between px-5">
        <p className="text-muted-foreground">{t.total}</p>
        <p className="text-lg font-semibold tabular-nums">{t.totalValue}</p>
      </div>
    </div>
  );
}

/** Se arrastra para comparar la libreta con la app. */
export function PaperToScreen() {
  const t = TEXT[useLocale()];
  const rootRef = useRef<HTMLDivElement>(null);
  const rangeRef = useRef<HTMLInputElement>(null);
  const sweepRef = useRef<AnimationPlaybackControls | null>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();

  const position = useMotionValue(REST);
  const left = useTransform(position, (value) => `${value}%`);
  const clipPath = useTransform(position, (value) => `inset(0 0 0 ${value}%)`);

  // Al aparecer, pasa de la libreta completa a la app y descansa a la mitad.
  useEffect(() => {
    if (!inView || reduced) return;
    sweepRef.current = animate(position, [100, 100, 6, REST], {
      duration: 4,
      times: [0, 0.18, 0.68, 1],
      ease: "easeInOut",
      onUpdate: (value) => {
        if (rangeRef.current) rangeRef.current.value = String(value);
      },
    });
    return () => sweepRef.current?.stop();
  }, [inView, reduced, position]);

  return (
    <figure>
      <div
        ref={rootRef}
        className="relative h-96 overflow-hidden rounded-2xl border border-border shadow-2xl shadow-brand/20 has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background"
      >
        <div aria-hidden>
          <Paper />
          <motion.div className="absolute inset-0" style={{ clipPath }}>
            <Screen />
          </motion.div>
          <motion.div
            className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-brand"
            style={{ left }}
          >
            <span className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand text-brand-foreground shadow-lg">
              <ChevronsLeftRight className="size-5" />
            </span>
          </motion.div>
        </div>
        <input
          ref={rangeRef}
          type="range"
          min={0}
          max={100}
          step={1}
          defaultValue={REST}
          aria-label={t.compare}
          onChange={(event) => {
            sweepRef.current?.stop();
            position.set(Number(event.target.value));
          }}
          className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>
      <figcaption className="mt-3.5 text-sm text-muted-foreground">
        {t.caption}
      </figcaption>
    </figure>
  );
}
