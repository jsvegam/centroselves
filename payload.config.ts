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
        description: 'Controls centralized visual theme including colors, typography, spacing, and global styles',
      },
      fields: [
        {
          type: 'tabs',
          tabs: [
            {
              name: 'colors',
              label: 'Colores',
              fields: [
                {
                  name: 'testField',
                  type: 'text',
                  label: '🧪 Campo de Prueba',
                  defaultValue: 'Si ves esto, los campos funcionan',
                  admin: {
                    description: 'Campo de prueba para verificar que los tabs funcionan',
                  },
                },
                {
                  name: 'colorPrimary',
                  type: 'text',
                  label: 'Color Principal (sage)',
                  defaultValue: '#7a8f6e',
                  admin: {
                    description: 'Color principal usado en botones, acentos y elementos interactivos',
                  },
                },
                {
                  name: 'colorPrimaryLight',
                  type: 'text',
                  label: 'Color Principal Claro',
                  defaultValue: '#9aab8f',
                  admin: {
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
                    components: {
                      Field: './components/admin/ColorPicker#ColorPicker',
                    },
                  },
                },
                {
                  name: 'colorBackground',
                  type: 'text',
                  label: 'Color de Fondo Principal',
                  defaultValue: '#faf8f5',
                  admin: {
                    components: {
                      Field: './components/admin/ColorPicker#ColorPicker',
                    },
                  },
                },
                {
                  name: 'colorForeground',
                  type: 'text',
                  label: 'Color de Texto Principal',
                  defaultValue: '#2d2d2d',
                  admin: {
                    components: {
                      Field: './components/admin/ColorPicker#ColorPicker',
                    },
                  },
                },
                {
                  name: 'colorSecondary',
                  type: 'text',
                  label: 'Color Secundario (cream)',
                  defaultValue: '#f5f1eb',
                  admin: {
                    components: {
                      Field: './components/admin/ColorPicker#ColorPicker',
                    },
                  },
                },
                {
                  name: 'colorSecondaryDark',
                  type: 'text',
                  label: 'Color Secundario Oscuro',
                  defaultValue: '#ede8e0',
                  admin: {
                    components: {
                      Field: './components/admin/ColorPicker#ColorPicker',
                    },
                  },
                },
                {
                  name: 'colorAccent',
                  type: 'text',
                  label: 'Color de Acento (warm-gray)',
                  defaultValue: '#6b635b',
                  admin: {
                    components: {
                      Field: './components/admin/ColorPicker#ColorPicker',
                    },
                  },
                },
                {
                  name: 'colorAccentLight',
                  type: 'text',
                  label: 'Color de Acento Claro',
                  defaultValue: '#9e958c',
                  admin: {
                    components: {
                      Field: './components/admin/ColorPicker#ColorPicker',
                    },
                  },
                },
              ],
            },
            {
              name: 'typography',
              label: 'Tipografía',
              fields: [
                {
                  name: 'fontBody',
                  type: 'text',
                  label: 'Fuente del Cuerpo',
                  defaultValue: 'Inter',
                  admin: {
                    description: 'Nombre de Google Font o stack de fuentes. Ej: Inter, Roboto, system-ui',
                  },
                },
                {
                  name: 'fontBodyWeight',
                  type: 'select',
                  label: 'Peso Fuente Cuerpo',
                  defaultValue: '400',
                  options: [
                    { label: '300 - Light', value: '300' },
                    { label: '400 - Regular', value: '400' },
                    { label: '500 - Medium', value: '500' },
                    { label: '600 - Semibold', value: '600' },
                  ],
                },
                {
                  name: 'fontHeading',
                  type: 'text',
                  label: 'Fuente de Títulos',
                  defaultValue: 'Libre Baskerville',
                  admin: {
                    description: 'Nombre de Google Font o stack de fuentes',
                  },
                },
                {
                  name: 'fontHeadingWeight',
                  type: 'select',
                  label: 'Peso Fuente Títulos',
                  defaultValue: '700',
                  options: [
                    { label: '400 - Regular', value: '400' },
                    { label: '500 - Medium', value: '500' },
                    { label: '600 - Semibold', value: '600' },
                    { label: '700 - Bold', value: '700' },
                  ],
                },
                {
                  name: 'fontSizeBase',
                  type: 'select',
                  label: 'Tamaño Base del Texto',
                  defaultValue: '16px',
                  options: [
                    { label: '14px - Pequeño', value: '14px' },
                    { label: '16px - Normal', value: '16px' },
                    { label: '18px - Grande', value: '18px' },
                  ],
                },
                {
                  name: 'lineHeight',
                  type: 'select',
                  label: 'Altura de Línea',
                  defaultValue: '1.6',
                  options: [
                    { label: '1.4 - Compacto', value: '1.4' },
                    { label: '1.6 - Normal', value: '1.6' },
                    { label: '1.8 - Espacioso', value: '1.8' },
                  ],
                },
              ],
            },
            {
              name: 'spacing',
              label: 'Espaciado',
              fields: [
                {
                  name: 'spacingUnit',
                  type: 'select',
                  label: 'Unidad Base de Espaciado',
                  defaultValue: '16px',
                  options: [
                    { label: '8px', value: '8px' },
                    { label: '16px', value: '16px' },
                    { label: '20px', value: '20px' },
                  ],
                  admin: {
                    description: 'Define la escala base para márgenes y padding',
                  },
                },
                {
                  name: 'sectionPaddingY',
                  type: 'select',
                  label: 'Padding Vertical de Secciones',
                  defaultValue: 'py-16',
                  options: [
                    { label: 'Pequeño (py-8)', value: 'py-8' },
                    { label: 'Medio (py-12)', value: 'py-12' },
                    { label: 'Normal (py-16)', value: 'py-16' },
                    { label: 'Grande (py-20)', value: 'py-20' },
                    { label: 'Extra Grande (py-24)', value: 'py-24' },
                  ],
                },
                {
                  name: 'containerMaxWidth',
                  type: 'select',
                  label: 'Ancho Máximo del Contenedor',
                  defaultValue: 'max-w-7xl',
                  options: [
                    { label: 'Pequeño (max-w-4xl)', value: 'max-w-4xl' },
                    { label: 'Medio (max-w-5xl)', value: 'max-w-5xl' },
                    { label: 'Normal (max-w-6xl)', value: 'max-w-6xl' },
                    { label: 'Grande (max-w-7xl)', value: 'max-w-7xl' },
                    { label: 'Completo (max-w-full)', value: 'max-w-full' },
                  ],
                },
                {
                  name: 'borderRadius',
                  type: 'select',
                  label: 'Radio de Bordes',
                  defaultValue: '8px',
                  options: [
                    { label: 'Ninguno (0px)', value: '0px' },
                    { label: 'Pequeño (4px)', value: '4px' },
                    { label: 'Normal (8px)', value: '8px' },
                    { label: 'Grande (12px)', value: '12px' },
                    { label: 'Extra Grande (16px)', value: '16px' },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      slug: 'home-page',
      label: 'Página de Inicio',
      fields: [
        {
          name: 'sections',
          type: 'group',
          label: 'Configuración de Secciones',
          fields: [
            {
              name: 'hero',
              type: 'group',
              label: 'Sección Hero',
              fields: [
                {
                  name: 'backgroundImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Imagen de Fondo',
                },
                {
                  name: 'backgroundOverlay',
                  type: 'select',
                  label: 'Oscurecer Fondo',
                  defaultValue: 'bg-black/40',
                  options: [
                    { label: 'Sin oscurecer', value: 'bg-transparent' },
                    { label: '20%', value: 'bg-black/20' },
                    { label: '40%', value: 'bg-black/40' },
                    { label: '60%', value: 'bg-black/60' },
                    { label: '80%', value: 'bg-black/80' },
                  ],
                },
                {
                  name: 'minHeight',
                  type: 'select',
                  label: 'Altura Mínima',
                  defaultValue: 'min-h-[70vh]',
                  options: [
                    { label: '50vh', value: 'min-h-[50vh]' },
                    { label: '60vh', value: 'min-h-[60vh]' },
                    { label: '70vh', value: 'min-h-[70vh]' },
                    { label: '80vh', value: 'min-h-[80vh]' },
                    { label: '90vh', value: 'min-h-[90vh]' },
                    { label: '100vh', value: 'min-h-screen' },
                  ],
                },
                {
                  name: 'contentAlignment',
                  type: 'select',
                  label: 'Alineación del Contenido',
                  defaultValue: 'items-center',
                  options: [
                    { label: 'Superior', value: 'items-start' },
                    { label: 'Centro', value: 'items-center' },
                    { label: 'Inferior', value: 'items-end' },
                  ],
                },
                {
                  name: 'textAlign',
                  type: 'select',
                  label: 'Alineación del Texto',
                  defaultValue: 'text-left',
                  options: [
                    { label: 'Izquierda', value: 'text-left' },
                    { label: 'Centro', value: 'text-center' },
                    { label: 'Derecha', value: 'text-right' },
                  ],
                },
                {
                  name: 'titleSize',
                  type: 'select',
                  label: 'Tamaño del Título',
                  defaultValue: 'text-5xl',
                  options: [
                    { label: '3XL', value: 'text-3xl md:text-4xl' },
                    { label: '4XL', value: 'text-4xl md:text-5xl' },
                    { label: '5XL', value: 'text-5xl md:text-6xl' },
                    { label: '6XL', value: 'text-6xl md:text-7xl' },
                  ],
                },
              ],
            },
            {
              name: 'description',
              type: 'group',
              label: 'Sección Descripción',
              fields: [
                {
                  name: 'backgroundColor',
                  type: 'select',
                  label: 'Color de Fondo',
                  defaultValue: 'bg-white',
                  options: [
                    { label: 'Blanco', value: 'bg-white' },
                    { label: 'Cream', value: 'bg-cream' },
                    { label: 'Background', value: 'bg-background' },
                    { label: 'Transparente', value: 'bg-transparent' },
                  ],
                },
                {
                  name: 'backgroundImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Imagen de Fondo (opcional)',
                },
                {
                  name: 'paddingY',
                  type: 'select',
                  label: 'Padding Vertical',
                  defaultValue: 'py-16',
                  options: [
                    { label: 'Pequeño', value: 'py-8' },
                    { label: 'Medio', value: 'py-12' },
                    { label: 'Normal', value: 'py-16' },
                    { label: 'Grande', value: 'py-20' },
                  ],
                },
                {
                  name: 'textAlign',
                  type: 'select',
                  label: 'Alineación del Texto',
                  defaultValue: 'text-center',
                  options: [
                    { label: 'Izquierda', value: 'text-left' },
                    { label: 'Centro', value: 'text-center' },
                    { label: 'Derecha', value: 'text-right' },
                  ],
                },
              ],
            },
            {
              name: 'cta',
              type: 'group',
              label: 'Sección CTA (Llamado a la Acción)',
              fields: [
                {
                  name: 'backgroundColor',
                  type: 'select',
                  label: 'Color de Fondo',
                  defaultValue: 'bg-cream',
                  options: [
                    { label: 'Blanco', value: 'bg-white' },
                    { label: 'Cream', value: 'bg-cream' },
                    { label: 'Background', value: 'bg-background' },
                    { label: 'Sage', value: 'bg-sage' },
                  ],
                },
                {
                  name: 'backgroundImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Imagen de Fondo (opcional)',
                },
                {
                  name: 'paddingY',
                  type: 'select',
                  label: 'Padding Vertical',
                  defaultValue: 'py-16',
                  options: [
                    { label: 'Pequeño', value: 'py-8' },
                    { label: 'Medio', value: 'py-12' },
                    { label: 'Normal', value: 'py-16' },
                    { label: 'Grande', value: 'py-20' },
                  ],
                },
                {
                  name: 'textAlign',
                  type: 'select',
                  label: 'Alineación del Texto',
                  defaultValue: 'text-center',
                  options: [
                    { label: 'Izquierda', value: 'text-left' },
                    { label: 'Centro', value: 'text-center' },
                    { label: 'Derecha', value: 'text-right' },
                  ],
                },
              ],
            },
          ],
        },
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
          type: 'text',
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
          type: 'text',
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
          name: 'sections',
          type: 'group',
          label: 'Configuración de Secciones',
          fields: [
            {
              name: 'header',
              type: 'group',
              label: 'Encabezado',
              fields: [
                {
                  name: 'backgroundColor',
                  type: 'select',
                  label: 'Color de Fondo',
                  defaultValue: 'bg-cream',
                  options: [
                    { label: 'Blanco', value: 'bg-white' },
                    { label: 'Cream', value: 'bg-cream' },
                    { label: 'Background', value: 'bg-background' },
                  ],
                },
                {
                  name: 'backgroundImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Imagen de Fondo',
                },
                {
                  name: 'paddingY',
                  type: 'select',
                  label: 'Padding Vertical',
                  defaultValue: 'py-16',
                  options: [
                    { label: 'Pequeño', value: 'py-8' },
                    { label: 'Medio', value: 'py-12' },
                    { label: 'Normal', value: 'py-16' },
                    { label: 'Grande', value: 'py-20' },
                  ],
                },
              ],
            },
            {
              name: 'content',
              type: 'group',
              label: 'Contenido Principal',
              fields: [
                {
                  name: 'backgroundColor',
                  type: 'select',
                  label: 'Color de Fondo',
                  defaultValue: 'bg-white',
                  options: [
                    { label: 'Blanco', value: 'bg-white' },
                    { label: 'Cream', value: 'bg-cream' },
                    { label: 'Background', value: 'bg-background' },
                  ],
                },
                {
                  name: 'backgroundImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Imagen de Fondo',
                },
                {
                  name: 'paddingY',
                  type: 'select',
                  label: 'Padding Vertical',
                  defaultValue: 'py-16',
                  options: [
                    { label: 'Pequeño', value: 'py-8' },
                    { label: 'Medio', value: 'py-12' },
                    { label: 'Normal', value: 'py-16' },
                    { label: 'Grande', value: 'py-20' },
                  ],
                },
              ],
            },
          ],
        },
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
          name: 'therapistPhoto',
          type: 'upload',
          relationTo: 'media',
          label: 'Foto profesional',
        },
        {
          name: 'credentials',
          type: 'array',
          label: 'Formación y credenciales',
          fields: [
            {
              name: 'text',
              type: 'text',
              required: true,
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
          label: 'A quiénes acompaña',
          fields: [
            {
              name: 'text',
              type: 'text',
              required: true,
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
          name: 'sections',
          type: 'group',
          label: 'Configuración de Secciones',
          fields: [
            {
              name: 'header',
              type: 'group',
              label: 'Encabezado',
              fields: [
                {
                  name: 'backgroundColor',
                  type: 'select',
                  label: 'Color de Fondo',
                  defaultValue: 'bg-cream',
                  options: [
                    { label: 'Blanco', value: 'bg-white' },
                    { label: 'Cream', value: 'bg-cream' },
                    { label: 'Background', value: 'bg-background' },
                  ],
                },
                {
                  name: 'backgroundImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Imagen de Fondo',
                },
              ],
            },
            {
              name: 'content',
              type: 'group',
              label: 'Contenido',
              fields: [
                {
                  name: 'backgroundColor',
                  type: 'select',
                  label: 'Color de Fondo',
                  defaultValue: 'bg-white',
                  options: [
                    { label: 'Blanco', value: 'bg-white' },
                    { label: 'Cream', value: 'bg-cream' },
                    { label: 'Background', value: 'bg-background' },
                  ],
                },
                {
                  name: 'backgroundImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Imagen de Fondo',
                },
              ],
            },
          ],
        },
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
      ],
    },
    {
      slug: 'services-page',
      label: 'Página de Servicios',
      fields: [
        {
          name: 'sections',
          type: 'group',
          label: 'Configuración de Secciones',
          fields: [
            {
              name: 'header',
              type: 'group',
              label: 'Encabezado',
              fields: [
                {
                  name: 'backgroundColor',
                  type: 'select',
                  label: 'Color de Fondo',
                  defaultValue: 'bg-cream',
                  options: [
                    { label: 'Blanco', value: 'bg-white' },
                    { label: 'Cream', value: 'bg-cream' },
                    { label: 'Background', value: 'bg-background' },
                  ],
                },
                {
                  name: 'backgroundImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Imagen de Fondo',
                },
              ],
            },
            {
              name: 'services',
              type: 'group',
              label: 'Lista de Servicios',
              fields: [
                {
                  name: 'backgroundColor',
                  type: 'select',
                  label: 'Color de Fondo',
                  defaultValue: 'bg-white',
                  options: [
                    { label: 'Blanco', value: 'bg-white' },
                    { label: 'Cream', value: 'bg-cream' },
                    { label: 'Background', value: 'bg-background' },
                  ],
                },
                {
                  name: 'backgroundImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Imagen de Fondo',
                },
              ],
            },
          ],
        },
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
          name: 'infoItems',
          type: 'array',
          label: 'Información importante',
          fields: [
            {
              name: 'text',
              type: 'text',
              required: true,
            },
          ],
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
          name: 'sections',
          type: 'group',
          label: 'Configuración de Secciones',
          fields: [
            {
              name: 'header',
              type: 'group',
              label: 'Encabezado',
              fields: [
                {
                  name: 'backgroundColor',
                  type: 'select',
                  label: 'Color de Fondo',
                  defaultValue: 'bg-cream',
                  options: [
                    { label: 'Blanco', value: 'bg-white' },
                    { label: 'Cream', value: 'bg-cream' },
                    { label: 'Background', value: 'bg-background' },
                  ],
                },
                {
                  name: 'backgroundImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Imagen de Fondo',
                },
              ],
            },
            {
              name: 'content',
              type: 'group',
              label: 'Contenido',
              fields: [
                {
                  name: 'backgroundColor',
                  type: 'select',
                  label: 'Color de Fondo',
                  defaultValue: 'bg-white',
                  options: [
                    { label: 'Blanco', value: 'bg-white' },
                    { label: 'Cream', value: 'bg-cream' },
                    { label: 'Background', value: 'bg-background' },
                  ],
                },
                {
                  name: 'backgroundImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Imagen de Fondo',
                },
              ],
            },
          ],
        },
        {
          name: 'title',
          type: 'text',
          defaultValue: 'Preguntas Frecuentes',
          label: 'Título',
        },
        {
          name: 'subtitle',
          type: 'text',
          defaultValue: 'Resolvemos tus dudas sobre el proceso terapéutico',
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
