import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, CheckCircle, Eye, Palette, Zap, Monitor } from "lucide-react"

export const metadata: Metadata = {
  title: "Diseño 3D Gratuito - Visualiza tu Proyecto | Muebles Classic",
  description:
    "Diseño 3D fotorrealista gratuito para tus muebles de melamina. Ve exactamente cómo quedará antes de fabricar. Software profesional en Cusco, Perú.",
  keywords: "diseño 3D muebles, visualización 3D, renders muebles, diseño gratuito, planos técnicos, Cusco",
  openGraph: {
    title: "Diseño 3D Gratuito - Muebles Classic",
    description: "Visualiza tu mueble en 3D antes de fabricarlo. Servicio completamente gratuito.",
  },
}

export default function Diseno3DPage() {
  const whatsappNumber = "+51984221864"
  const whatsappMessage = "Hola, me interesa el servicio de diseño 3D gratuito"
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  const benefits = [
    "Visualización realista antes de fabricar",
    "Modificaciones ilimitadas en el diseño",
    "Diferentes opciones de colores y acabados",
    "Medidas exactas y precisas",
    "Renders de alta calidad",
    "Planos técnicos detallados",
  ]

  const features = [
    {
      icon: <Eye className="h-8 w-8 text-primary" />,
      title: "Visualización Realista",
      description: "Ve exactamente cómo quedará tu mueble antes de fabricarlo",
    },
    {
      icon: <Palette className="h-8 w-8 text-primary" />,
      title: "Múltiples Opciones",
      description: "Prueba diferentes colores, acabados y configuraciones",
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: "Modificaciones Rápidas",
      description: "Cambios instantáneos para ajustar el diseño a tu gusto",
    },
    {
      icon: <Monitor className="h-8 w-8 text-primary" />,
      title: "Tecnología Avanzada",
      description: "Software profesional para resultados de alta calidad",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="w-fit mx-auto">
            Diseño 3D Gratuito
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-balance">
            Visualiza tu <span className="text-primary">Proyecto</span> en 3D
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ve exactamente cómo quedará tu mueble antes de fabricarlo con nuestros diseños 3D fotorrealistas
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Diseño 3D Profesional</h2>
            <p className="text-muted-foreground">
              Utilizamos software de diseño profesional para crear representaciones exactas de tu futuro mueble. Podrás
              ver cada detalle, probar diferentes acabados y hacer ajustes antes de la fabricación.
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
                  Solicitar Diseño 3D
                </a>
              </Button>

            </div>
          </div>
          <div className="relative">
            <img src="/diseno-3d-muebles-melamina.webp" alt="Diseñador de Muebles Classic mostrando un diseño 3D en una laptop" className="rounded-lg shadow-2xl" />
          </div>
        </div>

        {/* Features Section */}
        <section className="mb-16">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold">Características del Servicio</h2>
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
            <h2 className="text-3xl lg:text-4xl font-bold">Proceso de Diseño</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Medidas y Requisitos",
                description: "Recopilamos todas las medidas y especificaciones",
              },
              {
                step: "2",
                title: "Diseño Inicial",
                description: "Creamos el primer diseño 3D basado en tus necesidades",
              },
              {
                step: "3",
                title: "Revisión y Ajustes",
                description: "Realizamos modificaciones según tus comentarios",
              },
              {
                step: "4",
                title: "Diseño Final",
                description: "Entregamos el diseño final con planos técnicos",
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

        {/* Highlight */}
        <section className="mb-16">
          <Card className="p-8 bg-primary/5 border-primary/20">
            <CardHeader className="text-center">
              <Award className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle className="text-2xl">¡Completamente Gratuito!</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground mb-6">
                El diseño 3D es completamente gratuito para todos nuestros clientes. No hay costos ocultos ni
                compromisos adicionales.
              </p>
              <Button size="lg" asChild>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  Solicitar Diseño Gratuito
                </a>
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* CTA */}
        <section className="text-center space-y-6 bg-muted/30 rounded-lg p-12">
          <h2 className="text-3xl lg:text-4xl font-bold">Ve tu Mueble Antes de Fabricarlo</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Solicita tu diseño 3D gratuito y toma la mejor decisión para tu proyecto
          </p>
          <Button size="lg" className="text-lg px-8" asChild>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Solicitar Diseño 3D Gratuito
            </a>
          </Button>
        </section>
      </div>
    </div>
  )
}
