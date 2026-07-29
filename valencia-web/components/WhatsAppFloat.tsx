"use client";

import { motion } from "framer-motion";
import { whatsappLink } from "@/lib/data";

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={whatsappLink("Hola, me gustaría hacer un pedido.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pedir por WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.06 }}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] shadow-card"
    >
      <svg viewBox="0 0 32 32" width="26" height="26" fill="white" aria-hidden="true">
        <path d="M16.001 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.6 4.44 1.73 6.37L3.2 28.8l6.6-1.7a12.74 12.74 0 0 0 6.2 1.6h.001c7.06 0 12.8-5.74 12.8-12.8s-5.74-12.7-12.8-12.7zm0 23.34h-.001a10.5 10.5 0 0 1-5.36-1.47l-.385-.228-3.917 1.01 1.04-3.82-.25-.393a10.5 10.5 0 0 1-1.62-5.62c0-5.82 4.74-10.55 10.56-10.55 2.82 0 5.47 1.1 7.46 3.1a10.47 10.47 0 0 1 3.09 7.46c0 5.82-4.74 10.55-10.55 10.55zm5.78-7.9c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.5-2.55-1.58-.94-.84-1.58-1.88-1.76-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.53-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.1-1.12 2.67 0 1.57 1.15 3.09 1.31 3.3.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.67.77.24 1.46.21 2.01.13.61-.09 1.88-.77 2.15-1.51.27-.74.27-1.37.19-1.51-.08-.13-.29-.21-.61-.37z" />
      </svg>
    </motion.a>
  );
}
