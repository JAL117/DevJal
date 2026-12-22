import { cva } from "class-variance-authority";

/**
 * Botones-enlace del sitio. La profundidad sale de un brillo interior, una sombra de color al pasar el cursor y un
 * leve hundimiento al presionar, sin bajar el contraste (el neumorfismo se descartó por eso).
 */
export const actionClass = cva(
  "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-[translate,box-shadow,background-color,border-color] duration-200 ease-out hover:-translate-y-0.5 focus-visible:-translate-y-0.5 active:translate-y-px",
  {
    variants: {
      variant: {
        // De morado a azul; el texto cumple 4.5:1 en todo el degradado, en claro y en oscuro.
        primary:
          "bg-linear-to-br from-brand to-brand-2 text-brand-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_1px_2px_rgb(0_0_0/0.25)] hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_12px_28px_-10px_var(--brand)] active:shadow-[inset_0_2px_5px_rgb(0_0_0/0.25)]",
        secondary:
          "border border-border bg-card shadow-[inset_0_1px_0_rgb(255_255_255/0.06)] hover:border-brand/60 hover:bg-accent hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_12px_26px_-14px_var(--brand)] active:shadow-[inset_0_2px_5px_rgb(0_0_0/0.2)]",
        // Sobre la franja de contacto.
        band: "border border-band-line text-band-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] hover:bg-band-raised active:shadow-[inset_0_2px_5px_rgb(0_0_0/0.3)]",
      },
      size: {
        md: "h-12 px-5",
        sm: "h-11 px-4",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);
