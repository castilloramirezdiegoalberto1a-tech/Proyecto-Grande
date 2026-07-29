import { Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-white/10 py-12">
      <div className="max-w-content mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-display italic text-xl text-ivory">Valencia</p>
          <p className="text-xs tracking-wide text-ivory/50 mt-1">Paella &amp; Lasaña · Mexicali, B.C.</p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook de Paella y Lasaña Valencia"
            className="text-ivory/60 hover:text-gold transition-colors"
          >
            <Facebook size={18} />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de Paella y Lasaña Valencia"
            className="text-ivory/60 hover:text-gold transition-colors"
          >
            <Instagram size={18} />
          </a>
        </div>

        <div className="text-center md:text-right text-xs text-ivory/40 space-y-1">
          <p>© {new Date().getFullYear()} Paella y Lasaña Valencia. Todos los derechos reservados.</p>
          <p>
            <a href="#" className="hover:text-gold transition-colors">
              Aviso de privacidad
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
