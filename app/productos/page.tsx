import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Productos - Muebles Classic",
  description: "Explora nuestra gama de muebles de melamina: cocinas, closets, oficinas, baños, estantes y muebles juveniles. Calidad y diseño en Cusco, Perú.",
}

export default function ProductosPage() {
  const products = [
    {
      title: "Cocinas Integrales",
      description: "Diseños modernos y funcionales para tu cocina",
      image: "/modern-melamine-kitchen-with-island-and-cabinets.webp",
      features: ["Diseño personalizado", "Herrajes de calidad", "Garantía 2 años"],
      href: "/productos/cocinas",
    },
    {
      title: "Closets y Vestidores",
      description: "Maximiza el espacio con nuestros sistemas de almacenamiento",
      image: "/organized-melamine-closet-with-shelves-and-drawers.webp",
      features: ["Organización óptima", "Acabados premium", "Instalación incluida"],
      href: "/productos/closets",
    },
    {
      title: "Muebles de Oficina",
      description: "Espacios de trabajo productivos y elegantes",
      image: "/modern-melamine-office-desk-with-storage.webp",
      features: ["Ergonomía avanzada", "Múltiples configuraciones", "Resistente al uso"],
      href: "/productos/oficina",
    },
    {
      title: "Muebles de Baño",
      description: "Resistentes a la humedad y con estilo",
      image: "/melamine-bathroom-vanity-with-mirror-and-storage.webp",
      features: ["Resistente al agua", "Fácil mantenimiento", "Diseño contemporáneo"],
      href: "/productos/banos",
    },
    {
      title: "Bibliotecas y Estanterías",
      description: "Organiza tus libros y objetos decorativos",
      image: "/tall-melamine-bookshelf-with-books-and-decor.webp",
      features: ["Múltiples niveles", "Carga resistente", "Diseño minimalista"],
      href: "/productos/estantes",
    },
    {
      title: "Muebles Juveniles",
      description: "Espacios funcionales para jóvenes y niños",
      image: "/colorful-melamine-youth-bedroom-furniture-set.webp",
      features: ["Colores vibrantes", "Seguridad garantizada", "Crecen con ellos"],
      href: "/productos/juveniles",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-7xl mx-auto px-4 py-12">
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold animate-fade-in">Nuestros Productos</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Descubre nuestra amplia gama de muebles de melamina para cada espacio de tu hogar
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-2 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={"Foto de " + product.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{product.title}</CardTitle>
                <CardDescription>{product.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-4">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-primary animate-pulse" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full bg-transparent hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  variant="outline"
                  asChild
                >
                  <Link href={product.href}>Ver  más</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
