'use client'

import React, { useState } from 'react'

interface ColorPickerProps {
  value?: string
  onChange: (value: string) => void
  label?: string
  description?: string
  presets?: string[][]
}

const DEFAULT_PRESETS = [
  // Verdes naturales
  ['#7a8f6e', '#6b7f5f', '#5e7252', '#8fa07d', '#9aab8f', '#a8b89d'],
  // Neutros cálidos
  ['#faf8f5', '#f5f1eb', '#ede8e0', '#e5e1d8', '#d4cfc5', '#c9c0b3'],
  // Grises cálidos
  ['#6b635b', '#7d7569', '#9e958c', '#b5aca0', '#ccc3b7', '#5a524a'],
  // Oscuros
  ['#2d2d2d', '#3a3a3a', '#4a4a4a', '#1a1a1a', '#0d0d0d', '#525252'],
  // Azules
  ['#4a7c8e', '#5a8c9e', '#3a6c7e', '#6a9cae', '#7aacbe', '#2a5c6e'],
  // Tierra
  ['#8b7355', '#9b8365', '#7b6345', '#ab9375', '#bba385', '#6b5335'],
]

const ColorPicker: React.FC<ColorPickerProps> = ({
  value = '#7a8f6e',
  onChange,
  label,
  description,
  presets = DEFAULT_PRESETS,
}) => {
  const [currentColor, setCurrentColor] = useState(value || '#7a8f6e')
  const [showPicker, setShowPicker] = useState(false)

  const handleColorChange = (newColor: string) => {
    setCurrentColor(newColor)
    onChange(newColor)
  }

  const handleHexInput = (hex: string) => {
    // Permitir escribir sin #
    let cleanHex = hex.trim()
    if (!cleanHex.startsWith('#')) {
      cleanHex = '#' + cleanHex
    }

    // Validar formato hex
    if (/^#[0-9A-Fa-f]{6}$/.test(cleanHex)) {
      handleColorChange(cleanHex)
    } else if (cleanHex === '#' || /^#[0-9A-Fa-f]{0,6}$/.test(cleanHex)) {
      setCurrentColor(cleanHex)
    }
  }

  return (
    <div style={{ marginBottom: '1.5rem' }}>
      {label && (
        <label style={{
          display: 'block',
          marginBottom: '0.5rem',
          fontSize: '14px',
          fontWeight: 500,
          color: '#333'
        }}>
          {label}
        </label>
      )}

      {description && (
        <p style={{
          marginBottom: '0.75rem',
          fontSize: '13px',
          color: '#666',
          lineHeight: '1.4'
        }}>
          {description}
        </p>
      )}

      <div style={{
        display: 'flex',
        gap: '1rem',
        alignItems: 'center',
        flexWrap: 'wrap'
      }}>
        {/* Preview grande con borde */}
        <div
          style={{
            width: '80px',
            height: '80px',
            backgroundColor: currentColor,
            border: '3px solid #e5e5e5',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1), inset 0 0 0 1px rgba(0,0,0,0.1)',
            cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s',
            position: 'relative',
          }}
          onClick={() => setShowPicker(!showPicker)}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)'
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15), inset 0 0 0 1px rgba(0,0,0,0.1)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)'
            e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1), inset 0 0 0 1px rgba(0,0,0,0.1)'
          }}
          title="Click para abrir selector de color"
        >
          <input
            type="color"
            value={currentColor}
            onChange={(e) => handleColorChange(e.target.value)}
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              opacity: 0,
              cursor: 'pointer',
            }}
          />
        </div>

        {/* Input de código hex con botón */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <input
              type="text"
              value={currentColor}
              onChange={(e) => handleHexInput(e.target.value)}
              placeholder="#000000"
              maxLength={7}
              style={{
                padding: '0.6rem 0.8rem',
                border: '2px solid #e5e5e5',
                borderRadius: '6px',
                fontFamily: 'monospace',
                fontSize: '15px',
                width: '110px',
                fontWeight: 500,
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => e.target.style.borderColor = '#7a8f6e'}
              onBlur={(e) => e.target.style.borderColor = '#e5e5e5'}
            />
            <button
              type="button"
              onClick={() => setShowPicker(!showPicker)}
              style={{
                padding: '0.6rem 1rem',
                backgroundColor: '#7a8f6e',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 500,
                transition: 'background-color 0.2s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#6b7f5f'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#7a8f6e'}
            >
              {showPicker ? 'Ocultar paleta' : 'Ver paleta'}
            </button>
          </div>
          <div style={{ fontSize: '12px', color: '#999' }}>
            Escribe el código hex o haz click en el cuadro
          </div>
        </div>
      </div>

      {/* Paletas de colores sugeridos */}
      {showPicker && (
        <div style={{
          marginTop: '1.5rem',
          padding: '1.5rem',
          backgroundColor: '#fafafa',
          borderRadius: '8px',
          border: '1px solid #e5e5e5'
        }}>
          <div style={{
            fontSize: '13px',
            marginBottom: '1rem',
            color: '#666',
            fontWeight: 500
          }}>
            💡 Colores sugeridos (haz click para seleccionar):
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {presets.map((palette, paletteIndex) => (
              <div key={paletteIndex} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {palette.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleColorChange(preset)}
                    style={{
                      width: '48px',
                      height: '48px',
                      backgroundColor: preset,
                      border: currentColor.toLowerCase() === preset.toLowerCase()
                        ? '3px solid #333'
                        : '2px solid #ddd',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      boxShadow: currentColor.toLowerCase() === preset.toLowerCase()
                        ? '0 0 0 2px #fff, 0 0 0 5px #333'
                        : '0 2px 4px rgba(0,0,0,0.1)',
                      transition: 'all 0.2s',
                      position: 'relative',
                    }}
                    title={preset}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.1)'
                      e.currentTarget.style.zIndex = '10'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)'
                      e.currentTarget.style.zIndex = '1'
                    }}
                  />
                ))}
              </div>
            ))}
          </div>

          <div style={{
            marginTop: '1rem',
            padding: '0.75rem',
            backgroundColor: '#fff',
            borderRadius: '6px',
            fontSize: '12px',
            color: '#666',
            border: '1px solid #e5e5e5'
          }}>
            <strong>Consejo:</strong> Los colores de la misma fila combinan bien entre sí.
            Puedes usarlos para crear una paleta armoniosa en todo el sitio.
          </div>
        </div>
      )}
    </div>
  )
}

export default ColorPicker
