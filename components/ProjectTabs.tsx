"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

export type LaMilagrosaStage = {
  stage: string;
  title: string;
  detail: string;
  focus: string;
};

export type MonitoringVariable = {
  label: string;
  detail: string;
};

type ProjectTabsProps = {
  stages: LaMilagrosaStage[];
  monitoringVariables: MonitoringVariable[];
};

const tabs = [
  { id: "etapas", label: "Etapas técnicas de trabajo" },
  { id: "id", label: "Investigación y desarrollo" },
] as const;

type TabId = (typeof tabs)[number]["id"];

/**
 * Selector de pestañas para descomprimir la parte inferior de Proyectos (#trayectoria),
 * alternando entre las tres etapas técnicas de Estancia La Milagrosa y la línea de I+D.
 */
export function ProjectTabs({ stages, monitoringVariables }: ProjectTabsProps) {
  const [activeTab, setActiveTab] = useState<TabId>("etapas");

  return (
    <div className="project-tabs">
      <div
        aria-label="Etapas e iniciativas de investigación y desarrollo"
        className="project-tablist"
        role="tablist"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              aria-controls={`project-panel-${tab.id}`}
              aria-selected={isActive}
              className={`project-tab${isActive ? " is-active" : ""}`}
              id={`project-tab-${tab.id}`}
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              role="tab"
              type="button"
            >
              <span>{tab.label}</span>
              {isActive && (
                <motion.span
                  aria-hidden="true"
                  className="project-tab-indicator"
                  layoutId="projectTabIndicator"
                  transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="project-tabpanel-wrap">
        <AnimatePresence initial={false} mode="wait">
          {activeTab === "etapas" ? (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              aria-labelledby="project-tab-etapas"
              className="project-tabpanel"
              exit={{ opacity: 0, y: -6 }}
              id="project-panel-etapas"
              initial={{ opacity: 0, y: 8 }}
              key="etapas"
              role="tabpanel"
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            >
              <div className="report-subhead project-panel-head">
                <h4>Secuencia gradual de validación e inversión</h4>
              </div>
              <ol className="estate-axes-grid">
                {stages.map((item) => (
                  <li key={item.stage}>
                    <span className="axis-num">{item.stage}</span>
                    <h5>{item.title}</h5>
                    <p>{item.detail}</p>
                    <small className="axis-focus">{item.focus}</small>
                  </li>
                ))}
              </ol>
            </motion.div>
          ) : (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              aria-labelledby="project-tab-id"
              className="project-tabpanel"
              exit={{ opacity: 0, y: -6 }}
              id="project-panel-id"
              initial={{ opacity: 0, y: 8 }}
              key="id"
              role="tabpanel"
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            >
              <div className="development-row">
                <div className="development-heading">
                  <p className="eyebrow">Investigación y desarrollo</p>
                  <h3>Sistema de monitoreo ganadero implantable</h3>
                  <p className="development-status">
                    Línea de I+D en etapa de diseño conceptual y validación
                    técnica.
                  </p>
                </div>
                <div className="development-copy">
                  <p>
                    Programa orientado a ampliar el valor de la identificación
                    electrónica individual en ganado bovino mediante un
                    dispositivo implantable pasivo —sin baterías en el cuerpo
                    del animal— articulado con lectores externos, criterios de
                    bienestar animal y protocolos de validación en campo.
                  </p>
                  <dl className="monitoring-vars">
                    {monitoringVariables.map((item) => (
                      <div key={item.label}>
                        <dt>{item.label}</dt>
                        <dd>{item.detail}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
