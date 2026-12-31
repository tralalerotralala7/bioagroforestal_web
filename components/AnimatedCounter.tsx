"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

type AnimatedCounterProps = {
  target: number;
  suffix?: string;
  duration?: number;
  className?: string;
};

const numberFormatter = new Intl.NumberFormat("es-AR");

/**
 * Contador numérico de precisión impulsado por Framer Motion (useInView + animate)
 * con formato numérico argentino exacto (punto de miles).
 */
export function AnimatedCounter({
  target,
  suffix = "",
  duration = 1.15,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const shouldReduceMotion = useReducedMotion();
  const hasAnimatedRef = useRef(false);

  const formattedFinal = `${numberFormatter.format(target)}${suffix}`;

  useEffect(() => {
    const node = ref.current;
    if (!node || !isInView || hasAnimatedRef.current) return;

    hasAnimatedRef.current = true;

    if (shouldReduceMotion) {
      node.textContent = formattedFinal;
      return;
    }

    const controls = animate(0, target, {
      duration,
      ease: EDITORIAL_EASE,
      onUpdate(latest) {
        if (ref.current) {
          ref.current.textContent = `${numberFormatter.format(
            Math.round(latest)
          )}${suffix}`;
        }
      },
      onComplete() {
        if (ref.current) {
          ref.current.textContent = formattedFinal;
        }
      },
    });

    return () => controls.stop();
  }, [duration, formattedFinal, isInView, shouldReduceMotion, suffix, target]);

  return (
    <span
      aria-label={formattedFinal}
      className={className}
      ref={ref}
    >
      {formattedFinal}
    </span>
  );
}
