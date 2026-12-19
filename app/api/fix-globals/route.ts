import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '../../../payload.config'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const payload = await getPayload({ config })

    // Get the database adapter
    const db = payload.db

    // Insert theme-settings directly using the database connection
    try {
      await db.drizzle.execute(`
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

      return NextResponse.json({
        success: true,
        message: 'theme-settings creado/actualizado exitosamente. Refresca el admin.',
      })
    } catch (dbError: any) {
      return NextResponse.json({
        success: false,
        error: dbError.message,
        hint: 'Intenta visitar /admin/globals/theme-settings y presiona el botón Save aunque esté vacío',
      })
    }
  } catch (error: any) {
    console.error('Error:', error)
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    )
  }
}
