"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";

/**
 * El fondo del hero en capas que se desplazan a distinta velocidad mientras el hero sale de pantalla: la retícula,
 * la más lejana, casi no se mueve; las luces, las más cercanas, se mueven más. El texto no se mueve nunca.
 */
export function HeroBackdrop({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const grid = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const lines = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const blue = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const purple = useTransform(scrollYProgress, [0, 1], [0, 120]);
  // Con movimiento reducido, las capas se quedan quietas.
  const at = (y: typeof grid) => (reduced ? undefined : { y });

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <motion.div style={at(grid)} className="reticula absolute inset-x-0 -top-10 -bottom-10" />
      <motion.div
        style={at(blue)}
        className="luz luz-azul absolute -bottom-[33%] -left-[20%] size-[min(36rem,90vw)]"
      />
      <motion.div
        style={at(purple)}
        className="luz luz-morada absolute -top-[25%] -right-[15%] size-[min(40rem,95vw)]"
      />
      <motion.div style={at(lines)} className="absolute inset-0">
        {children}
      </motion.div>
    </div>
  );
}
