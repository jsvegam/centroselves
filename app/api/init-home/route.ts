import { NextResponse } from 'next/server'
import { Pool } from 'pg'

export const dynamic = 'force-dynamic'

export async function GET() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  })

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
        '¿Tienes dudas?',
        'Revisa las preguntas frecuentes o contáctame directamente',
        NOW(),
        NOW()
      )
      ON CONFLICT (id) DO UPDATE SET
        hero_title = EXCLUDED.hero_title,
        updated_at = NOW()
    `)

    await pool.end()

    return NextResponse.json({
      success: true,
      message: '✅ home-page creado. Refresca el admin.',
    })
  } catch (error: any) {
    await pool.end()
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    )
  }
}
