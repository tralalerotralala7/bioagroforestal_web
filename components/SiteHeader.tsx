"use client";

import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

const links = [
  { href: "#institucional", id: "institucional", label: "Institucional" },
  { href: "#operaciones", id: "operaciones", label: "Unidades de negocio" },
  { href: "#trayectoria", id: "trayectoria", label: "Proyectos" },
  { href: "#sustentabilidad", id: "sustentabilidad", label: "Sustentabilidad" },
  { href: "#contacto", id: "contacto", label: "Contacto" },
];

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setIsScrolled(y > 20);

      // Si el usuario está en el tramo superior del Hero, no resaltar sección todavía
      if (y < 220) {
        setActiveId("");
        return;
      }

      // Si está cerca del final de la página, activar Contacto
      const docHeight = document.documentElement.scrollHeight;
      if (window.innerHeight + y >= docHeight - 80) {
        setActiveId("contacto");
        return;
      }

      const probeY = y + Math.min(window.innerHeight * 0.32, 260);
      let current = "";

      for (const link of links) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + y;
        if (probeY >= top) {
          current = link.id;
        }
      }

      setActiveId(current);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  return (
    <header
      className={`site-header z-50${isScrolled ? " is-scrolled" : ""}`}
    >
      <div className="header-inner mx-auto flex max-w-7xl items-center justify-between px-6">
        <Link
          aria-label="Bioagroforestal, ir al inicio"
          className="brand"
          href="#inicio"
          onClick={() => {
            setIsOpen(false);
            setActiveId("");
          }}
        >
          <BrandLogo alt="" className="brand-logo" preload sizes="70px" />
          <span className="brand-caption-group">
            <span className="brand-caption">Bioagroforestal</span>
            <span className="brand-subcaption">Ingeniería y territorio</span>
          </span>
        </Link>

        <nav aria-label="Navegación principal" className="desktop-nav">
          {links.map((link) => {
            const isActive = activeId === link.id;
            return (
              <Link
                aria-current={isActive ? "location" : undefined}
                className={`nav-link${isActive ? " is-active" : ""}`}
                href={link.href}
                key={link.href}
                onClick={() => setActiveId(link.id)}
              >
                <span className="nav-link-label">{link.label}</span>
                {isActive && (
                  <motion.span
                    aria-hidden="true"
                    className="nav-active-indicator"
                    layoutId="activeNavIndicator"
                    transition={{
                      duration: 0.38,
                      ease: EDITORIAL_EASE,
                    }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <Link className="header-contact" href="#contacto">
          <span>Contacto comercial</span>
          <span aria-hidden="true" className="header-contact-arrow">
            ↗
          </span>
        </Link>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          className="menu-toggle"
          onClick={() => setIsOpen((open) => !open)}
          type="button"
        >
          {isOpen ? <X size={21} strokeWidth={1.75} /> : <Menu size={21} strokeWidth={1.75} />}
        </button>
      </div>

      <motion.span
        aria-hidden="true"
        className="header-progress-bar"
        style={{ scaleX: smoothProgress }}
      />

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.nav
            animate={{ opacity: 1, height: "auto" }}
            aria-label="Navegación móvil"
            className="mobile-nav"
            exit={{ opacity: 0, height: 0 }}
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
          >
            <div className="mobile-nav-inner">
              {links.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <Link
                    aria-current={isActive ? "location" : undefined}
                    className={isActive ? "is-active" : undefined}
                    href={link.href}
                    key={link.href}
                    onClick={() => {
                      setActiveId(link.id);
                      setIsOpen(false);
                    }}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span aria-hidden="true" className="mobile-active-dot" />
                    )}
                  </Link>
                );
              })}
              <Link
                className="mobile-contact"
                href="#contacto"
                onClick={() => setIsOpen(false)}
              >
                <span>Contacto comercial</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
