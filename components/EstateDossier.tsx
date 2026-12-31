"use client";

import { ArrowUpRight } from "lucide-react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { MotionSection } from "@/components/MotionPrimitives";

export type LaMilagrosaStage = {
  stage: string;
  title: string;
  detail: string;
  focus: string;
};

type EstateDossierProps = {
  stages: LaMilagrosaStage[];
};

const OPENSTREETMAP_EMBED_URL =
  "https://www.openstreetmap.org/export/embed.html?bbox=-62.28%2C-30.18%2C-61.82%2C-29.78&layer=mapnik&marker=-30.0595%2C-62.1039";

const OPENSTREETMAP_VIEW_URL =
  "https://www.openstreetmap.org/?mlat=-30.0595&mlon=-62.1039#map=11/-29.99/-62.05";

/**
 * Memoria técnica de Estancia La Milagrosa en formato editorial claro:
 * tabla agronómica clásica, mapa real interactivo (OpenStreetMap)
 * y tres etapas técnicas de intervención.
 */
export function EstateDossier({ stages }: EstateDossierProps) {
  return (
    <article className="estate-report">
      {/* Encabezado del proyecto */}
      <MotionSection className="estate-report-head">
        <div>
          <p className="estate-place">Colonia Alpina · Santiago del Estero</p>
          <h3>Estancia La Milagrosa</h3>
        </div>
        <p className="estate-summary">
          Plan maestro de ordenamiento y desarrollo productivo sobre 11.200 ha
          totales y 3.000 ha de aptitud agrícola preliminar. El programa
          articula ensayos técnicos, cultivos diferenciados y soluciones de
          bioeconomía mediante una implementación gradual, condicionada a
          evidencia agronómica, estudios hídricos y viabilidad económica.
        </p>
      </MotionSection>

      {/* Bloque principal: Tabla agronómica clásica + Mapa real sobre superficies blancas */}
      <div className="estate-report-grid">
        <MotionSection className="estate-table-col" delay={0.04}>
          <div className="report-sheet-surface">
            <div className="report-subhead">
              <h4>Distribución de superficie</h4>
              <span>Valores preliminares sujetos a relevamiento</span>
            </div>

            <div className="agronomic-table-wrap">
              <table className="agronomic-table">
                <thead>
                  <tr>
                    <th scope="col">Unidad</th>
                    <th className="col-criteria" scope="col">
                      Criterio técnico
                    </th>
                    <th className="num" scope="col">
                      Superficie
                    </th>
                    <th className="num" scope="col">
                      Part.
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Área agrícola proyectada</th>
                    <td className="col-criteria">
                      Zonificación por ambiente para cultivos y ensayos
                    </td>
                    <td className="num">
                      <AnimatedCounter suffix=" ha" target={3000} />
                    </td>
                    <td className="num">26,8%</td>
                  </tr>
                  <tr>
                    <th scope="row">Bajos / estudio hídrico</th>
                    <td className="col-criteria">
                      Unidad separada sujeta a estudio hidrológico
                    </td>
                    <td className="num">1.000 ha</td>
                    <td className="num">8,9%</td>
                  </tr>
                  <tr>
                    <th scope="row">Resto del predio</th>
                    <td className="col-criteria">
                      Caracterización ambiental y productiva pendiente
                    </td>
                    <td className="num">7.200 ha</td>
                    <td className="num">64,3%</td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr>
                    <th scope="row">Superficie total</th>
                    <td className="col-criteria">
                      Total informado del establecimiento
                    </td>
                    <td className="num">
                      <AnimatedCounter suffix=" ha" target={11200} />
                    </td>
                    <td className="num">100,0%</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <p className="table-footnote">
              Nota técnica: la distribución refleja la información preliminar
              del establecimiento y no constituye mapa agronómico definitivo ni
              autorización de uso.
            </p>
          </div>
        </MotionSection>

        <MotionSection className="estate-map-col" delay={0.08}>
          <div className="report-sheet-surface">
            <div className="report-subhead">
              <h4>Ubicación regional</h4>
              <a
                className="map-external-link"
                href={OPENSTREETMAP_VIEW_URL}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>Ver mapa</span>
                <ArrowUpRight aria-hidden="true" size={13} />
              </a>
            </div>

            <div className="estate-map-frame relative z-0">
              <iframe
                className="relative z-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={OPENSTREETMAP_EMBED_URL}
                title="Mapa de ubicación de la zona de Colonia Alpina, Departamento Rivadavia, Santiago del Estero"
              />
            </div>

            <dl className="geo-reference">
              <div>
                <dt>Jurisdicción</dt>
                <dd>Departamento Rivadavia, Santiago del Estero</dd>
              </div>
              <div>
                <dt>Acceso y corredor</dt>
                <dd>Corredor RP 22 (~6 km por camino mejorado)</dd>
              </div>
              <div>
                <dt>Referencias próximas</dt>
                <dd>
                  Límite con Ceres (SF) · Selva (SDE) · Los Porongos · El Mojón
                </dd>
              </div>
            </dl>
          </div>
        </MotionSection>
      </div>

      {/* Etapas de trabajo en formato editorial de 3 columnas */}
      <MotionSection className="estate-axes-section" delay={0.06}>
        <div className="report-subhead">
          <h4>Etapas técnicas de trabajo</h4>
          <span>Secuencia gradual de validación e inversión</span>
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
      </MotionSection>
    </article>
  );
}
