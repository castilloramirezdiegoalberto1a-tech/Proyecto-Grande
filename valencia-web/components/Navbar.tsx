"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PaelleraProgress from "./PaelleraProgress";
import { whatsappLink } from "@/lib/data";

const links = [
  { href: "#quienes-somos", label: "Quiénes somos" },
  { href: "#platillos", label: "Platillos" },
  { href: "#servicios", label: "Servicios" },
  { href: "#galeria", label: "Galería" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
        scrolled ? "bg-ivory/90 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="max-w-content mx-auto flex items-center justify-between px-6 lg:px-10 py-4">
        <a href="#inicio" className="flex items-center gap-2">
          <span
            className={`font-display italic text-xl md:text-2xl tracking-wide ${
              scrolled ? "text-wine" : "text-white"
            }`}
          >
            Valencia
          </span>
          <span
            className={`hidden sm:inline text-[0.65rem] tracking-[0.2em] uppercase ${
              scrolled ? "text-charcoal/60" : "text-white/70"
            }`}
          >
            Paella &amp; Lasaña
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`text-sm tracking-wide transition-colors hover:text-gold ${
                  scrolled ? "text-charcoal" : "text-white"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-4">
          <PaelleraProgress />
          <a
            href={whatsappLink("Hola, me gustaría hacer un pedido.")}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-wine hover:bg-wine-dark text-ivory text-sm tracking-wide px-5 py-2.5 rounded-full transition-colors"
          >
            Pedir por WhatsApp
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          className={`lg:hidden flex flex-col gap-1.5 p-2 ${scrolled ? "text-charcoal" : "text-white"}`}
        >
          <span className={`block h-px w-6 bg-current transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-px w-6 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`block h-px w-6 bg-current transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="lg:hidden bg-ivory border-t border-gold/20"
        >
          <ul className="flex flex-col px-6 py-4 gap-4">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-charcoal text-sm tracking-wide"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <a
              href={whatsappLink("Hola, me gustaría hacer un pedido.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-wine text-ivory text-sm text-center tracking-wide px-5 py-2.5 rounded-full"
            >
              Pedir por WhatsApp
            </a>
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}
