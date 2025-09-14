import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-primary py-12">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img src="/logo-mueblesclassic.webp" alt="Muebles Classic Logo" className="h-8 w-8 rounded" />
              <span className="text-xl font-bold text-primary-foreground">Muebles Classic</span>
            </div>
            <p className="text-sm text-primary-foreground/80">
              Creando muebles de melamina de calidad premium desde 1995.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-primary-foreground">Productos</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>
                <Link href="/productos/cocinas" className="hover:text-secondary transition-colors">
                  Cocinas
                </Link>
              </li>
              <li>
                <Link href="/productos/closets" className="hover:text-secondary transition-colors">
                  Closets
                </Link>
              </li>
              <li>
                <Link href="/productos/oficina" className="hover:text-secondary transition-colors">
                  Oficina
                </Link>
              </li>
              <li>
                <Link href="/productos/banos" className="hover:text-secondary transition-colors">
                  Baños
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-primary-foreground">Servicios</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>
                <Link href="/servicios/consultoria" className="hover:text-secondary transition-colors">
                  Consultoría
                </Link>
              </li>
              <li>
                <Link href="/servicios/diseno-3d" className="hover:text-secondary transition-colors">
                  Diseño 3D
                </Link>
              </li>
              <li>
                <Link href="/servicios/instalacion" className="hover:text-secondary transition-colors">
                  Instalación
                </Link>
              </li>
              <li>
                <Link href="/servicios/garantia" className="hover:text-secondary transition-colors">
                  Garantía
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-primary-foreground">Contacto</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>+51 984 221 864</li>
              <li>info@Muebles Classic.com</li>
              <li>Cusco, Perú</li>
              <li>
                <Link href="/terminos-y-condiciones" className="hover:text-secondary transition-colors">
                  Términos y Condiciones
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground">
          <p>&copy; 2025  Muebles Classic. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
