import { NextResponse } from 'next/server'
import { Pool } from 'pg'

export const dynamic = 'force-dynamic'

export async function GET() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  })

  try {
    // Insert ONLY the most basic fields
    await pool.query(`
      INSERT INTO theme_settings (
        id,
        color_primary,
        color_background,
        color_foreground,
        updated_at,
        created_at
      ) VALUES (
        1,
        '#7a8f6e',
        '#faf8f5',
        '#2d2d2d',
        NOW(),
        NOW()
      )
      ON CONFLICT (id) DO UPDATE SET
        color_primary = EXCLUDED.color_primary,
        updated_at = NOW()
    `)

    await pool.end()

    return NextResponse.json({
      success: true,
      message: '✅ theme-settings creado! Refresca el admin.',
    })
  } catch (error: any) {
    await pool.end()
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        hint: 'Si el error persiste, ve al admin y presiona Save en theme-settings aunque esté vacío',
      },
      { status: 500 }
    )
  }
}
