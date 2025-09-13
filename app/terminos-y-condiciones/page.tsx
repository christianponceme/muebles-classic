import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Términos y Condiciones | Muebles Classic',
  description: 'Términos y condiciones de uso del sitio web de Muebles Classic',
}

export default function TerminosCondiciones() {
  return (
    <div className="container max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Términos y Condiciones</h1>

      <div className="prose prose-lg max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">1. Aceptación de los Términos</h2>
          <p className="mb-4">
            Al acceder y utilizar el sitio web de Muebles Classic, usted acepta estar sujeto a estos términos y condiciones de uso.
            Si no está de acuerdo con alguno de estos términos, no debe utilizar este sitio web.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">2. Uso del Sitio Web</h2>
          <p className="mb-4">
            Este sitio web está destinado únicamente para fines informativos y comerciales relacionados con nuestros productos y servicios de muebles.
            Usted se compromete a utilizar el sitio web de manera responsable y legal.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">3. Propiedad Intelectual</h2>
          <p className="mb-4">
            Todo el contenido del sitio web, incluyendo textos, imágenes, logotipos y diseños, son propiedad de Muebles Classic o de sus licenciantes
            y están protegidos por las leyes de propiedad intelectual aplicables.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">4. Productos y Servicios</h2>
          <p className="mb-4">
            La información sobre nuestros productos y servicios es precisa al momento de la publicación. Nos reservamos el derecho de modificar
            precios, especificaciones y disponibilidad sin previo aviso.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">5. Garantía</h2>
          <p className="mb-4">
            Nuestros productos están sujetos a la garantía especificada en cada producto. La garantía no cubre daños por uso indebido,
            instalación incorrecta o modificaciones no autorizadas.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">6. Limitación de Responsabilidad</h2>
          <p className="mb-4">
            Muebles Classic no será responsable por daños indirectos, incidentales o consecuentes que puedan surgir del uso de este sitio web
            o de nuestros productos y servicios.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">7. Privacidad</h2>
          <p className="mb-4">
            La recopilación y uso de información personal se rige por nuestra Política de Privacidad, que forma parte integral de estos términos.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">8. Modificaciones</h2>
          <p className="mb-4">
            Nos reservamos el derecho de modificar estos términos y condiciones en cualquier momento. Los cambios entrarán en vigor
            inmediatamente después de su publicación en el sitio web.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">9. Ley Aplicable</h2>
          <p className="mb-4">
            Estos términos y condiciones se rigen por las leyes del Perú. Cualquier disputa que surja será resuelta en los tribunales competentes de Cusco.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">10. Contacto</h2>
          <p className="mb-4">
            Si tiene alguna pregunta sobre estos términos y condiciones, puede contactarnos a través de:
          </p>
          <ul className="list-disc list-inside mb-4">
            <li>Email: info@mueblesclassic.com</li>
            <li>Teléfono: +51 984 221 864</li>
            <li>Dirección: Cusco, Perú</li>
          </ul>
        </section>

        <div className="mt-12 p-4 bg-muted rounded-lg">
          <p className="text-sm text-muted-foreground">
            Última actualización: {new Date().toLocaleDateString('es-PE')}
          </p>
        </div>
      </div>
    </div>
  )
}
