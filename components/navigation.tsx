"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Menu, ChevronDown } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navigation() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: "/productos", label: "Productos" },
    { href: "/trabajos-madera", label: "Trabajos en Madera" },
    { href: "/nosotros", label: "Nosotros" },
    { href: "/contacto", label: "Contacto" },
  ]

  const productItems = [
    { href: "/productos/cocinas", label: "Cocinas" },
    { href: "/productos/closets", label: "Closets" },
    { href: "/productos/banos", label: "Baños" },
    { href: "/productos/oficina", label: "Oficina" },
    { href: "/productos/juveniles", label: "Juveniles" },
    { href: "/productos/estantes", label: "Estantes" },
  ]

  const serviceItems = [
    { href: "/servicios/consultoria", label: "Consultoría" },
    { href: "/servicios/diseno-3d", label: "Diseño 3D" },
    { href: "/servicios/instalacion", label: "Instalación" },
    { href: "/servicios/garantia", label: "Garantía" },
  ]

  const whatsappNumber = "+51984221864"
  const whatsappMessage = "Hola, me interesa cotizar muebles de melamina"
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  const catalogUrl = "https://drive.google.com/file/d/1BxYQnH3qZ8mK9pL2wE4rT6yU7iO0pA3sD/view?usp=sharing"

  return (
    <header className="fixed top-0 z-50 w-full border-b border-primary-foreground/20 bg-primary md:bg-primary/95 backdrop-blur supports-[backdrop-filter]:bg-primary/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="ml-4 flex items-center space-x-2 hover:opacity-90 transition-opacity">
          <img src="/logo-mueblesclassic.webp" alt="Muebles Classic Logo" className="h-8 w-8 rounded" />
          <span className="text-lg sm:text-xl font-bold text-orange-500">Muebles Classic</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 flex-1 justify-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className={`text-sm font-medium text-primary-foreground hover:text-orange-500 transition-colors p-0 h-auto ${
                  pathname.startsWith("/productos") ? "text-orange-500" : ""
                }`}
              >
                Productos
                <ChevronDown className="ml-1 h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48 bg-primary border-primary-foreground/20">
              <DropdownMenuItem asChild>
                <Link href="/productos" className={`w-full text-primary-foreground hover:bg-primary-foreground/10 ${pathname === "/productos" ? "text-orange-500 font-medium" : ""}`}>
                  Ver Todos
                </Link>
              </DropdownMenuItem>
              {productItems.map((item) => (
                <DropdownMenuItem key={item.href} asChild>
                  <Link
                    href={item.href}
                    className={`w-full text-primary-foreground hover:bg-primary-foreground/10 ${pathname === item.href ? "text-orange-500 font-medium" : ""}`}
                  >
                    {item.label}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {navItems.filter(item => item.label !== 'Productos').map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium text-primary-foreground hover:text-orange-500 transition-colors px-2 py-1 rounded ${
                pathname === item.href ? "text-orange-500" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className={`text-sm font-medium text-primary-foreground hover:text-orange-500 transition-colors p-0 h-auto ${
                  pathname.startsWith("/servicios") ? "text-orange-500" : ""
                }`}
              >
                Servicios
                <ChevronDown className="ml-1 h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48 bg-primary border-primary-foreground/20">
              {serviceItems.map((service) => (
                <DropdownMenuItem key={service.href} asChild>
                  <Link
                    href={service.href}
                    className={`w-full text-primary-foreground hover:bg-primary-foreground/10 ${pathname === service.href ? "text-orange-500 font-medium" : ""}`}
                  >
                    {service.label}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>


        </nav>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-primary border-primary-foreground/20">
            <SheetTitle className="sr-only">Menú de navegación</SheetTitle>
            <div className="flex flex-col space-y-4 mt-8">
              <div className="border-b pb-4">
                <h3 className="text-lg font-semibold text-primary-foreground mb-2">Productos</h3>
                  <Link onClick={() => setIsOpen(false)} href="/productos" className={`block text-base font-medium text-primary-foreground hover:text-secondary transition-colors py-1 pl-4 ${pathname === "/productos" ? "text-orange-500" : ""}`}>
                    Ver Todos
                  </Link>
                {productItems.map((item) => (
                    <Link
                      key={item.href}
                      onClick={() => setIsOpen(false)}
                      href={item.href}
                      className={`block text-base font-medium text-primary-foreground hover:text-secondary transition-colors py-1 pl-4 ${
                        pathname === item.href ? "text-orange-500" : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                ))}
              </div>

              {navItems.filter(item => item.label !== 'Productos').map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-lg font-medium text-primary-foreground hover:text-secondary transition-colors ${
                      pathname === item.href ? "text-orange-500" : ""
                    }`}
                  >
                    {item.label}
                  </Link>
              ))}

              <div className="border-t pt-4">
                <h3 className="text-lg font-semibold text-primary-foreground mb-2">Servicios</h3>
                {serviceItems.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      onClick={() => setIsOpen(false)}
                      className={`block text-base font-medium text-primary-foreground hover:text-secondary transition-colors py-1 pl-4 ${
                        pathname === service.href ? "text-orange-500" : ""
                      }`}
                    >
                      {service.label}
                    </Link>
                ))}
              </div>


              <Button asChild className="w-full mt-4 bg-orange-500 hover:bg-orange-500/90 text-white">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  Cotizar Ahora
                </a>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <Button asChild className="hidden md:inline-flex absolute right-4 top-1/2 transform -translate-y-1/2 bg-orange-500 hover:bg-orange-500/90 text-white">
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          Cotizar Ahora
        </a>
      </Button>
    </header>
  )
}