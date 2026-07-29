"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import RevealOnScroll from "./RevealOnScroll";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="opiniones" className="bg-white py-24 md:py-32">
      <div className="max-w-content mx-auto px-6 lg:px-10">
        <RevealOnScroll className="max-w-2xl mb-16">
          <p className="eyebrow mb-4">Opiniones</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-charcoal leading-tight text-balance">
            Lo que dicen quienes ya probaron Valencia
          </h2>
        </RevealOnScroll>

        <div className="relative max-w-2xl mx-auto">
          <div className="relative min-h-[240px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.figure
                key={index}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="w-full text-center bg-ivory rounded-sm px-8 py-12 shadow-card"
              >
                <div className="flex justify-center gap-1 mb-5" aria-hidden="true">
                  {Array.from({ length: testimonials[index].rating }).map((_, i) => (
                    <Star key={i} size={16} className="fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="font-display italic text-xl md:text-2xl text-charcoal leading-relaxed text-balance">
                  “{testimonials[index].text}”
                </blockquote>
                <figcaption className="mt-6 text-sm tracking-wide text-charcoal/60">
                  {testimonials[index].name}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              aria-label="Testimonio anterior"
              className="p-2 rounded-full border border-charcoal/15 hover:border-gold hover:text-gold transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Ir al testimonio ${i + 1}`}
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    i === index ? "bg-gold" : "bg-charcoal/20"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Siguiente testimonio"
              className="p-2 rounded-full border border-charcoal/15 hover:border-gold hover:text-gold transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
