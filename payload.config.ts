import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import './plugins/color-picker/styles.css'

export default buildConfig({
  admin: {
    user: 'users',
    meta: {
      titleSuffix: '- Centro Selves',
    },
  },
  collections: [
    {
      slug: 'users',
      auth: true,
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      slug: 'services',
      labels: { singular: 'Servicio', plural: 'Servicios' },
      admin: {
        useAsTitle: 'name',
        defaultColumns: ['name', 'price', 'order'],
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
          label: 'Nombre del servicio',
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Descripción',
        },
        {
          name: 'modalities',
          type: 'array',
          label: 'Modalidades',
          fields: [
            {
              name: 'name',
              type: 'text',
              required: true,
              label: 'Nombre',
            },
            {
              name: 'price',
              type: 'text',
              label: 'Valor (si difiere del general)',
            },
          ],
        },
        {
          name: 'duration',
          type: 'text',
          label: 'Duración',
        },
        {
          name: 'price',
          type: 'text',
          label: 'Valor',
        },
        {
          name: 'order',
          type: 'number',
          defaultValue: 0,
          label: 'Orden',
        },
      ],
    },
    {
      slug: 'faqs',
      labels: { singular: 'Pregunta Frecuente', plural: 'Preguntas Frecuentes' },
      admin: {
        useAsTitle: 'question',
        defaultColumns: ['question', 'order'],
      },
      fields: [
        {
          name: 'question',
          type: 'text',
          required: true,
          label: 'Pregunta',
        },
        {
          name: 'answer',
          type: 'textarea',
          required: true,
          label: 'Respuesta',
        },
        {
          name: 'order',
          type: 'number',
          defaultValue: 0,
          label: 'Orden',
        },
      ],
    },
    {
      slug: 'nav-items',
      labels: { singular: 'Item de Menú', plural: 'Menú de Navegación' },
      admin: {
        useAsTitle: 'label',
        defaultColumns: ['label', 'href', 'order'],
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
          label: 'Texto del enlace',
        },
        {
          name: 'href',
          type: 'text',
          required: true,
          label: 'URL (ej: /servicios)',
        },
        {
          name: 'order',
          type: 'number',
          defaultValue: 0,
          label: 'Orden',
        },
        {
          name: 'visible',
          type: 'checkbox',
          defaultValue: true,
          label: 'Visible',
        },
      ],
    },
    {
      slug: 'media',
      labels: { singular: 'Imagen', plural: 'Imágenes' },
      upload: {
        staticDir: path.resolve('./public/media'),
        mimeTypes: ['image/*'],
      },
      fields: [
        {
          name: 'alt',
          type: 'text',
          label: 'Texto alternativo',
        },
      ],
    },
  ],
  globals: [
    {
      slug: 'site-settings',
      label: 'Configuración del Sitio',
      fields: [
        {
          name: 'siteName',
          type: 'text',
          defaultValue: 'Centro Selves',
          label: 'Nombre del sitio',
        },
        {
          name: 'whatsapp',
          type: 'text',
          label: 'WhatsApp (número completo sin +)',
          admin: { description: 'Ej: 56988841961' },
        },
        {
          name: 'instagram',
          type: 'text',
          label: 'Instagram',
          admin: { description: 'Ej: @centro.selves' },
        },
        {
          name: 'email',
          type: 'email',
          label: 'Correo electrónico',
        },
        {
          name: 'phone',
          type: 'text',
          label: 'Teléfono (formato visible)',
          admin: { description: 'Ej: +56 9 8884 1961' },
        },
        {
          name: 'address',
          type: 'textarea',
          label: 'Dirección',
        },
        {
          name: 'mapUrl',
          type: 'text',
          label: 'URL embed de Google Maps',
          admin: { description: 'Pegar la URL del iframe de Google Maps' },
        },
        {
          name: 'whatsappMessage',
          type: 'text',
          label: 'Mensaje predeterminado de WhatsApp',
          defaultValue: 'Hola, me gustaría agendar una sesión',
          admin: { description: 'Mensaje que se enviará al hacer clic en el botón de WhatsApp' },
        },
      ],
    },
    {
      slug: 'theme-settings',
      label: 'Configuración Visual del Sitio',
      admin: {
        description: 'Define la paleta de colores global del sitio',
      },
      fields: [
        {
          name: 'colorPrimary',
          type: 'text',
          label: '🎨 Color Principal',
          defaultValue: '#7a8f6e',
          admin: {
            description: 'Color principal del sitio (sage)',
            components: {
              Field: './components/admin/ColorPicker#ColorPicker',
            },
          },
        },
        {
          name: 'colorPrimaryLight',
          type: 'text',
          label: 'Color Principal Claro',
          defaultValue: '#9aab8f',
          admin: {
            description: 'Ejemplo: #9aab8f',
            components: {
              Field: './components/admin/ColorPicker#ColorPicker',
            },
          },
        },
        {
          name: 'colorPrimaryDark',
          type: 'text',
          label: 'Color Principal Oscuro',
          defaultValue: '#5e7252',
          admin: {
            description: 'Ejemplo: #5e7252',
            components: {
              Field: './components/admin/ColorPicker#ColorPicker',
            },
          },
        },
        {
          name: 'colorBackground',
          type: 'text',
          label: 'Color de Fondo',
          defaultValue: '#faf8f5',
          admin: {
            description: 'Ejemplo: #faf8f5',
            components: {
              Field: './components/admin/ColorPicker#ColorPicker',
            },
          },
        },
        {
          name: 'colorForeground',
          type: 'text',
          label: 'Color de Texto',
          defaultValue: '#2d2d2d',
          admin: {
            description: 'Ejemplo: #2d2d2d',
            components: {
              Field: './components/admin/ColorPicker#ColorPicker',
            },
          },
        },
        {
          name: 'colorSecondary',
          type: 'text',
          label: 'Color Secundario',
          defaultValue: '#f5f1eb',
          admin: {
            description: 'Ejemplo: #f5f1eb',
            components: {
              Field: './components/admin/ColorPicker#ColorPicker',
            },
          },
        },
        {
          name: 'colorAccent',
          type: 'text',
          label: 'Color de Acento',
          defaultValue: '#6b635b',
          admin: {
            description: 'Ejemplo: #6b635b',
            components: {
              Field: './components/admin/ColorPicker#ColorPicker',
            },
          },
        },
        {
          name: 'fontBody',
          type: 'text',
          label: '📝 Fuente del Cuerpo',
          defaultValue: 'Inter',
          admin: {
            description: 'Fuente para el texto del cuerpo. Ej: Inter, Arial, Helvetica',
          },
        },
        {
          name: 'fontHeading',
          type: 'text',
          label: '📝 Fuente de Títulos',
          defaultValue: 'Libre Baskerville',
          admin: {
            description: 'Fuente para títulos y headings. Ej: Libre Baskerville, Georgia, serif',
          },
        },
        {
          name: 'fontSizeBase',
          type: 'select',
          label: 'Tamaño de Fuente Base',
          defaultValue: '16px',
          options: [
            { label: '14px (Pequeño)', value: '14px' },
            { label: '16px (Normal)', value: '16px' },
            { label: '18px (Grande)', value: '18px' },
            { label: '20px (Muy Grande)', value: '20px' },
          ],
        },
        {
          name: 'lineHeight',
          type: 'select',
          label: 'Altura de Línea',
          defaultValue: '1.6',
          options: [
            { label: '1.4 (Compacto)', value: '1.4' },
            { label: '1.6 (Normal)', value: '1.6' },
            { label: '1.8 (Relajado)', value: '1.8' },
            { label: '2.0 (Amplio)', value: '2.0' },
          ],
        },
        {
          name: 'spacingUnit',
          type: 'select',
          label: '📏 Unidad de Espaciado',
          defaultValue: '16px',
          options: [
            { label: '8px (Compacto)', value: '8px' },
            { label: '12px (Pequeño)', value: '12px' },
            { label: '16px (Normal)', value: '16px' },
            { label: '20px (Grande)', value: '20px' },
            { label: '24px (Muy Grande)', value: '24px' },
          ],
        },
        {
          name: 'containerMaxWidth',
          type: 'select',
          label: 'Ancho Máximo del Contenedor',
          defaultValue: '1200px',
          options: [
            { label: '960px (Estrecho)', value: '960px' },
            { label: '1200px (Normal)', value: '1200px' },
            { label: '1400px (Ancho)', value: '1400px' },
            { label: '1600px (Muy Ancho)', value: '1600px' },
          ],
        },
        {
          name: 'borderRadius',
          type: 'select',
          label: '📐 Radio de Bordes',
          defaultValue: '8px',
          options: [
            { label: '0px (Sin bordes redondeados)', value: '0px' },
            { label: '4px (Pequeño)', value: '4px' },
            { label: '8px (Normal)', value: '8px' },
            { label: '12px (Grande)', value: '12px' },
            { label: '16px (Muy Grande)', value: '16px' },
            { label: '24px (Extra Grande)', value: '24px' },
          ],
        },
      ],
    },
    {
      slug: 'home-page',
      label: 'Página de Inicio',
      fields: [
        {
          name: 'heroTitle',
          type: 'text',
          defaultValue: 'Centro Selves',
          label: 'Título principal',
        },
        {
          name: 'heroSubtitle',
          type: 'text',
          defaultValue: 'Psicoterapia Sistémica Relacional',
          label: 'Subtítulo',
        },
        {
          name: 'heroDescription',
          type: 'textarea',
          defaultValue: 'Atención psicológica a adultos, parejas y familias',
          label: 'Descripción',
        },
        {
          name: 'ctaText',
          type: 'text',
          defaultValue: 'Contactar por WhatsApp',
          label: 'Texto del botón principal',
        },
        {
          name: 'servicesTitle',
          type: 'text',
          defaultValue: 'Atención Psicológica',
          label: 'Título sección servicios',
        },
        {
          name: 'faqCtaTitle',
          type: 'text',
          defaultValue: '¿Tienes dudas?',
          label: 'Título sección FAQ',
        },
        {
          name: 'faqCtaDescription',
          type: 'textarea',
          defaultValue: 'Revisa las preguntas frecuentes o contáctame directamente',
          label: 'Descripción sección FAQ',
        },
      ],
    },
    {
      slug: 'about',
      label: 'Sobre Centro Selves',
      fields: [
        {
          name: 'title',
          type: 'text',
          defaultValue: 'Sobre Centro Selves',
          label: 'Título de la página',
        },
        {
          name: 'subtitle',
          type: 'text',
          defaultValue: 'Psicoterapia Sistémica Relacional',
          label: 'Subtítulo',
        },
        {
          name: 'therapistName',
          type: 'text',
          defaultValue: 'Andrés González Morales',
          label: 'Nombre del terapeuta',
        },
        {
          name: 'therapistRole',
          type: 'text',
          defaultValue: 'Psicólogo clínico',
          label: 'Rol profesional',
        },
        {
          name: 'credentials',
          type: 'array',
          label: 'Credenciales',
          fields: [
            {
              name: 'text',
              type: 'text',
              required: true,
              label: 'Credencial',
            },
          ],
        },
        {
          name: 'aboutText',
          type: 'textarea',
          label: 'Texto "Sobre Centro Selves"',
        },
        {
          name: 'approachTitle',
          type: 'text',
          defaultValue: '¿Por qué psicoterapia sistémica relacional?',
          label: 'Título enfoque',
        },
        {
          name: 'approachText',
          type: 'textarea',
          label: 'Texto del enfoque terapéutico',
        },
        {
          name: 'audiences',
          type: 'array',
          label: 'Áreas de acompañamiento',
          fields: [
            {
              name: 'text',
              type: 'text',
              required: true,
              label: 'Área',
            },
          ],
        },
        {
          name: 'principles',
          type: 'array',
          label: 'Principios',
          fields: [
            {
              name: 'title',
              type: 'text',
              required: true,
              label: 'Título',
            },
            {
              name: 'description',
              type: 'text',
              required: true,
              label: 'Descripción',
            },
          ],
        },
      ],
    },
    {
      slug: 'contact-page',
      label: 'Página de Contacto',
      fields: [
        {
          name: 'title',
          type: 'text',
          defaultValue: '¿Cómo agendar mi primera sesión?',
          label: 'Título',
        },
        {
          name: 'subtitle',
          type: 'text',
          defaultValue: 'Contáctame directamente por WhatsApp o Instagram',
          label: 'Subtítulo',
        },
        {
          name: 'location',
          type: 'text',
          defaultValue: '📍 Metro Los Leones, Providencia',
          label: 'Ubicación',
        },
      ],
    },
    {
      slug: 'services-page',
      label: 'Página de Servicios',
      fields: [
        {
          name: 'title',
          type: 'text',
          defaultValue: 'Atención Psicológica',
          label: 'Título',
        },
        {
          name: 'subtitle',
          type: 'text',
          defaultValue: 'Psicoterapia individual, de pareja y familiar',
          label: 'Subtítulo',
        },
        {
          name: 'ctaText',
          type: 'text',
          defaultValue: 'Consultar disponibilidad',
          label: 'Texto del botón',
        },
      ],
    },
    {
      slug: 'faq-page',
      label: 'Página de Preguntas Frecuentes',
      fields: [
        {
          name: 'title',
          type: 'text',
          defaultValue: 'Preguntas Frecuentes',
          label: 'Título',
        },
        {
          name: 'subtitle',
          type: 'text',
          label: 'Subtítulo',
        },
      ],
    },
  ],
  editor: lexicalEditor({}),
  secret: process.env.PAYLOAD_SECRET || 'your-secret-key-here',
  typescript: {
    outputFile: './payload-types.ts',
  },
  db: postgresAdapter({
    push: true,
    pool: {
      connectionString: process.env.DATABASE_URL || 'postgresql://localhost:5432/centroselves',
    },
  }),
})
