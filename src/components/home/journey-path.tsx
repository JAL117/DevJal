"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  ChartColumn,
  Coffee,
  GraduationCap,
  Laptop,
  Pill,
  ShieldCheck,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { useLocale } from "@/components/i18n/locale-provider";
import { journey, type Stop, type StopIcon } from "@/data/journey";
import { localeHref, localize } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const HEIGHT = 260;
const TOP_LANE = 92;
const BOTTOM_LANE = 168;

/** Dónde va cada parada no depende del idioma. */
type Place = Pick<Stop, "kind">;

const isProject = (stop: Place) => stop.kind === "proyecto";
const laneY = (stop: Place) => (isProject(stop) ? BOTTOM_LANE : TOP_LANE);
const stopX = (index: number) => ((index + 0.5) / journey.length) * 100;

const PATH = journey
  .map((stop, i) => {
    if (i === 0) return `M ${stopX(0)} ${laneY(stop)}`;
    const middle = (stopX(i - 1) + stopX(i)) / 2;
    const from = laneY(journey[i - 1]);
    const to = laneY(stop);
    return `C ${middle} ${from} ${middle} ${to} ${stopX(i)} ${to}`;
  })
  .join(" ");

/** Punto de la línea en `t`: 0 es la primera parada, 1 la segunda, 1.5 a medio camino… */
function pointAt(t: number) {
  const from = Math.min(Math.max(Math.floor(t), 0), journey.length - 2);
  const s = Math.min(Math.max(t - from, 0), 1);
  const [x0, x1] = [stopX(from), stopX(from + 1)];
  const [y0, y1] = [laneY(journey[from]), laneY(journey[from + 1])];
  const middle = (x0 + x1) / 2;
  const a = (1 - s) ** 3;
  const b = 3 * (1 - s) ** 2 * s;
  const c = 3 * (1 - s) * s ** 2;
  const d = s ** 3;
  return {
    x: a * x0 + (b + c) * middle + d * x1,
    y: (a + b) * y0 + (c + d) * y1,
  };
}

const LAST = journey.length - 1;

const TEXT = {
  es: {
    title: "Mi camino no fue en línea recta",
    kinds: { estudio: "Estudios", trabajo: "Trabajo", proyecto: "Proyecto" },
    work: "Trabajo y estudios",
    projects: "Proyectos",
    previous: "Parada anterior",
    next: "Parada siguiente",
  },
  en: {
    title: "My path wasn't a straight line",
    kinds: { estudio: "Studies", trabajo: "Work", proyecto: "Project" },
    work: "Work and studies",
    projects: "Projects",
    previous: "Previous stop",
    next: "Next stop",
  },
};

const ICONS: Record<StopIcon, LucideIcon> = {
  graduation: GraduationCap,
  laptop: Laptop,
  pill: Pill,
  coffee: Coffee,
  shield: ShieldCheck,
  chart: ChartColumn,
  wallet: Wallet,
  bot: Bot,
};

/** El ícono de la parada, del mismo color que su punto en la línea. */
function StopBadge({ stop, size }: { stop: Stop; size: "md" | "lg" }) {
  const Icon = ICONS[stop.icon];
  return (
    <span
      aria-hidden
      className={cn(
        "grid shrink-0 place-items-center",
        size === "lg" ? "size-10 rounded-xl" : "size-8 rounded-lg",
        isProject(stop)
          ? "bg-brand-muted text-brand"
          : "bg-electric/15 text-electric",
      )}
    >
      <Icon className={size === "lg" ? "size-5" : "size-4"} />
    </span>
  );
}

function useStops() {
  return localize<readonly Stop[]>(journey, useLocale());
}

function StopLink({ stop }: { stop: Stop }) {
  const lang = useLocale();
  if (!stop.link) return null;
  return (
    <Link
      href={localeHref(stop.link.href, lang)}
      className="mt-3 inline-block font-medium text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
    >
      {stop.link.label}
      <span className="sr-only">: {stop.name}</span>
    </Link>
  );
}

/** Recorrido horizontal: arriba el trabajo y los estudios, abajo los proyectos. */
function WidePath() {
  const t = TEXT[useLocale()];
  const stops = useStops();
  const [selected, setSelected] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const travelRef = useRef<AnimationPlaybackControls | null>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.6 });
  const reducedMotion = useReducedMotion();

  const position = useMotionValue(0);
  const left = useTransform(position, (t) => `${pointAt(t).x}%`);
  const top = useTransform(position, (t) => pointAt(t).y);
  const clipPath = useTransform(
    position,
    (t) => `inset(0 ${100 - pointAt(t).x}% 0 0)`,
  );

  // La primera vez que se ve, el punto recorre todo el camino hasta hoy.
  useEffect(() => {
    if (!inView || reducedMotion) return;
    travelRef.current = animate(position, LAST, {
      duration: LAST * 0.85,
      ease: "easeInOut",
      delay: 0.4,
      onUpdate: (t) => setSelected(Math.round(t)),
    });
    return () => travelRef.current?.stop();
  }, [inView, reducedMotion, position]);

  function goTo(index: number) {
    travelRef.current?.stop();
    setSelected(index);
    const distance = Math.abs(index - position.get());
    travelRef.current = animate(position, index, {
      duration: reducedMotion ? 0 : 0.35 + distance * 0.18,
      ease: "easeInOut",
    });
  }

  return (
    <div ref={rootRef} className="hidden lg:block">
      <div className="relative" style={{ height: HEIGHT }}>
        <svg
          aria-hidden
          viewBox={`0 0 100 ${HEIGHT}`}
          preserveAspectRatio="none"
          className="absolute inset-0 size-full"
        >
          <path
            d={PATH}
            fill="none"
            stroke="var(--border)"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <motion.svg
          aria-hidden
          viewBox={`0 0 100 ${HEIGHT}`}
          preserveAspectRatio="none"
          className="absolute inset-0 size-full"
          style={{ clipPath }}
        >
          <defs>
            <linearGradient
              id="recorrido"
              gradientUnits="userSpaceOnUse"
              x1="0"
              x2="0"
              y1={TOP_LANE}
              y2={BOTTOM_LANE}
            >
              <stop offset="0" stopColor="var(--electric)" />
              <stop offset="1" stopColor="var(--brand)" />
            </linearGradient>
          </defs>
          <path
            d={PATH}
            fill="none"
            stroke="url(#recorrido)"
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </motion.svg>
        {stops.map((stop, i) => {
          const active = i === selected;
          const below = isProject(stop);
          return (
            <button
              key={stop.id}
              type="button"
              aria-pressed={active}
              onClick={() => goTo(i)}
              style={{ left: `${stopX(i)}%`, top: laneY(stop) }}
              className="group absolute grid size-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full"
            >
              <span
                aria-hidden
                className={cn(
                  "rounded-full border-[3px] transition-all duration-200",
                  below ? "border-brand" : "border-electric",
                  active
                    ? cn("size-6", below ? "bg-brand" : "bg-electric")
                    : "size-4 bg-card group-hover:size-5",
                )}
              />
              <span
                className={cn(
                  "absolute left-1/2 w-32 -translate-x-1/2 text-center leading-tight",
                  below ? "top-full" : "bottom-full",
                )}
              >
                <span
                  className={cn(
                    "block text-[15px] font-semibold transition-colors",
                    active
                      ? "text-foreground"
                      : "text-muted-foreground group-hover:text-foreground",
                  )}
                >
                  {stop.name}
                </span>
                <span className="mt-0.5 block text-sm text-muted-foreground tabular-nums">
                  {stop.year}
                </span>
              </span>
            </button>
          );
        })}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground shadow-[0_0_22px_7px_var(--brand)]"
          style={{ left, top }}
        />
      </div>

      <div className="mt-6 flex items-start justify-between gap-10 border-t border-border pt-8">
        {/* Todas las paradas comparten celda: la página no brinca al cambiar. */}
        <div className="grid flex-1">
          {stops.map((stop, i) => (
            <div
              key={stop.id}
              className={cn(
                "grid grid-cols-[17rem_1fr] gap-10 transition-[opacity,transform] duration-300 [grid-area:1/1]",
                i !== selected && "invisible translate-y-2 opacity-0 duration-0",
              )}
            >
              <div>
                <p className="font-semibold">{t.kinds[stop.kind]}</p>
                <p className="mt-1 text-muted-foreground">{stop.period}</p>
              </div>
              <div>
                <h3 className="flex items-center gap-3 text-2xl font-semibold">
                  <StopBadge stop={stop} size="lg" />
                  {stop.name}
                </h3>
                <p className="mt-2 max-w-[58ch] text-lg leading-relaxed text-pretty text-muted-foreground">
                  {stop.detail}
                </p>
                <StopLink stop={stop} />
              </div>
            </div>
          ))}
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            aria-label={t.previous}
            disabled={selected === 0}
            onClick={() => goTo(selected - 1)}
            className="group grid size-11 cursor-pointer place-items-center rounded-xl border border-border transition-colors hover:bg-accent disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent"
          >
            <ArrowLeft
              className="size-5 transition-transform duration-200 group-enabled:group-hover:-translate-x-0.5"
              aria-hidden
            />
          </button>
          <button
            type="button"
            aria-label={t.next}
            disabled={selected === journey.length - 1}
            onClick={() => goTo(selected + 1)}
            className="group grid size-11 cursor-pointer place-items-center rounded-xl border border-border transition-colors hover:bg-accent disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent"
          >
            <ArrowRight
              className="size-5 transition-transform duration-200 group-enabled:group-hover:translate-x-0.5"
              aria-hidden
            />
          </button>
        </div>
      </div>
    </div>
  );
}

/** Recorrido vertical para pantallas chicas: la línea va y viene entre dos carriles. */
function TallPath() {
  const lang = useLocale();
  const t = TEXT[lang];
  const stops = useStops();
  const laneX = (stop: Stop) => (isProject(stop) ? 38 : 10);

  return (
    <ol className="lg:hidden">
      {stops.map((stop, i) => {
        const next = stops[i + 1];
        const x = laneX(stop);
        return (
          <FadeIn
            as="li"
            y={20}
            key={stop.id}
            className="relative pb-9 pl-16 last:pb-0"
          >
            {next ? (
              <svg
                aria-hidden
                viewBox="0 0 48 100"
                preserveAspectRatio="none"
                className="absolute top-3.5 left-0 h-full w-12"
              >
                <path
                  d={`M ${x} 0 C ${x} 50 ${laneX(next)} 50 ${laneX(next)} 100`}
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="3"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            ) : null}
            <span
              aria-hidden
              style={{ left: x }}
              className={cn(
                "absolute top-1.5 size-4 -translate-x-1/2 rounded-full border-[3px] bg-card",
                isProject(stop) ? "border-brand" : "border-electric",
              )}
            />
            <p className="text-[15px] text-muted-foreground">
              {t.kinds[stop.kind]},{" "}
              {/* En inglés los meses van con mayúscula. */}
              {lang === "es" ? stop.period.toLowerCase() : stop.period}
            </p>
            <h3 className="mt-1 flex items-center gap-2.5 text-xl font-semibold">
              <StopBadge stop={stop} size="md" />
              {stop.name}
            </h3>
            <p className="mt-1.5 leading-relaxed text-pretty text-muted-foreground">
              {stop.detail}
            </p>
            <StopLink stop={stop} />
          </FadeIn>
        );
      })}
    </ol>
  );
}

export function JourneyPath() {
  const t = TEXT[useLocale()];

  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto max-w-site px-5 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] leading-[1.1] font-semibold text-balance">
            {t.title}
          </h2>
          <ul className="flex gap-6 text-[15px] text-muted-foreground">
            <li className="flex items-center gap-2">
              <span
                aria-hidden
                className="size-3 rounded-full border-[3px] border-electric"
              />
              {t.work}
            </li>
            <li className="flex items-center gap-2">
              <span
                aria-hidden
                className="size-3 rounded-full border-[3px] border-brand"
              />
              {t.projects}
            </li>
          </ul>
        </div>
        <div className="mt-10">
          <WidePath />
          <TallPath />
        </div>
      </div>
    </section>
  );
}
