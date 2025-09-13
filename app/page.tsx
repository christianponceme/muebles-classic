import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Users, Award, Wrench } from "lucide-react"
import Link from "next/link"
import ImageCarousel from "@/components/image-carousel"

export default function HomePage() {
  const whatsappNumber = "+51984221864"
  const whatsappMessage = "Hola, me interesa cotizar muebles de melamina"
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  const catalogUrl = "https://drive.google.com/file/d/1BxYQnH3qZ8mK9pL2wE4rT6yU7iO0pA3sD/view?usp=sharing"

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-orange-50 to-amber-50" style={{marginTop: '-4rem', paddingTop: '4rem'}}>
        {/* Full Screen Carousel Background */}
        <div className="absolute inset-0 z-0 w-full h-full">
          <ImageCarousel
            images={[
              "/m4.webp",
              "/modern-melamine-kitchen-cabinet-with-clean-lines-a.webp",
              "/m1.webp",
              "/m2.webp",
              "/m3.webp",
            ]}
            alt="Muebles de melamina Muebles Classic"
            autoPlay={true}
            autoPlayInterval={3000}
            fullScreen={true}
          />
        </div>

        {/* Enhanced Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/30 z-10"></div>

        {/* Text Content Overlay */}
        <div className="relative z-20 container max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <div className="space-y-8 text-center lg:text-left text-white animate-fade-in">
              <Badge variant="secondary" className="w-fit mx-auto lg:mx-0 bg-primary/20 text-primary-foreground border-primary/30 hover:bg-primary/30 backdrop-blur-sm text-sm font-semibold px-4 py-2">
                ✨ Muebles de Calidad Premium
              </Badge>
              <h1 className="text-5xl lg:text-7xl font-bold text-balance drop-shadow-2xl leading-tight">
                Muebles de <span className="text-primary bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">Melamina</span> Hechos a Medida
              </h1>
              <p className="text-xl lg:text-2xl text-white/95 text-pretty drop-shadow-lg font-light leading-relaxed max-w-2xl">
                Transformamos tus espacios con muebles de melamina de alta calidad, diseñados especialmente para ti.
                <span className="block mt-2 font-medium bg-gradient-to-r from-orange-300 via-amber-200 to-yellow-300 bg-clip-text text-transparent">Durabilidad, estilo y funcionalidad en cada pieza.</span>
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start pt-4">
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-10 py-4 bg-white/10 hover:bg-white/20 text-white border-white/40 hover:border-white/60 transition-all duration-300 backdrop-blur-md hover:scale-105 font-semibold"
                  asChild
                >
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    💬 Solicitar Cotización
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Products Preview Section */}
      <section className="py-24 bg-gradient-to-b from-white to-orange-50/30">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="text-center space-y-6 mb-20">
            <Badge className="bg-primary/10 text-primary border-primary/20 px-4 py-2 text-sm font-semibold">
              🏠 Nuestros Productos
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold animate-fade-in bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Muebles para Cada Espacio
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Descubre nuestra amplia gama de muebles de melamina diseñados para transformar cada rincón de tu hogar con estilo y funcionalidad
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Cocinas Integrales",
                description: "Diseños modernos y funcionales que transforman el corazón de tu hogar",
                image: "/modern-melamine-kitchen-with-island-and-cabinets.webp",
                href: "/productos/cocinas",
                icon: "🍳",
                color: "from-orange-500 to-red-500"
              },
              {
                title: "Closets y Vestidores",
                description: "Maximiza el espacio con sistemas de almacenamiento inteligentes",
                image: "/organized-melamine-closet-with-shelves-and-drawers.webp",
                href: "/productos/closets",
                icon: "👔",
                color: "from-blue-500 to-purple-500"
              },
              {
                title: "Muebles de Oficina",
                description: "Espacios de trabajo productivos que inspiran creatividad",
                image: "/modern-melamine-office-desk-with-storage.webp",
                href: "/productos/oficina",
                icon: "💼",
                color: "from-green-500 to-teal-500"
              },
              {
                title: "Muebles de Baño",
                description: "Resistentes a la humedad con diseños elegantes y modernos",
                image: "/melamine-bathroom-vanity-with-mirror-and-storage.webp",
                href: "/productos/banos",
                icon: "🛁",
                color: "from-cyan-500 to-blue-500"
              },
              {
                title: "Bibliotecas y Estanterías",
                description: "Organiza tus libros y objetos decorativos con estilo",
                image: "/tall-melamine-bookshelf-with-books-and-decor.webp",
                href: "/productos/estantes",
                icon: "📚",
                color: "from-amber-500 to-orange-500"
              },
              {
                title: "Muebles Juveniles",
                description: "Espacios funcionales y coloridos para jóvenes y niños",
                image: "/colorful-melamine-youth-bedroom-furniture-set.webp",
                href: "/productos/juveniles",
                icon: "🎨",
                color: "from-pink-500 to-purple-500"
              },
            ].map((product, index) => (
              <Card
                key={index}
                className="group overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border-0 shadow-lg bg-white/80 backdrop-blur-sm"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 z-10`}></div>
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={"Foto de " + product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <div className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-2xl shadow-lg">
                      {product.icon}
                    </div>
                  </div>
                </div>
                <CardHeader className="pb-3">
                  <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors duration-300">
                    {product.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Button
                    className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-white shadow-lg hover:shadow-primary/25 transition-all duration-300 group-hover:scale-105 font-semibold"
                    asChild
                  >
                    <Link href={product.href}>
                      Ver Más Detalles →
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-16">
            <Button size="lg" className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-primary/25 hover:scale-105 transition-all duration-300" asChild>
              <Link href="/productos">
                🔍 Explorar Todos los Productos
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gradient-to-b from-orange-50/30 to-white">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="text-center space-y-6 mb-20">
            <Badge className="bg-primary/10 text-primary border-primary/20 px-4 py-2 text-sm font-semibold">
              🛠️ Nuestros Servicios
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Servicio Integral Completo
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Desde la consulta inicial hasta la instalación final, te acompañamos en cada paso del proceso para crear el mueble perfecto
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Users className="h-16 w-16 text-white" />,
                title: "Consultoría Personalizada",
                description: "Nuestros expertos analizan tu espacio y necesidades para diseñar la solución perfecta que maximice funcionalidad y estética.",
                color: "from-blue-500 to-blue-600",
                emoji: "👥"
              },
              {
                icon: <Award className="h-16 w-16 text-white" />,
                title: "Diseño 3D Gratuito",
                description: "Visualiza tu proyecto con renders fotorrealistas antes de la construcción. Incluye planos técnicos detallados.",
                color: "from-green-500 to-green-600",
                emoji: "🎨"
              },
              {
                icon: <Wrench className="h-16 w-16 text-white" />,
                title: "Instalación Profesional",
                description: "Equipo técnico especializado con garantía de calidad. Instalación limpia, rápida y con acabados perfectos.",
                color: "from-orange-500 to-orange-600",
                emoji: "🔧"
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="group relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 bg-white"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                <CardContent className="relative p-8 text-center space-y-6">
                  <div className={`mx-auto w-20 h-20 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {service.icon}
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold group-hover:text-primary transition-colors duration-300">
                      {service.emoji} {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-base">
                      {service.description}
                    </p>
                  </div>
                  <div className={`h-1 w-16 bg-gradient-to-r ${service.color} mx-auto rounded-full group-hover:w-24 transition-all duration-300`}></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-b from-white to-orange-50/30">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="text-center space-y-6 mb-20">
            <Badge className="bg-primary/10 text-primary border-primary/20 px-4 py-2 text-sm font-semibold">
              ⭐ Testimonios
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Lo Que Dicen Nuestros Clientes
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              La satisfacción de nuestros clientes es nuestra mayor recompensa. Conoce sus experiencias trabajando con nosotros
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "María González",
                role: "Propietaria de Casa",
                content: "Excelente calidad y atención. Mi cocina quedó perfecta, exactamente como la había imaginado. El equipo fue muy profesional y cumplieron con todos los tiempos.",
                rating: 5,
                avatar: "👩‍🦱",
                color: "from-pink-500 to-rose-500"
              },
              {
                name: "Carlos Rodríguez",
                role: "Empresario",
                content: "Los muebles de oficina superaron mis expectativas. Muy profesionales en todo el proceso, desde el diseño hasta la instalación. Totalmente recomendados.",
                rating: 5,
                avatar: "👨‍💼",
                color: "from-blue-500 to-indigo-500"
              },
              {
                name: "Ana Martínez",
                role: "Arquitecta",
                content: "Trabajo con ellos regularmente para mis proyectos. Siempre cumplen con los tiempos y la calidad es excepcional. Son mi primera opción para muebles de melamina.",
                rating: 5,
                avatar: "👩‍🏗️",
                color: "from-green-500 to-emerald-500"
              },
            ].map((testimonial, index) => (
              <Card key={index} className="group relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 bg-white">
                <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                <CardContent className="relative p-8 space-y-6">
                  <div className="flex gap-2 justify-center">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-primary text-primary group-hover:scale-110 transition-transform duration-300" style={{animationDelay: `${i * 0.1}s`}} />
                    ))}
                  </div>
                  <blockquote className="text-muted-foreground italic text-lg leading-relaxed">
                    "{testimonial.content}"
                  </blockquote>
                  <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                    <div className={`w-12 h-12 bg-gradient-to-br ${testimonial.color} rounded-full flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-bold text-lg group-hover:text-primary transition-colors duration-300">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-muted-foreground font-medium">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary/5 to-orange-50">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <Badge className="bg-primary/10 text-primary border-primary/20 px-4 py-2 text-sm font-semibold">
              🚀 ¡Comienza Tu Proyecto!
            </Badge>
            <h2 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent leading-tight">
              ¿Listo para Transformar tu Espacio?
            </h2>
            <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed font-light">
              Contáctanos hoy mismo para una <span className="text-primary font-semibold">cotización gratuita</span> y comienza a crear el mueble de tus sueños con la mejor calidad y garantía del mercado
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
              <Button size="lg" className="text-xl px-12 py-6 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-white shadow-2xl hover:shadow-primary/30 hover:scale-105 transition-all duration-300 font-bold" asChild>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  💬 Cotizar por WhatsApp
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-xl px-12 py-6 bg-white/80 hover:bg-primary hover:text-white border-2 border-primary/30 hover:border-primary transition-all duration-300 hover:scale-105 font-bold backdrop-blur-sm"
                asChild
              >
                <Link href="/contacto">
                  📞 Más Información
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
