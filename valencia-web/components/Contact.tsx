import { MapPin, Clock, Phone, Facebook } from "lucide-react";
import RevealOnScroll from "./RevealOnScroll";
import { whatsappLink } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contacto" className="bg-charcoal py-24 md:py-32">
      <div className="max-w-content mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 lg:gap-20">
        <div>
          <RevealOnScroll>
            <p className="eyebrow mb-4 !text-gold-light">Contacto</p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-ivory leading-tight text-balance">
              Te esperamos en Mexicali
            </h2>
          </RevealOnScroll>

          <RevealOnScroll delay={0.15} className="mt-10 space-y-6">
            <div className="flex items-start gap-4">
              <MapPin className="text-gold shrink-0 mt-1" size={20} />
              <div>
                <p className="text-ivory">Dirección</p>
                <p className="text-ivory/60 text-sm mt-1">
                  Av. Reforma 1234, Col. Centro, Mexicali, Baja California, México
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Clock className="text-gold shrink-0 mt-1" size={20} />
              <div>
                <p className="text-ivory">Horario</p>
                <p className="text-ivory/60 text-sm mt-1">
                  Martes a domingo · 1:00 pm – 9:00 pm
                  <br />
                  Lunes cerrado
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="text-gold shrink-0 mt-1" size={20} />
              <div>
                <p className="text-ivory">WhatsApp</p>
                <a
                  href={whatsappLink("Hola, me gustaría hacer un pedido.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory/60 text-sm mt-1 hover:text-gold transition-colors"
                >
                  +52 686 123 4567
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Facebook className="text-gold shrink-0 mt-1" size={20} />
              <div>
                <p className="text-ivory">Facebook</p>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory/60 text-sm mt-1 hover:text-gold transition-colors"
                >
                  /PaellaYLasanaValencia
                </a>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.25}>
            <a
              href={whatsappLink("Hola, me gustaría hacer un pedido.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center mt-10 bg-wine hover:bg-wine-dark text-ivory px-8 py-4 rounded-full text-sm tracking-wide transition-colors"
            >
              Pedir por WhatsApp
            </a>
          </RevealOnScroll>
        </div>

        <RevealOnScroll delay={0.15} className="relative w-full min-h-[360px] rounded-sm overflow-hidden shadow-card">
          <iframe
            title="Ubicación de Paella y Lasaña Valencia en Mexicali"
            className="absolute inset-0 w-full h-full grayscale contrast-125"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Mexicali,Baja+California,Mexico&output=embed"
          />
        </RevealOnScroll>
      </div>
    </section>
  );
}
