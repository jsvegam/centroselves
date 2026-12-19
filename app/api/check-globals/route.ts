import { NextResponse } from 'next/server'
import { Pool } from 'pg'

export const dynamic = 'force-dynamic'

export async function GET() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  })

  try {
    const tables = ['home_page', 'about', 'contact_page', 'services_page', 'faq_page', 'theme_settings']
    const results: any = {}

    for (const table of tables) {
      const result = await pool.query(`SELECT COUNT(*) as count FROM ${table}`)
      results[table] = {
        exists: result.rows[0].count > 0,
        count: parseInt(result.rows[0].count)
      }
    }

    await pool.end()

    return NextResponse.json({
      success: true,
      globals: results,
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
