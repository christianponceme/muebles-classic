import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle } from "lucide-react"
import ImageCarousel from "@/components/image-carousel"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Muebles de Baño de Melamina - Muebles Classic",
  description: "Muebles de baño de melamina resistentes a la humedad. Diseños modernos y funcionales en Cusco, Perú.",
}

export default function BanosPage() {
  const whatsappNumber = "+51984221864"
  const whatsappMessage = "Hola, me interesa cotizar muebles de baño de melamina"
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  const bathroomImages = [
    "/melamine-bathroom-vanity-with-mirror-and-storage.webp",
    "/mueble-bano-melamina-moderno.webp",
    "/mueble-bano-melamina-minimalista.webp",
    "/mueble-bano-melamina-con-lavabo.webp",
    "/mueble-bano-melamina-flotante.webp",
  ]

  const features = [
    "Melamina resistente a la humedad",
    "Tratamiento especial anti-agua",
    "Diseños funcionales y elegantes",
    "Múltiples opciones de almacenamiento",
    "Instalación profesional incluida",
    "Garantía de 2 años",
    "Fácil mantenimiento y limpieza",
    "Acabados impermeables",
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="w-fit mx-auto">
            Muebles de Baño
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-balance">
            Baños de <span className="text-primary">Melamina</span> Resistentes
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Muebles de baño resistentes a la humedad con estilo y funcionalidad
          </p>
        </div>

        {/* Main Gallery */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <ImageCarousel images={bathroomImages} alt="Carrusel de imágenes de muebles de baño de melamina" autoPlay={true} autoPlayInterval={4000} />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Resistencia y Estilo</h2>
            <p className="text-muted-foreground">
              Nuestros muebles de baño están especialmente tratados para resistir la humedad y el uso diario,
              manteniendo su belleza y funcionalidad por años.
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
          <h2 className="text-3xl lg:text-4xl font-bold">Renueva tu Baño</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Contáctanos para diseñar muebles de baño perfectos para tu hogar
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
