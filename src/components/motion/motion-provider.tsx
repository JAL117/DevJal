"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Quien pidió menos movimiento en su equipo no ve las animaciones. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
