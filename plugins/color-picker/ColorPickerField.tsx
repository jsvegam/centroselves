'use client'

import React, { useState } from 'react'
import { useField } from '@payloadcms/ui'
import './styles.css'

const COLOR_PALETTES = [
  { name: 'Verdes', colors: ['#7a8f6e', '#6b7f5f', '#5e7252', '#8fa07d', '#9aab8f', '#a8b89d'] },
  { name: 'Neutros', colors: ['#faf8f5', '#f5f1eb', '#ede8e0', '#e5e1d8', '#d4cfc5', '#c9c0b3'] },
  { name: 'Grises', colors: ['#6b635b', '#7d7569', '#9e958c', '#b5aca0', '#ccc3b7', '#5a524a'] },
  { name: 'Oscuros', colors: ['#2d2d2d', '#3a3a3a', '#4a4a4a', '#1a1a1a', '#0d0d0d', '#525252'] },
  { name: 'Azules', colors: ['#4a7c8e', '#5a8c9e', '#3a6c7e', '#6a9cae', '#7aacbe', '#2a5c6e'] },
  { name: 'Tierra', colors: ['#8b7355', '#9b8365', '#7b6345', '#ab9375', '#bba385', '#6b5335'] },
]

export const ColorPickerField = (props: any) => {
  const { path } = props
  const { value, setValue } = useField<string>({ path })
  const [showModal, setShowModal] = useState(false)
  const [tempColor, setTempColor] = useState(value || '#7a8f6e')

  const currentColor = value || '#7a8f6e'

  const handleApply = () => {
    setValue(tempColor)
    setShowModal(false)
  }

  const handleCancel = () => {
    setTempColor(currentColor)
    setShowModal(false)
  }

  return (
    <div className="color-picker-wrapper">
      <label className="field-label">
        {props.field?.label || 'Color'}
      </label>
      {props.field?.admin?.description && (
        <div className="field-description">{props.field.admin.description}</div>
      )}

      <div className="color-picker-input-group">
        <div
          className="color-preview"
          style={{ backgroundColor: currentColor }}
          onClick={() => setShowModal(true)}
          title="Click para elegir color"
        />
        <input
          type="text"
          value={currentColor}
          onChange={(e) => {
            const hex = e.target.value
            if (/^#[0-9A-Fa-f]{0,6}$/.test(hex) || hex === '#') {
              setValue(hex)
            }
          }}
          placeholder="#000000"
          className="color-hex-input"
        />
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="color-picker-button"
        >
          Elegir Color
        </button>
      </div>

      {showModal && (
        <div className="color-modal-overlay" onClick={handleCancel}>
          <div className="color-modal" onClick={(e) => e.stopPropagation()}>
            <div className="color-modal-header">
              <h3>Selector de Color</h3>
              <button
                type="button"
                onClick={handleCancel}
                className="color-modal-close"
              >
                ✕
              </button>
            </div>

            <div className="color-modal-body">
              {/* Preview grande */}
              <div className="color-current-preview">
                <div
                  className="color-preview-large"
                  style={{ backgroundColor: tempColor }}
                />
                <div className="color-preview-info">
                  <div className="color-preview-label">Color seleccionado:</div>
                  <div className="color-preview-hex">{tempColor}</div>
                </div>
              </div>

              {/* Selector nativo */}
              <div className="color-native-picker">
                <label>Selector de color:</label>
                <input
                  type="color"
                  value={tempColor}
                  onChange={(e) => setTempColor(e.target.value)}
                  className="color-input-native"
                />
              </div>

              {/* Input hex */}
              <div className="color-hex-editor">
                <label>Código hexadecimal:</label>
                <input
                  type="text"
                  value={tempColor}
                  onChange={(e) => {
                    const hex = e.target.value
                    if (/^#[0-9A-Fa-f]{0,6}$/.test(hex) || hex === '#') {
                      setTempColor(hex)
                    }
                  }}
                  placeholder="#000000"
                  className="color-hex-input-modal"
                />
              </div>

              {/* Paletas */}
              <div className="color-palettes">
                <div className="color-palettes-label">
                  💡 Paletas sugeridas (click para seleccionar):
                </div>
                {COLOR_PALETTES.map((palette) => (
                  <div key={palette.name} className="color-palette-row">
                    <div className="color-palette-name">{palette.name}</div>
                    <div className="color-palette-colors">
                      {palette.colors.map((color) => (
                        <button
                          key={color}
                          type="button"
                          onClick={() => setTempColor(color)}
                          className={`color-swatch ${tempColor.toLowerCase() === color.toLowerCase() ? 'selected' : ''}`}
                          style={{ backgroundColor: color }}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="color-modal-footer">
              <button
                type="button"
                onClick={handleCancel}
                className="color-modal-btn-cancel"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleApply}
                className="color-modal-btn-apply"
              >
                Aplicar Color
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
