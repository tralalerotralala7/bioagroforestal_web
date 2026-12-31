"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

export type BusinessLine = {
  id: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
};

type BusinessAccordionProps = {
  items: BusinessLine[];
};

/**
 * Acordeón arquitectónico para las unidades de negocio.
 * Permite abrir y cerrar libremente cada tarjeta con animación suave de altura
 * y opacidad, manteniendo los bordes rectos y la sobriedad editorial.
 */
export function BusinessAccordion({ items }: BusinessAccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="business-accordion">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const panelId = `business-panel-${item.id}`;
        const triggerId = `business-trigger-${item.id}`;

        return (
          <motion.article
            className={`accordion-card${isOpen ? " is-open" : ""}`}
            key={item.id}
            layout="position"
            transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
          >
            <button
              aria-controls={panelId}
              aria-expanded={isOpen}
              className="accordion-trigger"
              id={triggerId}
              onClick={() => toggleItem(item.id)}
              type="button"
            >
              <span className="accordion-head-copy">
                <span className="accordion-title">{item.title}</span>
                <span className="accordion-summary">{item.summary}</span>
              </span>
              <span
                aria-hidden="true"
                className={`accordion-indicator${isOpen ? " is-open" : ""}`}
              >
                <Plus size={18} strokeWidth={1.6} />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  animate={{ height: "auto", opacity: 1 }}
                  aria-labelledby={triggerId}
                  className="accordion-panel"
                  exit={{ height: 0, opacity: 0 }}
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  role="region"
                  transition={{
                    height: { duration: 0.38, ease: EDITORIAL_EASE },
                    opacity: { duration: 0.28, ease: EDITORIAL_EASE },
                  }}
                >
                  <div className="accordion-content">
                    <p className="accordion-description">{item.description}</p>
                    <div className="accordion-deliverables">
                      <span className="deliverables-label">
                        Alcances y entregables
                      </span>
                      <ul className="accordion-deliverables-list">
                        {item.deliverables.map((deliverable) => (
                          <li key={deliverable}>{deliverable}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.article>
        );
      })}
    </div>
  );
}
