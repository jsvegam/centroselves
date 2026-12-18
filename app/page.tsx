export const dynamic = 'force-dynamic'

import Link from 'next/link'
import Image from 'next/image'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import { getNavItems, getSettings, getGlobal } from '@/lib/data'

export default async function Home() {
  const [navItems, settings, homePage] = await Promise.all([
    getNavItems(),
    getSettings(),
    getGlobal('home-page'),
  ])

  const hero = homePage || {}

  return (
    <>
      <Navigation items={navItems} />
      <main className="flex-1">
        {/* Hero Section with office background */}
        <section className="relative min-h-[70vh] flex items-center justify-center">
          <Image
            src="/images/consulta.png"
            alt="Espacio de atención Centro Selves"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex flex-col items-center">
              <div className="mb-8 relative w-48 h-48 md:w-56 md:h-56">
                <div className="absolute inset-0 bg-white rounded-full" />
                <Image
                  src="/images/logo.png"
                  alt="Centro Selves Logo"
                  fill
                  className="object-contain p-6 rounded-full"
                  priority
                />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-wider">
                CENTRO SELVES
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-8">
                Centro de psicoterapia
              </p>
            </div>
          </div>
        </section>

        {/* Description Section */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div className="text-center space-y-6">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                Centro de psicoterapia para adultos, parejas y familias
              </h2>
              <p className="text-lg text-warm-gray leading-relaxed">
                Atención psicológica a adultos, parejas y familias desde una perspectiva sistémico-relacional.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-cream py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">{hero.faqCtaTitle || '¿Tienes dudas?'}</h2>
            <p className="text-warm-gray mb-8 max-w-xl mx-auto">
              {hero.faqCtaDescription || 'Revisa las preguntas frecuentes o contáctame directamente'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/preguntas-frecuentes"
                className="inline-block border border-sage text-sage px-8 py-3 rounded-md hover:bg-sage hover:text-white transition-colors"
              >
                Ver Preguntas Frecuentes
              </Link>
              <Link
                href="/contacto"
                className="inline-block bg-sage text-white px-8 py-3 rounded-md hover:bg-sage-dark transition-colors"
              >
                Contactar
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      {settings.whatsapp && <WhatsAppButton phoneNumber={settings.whatsapp} />}
    </>
  )
}
