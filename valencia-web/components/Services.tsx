import { UtensilsCrossed, Sparkles, Home, Briefcase, Cake, Star } from "lucide-react";
import RevealOnScroll from "./RevealOnScroll";
import { services } from "@/lib/data";

const icons: Record<string, React.ElementType> = {
  bowl: UtensilsCrossed,
  sparkles: Sparkles,
  home: Home,
  briefcase: Briefcase,
  cake: Cake,
  star: Star,
};

export default function Services() {
  return (
    <section id="servicios" className="bg-charcoal py-24 md:py-32">
      <div className="max-w-content mx-auto px-6 lg:px-10">
        <RevealOnScroll className="max-w-2xl mb-16">
          <p className="eyebrow mb-4 !text-gold-light">Servicios</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-ivory leading-tight text-balance">
            Para cada ocasión, una mesa preparada con cuidado
          </h2>
        </RevealOnScroll>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
          {services.map((service, i) => {
            const Icon = icons[service.icon];
            return (
              <RevealOnScroll key={service.title} delay={i * 0.06} className="bg-charcoal p-8 md:p-10">
                <Icon className="text-gold" size={28} strokeWidth={1.4} />
                <h3 className="mt-6 font-display italic text-xl text-ivory">{service.title}</h3>
                <p className="mt-3 text-ivory/60 text-sm leading-relaxed">{service.description}</p>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
