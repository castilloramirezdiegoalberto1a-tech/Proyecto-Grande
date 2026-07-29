import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://www.paellaylasanavalencia.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Paella y Lasaña Valencia | Cocina Española en Mexicali",
    template: "%s | Paella y Lasaña Valencia",
  },
  description:
    "Paella y Lasaña Valencia: cocina española tradicional en Mexicali. Paella valenciana, paella mixta y lasañas caseras para pedidos, eventos y celebraciones. Pide por WhatsApp.",
  keywords: [
    "paella Mexicali",
    "lasaña Mexicali",
    "comida española Mexicali",
    "paella a domicilio",
    "eventos paella Mexicali",
    "restaurante español Mexicali",
  ],
  authors: [{ name: "Paella y Lasaña Valencia" }],
  openGraph: {
    title: "Paella y Lasaña Valencia | Cocina Española en Mexicali",
    description:
      "La auténtica paella y lasaña de Mexicali. Ingredientes frescos, recetas tradicionales, sabor inolvidable.",
    url: siteUrl,
    siteName: "Paella y Lasaña Valencia",
    images: [
      {
        url: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Paella valenciana recién preparada",
      },
    ],
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paella y Lasaña Valencia | Cocina Española en Mexicali",
    description:
      "La auténtica paella y lasaña de Mexicali. Ingredientes frescos, recetas tradicionales, sabor inolvidable.",
    images: ["https://images.unsplash.com/photo-1534080564583-6be75777b70a?q=80&w=1200&auto=format&fit=crop"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const restaurantSchema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Paella y Lasaña Valencia",
    servesCuisine: ["Spanish", "Italian"],
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mexicali",
      addressRegion: "Baja California",
      addressCountry: "MX",
    },
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?q=80&w=1200&auto=format&fit=crop",
    url: siteUrl,
    telephone: "+52-686-123-4567",
    menu: `${siteUrl}#platillos`,
    acceptsReservations: "True",
  };

  return (
    <html lang="es-MX" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
        />
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
