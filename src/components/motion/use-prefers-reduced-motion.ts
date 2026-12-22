"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/**
 * Si la persona pidió menos movimiento en su equipo. En el servidor y al hidratar vale `false`, así el HTML coincide;
 * React lo corrige justo después. (`useReducedMotion` de framer-motion lo lee en el primer render del cliente y
 * provoca un error de hidratación cuando cambia lo que se pinta.)
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
