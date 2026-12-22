"use client";

import { useEffect, useRef, useState } from "react";
import { LayoutGroup, useInView, useReducedMotion } from "framer-motion";
import { useLocale } from "@/components/i18n/locale-provider";
import { SALE_STEPS, SaleScene } from "./scene-sale";

const TEXT = {
  es: "Mock-up animado de 1 to 1 AI: una clienta pregunta por WhatsApp y el empleado AI responde, cobra y confirma.",
  en: "Animated mock-up of 1 to 1 AI: a customer asks on WhatsApp, and the AI employee answers, takes the payment and confirms it.",
};

const LAST = SALE_STEPS.length - 1;

/** La escena de venta de la maqueta, en chico: se reproduce una vez al verse y se queda en su último paso. */
export function SceneTeaser() {
  const lang = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });
  const reduced = useReducedMotion() ?? false;
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!seen || reduced || step >= LAST) return;
    const timer = setTimeout(() => setStep((at) => at + 1), SALE_STEPS[step]);
    return () => clearTimeout(timer);
  }, [seen, reduced, step]);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={TEXT[lang]}
      className="@container absolute inset-0 overflow-hidden bg-p-bg text-p-ink select-none"
    >
      {/* Su propio grupo: no comparte animaciones con la maqueta completa de la página del proyecto. */}
      <LayoutGroup id="teaser">
        <SaleScene step={reduced ? LAST : step} />
      </LayoutGroup>
    </div>
  );
}
