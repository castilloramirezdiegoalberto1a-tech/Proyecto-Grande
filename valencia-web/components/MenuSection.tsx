import Image from "next/image";
import RevealOnScroll from "./RevealOnScroll";
import { dishes, whatsappLink } from "@/lib/data";

export default function MenuSection() {
  return (
    <section id="platillos" className="bg-white py-24 md:py-32">
      <div className="max-w-content mx-auto px-6 lg:px-10">
        <RevealOnScroll className="max-w-2xl mb-16">
          <p className="eyebrow mb-4">Nuestros platillos</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-charcoal leading-tight text-balance">
            El menú que trae Valencia a tu mesa
          </h2>
        </RevealOnScroll>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {dishes.map((dish, i) => (
            <RevealOnScroll key={dish.id} delay={i * 0.1}>
              <article className="group relative overflow-hidden rounded-sm shadow-card">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={`${dish.name} — ${dish.description}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/10 to-transparent" />
                  <span className="absolute top-4 right-4 bg-ivory/90 text-wine text-xs tracking-wide px-3 py-1.5 rounded-full">
                    {dish.price}
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                  <h3 className="font-display italic text-2xl md:text-3xl text-white">
                    {dish.name}
                  </h3>
                  <p className="mt-2 text-white/80 text-sm leading-relaxed max-w-md">
                    {dish.description}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {dish.ingredients.slice(0, 4).map((ing) => (
                      <li
                        key={ing}
                        className="text-[0.7rem] tracking-wide uppercase text-gold-light/90 border border-gold/40 rounded-full px-2.5 py-1"
                      >
                        {ing}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={whatsappLink(`Hola, quiero pedir ${dish.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-ivory text-sm tracking-wide border-b border-gold pb-0.5 hover:text-gold transition-colors"
                  >
                    Pedir
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
