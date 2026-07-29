"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import RevealOnScroll from "./RevealOnScroll";
import { faqs } from "@/lib/data";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-24 md:py-32">
      <div className="max-w-content mx-auto px-6 lg:px-10 max-w-3xl">
        <RevealOnScroll className="mb-14">
          <p className="eyebrow mb-4">Preguntas frecuentes</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-charcoal leading-tight text-balance">
            Resolvemos tus dudas
          </h2>
        </RevealOnScroll>

        <div className="divide-y divide-charcoal/10 border-y border-charcoal/10">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <RevealOnScroll key={faq.question} delay={i * 0.05}>
                <div>
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 py-6 text-left"
                  >
                    <span className="font-display italic text-lg md:text-xl text-charcoal">
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="shrink-0 text-gold"
                    >
                      <Plus size={20} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-charcoal/70 leading-relaxed max-w-xl">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
