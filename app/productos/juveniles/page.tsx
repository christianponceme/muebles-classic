import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle } from "lucide-react"
import ImageCarousel from "@/components/image-carousel"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Muebles Juveniles de Melamina - Muebles Classic",
  description: "Muebles juveniles de melamina a medida. Diseños modernos, funcionales y seguros para niños y jóvenes en Cusco, Perú.",
}

export default function JuvenilesPage() {
  const whatsappNumber = "+51984221864"
  const whatsappMessage = "Hola, me interesa cotizar muebles juveniles de melamina"
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  const youthImages = [
    "/colorful-melamine-youth-bedroom-furniture-set.webp",
    "/j1.webp?height=400&width=600",
    "/j2.webp?height=400&width=600",
    "/j3.webp?height=400&width=600",
    "/j4.webp?height=400&width=600",
  ]

  const features = [
    "Diseños coloridos y modernos",
    "Muebles que crecen con ellos",
    "Materiales seguros y no tóxicos",
    "Múltiples opciones de almacenamiento",
    "Resistente al uso intensivo",
    "Fácil mantenimiento y limpieza",
    "Configuraciones modulares",
    "Garantía de 2 años",
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="w-fit mx-auto">
            Muebles Juveniles
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-balance">
            Muebles <span className="text-primary">Juveniles</span> de Melamina
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Espacios funcionales y divertidos para jóvenes y niños
          </p>
        </div>

        {/* Main Gallery */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <ImageCarousel images={youthImages} alt="Carrusel de imágenes de muebles juveniles de melamina" autoPlay={true} autoPlayInterval={4000} />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Espacios que Inspiran</h2>
            <p className="text-muted-foreground">
              Nuestros muebles juveniles combinan funcionalidad, seguridad y diseño atractivo para crear espacios que
              acompañan el crecimiento y desarrollo de los jóvenes.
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
          <h2 className="text-3xl lg:text-4xl font-bold">Crea su Espacio Ideal</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Contáctanos para diseñar muebles juveniles perfectos para tu hijo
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
