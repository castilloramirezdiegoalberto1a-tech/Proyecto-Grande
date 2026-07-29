import Image from "next/image";
import RevealOnScroll from "./RevealOnScroll";

const pillars = [
  {
    title: "Tradición",
    text: "Recetas heredadas de generación en generación, sin atajos ni sustitutos.",
  },
  {
    title: "Calidad",
    text: "Arroz bomba, azafrán español y proteínas seleccionadas cada semana.",
  },
  {
    title: "Pasión",
    text: "Cada paellera se cocina a fuego lento hasta lograr el socarrat perfecto.",
  },
];

export default function AboutUs() {
  return (
    <section id="quienes-somos" className="bg-ivory py-24 md:py-32">
      <div className="max-w-content mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <RevealOnScroll className="relative aspect-[4/5] w-full max-w-md mx-auto lg:mx-0 order-2 lg:order-1">
          <Image
            src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?q=80&w=1400&auto=format&fit=crop"
            alt="Chef preparando paella artesanalmente en cocina tradicional"
            fill
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-cover rounded-sm shadow-card"
          />
          <div className="absolute -bottom-6 -left-6 hidden sm:block bg-wine text-ivory px-6 py-5 rounded-sm shadow-card max-w-[220px]">
            <p className="font-display italic text-2xl leading-none">+15</p>
            <p className="text-xs tracking-wide mt-1 text-ivory/85">
              años preparando recetas españolas en Mexicali
            </p>
          </div>
        </RevealOnScroll>

        <div className="order-1 lg:order-2">
          <RevealOnScroll>
            <p className="eyebrow mb-4">Quiénes somos</p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-charcoal leading-tight text-balance">
              Un pedazo de Valencia, cocinado a fuego lento en Mexicali
            </h2>
          </RevealOnScroll>

          <RevealOnScroll delay={0.15}>
            <p className="mt-6 text-charcoal/75 leading-relaxed">
              Nacimos de una receta familiar traída desde España y del gusto por
              cocinar despacio, como debe ser. Cada paella se prepara al momento
              sobre paellera de hierro y cada lasaña se arma en capas, con
              bechamel casera y horas de cocción. No usamos atajos: usamos
              ingredientes frescos, técnica tradicional y el mismo cuidado con
              el que cocinaríamos para nuestra propia familia.
            </p>
          </RevealOnScroll>

          <div className="mt-10 grid sm:grid-cols-3 gap-6">
            {pillars.map((pillar, i) => (
              <RevealOnScroll key={pillar.title} delay={0.2 + i * 0.1}>
                <div className="border-t border-gold/40 pt-4">
                  <h3 className="font-display italic text-lg text-wine">{pillar.title}</h3>
                  <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">{pillar.text}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
