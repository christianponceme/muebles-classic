"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react"
import { useState } from "react"

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    email: "",
    proyecto: "",
    mensaje: "",
  })

  const whatsappNumber = "+51984221864"

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const message = `Hola, soy ${formData.nombre}. 
Teléfono: ${formData.telefono}
Email: ${formData.email}
Tipo de proyecto: ${formData.proyecto}
Mensaje: ${formData.mensaje}`

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="w-fit mx-auto animate-bounce">
            Contáctanos
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-balance animate-fade-in">
            Hablemos de tu <span className="text-primary">Proyecto</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Estamos aquí para ayudarte a crear el mueble perfecto para tu hogar. Contáctanos para una cotización
            gratuita
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Información de Contacto</h2>

              <div className="flex items-center gap-4 hover:translate-x-2 transition-transform duration-300">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center animate-pulse">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Teléfono / WhatsApp</p>
                  <p className="text-muted-foreground">+51 984 221 864</p>
                </div>
              </div>

              <div className="flex items-center gap-4 hover:translate-x-2 transition-transform duration-300">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center animate-pulse">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-muted-foreground">info@mueblesclassic.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 hover:translate-x-2 transition-transform duration-300">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center animate-pulse">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Ubicación</p>
                  <p className="text-muted-foreground">Cusco, Perú</p>
                </div>
              </div>

              <div className="flex items-center gap-4 hover:translate-x-2 transition-transform duration-300">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center animate-pulse">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Horarios de Atención</p>
                  <p className="text-muted-foreground">Lun - Vie: 8:00 AM - 6:00 PM</p>
                  <p className="text-muted-foreground">Sáb: 9:00 AM - 2:00 PM</p>
                </div>
              </div>
            </div>

            {/* Quick Contact */}
            <Card className="p-6 bg-primary/5 border-primary/20 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="p-0 mb-4">
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-6 w-6 text-primary animate-bounce" />
                  <CardTitle className="text-xl">Contacto Rápido</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-0 space-y-4">
                <p className="text-muted-foreground">
                  ¿Necesitas una respuesta rápida? Contáctanos directamente por WhatsApp
                </p>
                <Button className="w-full hover:scale-105 transition-transform duration-300" asChild>
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hola, me interesa cotizar muebles de melamina")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chatear por WhatsApp
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="p-6 hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <CardTitle>Solicita tu Cotización</CardTitle>
              <CardDescription>Completa el formulario y te contactaremos en menos de 24 horas</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Nombre *</label>
                    <input
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary transition-all duration-300"
                      placeholder="Tu nombre"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Teléfono *</label>
                    <input
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary transition-all duration-300"
                      placeholder="Tu teléfono"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary transition-all duration-300"
                    placeholder="tu@email.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Tipo de Proyecto *</label>
                  <select
                    name="proyecto"
                    value={formData.proyecto}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary transition-all duration-300"
                    required
                  >
                    <option value="">Selecciona una opción</option>
                    <option value="Cocina Integral">Cocina Integral</option>
                    <option value="Closet/Vestidor">Closet/Vestidor</option>
                    <option value="Muebles de Oficina">Muebles de Oficina</option>
                    <option value="Muebles de Baño">Muebles de Baño</option>
                    <option value="Estantes/Bibliotecas">Estantes/Bibliotecas</option>
                    <option value="Muebles Juveniles">Muebles Juveniles</option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Mensaje</label>
                  <textarea
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-md h-24 focus:ring-2 focus:ring-primary transition-all duration-300"
                    placeholder="Cuéntanos sobre tu proyecto, medidas aproximadas, colores preferidos, etc."
                  ></textarea>
                </div>
                <Button type="submit" className="w-full hover:scale-105 transition-transform duration-300">
                  Enviar Solicitud por WhatsApp
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <section className="mt-20">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold">Preguntas Frecuentes</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                question: "¿Cuánto tiempo toma fabricar un mueble?",
                answer:
                  "El tiempo de fabricación varía según la complejidad del proyecto, pero generalmente toma entre 2-4 semanas desde la confirmación del diseño.",
              },
              {
                question: "¿Incluyen la instalación?",
                answer:
                  "Sí, todos nuestros proyectos incluyen instalación profesional sin costo adicional en Cusco Metropolitana.",
              },
              {
                question: "¿Qué garantía ofrecen?",
                answer:
                  "Ofrecemos 2 años de garantía en todos nuestros muebles, cubriendo defectos de fabricación y herrajes.",
              },
              {
                question: "¿Hacen diseños personalizados?",
                answer:
                  "Absolutamente. Cada mueble es diseñado específicamente según tus medidas, necesidades y preferencias estéticas.",
              },
            ].map((faq, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="space-y-3">
                  <h3 className="font-semibold text-lg">{faq.question}</h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
