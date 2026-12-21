"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

function Word({
  progress,
  range,
  children,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  children: string;
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** Las palabras se iluminan una por una al ritmo en que se baja la página. */
export function ScrollText({ children }: { children: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.5"],
  });
  const words = children.split(" ");

  return (
    <p
      ref={ref}
      className="max-w-[24ch] text-[clamp(1.9rem,4.6vw,3.5rem)] leading-[1.16] font-semibold [font-stretch:110%] tracking-[-0.02em] sm:max-w-[28ch]"
    >
      {reduced
        ? children
        : words.map((word, i) => (
            <Word
              key={i}
              progress={scrollYProgress}
              range={[i / words.length, (i + 1) / words.length]}
            >
              {word}
            </Word>
          ))}
    </p>
  );
}
