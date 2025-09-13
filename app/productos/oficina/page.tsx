import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle } from "lucide-react"
import ImageCarousel from "@/components/image-carousel"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Muebles de Oficina de Melamina - Muebles Classic",
  description: "Muebles de oficina de melamina a medida. Diseños ergonómicos y profesionales para crear espacios de trabajo productivos en Cusco, Perú.",
}

export default function OficinaPage() {
  const whatsappNumber = "+51984221864"
  const whatsappMessage = "Hola, me interesa cotizar muebles de oficina de melamina"
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  const officeImages = [
    "/modern-melamine-office-desk-with-storage.webp",
    "/escritorio-oficina-melamina-moderno.webp",
    "/muebles-oficina-melamina-completos.webp",
    "/escritorio-oficina-melamina-minimalista.webp",
    "/escritorio-oficina-melamina-ejecutivo.webp",
    "/escritorio-oficina-melamina-en-L.webp",
  ]

  const features = [
    "Diseño ergonómico para mayor productividad",
    "Melamina resistente al uso intensivo",
    "Múltiples opciones de almacenamiento",
    "Gestión de cables integrada",
    "Instalación profesional incluida",
    "Garantía de 2 años",
    "Acabados profesionales",
    "Configuraciones modulares",
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="w-fit mx-auto">
            Muebles de Oficina
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-balance">
            Oficinas de <span className="text-primary">Melamina</span> Profesionales
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Crea espacios de trabajo productivos y elegantes con nuestros muebles de oficina
          </p>
        </div>

        {/* Main Gallery */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <ImageCarousel images={officeImages} alt="Carrusel de imágenes de muebles de oficina de melamina" autoPlay={true} autoPlayInterval={4000} />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Productividad y Estilo</h2>
            <p className="text-muted-foreground">
              Nuestros muebles de oficina combinan funcionalidad, ergonomía y diseño profesional para crear espacios de
              trabajo que inspiran productividad y reflejan profesionalismo.
            </p>
            <div className="grid grid-cols-1 gap-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <section className="text-center space-y-6 bg-muted/30 rounded-lg p-12">
          <h2 className="text-3xl lg:text-4xl font-bold">Mejora tu Espacio de Trabajo</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Contáctanos para diseñar la oficina perfecta para tu negocio
          </p>
          <Button size="lg" className="text-lg px-8" asChild>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Cotizar por WhatsApp
            </a>
          </Button>
        </section>
      </div>
    </div>
  )
}
