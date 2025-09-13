import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Award, Heart, Target, Shield } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Nosotros - Muebles Classic",
  description: "Conoce la historia, valores y equipo de Muebles Classic, empresa con +de 30 años de experiencia en muebles de melamina en Cusco, Perú.",
}

export default function NosotrosPage() {
  const whatsappNumber = "+51984221864"
  const whatsappMessage = "Hola, me gustaría conocer más sobre Muebles Classic"
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  const values = [
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "Pasión por la Calidad",
      description: "Cada mueble es creado con dedicación y atención al detalle",
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Enfoque en el Cliente",
      description: "Tu satisfacción es nuestra prioridad número uno",
    },
    {
      icon: <Target className="h-8 w-8 text-primary" />,
      title: "Innovación Constante",
      description: "Siempre buscamos nuevas formas de mejorar nuestros productos",
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Compromiso y Confianza",
      description: "Cumplimos nuestras promesas con transparencia total",
    },
  ]

  const team = [
    {
      name: "Christian Ponce",
      role: "Fundador y Director General",
      description: "+ 30 años de experiencia en carpintería y diseño de muebles",
      image: "/p3.webp?height=300&width=300",
    },
    {
      name: "Ana García",
      role: "Diseñadora Principal",
      description: "Especialista en diseño 3D y optimización de espacios",
      image: "/p2.webp?height=300&width=300",
    },
    {
      name: "Roberto Silva",
      role: "Jefe de Producción",
      description: "Experto en técnicas de fabricación y control de calidad",
      image: "/p1.webp?height=300&width=300",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="w-fit mx-auto animate-bounce">
            Nuestra Historia
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-balance animate-fade-in">
            Conoce <span className="text-primary">Muebles Classic</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            + 30 años creando muebles de melamina que transforman espacios y mejoran vidas
          </p>
        </div>

        {/* Story Section */}
        <section className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold">Nuestra Historia</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Muebles Classic nació en 1995 con una visión clara: crear muebles de melamina de alta calidad que
                  combinen funcionalidad, durabilidad y diseño excepcional. Lo que comenzó como un pequeño taller
                  familiar se ha convertido en una empresa líder en el sector.
                </p>
                <p>
                  Durante + 30 años, hemos perfeccionado nuestras técnicas y expandido nuestros servicios, siempre
                  manteniendo nuestro compromiso con la excelencia y la satisfacción del cliente. Cada proyecto es único
                  y refleja nuestra pasión por crear espacios que mejoren la calidad de vida de nuestros clientes.
                </p>
                <p>
                  Hoy, con cientos de proyectos completados y clientes satisfechos, continuamos innovando y creciendo,
                  siempre fieles a nuestros valores fundamentales de calidad, servicio y confianza.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/t1.webp?height=500&width=600"
                alt="Taller de Muebles Classic con herramientas y madera"
                className="rounded-lg shadow-2xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="mb-20">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "30+", label: "Años de Experiencia" },
              { number: "500+", label: "Proyectos Completados" },
              { number: "98%", label: "Clientes Satisfechos" },
              { number: "24/7", label: "Soporte al Cliente" },
            ].map((stat, index) => (
              <Card
                key={index}
                className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="space-y-2">
                  <div className="text-4xl font-bold text-primary animate-pulse">{stat.number}</div>
                  <p className="text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-20">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold">Nuestros Valores</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Los principios que guían cada decisión y cada proyecto que realizamos
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardContent className="space-y-4">
                  <div className="flex justify-center animate-bounce">{value.icon}</div>
                  <h3 className="text-xl font-semibold">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-20">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold">Nuestro Equipo</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Profesionales apasionados comprometidos con la excelencia
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card
                key={index}
                className="text-center overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={"Foto de " + member.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-primary font-medium">{member.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <Target className="h-8 w-8 text-primary animate-pulse" />
                  <CardTitle className="text-2xl">Nuestra Misión</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Crear muebles de melamina excepcionales que transformen espacios y mejoren la calidad de vida de
                  nuestros clientes, ofreciendo soluciones personalizadas con la más alta calidad y servicio
                  profesional.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <Award className="h-8 w-8 text-primary animate-pulse" />
                  <CardTitle className="text-2xl">Nuestra Visión</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Ser la empresa líder en muebles de melamina en Perú, reconocida por nuestra innovación, calidad
                  excepcional y compromiso con la satisfacción del cliente, expandiendo nuestro alcance a nivel
                  nacional.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center space-y-6 bg-muted/30 rounded-lg p-12">
          <h2 className="text-3xl lg:text-4xl font-bold">¿Quieres Conocer Más?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Estamos aquí para responder todas tus preguntas y ayudarte a crear el mueble perfecto para tu hogar
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 hover:scale-105 transition-transform duration-300" asChild>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                Contáctanos
              </a>
            </Button>

          </div>
        </section>
      </div>
    </div>
  )
}
