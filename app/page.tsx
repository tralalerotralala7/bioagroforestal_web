import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { BrandLogo } from "@/components/BrandLogo";
import { ContactForm } from "@/components/ContactForm";
import {
  EstateDossier,
  type LaMilagrosaStage,
} from "@/components/EstateDossier";
import {
  HeroBackground,
  HeroItem,
  MotionCard,
  MotionSection,
} from "@/components/MotionPrimitives";
import { SiteHeader } from "@/components/SiteHeader";
import { withBasePath } from "@/lib/site";

/**
 * Número corporativo de WhatsApp en formato internacional sin '+' ni espacios
 * (ej.: "5491112345678"). Mientras permanezca vacío, el acceso directo no se muestra.
 */
const WHATSAPP_NUMBER = "";

const WHATSAPP_DEFAULT_MESSAGE =
  "Hola, quisiera realizar una consulta técnica sobre los servicios y proyectos de Bioagropecuaria y Forestal SRL.";

const CONTACT_CONFIG = {
  email: "contacto@bioagroforestal.com.ar",
  location: "Colonia Alpina · Santiago del Estero, Argentina",
};

const normalizedWhatsApp = WHATSAPP_NUMBER.trim().replace(/[^\d]/g, "");
const hasWhatsApp = normalizedWhatsApp.length > 0;
const whatsappHref = hasWhatsApp
  ? `https://wa.me/${normalizedWhatsApp}?text=${encodeURIComponent(
      WHATSAPP_DEFAULT_MESSAGE
    )}`
  : "";

const institutionalDisciplines = [
  {
    title: "Diseño arquitectónico e ingeniería",
    description:
      "Implantación funcional, obras civiles rurales, naves productivas, sistemas hidráulicos y coordinación ejecutiva pensados para operar con bajos costos de mantenimiento y escalabilidad.",
  },
  {
    title: "Planificación agronómica y forestal",
    description:
      "Ordenamiento por ambientes, esquemas de rotaciones, cortinas forestales y modelos silvopastoriles ajustados a las restricciones reales de cada lote y a la demanda de mercado.",
  },
  {
    title: "Manejo hídrico y edáfico",
    description:
      "Evaluación previa de relieve, escurrimiento superficial, napas y aptitud físico-química de suelos para definir zonas productivas y separar sectores con riesgo de anegamiento.",
  },
  {
    title: "Viabilidad económica de largo plazo",
    description:
      "Estructuración de inversiones por etapas, priorización de mejoras críticas y validación piloto antes de comprometer capital intensivo en superficie completa.",
  },
];

const interdisciplinaryProfile = [
  {
    area: "Ingeniería civil y rural",
    detail:
      "Diseño de infraestructura de soporte, trazado de red vial interna, alcantarillado, reservas de agua y documentación ejecutiva para obras productivas y energéticas.",
  },
  {
    area: "Agronomía y forestación",
    detail:
      "Caracterización de ambientes, protocolos de ensayos comparativos, selección de especies forestales y esquemas productivos agrícolas y silvopastoriles.",
  },
  {
    area: "Gestión territorial y ambiental",
    detail:
      "Articulación entre diagnóstico catastral, línea de base ambiental y marco regulatorio vigente para respaldar decisiones de uso del suelo y financiamiento.",
  },
];

const businessLines = [
  {
    number: "01",
    title: "Arquitectura e ingeniería",
    description:
      "Desarrollamos la base física y técnica de proyectos productivos, agroindustriales y energéticos desde el anteproyecto hasta la documentación ejecutiva. Articulamos criterios de implantación, eficiencia operativa y facilidad de mantenimiento con el entorno rural y las exigencias logísticas de cada operación.",
    deliverables: [
      "Anteproyectos y documentación ejecutiva",
      "Implantación y obras civiles rurales",
      "Infraestructura logística y de servicios",
      "Coordinación técnica de obra",
    ],
  },
  {
    number: "02",
    title: "Desarrollo agroforestal",
    description:
      "Planificamos establecimientos agrícolas, ganaderos y forestales a partir de sus condiciones edáficas, hídricas y climáticas reales. Definimos unidades de manejo diferenciadas para equilibrar productividad, conservación del suelo e integración gradual de componente forestal.",
    deliverables: [
      "Zonificación por ambientes productivos",
      "Cortinas forestales y macizos implantados",
      "Sistemas silvopastoriles y rotaciones",
      "Planes de manejo productivo por etapas",
    ],
  },
  {
    number: "03",
    title: "Ensayos y producción diferenciada",
    description:
      "Estructuramos plataformas de validación agronómica en campo junto con semilleras, empresas de genética y proveedores de bioinsumos. El trabajo combina diseño estadístico de parcelas, seguimiento técnico de campaña y generación de datos comparables para evaluar cultivos diferenciados antes de escalar.",
    deliverables: [
      "Parcelas comparativas y diseño de ensayos",
      "Evaluación de híbridos y bioinsumos",
      "Protocolos de seguimiento y registro",
      "Evaluación de cultivos diferenciados",
    ],
  },
  {
    number: "04",
    title: "Biomasa y bioenergía",
    description:
      "Analizamos oportunidades de valorización energética de biomasa residual y cultivos específicos mediante ingeniería conceptual y análisis técnico-económico. Estudiamos la disponibilidad real del recurso, la logística de acopio y la integración industrial para dimensionar soluciones consistentes.",
    deliverables: [
      "Análisis de disponibilidad del recurso",
      "Logística de recolección y acopio",
      "Esquemas de aprovechamiento térmico/eléctrico",
      "Integración con procesos agroindustriales",
    ],
  },
];

const laMilagrosaStages: LaMilagrosaStage[] = [
  {
    stage: "Etapa 01",
    title: "Relevamiento topográfico, edáfico e hídrico",
    detail:
      "Validación catastral y georreferenciación del polígono, curvas de nivel, muestreo físico-químico de suelos, estudio de escurrimiento en sectores bajos (1.000 ha) y evaluación de cobertura vegetal y disponibilidad de agua.",
    focus: "Objetivo: línea de base técnica y aptitud real por ambiente",
  },
  {
    stage: "Etapa 02",
    title: "Delimitación de áreas agrícolas y ensayos",
    detail:
      "Zonificación gradual del área agrícola preliminar (3.000 ha), definición de esquemas de rotación, instalación de parcelas piloto para semilleras y bioinsumos, y evaluación comercial de cultivos diferenciados.",
    focus: "Objetivo: validar desempeño agronómico y acuerdos antes de escalar",
  },
  {
    stage: "Etapa 03",
    title: "Infraestructura y escalamiento productivo",
    detail:
      "Proyecto ejecutivo de accesos y red vial interna, cerramientos perimetrales, obras hidráulicas, áreas de acopio e infraestructura de soporte logístico y bioenergético alineada a la expansión productiva.",
    focus: "Objetivo: consolidar capacidad operativa de largo plazo",
  },
];

const monitoringVariables = [
  {
    label: "Identificación individual",
    detail:
      "Lectura electrónica individual en concordancia con la trazabilidad obligatoria del rodeo.",
  },
  {
    label: "Salud y alerta temprana",
    detail:
      "Seguimiento de indicadores internos para detectar desvíos sanitarios antes de que aparezcan síntomas visibles.",
  },
  {
    label: "Composición corporal",
    detail:
      "Estimación no invasiva de desarrollo muscular y graso durante el ciclo productivo, previo a la instancia de faena.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Diagnóstico",
    text: "Relevamiento inicial de objetivos productivos, antecedentes dominiales y catastrales, restricciones normativas, accesibilidad y condiciones edafoclimáticas del predio o instalación.",
    output:
      "Informe de situación inicial con restricciones, vacíos de información y prioridades de estudio.",
  },
  {
    number: "02",
    title: "Alternativas",
    text: "Modelado comparativo de escenarios técnicos, alternativas de implantación, secuencias de desarrollo por etapas y evaluación preliminar de requerimientos de inversión y operación.",
    output:
      "Matriz comparativa de escenarios para seleccionar el esquema de mayor consistencia técnica y económica.",
  },
  {
    number: "03",
    title: "Desarrollo técnico",
    text: "Elaboración de documentación ejecutiva, planos de implantación, especificaciones de obras e instalaciones, protocolos de ensayo y coordinación entre especialidades intervinientes.",
    output:
      "Legajo técnico completo listo para cotización, gestión de permisos y ejecución ordenada.",
  },
  {
    number: "04",
    title: "Acompañamiento",
    text: "Asistencia técnica durante la puesta en marcha, supervisión de hitos críticos de obra o implantación, lectura de resultados de campaña y ajustes operativos sobre datos reales.",
    output:
      "Seguimiento periódico, verificación de desvíos y criterios técnicos para la toma de decisiones.",
  },
];

const complianceCriteria = [
  {
    number: "01",
    area: "Ambiental",
    text: "Caracterización ambiental por unidad de paisaje y aptitud de suelo.",
  },
  {
    number: "02",
    area: "Normativo",
    text: "Revisión integral de requisitos legales, ordenamiento territorial y permisos aplicables.",
  },
  {
    number: "03",
    area: "Trazabilidad",
    text: "Protocolos de registro y trazabilidad alineados a los estándares del mercado de destino.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="page-main">
        <section className="hero" id="inicio">
          <HeroBackground className="hero-bg">
            <Image
              alt=""
              className="hero-bg-image"
              fill
              priority
              quality={95}
              sizes="100vw"
              src={withBasePath("/images/hero-campo-hd.jpg")}
            />
          </HeroBackground>
          <div aria-hidden="true" className="hero-overlay" />

          <div className="hero-inner mx-auto max-w-7xl px-6">
            <div className="hero-copy max-w-2xl">
              <HeroItem delay={0.04}>
                <p className="eyebrow light hero-eyebrow">
                  <span aria-hidden="true" className="eyebrow-rule" />
                  Bioagropecuaria y Forestal SRL
                </p>
              </HeroItem>

              <HeroItem delay={0.09}>
                <h1>
                  Desarrollo agroforestal con <em>criterio técnico.</em>
                </h1>
              </HeroItem>

              <HeroItem delay={0.14}>
                <p className="hero-lead">
                  Arquitectura, ingeniería y asesoramiento integral para
                  proyectos productivos, forestales y bioenergéticos, con
                  planificación de largo plazo.
                </p>
              </HeroItem>

              <HeroItem delay={0.19}>
                <div className="hero-actions">
                  <Link className="button button-light" href="#operaciones">
                    <span>Nuestras operaciones</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="btn-arrow"
                      size={16}
                    />
                  </Link>
                  <Link className="text-link light-link" href="#contacto">
                    <span>Contacto comercial</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="link-arrow"
                      size={15}
                    />
                  </Link>
                </div>
              </HeroItem>

              <HeroItem delay={0.23}>
                <div className="hero-location">
                  <MapPin aria-hidden="true" size={15} />
                  <span>
                    Desarrollo territorial en Colonia Alpina, Santiago del
                    Estero
                  </span>
                </div>
              </HeroItem>
            </div>
          </div>
          <a
            aria-label="Continuar al perfil institucional"
            className="scroll-cue"
            href="#institucional"
          >
            <ArrowDownRight aria-hidden="true" size={18} />
          </a>
        </section>

        <section
          aria-label="Alcance territorial del proyecto"
          className="fact-strip"
        >
          <div className="mx-auto grid max-w-7xl gap-0 px-6 md:grid-cols-3">
            <MotionCard className="fact" index={0}>
              <AnimatedCounter
                className="fact-value"
                suffix=" ha"
                target={11200}
              />
              <p>Superficie total del establecimiento Estancia La Milagrosa</p>
              <small>
                Ordenamiento territorial integral por ambientes productivos.
              </small>
            </MotionCard>
            <MotionCard className="fact" index={1}>
              <AnimatedCounter
                className="fact-value"
                suffix=" ha"
                target={3000}
              />
              <p>Área agrícola proyectada para desarrollo y ensayos</p>
              <small>
                Zonificación técnica orientada a cultivos y manejo eficiente.
              </small>
            </MotionCard>
            <MotionCard className="fact" index={2}>
              <span className="fact-value">Santiago del Estero</span>
              <p>Colonia Alpina y corredor productivo regional</p>
              <small>
                Base territorial para iniciativas agroforestales y bioeconomía.
              </small>
            </MotionCard>
          </div>
        </section>

        {/* 01 / Institucional unificada (#F4F3EE + foto compacta en columna izquierda) */}
        <section className="section section-stone" id="institucional">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-14 lg:grid-cols-[0.78fr_1.22fr]">
              <MotionSection>
                <p className="eyebrow">01 / Institucional</p>
                <h2 className="section-title">
                  Una base técnica para proyectos de largo plazo.
                </h2>
                <p className="section-intro">
                  Bioagropecuaria y Forestal SRL integra arquitectura,
                  ingeniería, desarrollo agroforestal y soluciones energéticas
                  bajo un mismo criterio de planificación interdisciplinaria.
                </p>
                <p className="purpose-statement">
                  <strong>Propósito corporativo:</strong> proyectamos
                  infraestructura, ordenamiento territorial y soluciones
                  técnicas capaces de acompañar la evolución sostenible de los
                  sistemas productivos, forestales y energéticos.
                </p>

                <figure className="inst-compact-figure">
                  <div className="inst-compact-frame">
                    <Image
                      alt="Lotes agrícolas experimentales, cortinas forestales e infraestructura rural"
                      className="editorial-image"
                      fill
                      sizes="(max-width: 1024px) 100vw, 440px"
                      src={withBasePath("/images/operaciones-territorio.jpg")}
                    />
                  </div>
                  <figcaption>
                    Infraestructura rural, cortinas forestales y ordenamiento de
                    parcelas de ensayo.
                  </figcaption>
                </figure>
              </MotionSection>

              <div className="institution-content">
                <MotionSection delay={0.05}>
                  <p className="body-large">
                    Nuestro trabajo articula diseño arquitectónico e ingenieril,
                    planificación agronómica y forestal, manejo hídrico y
                    edáfico y evaluación económica, evitando decisiones aisladas
                    que encarezcan la operación o comprometan el recurso.
                  </p>
                  <p className="institution-detail">
                    Cada proyecto parte del territorio real: primero se relevan
                    suelo, relieve, drenaje, accesos y marco normativo; recién
                    después se definen obras, implantaciones y etapas de
                    inversión. Este enfoque permite estructurar desarrollos
                    productivos sólidos, escalables y verificables antes de
                    comprometer capital intensivo.
                  </p>
                </MotionSection>

                <dl className="disciplines-list">
                  {institutionalDisciplines.map((item, index) => (
                    <MotionCard
                      baseDelay={0.05}
                      className="discipline-item"
                      index={index}
                      key={item.title}
                      staggerStep={0.04}
                    >
                      <dt>{item.title}</dt>
                      <dd>{item.description}</dd>
                    </MotionCard>
                  ))}
                </dl>

                <MotionSection className="interdisciplinary-block" delay={0.08}>
                  <div className="block-kicker">
                    Perfil técnico e interdisciplinario
                  </div>
                  <div className="interdisciplinary-grid">
                    {interdisciplinaryProfile.map((item) => (
                      <div key={item.area}>
                        <h3>{item.area}</h3>
                        <p>{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </MotionSection>
              </div>
            </div>
          </div>
        </section>

        {/* 02 / Unidades de negocio — protagonismo absoluto a las filas técnicas */}
        <section className="section section-white" id="operaciones">
          <div className="mx-auto max-w-7xl px-6">
            <MotionSection className="section-heading-row">
              <div>
                <p className="eyebrow">02 / Unidades de negocio</p>
                <h2 className="section-title">
                  Capacidades técnicas y líneas de desarrollo.
                </h2>
              </div>
              <p className="section-intro">
                Estructuramos nuestra propuesta en cuatro áreas complementarias
                de diseño, planificación territorial e ingeniería aplicada, con
                alcances y entregables definidos para cada etapa.
              </p>
            </MotionSection>

            <ol className="business-ledger">
              {businessLines.map((line, index) => (
                <li key={line.number}>
                  <MotionCard
                    baseDelay={0.03}
                    className="ledger-row"
                    index={index}
                    staggerStep={0.04}
                  >
                    <div className="ledger-title-col">
                      <span className="ledger-number">{line.number}</span>
                      <h3>{line.title}</h3>
                    </div>

                    <div className="ledger-body-col">
                      <p className="ledger-desc">{line.description}</p>
                    </div>

                    <div className="ledger-deliverables-col">
                      <span className="deliverables-label">
                        Alcances y entregables
                      </span>
                      <ul className="deliverables-list">
                        {line.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      <ArrowRight
                        aria-hidden="true"
                        className="ledger-arrow"
                        size={15}
                      />
                    </div>
                  </MotionCard>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 03 / Trayectoria y proyectos (#ECE9E0 con planos blancos) */}
        <section className="section section-sand" id="trayectoria">
          <div className="mx-auto max-w-7xl px-6">
            <MotionSection className="section-heading-row">
              <div>
                <p className="eyebrow">03 / Trayectoria y proyectos</p>
                <h2 className="section-title">
                  Proyectos territoriales e innovación aplicada.
                </h2>
              </div>
              <p className="section-intro">
                Iniciativas estructuradas mediante relevamiento técnico,
                planificación por etapas e integración interdisciplinaria.
              </p>
            </MotionSection>

            <EstateDossier stages={laMilagrosaStages} />

            {/* Proyecto 02 — Investigación y desarrollo */}
            <MotionSection className="rd-section" delay={0.06}>
              <div className="development-row">
                <div className="development-number">02</div>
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
            </MotionSection>
          </div>
        </section>

        {/* 04 / Método de trabajo */}
        <section className="section section-paper" id="metodologia">
          <div className="mx-auto max-w-7xl px-6">
            <MotionSection className="section-heading-row">
              <div>
                <p className="eyebrow">04 / Método de trabajo</p>
                <h2 className="section-title">
                  Del diagnóstico a una decisión técnicamente informada.
                </h2>
              </div>
              <p className="section-intro">
                Una metodología estructurada en cuatro instancias para reducir
                riesgos técnicos, ordenar la inversión y dar trazabilidad a cada
                definición.
              </p>
            </MotionSection>
            <div className="process-grid">
              {processSteps.map((step, index) => (
                <MotionCard
                  baseDelay={0.03}
                  className="process-step-wrap"
                  index={index}
                  key={step.number}
                  staggerStep={0.04}
                >
                  <article className="process-step">
                    <span className="process-number">{step.number}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                    <p className="process-output-note">
                      <strong>Qué evalúa / recibe:</strong> {step.output}
                    </p>
                    <span aria-hidden="true" className="process-step-line" />
                  </article>
                </MotionCard>
              ))}
            </div>
          </div>
        </section>

        {/* 05 / Sustentabilidad y cumplimiento (#162E22) */}
        <section className="section section-forest-dark" id="sustentabilidad">
          <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.82fr_1.18fr]">
            <MotionSection>
              <p className="eyebrow light">05 / Sustentabilidad y cumplimiento</p>
              <h2 className="section-title light-title">
                Evaluar antes de intervenir. Proyectar con respaldo técnico.
              </h2>
              <p className="section-intro light-intro">
                Cada iniciativa parte de una línea de base ambiental y normativa
                que ordena las decisiones de uso del suelo, infraestructura e
                inversión.
              </p>

              <ol className="governance-rail">
                <li>
                  <span>01</span>
                  <div>
                    <strong>Línea de base</strong>
                    <small>Diagnóstico previo en campo</small>
                  </div>
                </li>
                <li>
                  <span>02</span>
                  <div>
                    <strong>Marco normativo</strong>
                    <small>Adecuación legal vigente</small>
                  </div>
                </li>
                <li>
                  <span>03</span>
                  <div>
                    <strong>Registro auditable</strong>
                    <small>Trazabilidad técnica continua</small>
                  </div>
                </li>
              </ol>
            </MotionSection>

            <MotionSection delay={0.06}>
              <div className="compliance-panel">
                <h3>Criterios de gestión ambiental y cumplimiento</h3>
                <p className="compliance-lead">
                  Integramos variables ambientales, hídricas y regulatorias
                  desde la etapa de anteproyecto, asegurando que cada desarrollo
                  productivo cuente con trazabilidad técnica y adecuación al
                  marco legal vigente.
                </p>

                <ol className="compliance-list">
                  {complianceCriteria.map((item) => (
                    <li key={item.number}>
                      <span className="compliance-index">{item.number}</span>
                      <div className="compliance-item-body">
                        <strong>{item.area}</strong>
                        <p>{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <p className="compliance-footnote">
                  Marco de referencia alineado a buenas prácticas agroforestales
                  y normativa provincial y nacional vigente.
                </p>
              </div>
            </MotionSection>
          </div>
        </section>

        <section className="contact-section" id="contacto">
          <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.8fr_1.2fr]">
            <MotionSection className="contact-copy">
              <p className="eyebrow light">06 / Contacto corporativo</p>
              <h2>Conversemos sobre el alcance de su proyecto.</h2>
              <p>
                Canal directo para consultas técnicas, desarrollo de proyectos,
                alianzas estratégicas y administración.
              </p>
              <div className="contact-details">
                <div>
                  <span>Razón social</span>
                  <strong>Bioagropecuaria y Forestal SRL</strong>
                </div>
                <div>
                  <span>CUIT</span>
                  <strong>30-71536022-1</strong>
                </div>
                <div>
                  <span>Correo corporativo</span>
                  <a
                    className="contact-link"
                    href={`mailto:${CONTACT_CONFIG.email}`}
                  >
                    {CONTACT_CONFIG.email}
                  </a>
                </div>
                <div>
                  <span>Base territorial</span>
                  <strong>{CONTACT_CONFIG.location}</strong>
                </div>
              </div>
              {hasWhatsApp && (
                <a
                  className="whatsapp-button"
                  href={whatsappHref}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <MessageCircle aria-hidden="true" size={16} />
                  <span>Consultar por WhatsApp</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="wa-arrow"
                    size={15}
                  />
                </a>
              )}
            </MotionSection>

            <MotionSection className="contact-form-wrap" delay={0.06}>
              <div className="form-heading">
                <div>
                  <p className="eyebrow">Formulario de consulta</p>
                  <h3>¿En qué podemos asistirle?</h3>
                </div>
                <span className="required-note">
                  <span aria-hidden="true" className="required-mark">
                    *
                  </span>
                  <span>Campos obligatorios</span>
                </span>
              </div>
              <ContactForm
                contactEmail={CONTACT_CONFIG.email}
                hasWhatsApp={hasWhatsApp}
              />
            </MotionSection>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="mx-auto max-w-7xl px-6">
          <div className="footer-main">
            <Link
              aria-label="Bioagroforestal, ir al inicio"
              className="footer-brand"
              href="#inicio"
            >
              <span className="footer-logo-frame">
                <BrandLogo alt="" className="footer-logo" sizes="64px" />
              </span>
              <span>Bioagroforestal</span>
            </Link>
            <p>
              Arquitectura · Ingeniería · Agroforestal · Biomasa · Bioenergía
            </p>
            <nav aria-label="Mapa del sitio" className="footer-links">
              <Link href="#institucional">Institucional</Link>
              <Link href="#operaciones">Operaciones</Link>
              <Link href="#trayectoria">Proyectos</Link>
              <Link href="#sustentabilidad">Cumplimiento</Link>
              <Link href="#contacto">Contacto</Link>
            </nav>
          </div>
          <div className="footer-bottom">
            <span>Bioagropecuaria y Forestal SRL · CUIT 30-71536022-1</span>
            <span>
              © 2026 Bioagroforestal · Arquitectura, ingeniería y desarrollo
              agroforestal.
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
