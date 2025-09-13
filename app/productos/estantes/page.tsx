import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle } from "lucide-react"
import ImageCarousel from "@/components/image-carousel"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Estantes y Bibliotecas de Melamina - Muebles Classic",
  description: "Estantes y bibliotecas de melamina a medida. Diseños modernos y funcionales para organizar tus libros y objetos decorativos en Cusco, Perú.",
}

export default function EstantesPage() {
  const whatsappNumber = "+51984221864"
  const whatsappMessage = "Hola, me interesa cotizar estantes de melamina"
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  const shelfImages = [
    "/tall-melamine-bookshelf-with-books-and-decor.webp",
    "/estantes-melamina-moderno.webp",
    { src: "/e1.webp?height=400&width=600" },
    { src: "/e4.webp?height=400&width=600" },
    { src: "/e2.webp?height=300&width=600", zoom: true },
    { src: "/e3.webp?height=400&width=600", zoom: true },
  ]

  const features = [
    "Diseños modulares y expandibles",
    "Capacidad de carga superior",
    "Múltiples configuraciones disponibles",
    "Acabados en diversos colores",
    "Instalación profesional incluida",
    "Garantía de 2 años",
    "Optimización del espacio vertical",
    "Resistente y duradero",
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="w-fit mx-auto">
            Estantes y Bibliotecas
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-balance">
            Estantes de <span className="text-primary">Melamina</span> Funcionales
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Organiza y exhibe tus libros y objetos decorativos con estilo
          </p>
        </div>

        {/* Main Gallery */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <ImageCarousel images={shelfImages} alt="Carrusel de imágenes de estantes de melamina" autoPlay={true} autoPlayInterval={4000} />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Organización Inteligente</h2>
            <p className="text-muted-foreground">
              Nuestros estantes y bibliotecas aprovechan el espacio vertical de manera eficiente, ofreciendo soluciones
              de almacenamiento que combinan funcionalidad y diseño.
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
          <h2 className="text-3xl lg:text-4xl font-bold">Organiza con Estilo</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Contáctanos para diseñar los estantes perfectos para tu espacio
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
