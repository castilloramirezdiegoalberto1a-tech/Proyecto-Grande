"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import RevealOnScroll from "./RevealOnScroll";

const images = [
  {
    src: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?q=80&w=1400&auto=format&fit=crop",
    alt: "Paella valenciana servida en paellera tradicional",
    span: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1626100846395-3d0a5b8f6d1f?q=80&w=1200&auto=format&fit=crop",
    alt: "Paella mixta con mariscos frescos",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1619895092538-128341789043?q=80&w=1200&auto=format&fit=crop",
    alt: "Lasaña tradicional recién horneada",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1477764354477-069a3116a0a3?q=80&w=1400&auto=format&fit=crop",
    alt: "Ingredientes frescos sobre mesa de madera",
    span: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop",
    alt: "Mesa servida para evento especial",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1543353071-873f17a7a088?q=80&w=1200&auto=format&fit=crop",
    alt: "Detalle de arroz socarrat en paellera",
    span: "",
  },
];

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="galeria" className="bg-ivory py-24 md:py-32">
      <div className="max-w-content mx-auto px-6 lg:px-10">
        <RevealOnScroll className="max-w-2xl mb-16">
          <p className="eyebrow mb-4">Galería</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-charcoal leading-tight text-balance">
            Momentos que se sirven en la mesa
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[160px] md:auto-rows-[200px] gap-3 md:gap-4">
          {images.map((img, i) => (
            <RevealOnScroll key={img.src} delay={i * 0.05} className={img.span}>
              <button
                onClick={() => setActive(i)}
                className="relative w-full h-full overflow-hidden rounded-sm group"
                aria-label={`Ampliar imagen: ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors" />
              </button>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-charcoal/95 flex items-center justify-center p-6"
            onClick={() => setActive(null)}
          >
            <button
              onClick={() => setActive(null)}
              aria-label="Cerrar imagen"
              className="absolute top-6 right-6 text-white/80 hover:text-gold"
            >
              <X size={28} />
            </button>
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="relative w-full max-w-3xl aspect-[4/3]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={images[active].src}
                alt={images[active].alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
