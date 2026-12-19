import { NextResponse } from 'next/server'
import { Pool } from 'pg'

export const dynamic = 'force-dynamic'

export async function GET() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  })

  try {
    const results = []

    // 1. home-page
    try {
      await pool.query(`
        INSERT INTO home_page (id, hero_title, hero_subtitle, updated_at, created_at)
        VALUES (1, 'Centro Selves', 'Psicoterapia Sistémica Relacional', NOW(), NOW())
        ON CONFLICT (id) DO NOTHING
      `)
      results.push({ table: 'home_page', status: 'ok' })
    } catch (e: any) {
      results.push({ table: 'home_page', status: 'error', msg: e.message })
    }

    // 2. about
    try {
      await pool.query(`
        INSERT INTO about (id, title, subtitle, updated_at, created_at)
        VALUES (1, 'Sobre Centro Selves', 'Psicóloga Clínica', NOW(), NOW())
        ON CONFLICT (id) DO NOTHING
      `)
      results.push({ table: 'about', status: 'ok' })
    } catch (e: any) {
      results.push({ table: 'about', status: 'error', msg: e.message })
    }

    // 3. contact_page
    try {
      await pool.query(`
        INSERT INTO contact_page (id, title, subtitle, updated_at, created_at)
        VALUES (1, '¿Cómo agendar mi primera sesión?', 'Contáctame por WhatsApp o correo', NOW(), NOW())
        ON CONFLICT (id) DO NOTHING
      `)
      results.push({ table: 'contact_page', status: 'ok' })
    } catch (e: any) {
      results.push({ table: 'contact_page', status: 'error', msg: e.message })
    }

    // 4. services_page
    try {
      await pool.query(`
        INSERT INTO services_page (id, title, subtitle, cta_text, updated_at, created_at)
        VALUES (1, 'Atención Psicológica', 'Psicoterapia Individual, de Pareja y Familiar', 'Agenda tu sesión', NOW(), NOW())
        ON CONFLICT (id) DO NOTHING
      `)
      results.push({ table: 'services_page', status: 'ok' })
    } catch (e: any) {
      results.push({ table: 'services_page', status: 'error', msg: e.message })
    }

    // 5. faq_page
    try {
      await pool.query(`
        INSERT INTO faq_page (id, title, subtitle, updated_at, created_at)
        VALUES (1, 'Preguntas Frecuentes', 'Resolvemos tus dudas sobre el proceso terapéutico', NOW(), NOW())
        ON CONFLICT (id) DO NOTHING
      `)
      results.push({ table: 'faq_page', status: 'ok' })
    } catch (e: any) {
      results.push({ table: 'faq_page', status: 'error', msg: e.message })
    }

    await pool.end()

    return NextResponse.json({
      success: true,
      message: '✅ Todos los globals inicializados',
      results,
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
