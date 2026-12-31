"use client";

import type { ReactNode } from "react";
import { MotionSection } from "@/components/MotionPrimitives";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/**
 * Wrapper de compatibilidad que delega en MotionSection (Framer Motion).
 * `delay` se recibe en milisegundos para preservar la API existente.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: ScrollRevealProps) {
  return (
    <MotionSection className={className} delay={delay / 1000}>
      {children}
    </MotionSection>
  );
}
