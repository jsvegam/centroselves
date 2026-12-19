export const dynamic = 'force-dynamic'

import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import ServiceCards from '@/components/ServiceCards'
import { getNavItems, getSettings, getGlobal, getCollection } from '@/lib/data'

export default async function Servicios() {
  const [navItems, settings, pageData, services] = await Promise.all([
    getNavItems(),
    getSettings(),
    getGlobal('services-page'),
    getCollection('services', 'order'),
  ])

  const page = pageData || {}

  return (
    <>
      <Navigation items={navItems} />
      <main className="flex-1">
        {/* Header Section */}
        <section className="relative py-16 bg-cream">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">
              {page.title || 'Atención Psicológica'}
            </h1>
            <p className="text-lg text-center max-w-2xl mx-auto text-warm-gray">
              {page.subtitle || 'Psicoterapia individual, de pareja y familiar'}
            </p>
          </div>
        </section>

        {/* Services Section */}
        <section className="relative py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <ServiceCards services={services} />

            <div className="mt-12 text-center">
              <a
                href={`https://wa.me/${settings.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-sage text-white px-8 py-3 rounded-md hover:bg-sage-dark transition-colors shadow-sm"
              >
                {page.ctaText || 'Consultar disponibilidad'}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      {settings.whatsapp && <WhatsAppButton phoneNumber={settings.whatsapp} />}
    </>
  )
}
