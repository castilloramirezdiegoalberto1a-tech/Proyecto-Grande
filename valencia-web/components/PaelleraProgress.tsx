"use client";

import { motion, useScroll } from "framer-motion";

/**
 * Anillo de progreso de scroll inspirado en el borde de una paellera.
 * Es el elemento de firma de la página: un aro dorado que se va
 * "llenando" a medida que el usuario recorre el sitio, como el
 * dorado que se forma en el borde de la paella al cocinarse.
 */
export default function PaelleraProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      className="rotate-[-90deg]"
      aria-hidden="true"
    >
      <circle
        cx="20"
        cy="20"
        r="17"
        fill="none"
        stroke="rgba(198,161,91,0.25)"
        strokeWidth="2"
      />
      <motion.circle
        cx="20"
        cy="20"
        r="17"
        fill="none"
        stroke="#C6A15B"
        strokeWidth="2"
        strokeLinecap="round"
        style={{
          pathLength: scrollYProgress,
        }}
      />
    </svg>
  );
}
