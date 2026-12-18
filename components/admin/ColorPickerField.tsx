'use client'

import React from 'react'
import { useField } from '@payloadcms/ui'
import ColorPicker from './ColorPicker'

export const ColorPickerField = (props: any) => {
  const { path } = props
  const { value, setValue } = useField<string>({ path })

  return (
    <ColorPicker
      value={value || '#7a8f6e'}
      onChange={(newColor) => setValue(newColor)}
      label={props.field?.label as string}
      description={props.field?.admin?.description as string}
    />
  )
}
