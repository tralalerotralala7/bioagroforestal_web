"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  LoaderCircle,
  RotateCcw,
  Send,
} from "lucide-react";
import { type FormEvent, useState } from "react";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

type SubmittedSummary = {
  area: string;
  name: string;
  email: string;
  mailtoHref: string;
  clipboardCopied: boolean;
};

type FormPhase =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; summary: SubmittedSummary }
  | { kind: "error"; message: string };

type ContactFormProps = {
  contactEmail?: string;
  hasWhatsApp?: boolean;
};

export function ContactForm({
  contactEmail = "contacto@bioagroforestal.com.ar",
  hasWhatsApp = false,
}: ContactFormProps) {
  const [phase, setPhase] = useState<FormPhase>({ kind: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPhase({ kind: "submitting" });

    const form = event.currentTarget;
    const formData = new FormData(form);
    const area = String(formData.get("area") ?? "").trim();
    const name = String(formData.get("name") ?? "").trim();
    const organization =
      String(formData.get("organization") ?? "").trim() || "No informada";
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim() || "No informado";
    const details = String(formData.get("message") ?? "").trim();

    const message = [
      "Consulta técnica — Bioagropecuaria y Forestal SRL",
      `Área: ${area}`,
      `Nombre: ${name}`,
      `Organización: ${organization}`,
      `Correo: ${email}`,
      `Teléfono: ${phone}`,
      "",
      "Detalle de la consulta:",
      details,
    ].join("\n");

    try {
      await new Promise((resolve) => setTimeout(resolve, 350));

      let clipboardCopied = false;
      if (navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(message);
          clipboardCopied = true;
        } catch {
          clipboardCopied = false;
        }
      }

      const subject = encodeURIComponent(
        `Consulta técnica (${area}) — ${name}`
      );
      const body = encodeURIComponent(message);
      const mailtoHref = `mailto:${contactEmail}?subject=${subject}&body=${body}`;

      window.location.href = mailtoHref;

      form.reset();
      setPhase({
        kind: "success",
        summary: {
          area,
          name,
          email,
          mailtoHref,
          clipboardCopied,
        },
      });
    } catch {
      setPhase({
        kind: "error",
        message: hasWhatsApp
          ? "No se pudo preparar la consulta automáticamente. Por favor, utilice nuestro correo corporativo o el acceso directo de WhatsApp."
          : `No se pudo preparar la consulta automáticamente. Por favor, escriba directamente a ${contactEmail}.`,
      });
    }
  }

  return (
    <AnimatePresence mode="wait">
      {phase.kind === "success" ? (
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="form-confirmation"
          exit={{ opacity: 0, y: -6 }}
          initial={{ opacity: 0, y: 8 }}
          key="confirmation"
          role="status"
          transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
        >
          <div className="confirmation-header">
            <span className="confirmation-icon">
              <CheckCircle2 aria-hidden="true" size={20} strokeWidth={1.7} />
            </span>
            <div>
              <h4>Consulta técnica preparada correctamente</h4>
            </div>
          </div>

          <p className="confirmation-text">
            Se abrió su cliente de correo predeterminado con el detalle
            estructurado para su envío al equipo técnico.{" "}
            {phase.summary.clipboardCopied && (
              <span>
                Además, el resumen fue copiado al portapapeles como respaldo.
              </span>
            )}
          </p>

          <dl className="confirmation-summary">
            <div>
              <dt>Área</dt>
              <dd>{phase.summary.area}</dd>
            </div>
            <div>
              <dt>Solicitante</dt>
              <dd>{phase.summary.name}</dd>
            </div>
            <div>
              <dt>Correo de respuesta</dt>
              <dd>{phase.summary.email}</dd>
            </div>
          </dl>

          <div className="confirmation-actions">
            <a className="button button-dark" href={phase.summary.mailtoHref}>
              <Send aria-hidden="true" size={15} />
              <span>Reabrir correo</span>
            </a>
            <button
              className="button button-outline"
              onClick={() => setPhase({ kind: "idle" })}
              type="button"
            >
              <RotateCcw aria-hidden="true" size={15} />
              <span>Nueva consulta</span>
            </button>
          </div>

          {phase.summary.clipboardCopied && (
            <p className="confirmation-footnote">
              <ClipboardCheck aria-hidden="true" size={13} />
              Resumen copiado en el portapapeles para pegarlo en cualquier
              cliente de correo o mensajería.
            </p>
          )}
        </motion.div>
      ) : (
        <motion.form
          animate={{ opacity: 1 }}
          className="contact-form"
          exit={{ opacity: 0 }}
          initial={{ opacity: 1 }}
          key="form"
          onSubmit={handleSubmit}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
        >
          <label>
            <span className="field-label">
              Área de&nbsp;consulta
              <span aria-hidden="true" className="required-mark">
                *
              </span>
            </span>
            <select autoComplete="off" defaultValue="" name="area" required>
              <option value="">Seleccionar área</option>
              <option>Comercial / Inversiones</option>
              <option>Asesoramiento técnico e ingeniería</option>
              <option>Desarrollo agroforestal y ensayos</option>
              <option>Proveedores y alianzas</option>
              <option>Administración</option>
            </select>
          </label>

          <div className="form-grid">
            <label>
              <span className="field-label">
                Nombre y&nbsp;apellido
                <span aria-hidden="true" className="required-mark">
                  *
                </span>
              </span>
              <input
                autoComplete="name"
                name="name"
                placeholder="Ej. Ing. Martín Gómez"
                required
              />
            </label>
            <label>
              <span className="field-label">Organización</span>
              <input
                autoComplete="organization"
                name="organization"
                placeholder="Empresa o establecimiento"
              />
            </label>
            <label>
              <span className="field-label">
                Correo&nbsp;electrónico
                <span aria-hidden="true" className="required-mark">
                  *
                </span>
              </span>
              <input
                autoComplete="email"
                name="email"
                placeholder="nombre@organizacion.com"
                required
                type="email"
              />
            </label>
            <label>
              <span className="field-label">Teléfono</span>
              <input
                autoComplete="tel"
                name="phone"
                placeholder="+54 9 ..."
                type="tel"
              />
            </label>
          </div>

          <label>
            <span className="field-label">
              Motivo de&nbsp;contacto
              <span aria-hidden="true" className="required-mark">
                *
              </span>
            </span>
            <textarea
              name="message"
              placeholder="Describa brevemente el alcance, ubicación o requerimiento técnico de su proyecto."
              required
              rows={5}
            />
          </label>

          <div className="form-actions">
            <button
              className="button button-dark"
              disabled={phase.kind === "submitting"}
              type="submit"
            >
              {phase.kind === "submitting" ? (
                <>
                  <LoaderCircle aria-hidden="true" className="spin" size={16} />
                  <span>Preparando consulta…</span>
                </>
              ) : (
                <>
                  <Send aria-hidden="true" size={15} />
                  <span>Enviar consulta técnica</span>
                </>
              )}
            </button>

            {phase.kind === "error" && (
              <p aria-live="assertive" className="form-status error" role="alert">
                <AlertCircle aria-hidden="true" size={15} />
                <span>{phase.message}</span>
              </p>
            )}
          </div>

          <p className="form-note">
            Su consulta se estructura con los datos técnicos ingresados para
            canalizarla directamente con el equipo correspondiente.
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
