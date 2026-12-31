"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

export type InstitutionalItem = {
  title: string;
  description: string;
};

type InstitutionalTabsProps = {
  technicalFocus: InstitutionalItem[];
  specialties: InstitutionalItem[];
};

const tabs = [
  { id: "enfoque", label: "Enfoque técnico" },
  { id: "especialidades", label: "Áreas de especialidad" },
] as const;

type TabId = (typeof tabs)[number]["id"];

/**
 * Selector de pestañas editorial para la sección Institucional.
 * Descomprime el texto permitiendo alternar entre los cuatro ejes del enfoque
 * técnico y las tres áreas de especialidad con transición fluida.
 */
export function InstitutionalTabs({
  technicalFocus,
  specialties,
}: InstitutionalTabsProps) {
  const [activeTab, setActiveTab] = useState<TabId>("enfoque");

  return (
    <div className="inst-tabs">
      <div
        aria-label="Dimensiones del perfil institucional"
        className="inst-tablist"
        role="tablist"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              aria-controls={`inst-panel-${tab.id}`}
              aria-selected={isActive}
              className={`inst-tab${isActive ? " is-active" : ""}`}
              id={`inst-tab-${tab.id}`}
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              role="tab"
              type="button"
            >
              <span>{tab.label}</span>
              {isActive && (
                <motion.span
                  aria-hidden="true"
                  className="inst-tab-indicator"
                  layoutId="instTabIndicator"
                  transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="inst-tabpanel-wrap">
        <AnimatePresence initial={false} mode="wait">
          {activeTab === "enfoque" ? (
            <motion.dl
              animate={{ opacity: 1, y: 0 }}
              aria-labelledby="inst-tab-enfoque"
              className="disciplines-list"
              exit={{ opacity: 0, y: -6 }}
              id="inst-panel-enfoque"
              initial={{ opacity: 0, y: 8 }}
              key="enfoque"
              role="tabpanel"
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            >
              {technicalFocus.map((item) => (
                <div className="discipline-item" key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.description}</dd>
                </div>
              ))}
            </motion.dl>
          ) : (
            <motion.dl
              animate={{ opacity: 1, y: 0 }}
              aria-labelledby="inst-tab-especialidades"
              className="specialties-list"
              exit={{ opacity: 0, y: -6 }}
              id="inst-panel-especialidades"
              initial={{ opacity: 0, y: 8 }}
              key="especialidades"
              role="tabpanel"
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            >
              {specialties.map((item) => (
                <div className="specialty-item" key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.description}</dd>
                </div>
              ))}
            </motion.dl>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
