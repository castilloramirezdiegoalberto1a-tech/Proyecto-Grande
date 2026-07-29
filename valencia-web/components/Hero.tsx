"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { whatsappLink } from "@/lib/data";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden flex items-end"
    >
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1534080564583-6be75777b70a?q=80&w=2400&auto=format&fit=crop"
          alt="Paella valenciana recién preparada, humeante, sobre paellera tradicional"
          fill
          priority
          sizes="100vw"
          className="object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-charcoal/20" />
        <div className="absolute inset-0 bg-charcoal/10" />
      </motion.div>

      <div className="max-w-content mx-auto w-full px-6 lg:px-10 pb-20 md:pb-28">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="eyebrow text-gold-light mb-5"
        >
          Cocina española · Mexicali
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] max-w-3xl text-balance"
        >
          La auténtica paella y lasaña de Mexicali
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-6 text-white/85 text-lg md:text-xl max-w-xl font-light"
        >
          Ingredientes frescos. Recetas tradicionales. Sabor inolvidable.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          style={{ opacity }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <a
            href={whatsappLink("Hola, me gustaría hacer un pedido.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-wine hover:bg-wine-dark text-ivory px-8 py-4 rounded-full text-sm tracking-wide transition-colors"
          >
            Pedir por WhatsApp
          </a>
          <a
            href="#platillos"
            className="inline-flex items-center justify-center border border-white/40 hover:border-gold hover:text-gold text-white px-8 py-4 rounded-full text-sm tracking-wide transition-colors"
          >
            Ver menú
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-6 right-6 lg:right-10 hidden md:flex items-center gap-2 text-white/70"
      >
        <span className="w-8 h-px bg-white/40" />
        <span className="text-xs tracking-[0.2em] uppercase">Desliza</span>
      </motion.div>
    </section>
  );
}
