import type { Metadata } from "next"
import ImageCarousel from "@/components/image-carousel"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Phone } from "lucide-react"


export const metadata: Metadata = {
  title: "Trabajos en Madera - Puertas, Reposteros y Muebles | Muebles Classic",
  description:
    "Especialistas en trabajos de carpintería en madera: puertas sólidas, contraplacadas, reposteros, camas, cunas y camarotes. Calidad artesanal en Cusco, Perú.",
  keywords:
    "trabajos madera, puertas sólidas, puertas contraplacadas, reposteros, camas madera, cunas, camarotes, carpintería Cusco",
  openGraph: {
    title: "Trabajos en Madera - Muebles Classic",
    description: "Especialistas en carpintería: puertas, reposteros, camas y más trabajos en madera de calidad.",
  },
}

const woodWorkCategories = [
  {
    title: "Puertas Sólidas",
    description: "Puertas de madera maciza con acabados de primera calidad",
    images: [
      "/puerta-solida-cedro.webp",
      "/puerta-solida-caoba.webp",
      "/puerta-solida-nogal.webp",
      "/puerta-solida-roble.webp",
    ],
  },
  {
    title: "Puertas Contraplacadas",
    description: "Puertas contraplacadas con diseños modernos y tradicionales",
    images: [
      "/puerta-contraplacada-moderna.webp",
      "/puerta-contraplacada-clasica.webp",
      "/puerta-contraplacada-minimalista.webp",
      "/puerta-contraplacada-rustica.webp",
    ],
  },
  {
    title: "Reposteros",
    description: "Reposteros de madera para cocina con diseño funcional",
    images: [
      "/repostero-madera-clasico.webp",
      "/repostero-madera-moderno.webp",
      "/repostero-madera-rustico.webp",
      "/repostero-madera-colonial.webp",
    ],
  },
  {
    title: "Camas, Cunas y Camarotes",
    description: "Muebles de dormitorio en madera para toda la familia",
    images: [
      "/cama-matrimonial-madera.webp",
      "/cuna-madera-bebe.webp",
      "/camarote-madera-ninos.webp",
      "/cama-individual-madera.webp",
    ],
  },
]

export default function TrabajosEnMadera() {
  const whatsappMessage =
    "Hola, me interesa conocer más sobre sus trabajos en madera. ¿Podrían enviarme información y cotización?"
  const whatsappUrl = `https://wa.me/51984221864?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-primary/10">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-800 mb-6 text-balance">
            Trabajos en <span className="text-primary">Madera</span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto text-pretty">
            Especialistas en carpintería artesanal. Creamos puertas, reposteros y muebles de madera con la más alta
            calidad y acabados excepcionales.
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3" asChild>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Phone className="mr-2 h-5 w-5" />
              Solicitar Cotización
            </a>
          </Button>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Nuestras Especialidades</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Cada trabajo es único y está diseñado para durar generaciones
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {woodWorkCategories.map((category, index) => (
              <Card key={index} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader className="pb-4">
                  <CardTitle className="text-2xl text-slate-800">{category.title}</CardTitle>
                  <CardDescription className="text-slate-600">{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <ImageCarousel images={category.images} alt={"Carrusel de imágenes de " + category.title} autoPlay={true} autoPlayInterval={4000} />
                  </div>
                  <div className="flex justify-center">
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                        <Phone className="mr-2 h-4 w-4" />
                        Cotizar {category.title}
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">¿Por qué elegir nuestros trabajos en madera?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌳</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Madera Selecta</h3>
              <p className="text-slate-600">Utilizamos maderas de primera calidad, cuidadosamente seleccionadas</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔨</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Trabajo Artesanal</h3>
              <p className="text-slate-600">Cada pieza es trabajada a mano por maestros carpinteros</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⏰</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Durabilidad</h3>
              <p className="text-slate-600">Muebles diseñados para durar décadas con el cuidado adecuado</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">¿Tienes un proyecto en mente?</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Contáctanos para una consulta gratuita. Convertimos tus ideas en realidad con la mejor calidad en trabajos
            de madera.
          </p>
          <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-orange-500" asChild>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Phone className="mr-2 h-5 w-5" />
              Consulta Gratuita
            </a>
          </Button>
        </div>
      </section>

      </div>
  )
}
