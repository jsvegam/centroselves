'use client'

import { useState, useMemo } from 'react'

interface Modality {
  name: string
  price?: string
}

interface Service {
  name: string
  description: string
  modalities: Modality[]
  duration: string
  price: string
}

interface ThemeSettings {
  colorPrimary?: string
  colorPrimaryLight?: string
  colorPrimaryDark?: string
  colorSecondary?: string
  colorSecondaryDark?: string
  colorAccent?: string
  colorAccentLight?: string
  colorBackground?: string
  colorForeground?: string
  borderRadius?: string
  fontBody?: string
  fontHeading?: string
  sectionPaddingY?: string
}

interface ServiceCardsProps {
  services: Service[]
  themeSettings?: ThemeSettings
  className?: string
  layout?: 'compact' | 'expanded'
  modalitiesDisplay?: 'pills' | 'buttons' | 'dropdown'
}

export default function ServiceCards({
  services,
  themeSettings,
  className = '',
  layout = 'expanded',
  modalitiesDisplay = 'pills'
}: ServiceCardsProps) {
  const [activeService, setActiveService] = useState(0)
  const [activeModality, setActiveModality] = useState(0)

  // Merge theme settings with defaults - must be before early return
  const theme = useMemo(() => ({
    colorPrimary: themeSettings?.colorPrimary || '#7a8f6e',
    colorPrimaryLight: themeSettings?.colorPrimaryLight || '#9aab8f',
    colorPrimaryDark: themeSettings?.colorPrimaryDark || '#5e7252',
    colorSecondary: themeSettings?.colorSecondary || '#f5f1eb',
    colorSecondaryDark: themeSettings?.colorSecondaryDark || '#ede8e0',
    colorAccent: themeSettings?.colorAccent || '#6b635b',
    colorAccentLight: themeSettings?.colorAccentLight || '#9e958c',
    colorBackground: themeSettings?.colorBackground || '#faf8f5',
    colorForeground: themeSettings?.colorForeground || '#2d2d2d',
    borderRadius: themeSettings?.borderRadius || '8px',
  }), [themeSettings])

  const current = services[activeService]
  if (!current) return null

  const currentPrice = current.modalities?.[activeModality]?.price || current.price

  // Dynamic styles for active service button
  const getServiceButtonStyle = (isActive: boolean) => ({
    backgroundColor: isActive ? theme.colorPrimary : theme.colorSecondary,
    color: isActive ? '#ffffff' : theme.colorAccent,
    borderRadius: theme.borderRadius,
    transition: 'all 0.2s ease',
  })

  // Dynamic styles for modality button/pill
  const getModalityButtonStyle = (isActive: boolean) => ({
    backgroundColor: isActive ? theme.colorPrimary : theme.colorSecondary,
    color: isActive ? '#ffffff' : theme.colorAccent,
    borderRadius: modalitiesDisplay === 'pills' ? '9999px' : theme.borderRadius,
    transition: 'all 0.2s ease',
  })

  // Dynamic styles for card container
  const getCardStyle = () => ({
    borderColor: theme.colorSecondaryDark,
    borderRadius: theme.borderRadius,
  })

  const renderModalitiesDropdown = () => (
    <select
      value={activeModality}
      onChange={(e) => setActiveModality(Number(e.target.value))}
      className="w-full px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2"
      style={{
        backgroundColor: theme.colorSecondary,
        color: theme.colorAccent,
        borderRadius: theme.borderRadius,
        borderColor: theme.colorSecondaryDark,
      }}
    >
      {current.modalities?.map((mod, i) => (
        <option key={i} value={i}>
          {mod.name}
        </option>
      ))}
    </select>
  )

  const renderModalitiesButtons = () => (
    <div className="flex flex-wrap gap-2">
      {current.modalities?.map((mod, i) => (
        <button
          key={i}
          onClick={() => setActiveModality(i)}
          className="px-4 py-2 text-sm font-medium transition-all duration-200 hover:shadow-sm focus:outline-none focus:ring-2"
          style={getModalityButtonStyle(activeModality === i)}
          onMouseEnter={(e) => {
            if (activeModality !== i) {
              e.currentTarget.style.backgroundColor = theme.colorSecondaryDark
            }
          }}
          onMouseLeave={(e) => {
            if (activeModality !== i) {
              e.currentTarget.style.backgroundColor = theme.colorSecondary
            }
          }}
        >
          {mod.name}
        </button>
      ))}
    </div>
  )

  return (
    <div className={className}>
      {/* Service type selector */}
      <div className={`flex ${layout === 'compact' ? 'flex-row flex-wrap' : 'flex-col sm:flex-row'} gap-2 mb-8`}>
        {services.map((service, index) => (
          <button
            key={index}
            onClick={() => {
              setActiveService(index)
              setActiveModality(0)
            }}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-all duration-200 hover:shadow-md focus:outline-none focus:ring-2 ${
              activeService === index ? 'shadow-md' : ''
            }`}
            style={getServiceButtonStyle(activeService === index)}
            onMouseEnter={(e) => {
              if (activeService !== index) {
                e.currentTarget.style.backgroundColor = theme.colorSecondaryDark
                e.currentTarget.style.color = theme.colorForeground
              }
            }}
            onMouseLeave={(e) => {
              if (activeService !== index) {
                e.currentTarget.style.backgroundColor = theme.colorSecondary
                e.currentTarget.style.color = theme.colorAccent
              }
            }}
          >
            {service.name}
          </button>
        ))}
      </div>

      {/* Selected service detail */}
      <div
        className="border p-8 transition-all duration-300"
        style={getCardStyle()}
      >
        <h2
          className="text-2xl font-bold mb-4"
          style={{ color: theme.colorForeground }}
        >
          {current.name}
        </h2>
        <p
          className="leading-relaxed mb-8"
          style={{ color: theme.colorAccent }}
        >
          {current.description}
        </p>

        <div className={`grid ${layout === 'compact' ? 'sm:grid-cols-2 gap-4' : 'sm:grid-cols-3 gap-6'}`}>
          {current.modalities && current.modalities.length > 0 && (
            <div className={layout === 'compact' ? 'col-span-2 sm:col-span-1' : ''}>
              <h3
                className="text-sm font-medium mb-3"
                style={{ color: theme.colorAccentLight }}
              >
                Modalidad
              </h3>
              {modalitiesDisplay === 'dropdown'
                ? renderModalitiesDropdown()
                : renderModalitiesButtons()
              }
            </div>
          )}

          <div>
            <h3
              className="text-sm font-medium mb-3"
              style={{ color: theme.colorAccentLight }}
            >
              Duración
            </h3>
            <p
              className="text-lg"
              style={{ color: theme.colorForeground }}
            >
              {current.duration}
            </p>
          </div>

          <div>
            <h3
              className="text-sm font-medium mb-3"
              style={{ color: theme.colorAccentLight }}
            >
              Valor
            </h3>
            <p
              className="text-2xl font-semibold"
              style={{ color: theme.colorPrimaryDark }}
            >
              {currentPrice}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
