import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, CheckCircle, Clock, Target, Lightbulb, Ruler } from "lucide-react"

export const metadata: Metadata = {
  title: "Consultoría Personalizada - Asesoramiento Experto | Muebles Classic",
  description:
    "Consultoría gratuita para tu proyecto de muebles de melamina. Más de 14 años de experiencia guiándote en cada paso. Agenda tu cita en Cusco, Perú.",
  keywords: "consultoría muebles, asesoramiento carpintería, consulta gratuita, expertos melamina, Cusco",
  openGraph: {
    title: "Consultoría Personalizada - Muebles Classic",
    description: "Asesoramiento experto para tu proyecto de muebles. Primera consulta gratuita.",
  },
}

export default function ConsultoriaPage() {
  const whatsappNumber = "+51984221864"
  const whatsappMessage = "Hola, me interesa el servicio de consultoría personalizada"
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  const benefits = [
    "Análisis detallado de tu espacio",
    "Recomendaciones personalizadas",
    "Optimización del presupuesto",
    "Asesoramiento en materiales",
    "Planificación de tiempos",
    "Seguimiento del proyecto",
  ]

  const process = [
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Reunión Inicial",
      description: "Conocemos tus necesidades, gustos y presupuesto",
    },
    {
      icon: <Ruler className="h-8 w-8 text-primary" />,
      title: "Medición del Espacio",
      description: "Tomamos medidas precisas y evaluamos las condiciones",
    },
    {
      icon: <Lightbulb className="h-8 w-8 text-primary" />,
      title: "Propuesta de Soluciones",
      description: "Presentamos opciones creativas y funcionales",
    },
    {
      icon: <Target className="h-8 w-8 text-primary" />,
      title: "Plan Personalizado",
      description: "Desarrollamos un plan detallado para tu proyecto",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="w-fit mx-auto">
            Consultoría Personalizada
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-balance">
            Asesoramiento <span className="text-primary">Experto</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Nuestros expertos te guían en cada paso para crear el mueble perfecto para tu espacio
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">¿Por qué elegir nuestra consultoría?</h2>
            <p className="text-muted-foreground">
              Con más de 14 años de experiencia, nuestro equipo de expertos te ayuda a tomar las mejores decisiones para
              tu proyecto. Desde la conceptualización hasta la ejecución, te acompañamos en cada etapa.
            </p>
            <div className="grid grid-cols-1 gap-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm">{benefit}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg px-8" asChild>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  Solicitar Consultoría
                </a>
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent" asChild>
                <a href="tel:+51984221864">Llamar Ahora</a>
              </Button>
            </div>
          </div>
          <div className="relative">
            <img src="/consultor-a-personalizada-muebles-melamina.webp" alt="Consultora de Muebles Classic asesorando a un cliente" className="rounded-lg shadow-2xl" />
          </div>
        </div>

        {/* Process Section */}
        <section className="mb-16">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold">Nuestro Proceso de Consultoría</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Un enfoque sistemático para garantizar los mejores resultados
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="flex justify-center">{step.icon}</div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mb-16">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6">
              <CardHeader>
                <Clock className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Consultoría Gratuita</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  La primera consulta es completamente gratuita. Evaluamos tu proyecto sin compromiso.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardHeader>
                <Target className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Soluciones Personalizadas</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Cada recomendación está adaptada específicamente a tus necesidades y presupuesto.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardHeader>
                <Users className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Expertos Certificados</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Nuestro equipo cuenta con certificaciones y años de experiencia en el sector.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center space-y-6 bg-muted/30 rounded-lg p-12">
          <h2 className="text-3xl lg:text-4xl font-bold">¿Listo para Comenzar?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Agenda tu consultoría gratuita hoy mismo y descubre cómo podemos transformar tu espacio
          </p>
          <Button size="lg" className="text-lg px-8" asChild>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Agendar Consultoría Gratuita
            </a>
          </Button>
        </section>
      </div>
    </div>
  )
}
