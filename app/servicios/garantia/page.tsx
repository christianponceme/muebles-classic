import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, CheckCircle, Clock, Phone, FileText, Award } from "lucide-react"

export const metadata: Metadata = {
  title: "Garantía de 2 Años - Respaldo Total en Muebles | Muebles Classic",
  description:
    "Garantía integral de 2 años en todos nuestros muebles de melamina. Cobertura completa, soporte rápido y términos transparentes en Cusco, Perú.",
  keywords: "garantía muebles, garantía 2 años, respaldo calidad, soporte técnico, garantía melamina, Cusco",
  openGraph: {
    title: "Garantía de 2 Años - Muebles Classic",
    description: "Respaldamos nuestros muebles con garantía integral de 2 años. Cobertura completa y soporte rápido.",
  },
}

export default function GarantiaPage() {
  const whatsappNumber = "+51984221864"
  const whatsappMessage = "Hola, necesito información sobre la garantía de mi mueble"
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  const coverage = [
    "Defectos de fabricación",
    "Problemas con herrajes",
    "Desperfectos en acabados",
    "Fallas estructurales",
    "Problemas de instalación",
    "Desgaste prematuro de materiales",
  ]

  const terms = [
    {
      icon: <Clock className="h-6 w-6 text-primary" />,
      title: "2 Años de Cobertura",
      description: "Garantía completa por 24 meses desde la fecha de instalación",
    },
    {
      icon: <Shield className="h-6 w-6 text-primary" />,
      title: "Cobertura Integral",
      description: "Incluye materiales, herrajes y mano de obra",
    },
    {
      icon: <Phone className="h-6 w-6 text-primary" />,
      title: "Soporte Rápido",
      description: "Respuesta en menos de 24 horas a tu solicitud",
    },
    {
      icon: <FileText className="h-6 w-6 text-primary" />,
      title: "Sin Letra Pequeña",
      description: "Términos claros y transparentes, sin sorpresas",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="w-fit mx-auto">
            Garantía de Calidad
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-balance">
            <span className="text-primary">Garantía</span> de 2 Años
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Respaldamos la calidad de nuestros muebles con una garantía integral de 2 años
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Garantía Integral</h2>
            <p className="text-muted-foreground">
              Estamos tan seguros de la calidad de nuestros muebles que ofrecemos una garantía completa de 2 años.
              Cubrimos defectos de fabricación, problemas con herrajes y cualquier falla relacionada con la calidad de
              nuestros materiales y mano de obra.
            </p>
            <div className="grid grid-cols-1 gap-3">
              <h3 className="font-semibold text-lg mb-2">¿Qué cubre nuestra garantía?</h3>
              {coverage.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg px-8" asChild>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  Solicitar Garantía
                </a>
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent" asChild>
                <a href="tel:+51984221864">Llamar Ahora</a>
              </Button>
            </div>
          </div>
          <div className="relative">
            <img src="/garantia-calidad-muebles.webp" alt="Sello de garantía de calidad de Muebles Classic" className="rounded-lg shadow-2xl" />
          </div>
        </div>

        {/* Terms Section */}
        <section className="mb-16">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold">Términos de la Garantía</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {terms.map((term, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="flex justify-center">{term.icon}</div>
                  <h3 className="text-lg font-semibold">{term.title}</h3>
                  <p className="text-muted-foreground text-sm">{term.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="mb-16">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold">Cómo Hacer Válida tu Garantía</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Contacta",
                description: "Llámanos o escríbenos por WhatsApp",
              },
              {
                step: "2",
                title: "Describe",
                description: "Explica el problema que has encontrado",
              },
              {
                step: "3",
                title: "Evaluamos",
                description: "Nuestro equipo evalúa el caso",
              },
              {
                step: "4",
                title: "Solucionamos",
                description: "Reparamos o reemplazamos sin costo",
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

        {/* Important Info */}
        <section className="mb-16">
          <Card className="p-8">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-3">
                <FileText className="h-6 w-6 text-primary" />
                Información Importante
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">¿Qué NO cubre la garantía?</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Daños por mal uso o negligencia</li>
                    <li>• Desgaste normal por el uso</li>
                    <li>• Daños por accidentes o fuerza mayor</li>
                    <li>• Modificaciones no autorizadas</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Para hacer válida la garantía necesitas:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Comprobante de compra</li>
                    <li>• Fecha de instalación</li>
                    <li>• Descripción del problema</li>
                    <li>• Fotos del desperfecto (si aplica)</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Commitment */}
        <section className="mb-16">
          <Card className="p-8 bg-primary/5 border-primary/20">
            <CardHeader className="text-center">
              <Award className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle className="text-2xl">Nuestro Compromiso</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground mb-6">
                En Muebles Classic, tu satisfacción es nuestra prioridad. Respaldamos cada mueble que fabricamos porque
                confiamos en la calidad de nuestro trabajo y materiales.
              </p>
              <Button size="lg" asChild>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  Contactar Soporte
                </a>
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* CTA */}
        <section className="text-center space-y-6 bg-muted/30 rounded-lg p-12">
          <h2 className="text-3xl lg:text-4xl font-bold">¿Tienes Algún Problema?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            No dudes en contactarnos. Estamos aquí para ayudarte y resolver cualquier inconveniente
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8" asChild>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp Soporte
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
