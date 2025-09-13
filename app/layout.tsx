import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"
import Chatbot from "@/components/chatbot"


export const metadata: Metadata = {
  title: "Muebles Classic - Muebles de Melamina a Medida | Cusco, Perú",
  description:
    "Fabricamos muebles de melamina de alta calidad: cocinas integrales, closets, oficinas, baños y más. Diseño 3D gratuito, instalación incluida y 2 años de garantía en Cusco, Perú.",
  keywords: "muebles melamina, cocinas integrales, closets, muebles oficina, carpintería, Cusco, Perú, diseño 3D",
  authors: [{ name: "Muebles Classic" }],
  creator: "Muebles Classic",
  publisher: "Muebles Classic",
  robots: "index, follow",
  alternates: {
    canonical: "https://Muebles Classic.com",
  },
  openGraph: {
    title: "Muebles Classic - Muebles de Melamina a Medida",
    description:
      "Transformamos tus espacios con muebles de melamina de alta calidad. Diseño personalizado, instalación profesional y garantía de 2 años.",
    url: "https://Muebles Classic.com",
    siteName: "Muebles Classic",
    locale: "es_PE",
    type: "website",
    images: [
      {
        url: "/modern-melamine-kitchen-cabinet-with-clean-lines-a.webp",
        width: 1200,
        height: 630,
        alt: "Muebles de melamina Muebles Classic - Cocinas integrales",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muebles Classic - Muebles de Melamina a Medida",
    description: "Muebles de melamina de alta calidad con diseño personalizado en Cusco, Perú",
  },
  viewport: "width=device-width, initial-scale=1",
  generator: "Next.js",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Muebles Classic",
              description:
                "Fabricamos muebles de melamina de alta calidad: cocinas integrales, closets, oficinas, baños y más.",
              url: "https://Muebles Classic.com",
              telephone: "+51984221864",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Cusco",
                addressCountry: "PE",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: -12.0464,
                longitude: -77.0428,
              },
              openingHours: "Mo-Sa 08:00-18:00",
              priceRange: "$$",
              serviceArea: {
                "@type": "City",
                name: "Cusco",
              },
            }),
          }}
        />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <ScrollToTop />
          <Navigation />
          <main className="pt-16">{children}</main>

          <Footer />
          <Analytics />
          <Chatbot />
        </Suspense>
      </body>
    </html>
  )
}
