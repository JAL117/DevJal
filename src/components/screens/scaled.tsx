import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Medida en pixeles del diseño original, dentro de un `Scaled`. */
export const u = (n: number) => `calc(${n} * var(--px))`;

type ScaledProps = {
  /** Tamaño original de la pantalla, en pixeles. */
  width: number;
  height: number;
  /** Lo que se ve en la pantalla, para quien no la puede ver. */
  label: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

export function Scaled({
  width,
  height,
  label,
  className,
  style,
  children,
}: ScaledProps) {
  return (
    // Los sistemas recreados están en español, también en la versión en inglés del sitio.
    <div
      lang="es"
      role="img"
      aria-label={label}
      className="pantalla-marco select-none"
    >
      <div
        className={cn("pantalla relative overflow-hidden", className)}
        style={{ "--ancho": width, height: u(height), ...style } as CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}
