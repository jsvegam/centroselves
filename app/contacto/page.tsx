export const dynamic = 'force-dynamic'

import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import { getNavItems, getSettings, getGlobal } from '@/lib/data'

export default async function Contacto() {
  const [navItems, settings, pageData, themeSettings] = await Promise.all([
    getNavItems(),
    getSettings(),
    getGlobal('contact-page'),
    getGlobal('theme-settings'),
  ])

  const page = pageData || {}
  const theme = themeSettings || {}
  const sections = page.sections || {}

  // Extract theme colors with defaults
  const colorPrimary = theme.colorPrimary || '#7a8f6e'
  const colorSecondary = theme.colorSecondary || '#f5f1eb'
  const colorForeground = theme.colorForeground || '#2d2d2d'
  const colorAccent = theme.colorAccent || '#6b635b'
  const colorAccentLight = theme.colorAccentLight || '#9e958c'

  // Header section configuration
  const headerBg = sections.header?.backgroundColor || 'bg-cream'
  const headerBgImage = sections.header?.backgroundImage

  // Content section configuration
  const contentBg = sections.content?.backgroundColor || 'bg-white'
  const contentBgImage = sections.content?.backgroundImage

  // WhatsApp message configuration
  const whatsappMessage = settings.whatsappMessage || 'Hola, me gustaría agendar una sesión'

  return (
    <>
      <Navigation items={navItems} />
      <main className="flex-1">
        {/* Header Section */}
        <section
          className={`${headerBg} py-16 relative`}
          style={headerBgImage?.url ? {
            backgroundImage: `url(${headerBgImage.url})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          } : {}}
        >
          {headerBgImage?.url && (
            <div className="absolute inset-0 bg-black/40" />
          )}
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <h1
              className="text-4xl md:text-5xl font-bold text-center mb-4"
              style={headerBgImage?.url ? { color: '#ffffff' } : {}}
            >
              {page.title || '¿Cómo agendar mi primera sesión?'}
            </h1>
            {page.subtitle && (
              <p
                className="text-xl text-center mt-4"
                style={headerBgImage?.url ? { color: '#ffffff' } : { color: colorAccent }}
              >
                {page.subtitle}
              </p>
            )}
          </div>
        </section>

        {/* Contact Content Section */}
        <section
          className={`${contentBg} py-16 relative`}
          style={contentBgImage?.url ? {
            backgroundImage: `url(${contentBgImage.url})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          } : {}}
        >
          {contentBgImage?.url && (
            <div className="absolute inset-0 bg-white/90" />
          )}
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div>
                <h2
                  className="text-2xl font-bold mb-6"
                  style={{ color: colorForeground }}
                >
                  Contacto
                </h2>
                <div className="space-y-6">
                  {/* WhatsApp */}
                  {settings.whatsapp && (
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <svg
                          className="w-5 h-5 mt-0.5"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          style={{ color: colorPrimary }}
                        >
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        <div>
                          <p
                            className="font-medium text-sm mb-1"
                            style={{ color: colorAccentLight }}
                          >
                            WhatsApp
                          </p>
                          <a
                            href={`https://wa.me/${settings.whatsapp}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline hover:opacity-80 transition-opacity"
                            style={{ color: colorForeground }}
                          >
                            {settings.phone || '+56 9 8884 1961'}
                          </a>
                        </div>
                      </div>
                      <a
                        href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition-all font-medium hover:opacity-90 hover:scale-105 transform"
                        style={{
                          backgroundColor: '#25D366',
                          color: '#ffffff'
                        }}
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        Escribir por WhatsApp
                      </a>
                    </div>
                  )}

                  {/* Instagram */}
                  {settings.instagram && (
                    <div className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        style={{ color: colorPrimary }}
                      >
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                      </svg>
                      <div>
                        <p
                          className="font-medium text-sm mb-1"
                          style={{ color: colorAccentLight }}
                        >
                          Instagram
                        </p>
                        <a
                          href={`https://instagram.com/${settings.instagram.replace('@', '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:opacity-80 transition-opacity"
                          style={{ color: colorForeground }}
                        >
                          {settings.instagram}
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Email */}
                  {settings.email && (
                    <div className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        style={{ color: colorPrimary }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <div>
                        <p
                          className="font-medium text-sm mb-1"
                          style={{ color: colorAccentLight }}
                        >
                          Correo
                        </p>
                        <a
                          href={`mailto:${settings.email}`}
                          className="underline hover:opacity-80 transition-opacity"
                          style={{ color: colorForeground }}
                        >
                          {settings.email}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Location */}
              <div>
                {settings.mapUrl && (
                  <>
                    <h2
                      className="text-2xl font-bold mb-6"
                      style={{ color: colorForeground }}
                    >
                      Ubicación
                    </h2>
                    <div className="mb-4 flex items-start gap-2">
                      <span className="text-2xl">📍</span>
                      <div>
                        <p
                          className="font-medium"
                          style={{ color: colorForeground }}
                        >
                          Metro Los Leones
                        </p>
                        <p style={{ color: colorAccent }}>
                          Providencia
                        </p>
                      </div>
                    </div>
                    <div
                      className="w-full h-64 rounded-lg overflow-hidden"
                      style={{
                        border: `1px solid ${colorSecondary}`,
                        borderRadius: theme.borderRadius || '8px'
                      }}
                    >
                      <iframe
                        src={settings.mapUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Ubicación Centro Selves"
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      {settings.whatsapp && (
        <WhatsAppButton
          phoneNumber={settings.whatsapp}
          message={whatsappMessage}
        />
      )}
    </>
  )
}
