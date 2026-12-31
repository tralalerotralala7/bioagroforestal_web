"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

export type MethodologyPhase = {
  id: string;
  title: string;
  text: string;
  output: string;
};

type MethodologyStepperProps = {
  phases: MethodologyPhase[];
};

/**
 * Recorrido interactivo por fases de la metodología de trabajo.
 * Permite seleccionar cualquier etapa directamente o navegar con botones
 * Anterior / Siguiente fase.
 */
export function MethodologyStepper({ phases }: MethodologyStepperProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = phases[activeIndex];
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === phases.length - 1;

  return (
    <div className="method-stepper">
      <div
        aria-label="Fases de la metodología de trabajo"
        className="method-phases"
        role="tablist"
      >
        {phases.map((phase, index) => {
          const isActive = index === activeIndex;
          const isCompleted = index < activeIndex;
          return (
            <button
              aria-controls={`method-panel-${phase.id}`}
              aria-selected={isActive}
              className={`method-phase-btn${isActive ? " is-active" : ""}${
                isCompleted ? " is-completed" : ""
              }`}
              id={`method-tab-${phase.id}`}
              key={phase.id}
              onClick={() => setActiveIndex(index)}
              role="tab"
              type="button"
            >
              <span className="method-phase-title">{phase.title}</span>
              {index < phases.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="method-phase-sep"
                  size={14}
                />
              )}
              {isActive && (
                <motion.span
                  aria-hidden="true"
                  className="method-phase-indicator"
                  layoutId="methodPhaseIndicator"
                  transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="method-stage">
        <AnimatePresence initial={false} mode="wait">
          <motion.article
            animate={{ opacity: 1, y: 0 }}
            aria-labelledby={`method-tab-${current.id}`}
            className="method-detail"
            exit={{ opacity: 0, y: -6 }}
            id={`method-panel-${current.id}`}
            initial={{ opacity: 0, y: 8 }}
            key={current.id}
            role="tabpanel"
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          >
            <div className="method-detail-main">
              <h3>{current.title}</h3>
              <p>{current.text}</p>
            </div>
            <div className="method-detail-output">
              <span className="method-output-label">Qué evalúa / recibe</span>
              <p>{current.output}</p>
            </div>
          </motion.article>
        </AnimatePresence>

        <div className="method-controls">
          <button
            className="method-nav-btn"
            disabled={isFirst}
            onClick={() => setActiveIndex((idx) => Math.max(0, idx - 1))}
            type="button"
          >
            <ArrowLeft aria-hidden="true" size={15} />
            <span>Anterior</span>
          </button>

          <div
            aria-hidden="true"
            className="method-progress-track"
          >
            <motion.span
              animate={{ scaleX: (activeIndex + 1) / phases.length }}
              className="method-progress-fill"
              initial={false}
              transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
            />
          </div>

          <button
            className="method-nav-btn is-primary"
            disabled={isLast}
            onClick={() =>
              setActiveIndex((idx) => Math.min(phases.length - 1, idx + 1))
            }
            type="button"
          >
            <span>Siguiente fase</span>
            <ArrowRight aria-hidden="true" size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
