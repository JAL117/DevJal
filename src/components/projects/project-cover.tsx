"use client";

import { useRef, ViewTransition, type CSSProperties } from "react";
import { useInView } from "framer-motion";
import { useLocale } from "@/components/i18n/locale-provider";
import { cn } from "@/lib/utils";
import { useProjectViewer } from "./project-viewer";
import type { CoverLayer } from "./view-content";

const TEXT = {
  es: { enlarge: "Ampliar" },
  en: { enlarge: "Enlarge" },
};

type ProjectCoverProps = {
  slug: string;
  layers: readonly CoverLayer[];
  /** `stack`: la del frente con las demás detrás. `swap`: una sola que cambia a la segunda con el cursor. */
  variant: "stack" | "swap";
  /** Cada vista abre el visor del proyecto (solo dentro de un `ProjectViewer`). */
  zoomable?: boolean;
  /** Tarjeta principal: la pantalla de teléfono, más grande, cuelga debajo de la web. */
  emphasis?: boolean;
  className?: string;
};

/** Medidas de la pila, en fracción de su ancho. */
const SHIFT = 0.08;
const PHONE = { regular: 0.24, emphasis: 0.38 };
/** Con énfasis, el teléfono empieza a esta altura de la vista web. */
const PHONE_TOP = 0.45;

/**
 * La portada de un proyecto. La vista del frente lleva el mismo nombre de transición en las tarjetas y en la página
 * del proyecto: al navegar, el navegador la transforma de un lugar al otro.
 */
export function ProjectCover({
  slug,
  layers,
  variant,
  zoomable = false,
  emphasis = false,
  className,
}: ProjectCoverProps) {
  if (layers.length === 0) return null;
  return variant === "stack" ? (
    <Stack
      slug={slug}
      layers={layers}
      zoomable={zoomable}
      emphasis={emphasis}
      className={className}
    />
  ) : (
    <Swap slug={slug} layers={layers} className={className} />
  );
}

function Front({ slug, children }: { slug: string; children: React.ReactNode }) {
  return (
    <ViewTransition name={`portada-${slug}`} share="morph">
      {children}
    </ViewTransition>
  );
}

function Stack({
  slug,
  layers,
  zoomable,
  emphasis,
  className,
}: {
  slug: string;
  layers: readonly CoverLayer[];
  zoomable: boolean;
  emphasis: boolean;
  className?: string;
}) {
  const t = TEXT[useLocale()];
  const viewer = useProjectViewer();
  const ref = useRef<HTMLDivElement>(null);
  // Las vistas de atrás salen de detrás de la del frente la primera vez que la pila se ve.
  const dealt = useInView(ref, { once: true, amount: 0.35 });

  const [front, ...rest] = layers;
  const behind = rest.filter((layer) => !layer.tall);
  const phone = rest.find((layer) => layer.tall);

  // El espacio de abajo que necesita el teléfono cuando cuelga debajo de la vista web (en % del ancho).
  const phoneWidth = emphasis ? PHONE.emphasis : PHONE.regular;
  let hang = 0;
  if (phone && emphasis) {
    const frontHeight = (1 - SHIFT) / front.ratio;
    hang = Math.max(0, PHONE_TOP * frontHeight + phoneWidth / phone.ratio - frontHeight);
  }

  const surface = (layer: CoverLayer, shape: string, behind = false) =>
    zoomable && viewer ? (
      <button
        type="button"
        onClick={() => viewer.open(layer.id)}
        aria-label={`${t.enlarge}: ${layer.title}`}
        // Las de atrás casi no se ven y la galería ya las ofrece: el teclado pasa directo a la del frente.
        tabIndex={behind ? -1 : undefined}
        // El contenedor recorta lo de afuera: el anillo de foco va por dentro.
        className={cn(
          "block h-full w-full cursor-zoom-in focus-visible:ring-inset focus-visible:ring-offset-0",
          shape,
        )}
      >
        {layer.node}
      </button>
    ) : (
      layer.node
    );

  return (
    <div
      ref={ref}
      data-dealt={dealt ? "" : undefined}
      className={cn(
        "pila @container relative",
        zoomable && "group",
        behind.length > 0 && "pt-[8%]",
        rest.length > 0 && "pr-[8%]",
        className,
      )}
      style={hang > 0 ? { paddingBottom: `${(hang * 100).toFixed(2)}%` } : undefined}
    >
      {behind
        .map((layer, i) => (
          <div
            key={layer.id}
            className="pila-atras absolute bottom-0 left-0 w-[92%] overflow-hidden rounded-xl shadow-lg ring-1 shadow-black/25 ring-border after:pointer-events-none after:absolute after:inset-0 after:bg-background/30 [&_img]:h-full [&_img]:object-cover [&_img]:object-left-top"
            // Con la proporción del frente: una vista más alta no se asoma por arriba de la pila.
            style={{ "--paso": i + 1, aspectRatio: front.ratio } as CSSProperties}
          >
            {surface(layer, "rounded-xl", true)}
          </div>
        ))
        .reverse()}
      <Front slug={slug}>
        <div className="pila-frente relative overflow-hidden rounded-xl shadow-2xl ring-1 shadow-black/30 ring-border">
          {surface(front, "rounded-xl")}
        </div>
      </Front>
      {phone ? (
        <div
          className="pila-telefono absolute right-0 bottom-0 overflow-hidden rounded-[1.4rem] shadow-2xl ring-1 shadow-black/40 ring-border"
          style={{ width: `${phoneWidth * 100}%` }}
        >
          {surface(phone, "rounded-[1.4rem]")}
        </div>
      ) : null}
    </div>
  );
}

function Swap({
  slug,
  layers,
  className,
}: {
  slug: string;
  layers: readonly CoverLayer[];
  className?: string;
}) {
  const [front, second] = layers;
  // La imagen llena su marco desde la esquina de arriba a la izquierda, donde suele estar lo importante de una pantalla.
  const fill =
    "absolute inset-0 [&>img]:h-full [&>img]:object-cover [&>img]:object-left-top";
  return (
    <div
      className={cn(
        "relative aspect-[16/10] overflow-hidden rounded-xl bg-muted ring-1 ring-border",
        className,
      )}
    >
      <Front slug={slug}>
        <div className={fill}>{front.node}</div>
      </Front>
      {second && !second.tall ? (
        <div className={cn(fill, "cambio opacity-0")}>
          {second.node}
        </div>
      ) : null}
    </div>
  );
}
