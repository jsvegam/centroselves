import { NextResponse } from 'next/server'
import { Pool } from 'pg'

export const dynamic = 'force-dynamic'

export async function GET() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  })

  try {
    // Check if theme-settings exists
    const result = await pool.query(`
      SELECT * FROM theme_settings WHERE id = 1
    `)

    await pool.end()

    if (result.rows.length === 0) {
      return NextResponse.json({
        success: false,
        exists: false,
        message: 'theme-settings NO existe en la base de datos',
      })
    }

    return NextResponse.json({
      success: true,
      exists: true,
      message: '✅ theme-settings SÍ existe en la base de datos',
      data: result.rows[0],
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
