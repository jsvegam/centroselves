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
          colors_test_field,
          colors_color_primary,
          colors_color_primary_light,
          colors_color_primary_dark,
          colors_color_background,
          colors_color_foreground,
          colors_color_secondary,
          colors_color_secondary_dark,
          colors_color_accent,
          typography_font_body,
          typography_font_heading,
          typography_font_size_base,
          typography_line_height,
          spacing_spacing_unit,
          updated_at,
          created_at
        ) VALUES (
          1,
          'Si ves esto, los campos funcionan',
          '#7a8f6e',
          '#9aab8f',
          '#5e7252',
          '#faf8f5',
          '#2d2d2d',
          '#f5f1eb',
          '#ede8e0',
          '#6b635b',
          'Inter',
          'Libre Baskerville',
          '16px',
          '1.5',
          '16px',
          NOW(),
          NOW()
        )
        ON CONFLICT (id) DO UPDATE SET
          colors_test_field = EXCLUDED.colors_test_field,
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
