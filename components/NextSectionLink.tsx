"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { scrollToSection } from "@/lib/smoothScroll";

type NextSectionLinkProps = {
  targetId: string;
  label: string;
  kicker?: string;
  variant?: "light" | "dark";
  className?: string;
};

/**
 * Conector editorial de "Siguiente etapa" al pie de cada sección principal.
 * Ejecuta un desplazamiento suave programático con Framer Motion compensando
 * la altura del SiteHeader fijo y respetando prefers-reduced-motion.
 */
export function NextSectionLink({
  targetId,
  label,
  kicker = "Siguiente sección",
  variant = "light",
  className = "",
}: NextSectionLinkProps) {
  const shouldReduceMotion = useReducedMotion();

  const handleClick = () => {
    scrollToSection(targetId, Boolean(shouldReduceMotion));
  };

  return (
    <div
      className={`next-section-wrap is-${variant}${
        className ? ` ${className}` : ""
      }`}
    >
      <button
        className="next-section-link"
        onClick={handleClick}
        type="button"
      >
        <span className="next-section-copy">
          <span className="next-section-kicker">{kicker}</span>
          <span className="next-section-title">{label}</span>
        </span>
        <span aria-hidden="true" className="next-section-arrow-box">
          <motion.span
            animate={shouldReduceMotion ? undefined : { y: [0, 3, 0] }}
            className="next-section-arrow-inner"
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
          >
            <ArrowDown size={16} strokeWidth={1.75} />
          </motion.span>
        </span>
      </button>
    </div>
  );
}
