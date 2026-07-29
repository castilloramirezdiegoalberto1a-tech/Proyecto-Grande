import RevealOnScroll from "./RevealOnScroll";
import { steps } from "@/lib/data";

export default function HowToOrder() {
  return (
    <section className="bg-ivory py-24 md:py-32">
      <div className="max-w-content mx-auto px-6 lg:px-10">
        <RevealOnScroll className="max-w-2xl mb-16">
          <p className="eyebrow mb-4">Cómo hacer un pedido</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-charcoal leading-tight text-balance">
            Tan sencillo como escribirnos
          </h2>
        </RevealOnScroll>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <RevealOnScroll key={step.title} delay={i * 0.1}>
              <div className="comanda px-6 py-8">
                <p className="eyebrow !text-wine">{step.label}</p>
                <h3 className="mt-3 font-display italic text-xl text-charcoal">{step.title}</h3>
                <div className="gold-rule my-4" />
                <p className="text-sm text-charcoal/70 leading-relaxed">{step.description}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
