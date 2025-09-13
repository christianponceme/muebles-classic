import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Star } from "lucide-react"
import ImageCarousel from "@/components/image-carousel"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Cocinas de Melamina a Medida - Muebles Classic",
  description: "Diseñamos y fabricamos cocinas de melamina a medida. Diseños modernos, funcionales y con garantía en Cusco, Perú.",
}

export default function CocinasPage() {
  const whatsappNumber = "+51984221864"
  const whatsappMessage = "Hola, me interesa cotizar una cocina integral de melamina"
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  const kitchenImages = [
    "/modern-melamine-kitchen-with-island-and-cabinets.webp",
    "/m3.webp",
    "/cocina-moderna-melamina-blanca.webp",
    "/cocina-integral-melamina-madera.webp",
    "/cocina-melamina-con-isla-central.webp",
  ]

  const features = [
    "Diseño personalizado según tus medidas",
    "Melamina de alta resistencia",
    "Herrajes de primera calidad",
    "Instalación profesional incluida",
    "Garantía de 2 años",
    "Asesoramiento en diseño gratuito",
    "Múltiples acabados disponibles",
    "Optimización del espacio",
  ]

  const styles = [
    {
      name: "Moderno Minimalista",
      description: "Líneas limpias y colores neutros",
      image: "/cocina-minimalista-melamina.webp",
    },
    {
      name: "Clásico Contemporáneo",
      description: "Elegancia atemporal con toques modernos",
      image: "/cocina-cl-sica-melamina.webp",
    },
    {
      name: "Industrial Chic",
      description: "Combinación de melamina y elementos metálicos",
      image: "/cocina-industrial-melamina.webp",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="w-fit mx-auto">
            Cocinas Integrales
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-balance">
            Cocinas de <span className="text-primary">Melamina</span> a Medida
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transforma tu cocina en el corazón de tu hogar con nuestros diseños funcionales y modernos
          </p>
        </div>

        {/* Main Gallery */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <ImageCarousel images={kitchenImages} alt="Carrusel de imágenes de cocinas de melamina" autoPlay={true} autoPlayInterval={4000} />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">¿Por qué elegir nuestras cocinas?</h2>
            <p className="text-muted-foreground">
              Nuestras cocinas integrales de melamina combinan funcionalidad, durabilidad y estilo. Cada proyecto es
              único y diseñado específicamente para maximizar tu espacio y satisfacer tus necesidades.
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

        {/* Styles Section */}
        <section className="mb-16">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold">Estilos Disponibles</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Elige el estilo que mejor se adapte a tu personalidad y hogar
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {styles.map((style, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={style.image || "/placeholder.svg"}
                    alt={"Foto de " + style.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{style.name}</CardTitle>
                  <CardDescription>{style.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* Process Section */}
        <section className="mb-16">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold">Nuestro Proceso</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Desde la consulta inicial hasta la instalación final
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Consulta Inicial",
                description: "Evaluamos tu espacio y necesidades",
              },
              {
                step: "2",
                title: "Diseño 3D",
                description: "Creamos un diseño personalizado en 3D",
              },
              {
                step: "3",
                title: "Fabricación",
                description: "Construimos tu cocina con materiales premium",
              },
              {
                step: "4",
                title: "Instalación",
                description: "Instalamos profesionalmente en tu hogar",
              },
            ].map((process, index) => (
              <Card key={index} className="text-center p-6">
                <CardContent className="space-y-4">
                  <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto">
                    {process.step}
                  </div>
                  <h3 className="text-xl font-semibold">{process.title}</h3>
                  <p className="text-muted-foreground text-sm">{process.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="mb-16">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold">Clientes Satisfechos</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: "María González",
                content: "Mi cocina quedó espectacular. El diseño aprovecha cada centímetro y la calidad es excelente.",
                rating: 5,
              },
              {
                name: "Roberto Silva",
                content: "Profesionales desde el primer día. La instalación fue rápida y limpia. Muy recomendados.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card key={index} className="p-6">
                <CardContent className="space-y-4">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">"{testimonial.content}"</p>
                  <p className="font-semibold">{testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center space-y-6 bg-muted/30 rounded-lg p-12">
          <h2 className="text-3xl lg:text-4xl font-bold">¿Listo para tu Nueva Cocina?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Contáctanos hoy mismo para una cotización gratuita y diseño 3D de tu cocina ideal
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8" asChild>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                Cotizar por WhatsApp
              </a>
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent" asChild>
              <a href="tel:+51984221864">Llamar Ahora</a>
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
