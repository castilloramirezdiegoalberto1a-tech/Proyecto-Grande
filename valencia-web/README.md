# Paella y Lasaña Valencia — Sitio Web

Sitio web premium para **Paella y Lasaña "Valencia"** (Mexicali, B.C.), construido con Next.js 14 (App Router), TypeScript, Tailwind CSS y Framer Motion.

## Cómo ejecutarlo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Para producción:

```bash
npm run build
npm start
```

## Antes de publicar — reemplaza estos datos

1. **Número de WhatsApp**: edita `lib/data.ts` → constante `WHATSAPP_NUMBER` (formato `52` + 10 dígitos, sin espacios ni signos).
2. **Fotografías**: todas las imágenes usan URLs de Unsplash como marcador de posición. Reemplázalas por fotografía real del negocio:
   - `components/Hero.tsx`
   - `components/AboutUs.tsx`
   - `lib/data.ts` (array `dishes`, campo `image`)
   - `components/Gallery.tsx` (array `images`)
   - `app/layout.tsx` (imágenes de Open Graph / Twitter Card)

   Puedes usar imágenes propias colocándolas en `public/images/` y referenciándolas como `/images/tu-foto.jpg`, o mantener imágenes remotas (agrega el dominio en `next.config.js` → `images.remotePatterns`).
3. **Dirección, horario y redes sociales**: edita `components/Contact.tsx` y `components/Footer.tsx`.
4. **Mapa**: el iframe de `components/Contact.tsx` usa una búsqueda genérica de "Mexicali". Reemplaza el `src` por el enlace de "Insertar mapa" de Google Maps para la ubicación exacta del negocio.
5. **Menú, servicios, testimonios y preguntas frecuentes**: todo el contenido vive en `lib/data.ts` para editarse en un solo lugar.
6. **Dominio real**: reemplaza `https://www.paellaylasanavalencia.com` en `app/layout.tsx`, `app/sitemap.ts` y `app/robots.ts` por el dominio definitivo.

## Estructura del proyecto

```
app/
  layout.tsx      → metadatos SEO, fuentes, schema.org
  page.tsx        → ensambla todas las secciones
  globals.css     → estilos base y utilidades de marca
  sitemap.ts       → sitemap.xml automático
  robots.ts        → robots.txt automático
components/
  Navbar.tsx, Hero.tsx, AboutUs.tsx, MenuSection.tsx,
  Services.tsx, Gallery.tsx, Testimonials.tsx,
  HowToOrder.tsx, FAQ.tsx, Contact.tsx, Footer.tsx,
  WhatsAppFloat.tsx, PaelleraProgress.tsx, RevealOnScroll.tsx
lib/
  data.ts         → todo el contenido editable (menú, servicios, testimonios, FAQ)
```

## Identidad visual

- **Colores**: rojo vino `#6E0C1D`, dorado `#C6A15B`, marfil `#F6EFE4`, gris carbón `#26221E`.
- **Tipografía**: Fraunces (display, con cursiva para acentos) + Inter (texto). Se cargan automáticamente con `next/font`.
- **Elemento de firma**: un aro dorado en la barra de navegación que se llena conforme el usuario recorre la página, evocando el borde dorado (socarrat) de una paellera. Las tarjetas de "Cómo hacer un pedido" están diseñadas como comandas de cocina, con bordes punteados y muescas laterales.

## Accesibilidad

- Todas las imágenes tienen texto alternativo descriptivo.
- Contraste de color verificado sobre fondos oscuros y claros.
- Estados de foco visibles (`:focus-visible`) en color dorado de marca.
- Se respeta `prefers-reduced-motion` para desactivar animaciones si el usuario lo solicita en su sistema.
