import { NextResponse } from 'next/server'
import { Pool } from 'pg'

export async function GET() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  })

  try {
    // Get column names from theme_settings table
    const result = await pool.query(`
      SELECT column_name, data_type
      FROM information_schema.columns
      WHERE table_name = 'theme_settings'
      ORDER BY ordinal_position
    `)

    await pool.end()

    return NextResponse.json({
      success: true,
      columns: result.rows,
      count: result.rows.length,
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
