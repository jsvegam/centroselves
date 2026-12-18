export const dynamic = 'force-dynamic'

import Link from 'next/link'
import Image from 'next/image'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import { getNavItems, getSettings, getGlobal } from '@/lib/data'
import { generateThemeStyles } from '@/lib/theme'

export default async function Home() {
  const [navItems, settings, homePage, themeSettings] = await Promise.all([
    getNavItems(),
    getSettings(),
    getGlobal('home-page'),
    getGlobal('theme-settings'),
  ])

  const hero = homePage || {}
  const sections = hero.sections || {}
  const heroSection = sections.hero || {}
  const descriptionSection = sections.description || {}
  const ctaSection = sections.cta || {}

  // Extract dynamic classes with defaults
  const heroMinHeight = heroSection.minHeight || 'min-h-[70vh]'
  const heroContentAlignment = heroSection.contentAlignment || 'items-center'
  const heroTextAlign = heroSection.textAlign || 'text-left'
  const heroTitleSize = heroSection.titleSize || 'text-5xl md:text-6xl'
  const heroBackgroundOverlay = heroSection.backgroundOverlay || 'bg-black/40'

  const descriptionBg = descriptionSection.backgroundColor || 'bg-white'
  const descriptionPaddingY = descriptionSection.paddingY || 'py-16'
  const descriptionTextAlign = descriptionSection.textAlign || 'text-center'

  const ctaBg = ctaSection.backgroundColor || 'bg-cream'
  const ctaPaddingY = ctaSection.paddingY || 'py-16'
  const ctaTextAlign = ctaSection.textAlign || 'text-center'

  // Generate theme styles from CMS
  const themeStyles = generateThemeStyles(themeSettings)

  return (
    <div style={themeStyles}>
      <Navigation items={navItems} />
      <main className="flex-1">
        {/* Hero Section with dynamic configuration */}
        <section className={`relative ${heroMinHeight} flex ${heroContentAlignment}`}>
          {heroSection.backgroundImage?.url ? (
            <Image
              src={heroSection.backgroundImage.url}
              alt={heroSection.backgroundImage.alt || 'Hero background'}
              fill
              className="object-cover"
              priority
            />
          ) : (
            <Image
              src="/images/consulta.png"
              alt="Espacio de atención Centro Selves"
              fill
              className="object-cover"
              priority
            />
          )}
          <div className={`absolute inset-0 ${heroBackgroundOverlay}`} />
          <div className={`relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 ${heroTextAlign}`}>
            <div className={`flex ${heroTextAlign === 'text-center' ? 'flex-col items-center' : heroTextAlign === 'text-right' ? 'flex-row-reverse' : ''} items-center gap-6 md:gap-8`}>
              <div className="relative w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 flex-shrink-0">
                <div className="absolute inset-0 bg-white rounded-full" />
                <Image
                  src="/images/logo.png"
                  alt="Centro Selves Logo"
                  fill
                  className="object-contain p-5 md:p-6 rounded-full"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <h1 className={`${heroTitleSize} font-bold text-white mb-2 tracking-wider`}>
                  {hero.heroTitle || 'CENTRO SELVES'}
                </h1>
                <p className="text-lg md:text-xl lg:text-2xl text-white/90">
                  {hero.heroSubtitle || 'Centro de psicoterapia'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Description Section with dynamic configuration */}
        <section className={`${descriptionBg} ${descriptionPaddingY} relative`}>
          {descriptionSection.backgroundImage?.url && (
            <>
              <Image
                src={descriptionSection.backgroundImage.url}
                alt={descriptionSection.backgroundImage.alt || 'Description background'}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-white/80" />
            </>
          )}
          <div className={`container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10`}>
            <div className={`${descriptionTextAlign} space-y-6`}>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                {hero.heroDescription || 'Centro de psicoterapia para adultos, parejas y familias'}
              </h2>
              <p className="text-lg text-warm-gray leading-relaxed">
                Atención psicológica a adultos, parejas y familias desde una perspectiva sistémico-relacional.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section with dynamic configuration */}
        <section className={`${ctaBg} ${ctaPaddingY} relative`}>
          {ctaSection.backgroundImage?.url && (
            <>
              <Image
                src={ctaSection.backgroundImage.url}
                alt={ctaSection.backgroundImage.alt || 'CTA background'}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-white/80" />
            </>
          )}
          <div className={`container mx-auto px-4 sm:px-6 lg:px-8 ${ctaTextAlign} relative z-10`}>
            <h2 className="text-3xl font-bold mb-4">{hero.faqCtaTitle || '¿Tienes dudas?'}</h2>
            <p className="text-warm-gray mb-8 max-w-xl mx-auto">
              {hero.faqCtaDescription || 'Revisa las preguntas frecuentes o contáctame directamente'}
            </p>
            <div className={`flex flex-col sm:flex-row gap-4 ${ctaTextAlign === 'text-center' ? 'justify-center' : ctaTextAlign === 'text-right' ? 'justify-end' : 'justify-start'}`}>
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
    </div>
  )
}
