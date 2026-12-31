import { animate } from "framer-motion";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

let activeScrollAnimation: { stop: () => void } | null = null;

/**
 * Desplazamiento suave programático con Framer Motion que compensa la altura
 * exacta del SiteHeader fijo y evita depender de `scroll-behavior: smooth` nativo.
 */
export function scrollToSection(
  targetId: string,
  reducedMotion = false
): void {
  const cleanId = targetId.replace(/^#/, "");
  const target = document.getElementById(cleanId);
  if (!target) return;

  if (activeScrollAnimation) {
    activeScrollAnimation.stop();
    activeScrollAnimation = null;
  }

  const header = document.querySelector<HTMLElement>(".site-header");
  const headerHeight = header ? header.getBoundingClientRect().height : 0;
  const startY = window.scrollY;
  const targetY =
    cleanId === "inicio"
      ? 0
      : Math.max(
          0,
          target.getBoundingClientRect().top + startY - headerHeight - 8
        );

  if (window.history?.replaceState) {
    window.history.replaceState(null, "", `#${cleanId}`);
  }

  if (reducedMotion || Math.abs(targetY - startY) < 2) {
    window.scrollTo(0, targetY);
    return;
  }

  const cancelOnUserInput = () => {
    if (activeScrollAnimation) {
      activeScrollAnimation.stop();
      activeScrollAnimation = null;
    }
    cleanup();
  };

  const cleanup = () => {
    window.removeEventListener("wheel", cancelOnUserInput);
    window.removeEventListener("touchstart", cancelOnUserInput);
    window.removeEventListener("keydown", cancelOnUserInput);
  };

  window.addEventListener("wheel", cancelOnUserInput, { passive: true });
  window.addEventListener("touchstart", cancelOnUserInput, { passive: true });
  window.addEventListener("keydown", cancelOnUserInput, { passive: true });

  const controls = animate(startY, targetY, {
    duration: 0.85,
    ease: EDITORIAL_EASE,
    onUpdate: (latest) => {
      window.scrollTo(0, latest);
    },
    onComplete: () => {
      window.scrollTo(0, targetY);
      activeScrollAnimation = null;
      cleanup();
    },
  });

  activeScrollAnimation = controls;
}
