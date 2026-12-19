import { NextResponse } from 'next/server'
import { Pool } from 'pg'

export async function GET() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  })

  try {
    const results = []

    // Insert theme-settings
    try {
      await pool.query(`
        INSERT INTO theme_settings (
          id,
          color_primary,
          color_primary_light,
          color_primary_dark,
          color_background,
          color_foreground,
          color_secondary,
          color_secondary_dark,
          color_accent,
          color_accent_light,
          font_body,
          font_heading,
          font_size_base,
          line_height,
          spacing_unit,
          updated_at,
          created_at
        ) VALUES (
          1,
          '#7a8f6e',
          '#9aab8f',
          '#5e7252',
          '#faf8f5',
          '#2d2d2d',
          '#f5f1eb',
          '#ede8e0',
          '#6b635b',
          '#a8cfb0',
          'Inter',
          'Libre Baskerville',
          '16px',
          '1.5',
          '16px',
          NOW(),
          NOW()
        )
        ON CONFLICT (id) DO UPDATE SET
          color_primary = EXCLUDED.color_primary,
          updated_at = NOW()
      `)
      results.push({ table: 'theme_settings', status: 'success' })
    } catch (error: any) {
      results.push({ table: 'theme_settings', status: 'error', message: error.message })
    }

    // Insert home-page
    try {
      await pool.query(`
        INSERT INTO home_page (
          id,
          hero_title,
          hero_subtitle,
          hero_description,
          cta_text,
          services_title,
          faq_cta_title,
          faq_cta_description,
          updated_at,
          created_at
        ) VALUES (
          1,
          'Centro Selves',
          'Psicoterapia Sistémica Relacional',
          'Un espacio de apoyo y transformación personal',
          'Contáctanos por WhatsApp',
          'Nuestros Servicios',
          '¿Tienes preguntas?',
          'Revisa nuestras preguntas frecuentes',
          NOW(),
          NOW()
        )
        ON CONFLICT (id) DO UPDATE SET
          hero_title = EXCLUDED.hero_title,
          updated_at = NOW()
      `)
      results.push({ table: 'home_page', status: 'success' })
    } catch (error: any) {
      results.push({ table: 'home_page', status: 'error', message: error.message })
    }

    await pool.end()

    return NextResponse.json({
      success: true,
      message: 'Globals inicializados con SQL directo',
      results,
    })
  } catch (error: any) {
    await pool.end()
    console.error('Error en init-db:', error)
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    )
  }
}
