import { getPayload } from 'payload'
import config from '../payload.config'

async function initThemeSettings() {
  const payload = await getPayload({ config })

  try {
    // Check if theme-settings already exists
    const existing = await payload.findGlobal({
      slug: 'theme-settings',
    })

    console.log('✅ theme-settings ya existe:', existing)
  } catch (error: any) {
    if (error.message?.includes('No Global found')) {
      console.log('Creando theme-settings...')

      // Create with default values
      const created = await payload.updateGlobal({
        slug: 'theme-settings',
        data: {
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
      })

      console.log('✅ theme-settings creado:', created)
    } else {
      console.error('❌ Error:', error)
    }
  }

  process.exit(0)
}

initThemeSettings()
