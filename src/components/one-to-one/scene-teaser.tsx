"use client";

import { useEffect, useRef, useState } from "react";
import { LayoutGroup, useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { SALE_STEPS, SaleScene } from "./scene-sale";

const LAST = SALE_STEPS.length - 1;

/** La escena de venta de la maqueta, en chico: se reproduce una vez al verse y se queda en su último paso. */
export function SceneTeaser() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });
  const reduced = usePrefersReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!seen || reduced || step >= LAST) return;
    const timer = setTimeout(() => setStep((at) => at + 1), SALE_STEPS[step]);
    return () => clearTimeout(timer);
  }, [seen, reduced, step]);

  return (
    // Va dentro del enlace de la tarjeta, que ya la nombra con su título y su nota.
    <div
      ref={ref}
      aria-hidden
      className="@container absolute inset-0 overflow-hidden bg-p-bg text-p-ink select-none"
    >
      {/* Su propio grupo: no comparte animaciones con la maqueta completa de la página del proyecto. */}
      <LayoutGroup id="teaser">
        <SaleScene step={reduced ? LAST : step} />
      </LayoutGroup>
    </div>
  );
}
