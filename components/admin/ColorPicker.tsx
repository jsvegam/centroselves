'use client'

import React, { useState } from 'react'
import { useField } from '@payloadcms/ui'

const COLOR_PALETTES = [
  { name: 'Verdes', colors: ['#7a8f6e', '#6b7f5f', '#5e7252', '#8fa07d', '#9aab8f', '#a8b89d'] },
  { name: 'Neutros', colors: ['#faf8f5', '#f5f1eb', '#ede8e0', '#e5e1d8', '#d4cfc5', '#c9c0b3'] },
  { name: 'Grises', colors: ['#6b635b', '#7d7569', '#9e958c', '#b5aca0', '#ccc3b7', '#5a524a'] },
  { name: 'Oscuros', colors: ['#2d2d2d', '#3a3a3a', '#4a4a4a', '#1a1a1a', '#0d0d0d', '#525252'] },
  { name: 'Azules', colors: ['#4a7c8e', '#5a8c9e', '#3a6c7e', '#6a9cae', '#7aacbe', '#2a5c6e'] },
  { name: 'Tierra', colors: ['#8b7355', '#9b8365', '#7b6345', '#ab9375', '#bba385', '#6b5335'] },
]

export const ColorPicker: React.FC<any> = (props) => {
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
    <>
      <style jsx>{`
        .color-picker-wrapper {
          margin-bottom: 20px;
        }
        .field-label {
          display: block;
          font-weight: 600;
          margin-bottom: 8px;
          font-size: 14px;
        }
        .field-description {
          font-size: 13px;
          color: #666;
          margin-bottom: 8px;
        }
        .color-picker-input-group {
          display: flex;
          gap: 10px;
          align-items: center;
        }
        .color-preview {
          width: 50px;
          height: 50px;
          border: 2px solid #ddd;
          border-radius: 6px;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .color-preview:hover {
          transform: scale(1.05);
          box-shadow: 0 2px 8px rgba(0,0,0,0.15);
        }
        .color-hex-input {
          flex: 1;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-family: monospace;
          font-size: 14px;
        }
        .choose-color-btn {
          padding: 10px 20px;
          background: #0070f3;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 500;
          transition: background 0.2s;
        }
        .choose-color-btn:hover {
          background: #0051cc;
        }
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10000;
        }
        .modal-content {
          background: white;
          border-radius: 12px;
          padding: 24px;
          max-width: 500px;
          width: 90%;
          max-height: 80vh;
          overflow-y: auto;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        }
        .modal-header {
          margin-bottom: 20px;
        }
        .modal-title {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 8px;
        }
        .modal-preview-row {
          display: flex;
          gap: 15px;
          align-items: center;
          margin-bottom: 20px;
        }
        .modal-preview {
          width: 80px;
          height: 80px;
          border: 2px solid #ddd;
          border-radius: 8px;
        }
        .modal-inputs {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .native-picker {
          width: 100%;
          height: 40px;
          border: 1px solid #ddd;
          border-radius: 4px;
          cursor: pointer;
        }
        .palettes-section {
          margin-bottom: 20px;
        }
        .palette-title {
          font-weight: 600;
          margin-bottom: 8px;
          font-size: 13px;
          color: #555;
        }
        .palette-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 8px;
          margin-bottom: 16px;
        }
        .color-swatch {
          width: 100%;
          aspect-ratio: 1;
          border: 2px solid #ddd;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .color-swatch:hover {
          transform: scale(1.1);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }
        .color-swatch.selected {
          border-color: #0070f3;
          border-width: 3px;
          box-shadow: 0 0 0 2px rgba(0, 112, 243, 0.2);
        }
        .modal-actions {
          display: flex;
          gap: 10px;
          justify-content: flex-end;
          margin-top: 20px;
          padding-top: 20px;
          border-top: 1px solid #eee;
        }
        .btn {
          padding: 10px 24px;
          border-radius: 6px;
          font-weight: 500;
          cursor: pointer;
          border: none;
          transition: all 0.2s;
        }
        .btn-cancel {
          background: #f1f1f1;
          color: #333;
        }
        .btn-cancel:hover {
          background: #e1e1e1;
        }
        .btn-apply {
          background: #0070f3;
          color: white;
        }
        .btn-apply:hover {
          background: #0051cc;
        }
      `}</style>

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
            className="color-hex-input"
            value={currentColor}
            onChange={(e) => setValue(e.target.value)}
            placeholder="#000000"
          />
          <button
            type="button"
            className="choose-color-btn"
            onClick={() => setShowModal(true)}
          >
            Elegir Color
          </button>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={handleCancel}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Seleccionar Color</h3>
            </div>

            <div className="modal-preview-row">
              <div
                className="modal-preview"
                style={{ backgroundColor: tempColor }}
              />
              <div className="modal-inputs">
                <input
                  type="color"
                  className="native-picker"
                  value={tempColor}
                  onChange={(e) => setTempColor(e.target.value)}
                />
                <input
                  type="text"
                  className="color-hex-input"
                  value={tempColor}
                  onChange={(e) => setTempColor(e.target.value)}
                  placeholder="#000000"
                />
              </div>
            </div>

            <div className="palettes-section">
              {COLOR_PALETTES.map((palette) => (
                <div key={palette.name}>
                  <div className="palette-title">{palette.name}</div>
                  <div className="palette-grid">
                    {palette.colors.map((color) => (
                      <div
                        key={color}
                        className={`color-swatch ${tempColor === color ? 'selected' : ''}`}
                        style={{ backgroundColor: color }}
                        onClick={() => setTempColor(color)}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-cancel"
                onClick={handleCancel}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn btn-apply"
                onClick={handleApply}
              >
                Aplicar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default ColorPicker
