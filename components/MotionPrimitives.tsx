"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Curva editorial sobria (sin rebotes) — cubic-bezier(0.22, 1, 0.36, 1)
 */
export const EDITORIAL_EASE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export const EDITORIAL_VIEWPORT = {
  once: true,
  amount: 0.18,
} as const;

type MotionSectionProps = Omit<
  HTMLMotionProps<"div">,
  "initial" | "whileInView" | "viewport" | "transition"
> & {
  children: ReactNode;
  delay?: number;
  distance?: number;
  duration?: number;
};

/**
 * Bloque de entrada editorial sobrio al hacer scroll (8px, 450ms).
 */
export function MotionSection({
  children,
  className = "",
  delay = 0,
  distance = 8,
  duration = 0.45,
  ...rest
}: MotionSectionProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      transition={{
        duration,
        delay,
        ease: EDITORIAL_EASE,
      }}
      viewport={EDITORIAL_VIEWPORT}
      whileInView={{ opacity: 1, y: 0 }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

type MotionCardProps = Omit<
  HTMLMotionProps<"div">,
  "initial" | "whileInView" | "viewport" | "transition"
> & {
  children: ReactNode;
  index?: number;
  baseDelay?: number;
  staggerStep?: number;
};

/**
 * Elemento de lista o grilla con aparición discreta (8px, 450ms).
 */
export function MotionCard({
  children,
  className = "",
  index = 0,
  baseDelay = 0,
  staggerStep = 0.05,
  ...rest
}: MotionCardProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 8 }}
      transition={{
        duration: 0.45,
        delay: baseDelay + index * staggerStep,
        ease: EDITORIAL_EASE,
      }}
      viewport={EDITORIAL_VIEWPORT}
      whileInView={{ opacity: 1, y: 0 }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

type HeroItemProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
};

/**
 * Elemento sobrio para la apertura del Hero al cargar la página (8px, 450ms).
 */
export function HeroItem({
  children,
  className = "",
  delay = 0,
  y = 8,
  duration = 0.45,
}: HeroItemProps) {
  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className={className}
      initial={{ opacity: 0, y }}
      transition={{
        duration,
        delay,
        ease: EDITORIAL_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Fondo cinematográfico sobrio del Hero (escala 1.04 → 1 en 1.4s).
 */
export function HeroBackground({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      animate={{ scale: 1 }}
      aria-hidden="true"
      className={className}
      initial={{ scale: 1.04 }}
      transition={{
        duration: 1.4,
        ease: EDITORIAL_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Panel lateral de identidad del Hero con transición muy contenida.
 */
export function HeroPanel({
  children,
  className = "",
  delay = 0.12,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className={className}
      initial={{ opacity: 0, y: 8 }}
      transition={{
        duration: 0.45,
        delay,
        ease: EDITORIAL_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}
