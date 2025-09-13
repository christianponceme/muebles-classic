import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wrench, CheckCircle, Shield, Clock, Users, Award } from "lucide-react"

export const metadata: Metadata = {
  title: "Instalación Profesional Incluida - Servicio Técnico | Muebles Classic",
  description:
    "Instalación profesional incluida para todos tus muebles de melamina. Equipo técnico especializado, garantía de 30 días en Cusco, Perú.",
  keywords: "instalación muebles, servicio técnico, instalación profesional, garantía instalación, Cusco",
  openGraph: {
    title: "Instalación Profesional - Muebles Classic",
    description: "Instalación profesional incluida con garantía. Equipo técnico especializado.",
  },
}

export default function InstalacionPage() {
  const whatsappNumber = "+51984221864"
  const whatsappMessage = "Hola, me interesa información sobre el servicio de instalación"
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  const benefits = [
    "Instalación profesional incluida",
    "Equipo técnico especializado",
    "Herramientas profesionales",
    "Limpieza completa post-instalación",
    "Verificación de funcionamiento",
    "Garantía en la instalación",
  ]

  const features = [
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Equipo Especializado",
      description: "Técnicos con años de experiencia en instalación de muebles",
    },
    {
      icon: <Wrench className="h-8 w-8 text-primary" />,
      title: "Herramientas Profesionales",
      description: "Utilizamos las mejores herramientas para una instalación perfecta",
    },
    {
      icon: <Clock className="h-8 w-8 text-primary" />,
      title: "Puntualidad Garantizada",
      description: "Cumplimos con los horarios acordados sin excepciones",
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Instalación Segura",
      description: "Seguimos todos los protocolos de seguridad durante la instalación",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="w-fit mx-auto">
            Instalación Profesional
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-balance">
            Instalación <span className="text-primary">Profesional</span> Incluida
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Nuestro equipo técnico se encarga de la instalación completa con garantía de calidad
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Instalación de Calidad</h2>
            <p className="text-muted-foreground">
              Nuestro equipo de técnicos especializados se encarga de la instalación completa de tu mueble, garantizando
              un acabado perfecto y funcionamiento óptimo. Incluimos limpieza y verificación final.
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
                  Consultar Instalación
                </a>
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent" asChild>
                <a href="tel:+51984221864">Llamar Ahora</a>
              </Button>
            </div>
          </div>
          <div className="relative">
            <img
              src="/instalacion-profesional-muebles.webp"
              alt="Técnico de Muebles Classic instalando un mueble de melamina"
              className="rounded-lg shadow-2xl"
            />
          </div>
        </div>

        {/* Features Section */}
        <section className="mb-16">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold">¿Por qué elegir nuestra instalación?</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="flex justify-center">{feature.icon}</div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="mb-16">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold">Proceso de Instalación</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Coordinación",
                description: "Coordinamos fecha y hora conveniente para ti",
              },
              {
                step: "2",
                title: "Preparación",
                description: "Preparamos el espacio y verificamos medidas",
              },
              {
                step: "3",
                title: "Instalación",
                description: "Instalamos tu mueble con precisión y cuidado",
              },
              {
                step: "4",
                title: "Verificación",
                description: "Verificamos funcionamiento y realizamos limpieza",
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

        {/* Guarantee */}
        <section className="mb-16">
          <Card className="p-8 bg-primary/5 border-primary/20">
            <CardHeader className="text-center">
              <Award className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle className="text-2xl">Garantía de Instalación</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground mb-6">
                Garantizamos la calidad de nuestra instalación. Si hay algún problema relacionado con la instalación, lo
                solucionamos sin costo adicional.
              </p>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2 justify-center">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Instalación en Cusco incluida</span>
                </div>
                <div className="flex items-center gap-2 justify-center">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Limpieza post-instalación</span>
                </div>
                <div className="flex items-center gap-2 justify-center">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Garantía de 30 días</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA */}
        <section className="text-center space-y-6 bg-muted/30 rounded-lg p-12">
          <h2 className="text-3xl lg:text-4xl font-bold">Instalación Sin Preocupaciones</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Déjanos encargarnos de todo. Tu mueble quedará perfectamente instalado y listo para usar
          </p>
          <Button size="lg" className="text-lg px-8" asChild>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Consultar Instalación
            </a>
          </Button>
        </section>
      </div>
    </div>
  )
}
