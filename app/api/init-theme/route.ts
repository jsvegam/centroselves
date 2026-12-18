import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '../../../payload.config'

export async function GET() {
  try {
    const payload = await getPayload({ config })
    const results: any[] = []

    // List of all globals to initialize
    const globals = [
      {
        slug: 'theme-settings',
        data: {
          colors: {
            testField: 'Si ves esto, los campos funcionan',
            colorPrimary: '#7a8f6e',
            colorPrimaryLight: '#9aab8f',
            colorPrimaryDark: '#5e7252',
            colorBackground: '#faf8f5',
            colorForeground: '#2d2d2d',
            colorSecondary: '#f5f1eb',
            colorSecondaryDark: '#ede8e0',
            colorAccent: '#6b635b',
          },
          typography: {
            fontBody: 'Inter',
            fontHeading: 'Libre Baskerville',
            fontSizeBase: '16px',
            lineHeight: '1.5',
          },
          spacing: {
            spacingUnit: '16px',
          },
        },
      },
      {
        slug: 'home-page',
        data: {
          heroTitle: 'Centro Selves',
          heroSubtitle: 'Psicoterapia Sistémica Relacional',
          heroDescription: 'Un espacio de apoyo y transformación personal',
          ctaText: 'Contáctanos por WhatsApp',
          servicesTitle: 'Nuestros Servicios',
          faqCtaTitle: '¿Tienes preguntas?',
          faqCtaDescription: 'Revisa nuestras preguntas frecuentes',
        },
      },
      {
        slug: 'about',
        data: {
          pageTitle: 'Sobre Centro Selves',
        },
      },
      {
        slug: 'contact-page',
        data: {
          pageTitle: 'Contacto',
          location: '📍 Metro Los Leones, Providencia',
        },
      },
      {
        slug: 'services-page',
        data: {
          pageTitle: 'Servicios',
        },
      },
      {
        slug: 'faq-page',
        data: {
          title: 'Preguntas Frecuentes',
          subtitle: 'Resolvemos tus dudas sobre el proceso terapéutico',
        },
      },
    ]

    // Initialize each global
    for (const globalConfig of globals) {
      try {
        const existing = await payload.findGlobal({
          slug: globalConfig.slug,
        })

        results.push({
          slug: globalConfig.slug,
          status: 'exists',
          message: 'Ya existe',
        })
      } catch (error: any) {
        // If not found, create it
        try {
          await payload.updateGlobal({
            slug: globalConfig.slug,
            data: globalConfig.data,
          })

          results.push({
            slug: globalConfig.slug,
            status: 'created',
            message: 'Creado exitosamente',
          })
        } catch (createError: any) {
          results.push({
            slug: globalConfig.slug,
            status: 'error',
            message: createError.message,
          })
        }
      }
    }

    return NextResponse.json({
      success: true,
      results,
    })
  } catch (error: any) {
    console.error('Error en init-theme:', error)
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    )
  }
}
