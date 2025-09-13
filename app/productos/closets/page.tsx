import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle } from "lucide-react"
import ImageCarousel from "@/components/image-carousel"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Closets y Vestidores de Melamina - Muebles Classic",
  description: "Diseño y fabricación de closets y vestidores de melamina a medida. Optimiza tu espacio con estilo y funcionalidad en Cusco, Perú.",
}

export default function ClosetsPage() {
  const whatsappNumber = "+51984221864"
  const whatsappMessage = "Hola, me interesa cotizar un closet de melamina"
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  const closetImages = [
    "/organized-melamine-closet-with-shelves-and-drawers.webp", // Example: Modern closet with shelves and drawers
    "/closet-melamina-moderno-organizado.webp", // Example: Modern organized melamine closet
    "/vestidor-melamina-amplio.webp", // Example: Spacious melamine walk-in closet
    "/closet-esquinero-melamina.webp", // Example: Corner melamine closet
    "/closet-empotrado-melamina.webp", // Example: Built-in melamine closet
    "/closet-juvenil-melamina-colorido.webp", // Example: Colorful youth melamine closet
  ]

  const features = [
    "Diseño personalizado según tu espacio",
    "Sistemas de organización inteligente",
    "Melamina resistente y duradera",
    "Herrajes y rieles de calidad premium",
    "Instalación profesional incluida",
    "Garantía de 2 años",
    "Múltiples acabados y colores",
    "Optimización máxima del espacio",
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="w-fit mx-auto">
            Closets y Vestidores
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-balance">
            Closets de <span className="text-primary">Melamina</span> Organizados
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Maximiza tu espacio con nuestros sistemas de almacenamiento inteligentes y funcionales
          </p>
        </div>

        {/* Main Gallery */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <ImageCarousel images={closetImages} alt="Carrusel de imágenes de closets de melamina" autoPlay={true} autoPlayInterval={4000} />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Organización Perfecta</h2>
            <p className="text-muted-foreground">
              Nuestros closets y vestidores están diseñados para aprovechar cada centímetro disponible, ofreciendo
              soluciones de almacenamiento que se adaptan a tu estilo de vida y necesidades específicas.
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

        {/* Types Section */}
        <section className="mb-16">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold">Tipos de Closets</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Soluciones para cada espacio y necesidad</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Closet Empotrado",
                description: "Aprovecha espacios entre paredes",
                image: "/closet-empotrado-melamina.webp",
              },
              {
                name: "Vestidor Walk-in",
                description: "Espacios amplios de vestidor completo",
                image: "/vestidor-walk-in-melamina.webp",
              },
              {
                name: "Closet Esquinero",
                description: "Optimiza las esquinas de tu habitación",
                image: "/closet-esquinero-melamina.webp",
              },
            ].map((type, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={type.image || "/placeholder.svg"}
                    alt={"Foto de " + type.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{type.name}</CardTitle>
                  <CardDescription>{type.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center space-y-6 bg-muted/30 rounded-lg p-12">
          <h2 className="text-3xl lg:text-4xl font-bold">Organiza tu Espacio Hoy</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Contáctanos para diseñar el closet perfecto para tu hogar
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
