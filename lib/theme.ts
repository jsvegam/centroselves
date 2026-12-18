/**
 * Theme utility functions for dynamic theming from Payload CMS
 * Provides server-side fetching, client-side hooks, and utility functions
 */

import { getPayloadClient } from './payload'
import type React from 'react'

export interface ThemeSettings {
  colorPrimary?: string
  colorPrimaryLight?: string
  colorPrimaryDark?: string
  colorBackground?: string
  colorForeground?: string
  colorSecondary?: string
  colorSecondaryDark?: string
  colorAccent?: string
  colorAccentLight?: string
  fontBody?: string
  fontBodyWeight?: string
  fontHeading?: string
  fontHeadingWeight?: string
  fontSizeBase?: string
  lineHeight?: string
  spacingUnit?: string
  sectionPaddingY?: string
  containerMaxWidth?: string
  borderRadius?: string
}

/**
 * Fetch theme settings from Payload CMS (server-side only)
 */
export async function getThemeSettings(): Promise<ThemeSettings | null> {
  try {
    const payload = await getPayloadClient()
    const settings = await payload.findGlobal({
      slug: 'theme-settings',
    })

    return settings as ThemeSettings
  } catch (error) {
    console.error('Error fetching theme settings:', error)
    return null
  }
}

/**
 * Convert hex color to RGB values for CSS variables
 */
export function hexToRgb(hex: string): string | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? `${parseInt(result[1], 16)} ${parseInt(result[2], 16)} ${parseInt(result[3], 16)}`
    : null
}

/**
 * Generate CSS custom properties from theme settings
 */
export function generateThemeStyles(theme: ThemeSettings | null): React.CSSProperties {
  if (!theme) return {}

  const styles: Record<string, string> = {}

  // Colors - Using RGB format for better Tailwind compatibility
  if (theme.colorPrimary) {
    const rgb = hexToRgb(theme.colorPrimary)
    if (rgb) styles['--color-primary'] = rgb
    styles['--color-primary-hex'] = theme.colorPrimary
  }

  if (theme.colorPrimaryLight) {
    const rgb = hexToRgb(theme.colorPrimaryLight)
    if (rgb) styles['--color-primary-light'] = rgb
    styles['--color-primary-light-hex'] = theme.colorPrimaryLight
  }

  if (theme.colorPrimaryDark) {
    const rgb = hexToRgb(theme.colorPrimaryDark)
    if (rgb) styles['--color-primary-dark'] = rgb
    styles['--color-primary-dark-hex'] = theme.colorPrimaryDark
  }

  if (theme.colorBackground) {
    const rgb = hexToRgb(theme.colorBackground)
    if (rgb) styles['--color-background'] = rgb
    styles['--color-background-hex'] = theme.colorBackground
  }

  if (theme.colorForeground) {
    const rgb = hexToRgb(theme.colorForeground)
    if (rgb) styles['--color-foreground'] = rgb
    styles['--color-foreground-hex'] = theme.colorForeground
  }

  if (theme.colorSecondary) {
    const rgb = hexToRgb(theme.colorSecondary)
    if (rgb) styles['--color-secondary'] = rgb
    styles['--color-secondary-hex'] = theme.colorSecondary
  }

  if (theme.colorSecondaryDark) {
    const rgb = hexToRgb(theme.colorSecondaryDark)
    if (rgb) styles['--color-secondary-dark'] = rgb
    styles['--color-secondary-dark-hex'] = theme.colorSecondaryDark
  }

  if (theme.colorAccent) {
    const rgb = hexToRgb(theme.colorAccent)
    if (rgb) styles['--color-accent'] = rgb
    styles['--color-accent-hex'] = theme.colorAccent
  }

  if (theme.colorAccentLight) {
    const rgb = hexToRgb(theme.colorAccentLight)
    if (rgb) styles['--color-accent-light'] = rgb
    styles['--color-accent-light-hex'] = theme.colorAccentLight
  }

  // Legacy color names for backwards compatibility
  if (theme.colorPrimary) {
    const rgb = hexToRgb(theme.colorPrimary)
    if (rgb) styles['--sage'] = rgb
    styles['--sage-hex'] = theme.colorPrimary
  }

  if (theme.colorPrimaryLight) {
    const rgb = hexToRgb(theme.colorPrimaryLight)
    if (rgb) styles['--sage-light'] = rgb
    else if (theme.colorPrimary) {
      const rgb = hexToRgb(theme.colorPrimary)
      if (rgb) styles['--sage-light'] = rgb
    }
  }

  if (theme.colorPrimaryDark) {
    const rgb = hexToRgb(theme.colorPrimaryDark)
    if (rgb) styles['--sage-dark'] = rgb
    else if (theme.colorPrimary) {
      const rgb = hexToRgb(theme.colorPrimary)
      if (rgb) styles['--sage-dark'] = rgb
    }
  }

  if (theme.colorSecondary) {
    const rgb = hexToRgb(theme.colorSecondary)
    if (rgb) styles['--cream'] = rgb
    styles['--cream-hex'] = theme.colorSecondary
  }

  if (theme.colorSecondaryDark) {
    const rgb = hexToRgb(theme.colorSecondaryDark)
    if (rgb) styles['--cream-dark'] = rgb
    else if (theme.colorSecondary) {
      const rgb = hexToRgb(theme.colorSecondary)
      if (rgb) styles['--cream-dark'] = rgb
    }
  }

  if (theme.colorAccent) {
    const rgb = hexToRgb(theme.colorAccent)
    if (rgb) styles['--warm-gray'] = rgb
    styles['--warm-gray-hex'] = theme.colorAccent
  }

  if (theme.colorAccentLight) {
    const rgb = hexToRgb(theme.colorAccentLight)
    if (rgb) styles['--warm-gray-light'] = rgb
    else if (theme.colorAccent) {
      const rgb = hexToRgb(theme.colorAccent)
      if (rgb) styles['--warm-gray-light'] = rgb
    }
  }

  // Typography
  if (theme.fontBody) {
    styles['--font-body'] = `${theme.fontBody}, system-ui, sans-serif`
  }
  if (theme.fontHeading) {
    styles['--font-heading'] = `${theme.fontHeading}, Georgia, serif`
  }
  if (theme.fontBodyWeight) {
    styles['--font-body-weight'] = theme.fontBodyWeight
  }
  if (theme.fontHeadingWeight) {
    styles['--font-heading-weight'] = theme.fontHeadingWeight
  }
  if (theme.fontSizeBase) {
    styles['--font-size-base'] = theme.fontSizeBase
  }
  if (theme.lineHeight) {
    styles['--line-height'] = theme.lineHeight
  }

  // Spacing
  if (theme.spacingUnit) {
    styles['--spacing-unit'] = theme.spacingUnit
  }
  if (theme.borderRadius) {
    styles['--border-radius'] = theme.borderRadius
  }

  return styles as React.CSSProperties
}

/**
 * Get responsive Tailwind class names based on theme settings
 */
export function getResponsiveClasses(theme: ThemeSettings | null) {
  return {
    sectionPadding: theme?.sectionPaddingY || 'py-16',
    containerMaxWidth: theme?.containerMaxWidth || 'max-w-7xl',
  }
}

/**
 * Map CMS color fields to Tailwind utility classes
 */
export function getColorClasses() {
  return {
    primary: 'bg-[rgb(var(--color-primary))] text-white',
    primaryLight: 'bg-[rgb(var(--color-primary-light))] text-white',
    primaryDark: 'bg-[rgb(var(--color-primary-dark))] text-white',
    secondary: 'bg-[rgb(var(--color-secondary))] text-[rgb(var(--color-foreground))]',
    secondaryDark: 'bg-[rgb(var(--color-secondary-dark))] text-[rgb(var(--color-foreground))]',
    accent: 'bg-[rgb(var(--color-accent))] text-white',
    accentLight: 'bg-[rgb(var(--color-accent-light))] text-white',
    background: 'bg-[rgb(var(--color-background))] text-[rgb(var(--color-foreground))]',

    // Border classes
    borderPrimary: 'border-[rgb(var(--color-primary))]',
    borderSecondary: 'border-[rgb(var(--color-secondary))]',
    borderAccent: 'border-[rgb(var(--color-accent))]',

    // Text classes
    textPrimary: 'text-[rgb(var(--color-primary))]',
    textSecondary: 'text-[rgb(var(--color-secondary))]',
    textAccent: 'text-[rgb(var(--color-accent))]',
    textForeground: 'text-[rgb(var(--color-foreground))]',

    // Hover classes
    hoverPrimary: 'hover:bg-[rgb(var(--color-primary-dark))]',
    hoverSecondary: 'hover:bg-[rgb(var(--color-secondary-dark))]',
  }
}

/**
 * Generate dynamic font import URLs for Google Fonts
 */
export function getFontImportUrls(theme: ThemeSettings | null): string[] {
  if (!theme) return []

  const fonts: string[] = []

  if (theme.fontBody && theme.fontBody !== 'Inter' && theme.fontBody !== 'system-ui') {
    const weights = theme.fontBodyWeight ? `:wght@${theme.fontBodyWeight}` : ':wght@400;500;600'
    fonts.push(`https://fonts.googleapis.com/css2?family=${theme.fontBody.replace(' ', '+')}${weights}&display=swap`)
  }

  if (theme.fontHeading && theme.fontHeading !== 'Libre Baskerville' && theme.fontHeading !== 'Georgia') {
    const weights = theme.fontHeadingWeight ? `:wght@${theme.fontHeadingWeight}` : ':wght@400;700'
    fonts.push(`https://fonts.googleapis.com/css2?family=${theme.fontHeading.replace(' ', '+')}${weights}&display=swap`)
  }

  return fonts
}

/**
 * Get theme-aware spacing utilities
 */
export function getSpacingClasses(theme: ThemeSettings | null) {
  const baseUnit = theme?.spacingUnit || '16px'
  const unit = parseInt(baseUnit)

  return {
    xs: `${unit * 0.25}px`,
    sm: `${unit * 0.5}px`,
    md: `${unit}px`,
    lg: `${unit * 1.5}px`,
    xl: `${unit * 2}px`,
    '2xl': `${unit * 3}px`,
  }
}

/**
 * Client-side hook to access theme settings via context
 * Note: This requires a ThemeProvider wrapper component
 */
export function useThemeContext() {
  if (typeof window === 'undefined') {
    return null
  }

  // Try to read theme from CSS custom properties
  const root = document.documentElement
  const computedStyle = getComputedStyle(root)

  return {
    colorPrimary: computedStyle.getPropertyValue('--color-primary-hex').trim(),
    colorSecondary: computedStyle.getPropertyValue('--color-secondary-hex').trim(),
    colorAccent: computedStyle.getPropertyValue('--color-accent-hex').trim(),
    colorBackground: computedStyle.getPropertyValue('--color-background-hex').trim(),
    colorForeground: computedStyle.getPropertyValue('--color-foreground-hex').trim(),
  }
}

/**
 * Generate inline style object with theme colors
 */
export function getInlineColorStyle(
  color: 'primary' | 'secondary' | 'accent' | 'background' | 'foreground',
  property: 'backgroundColor' | 'color' | 'borderColor' = 'backgroundColor'
): React.CSSProperties {
  return {
    [property]: `rgb(var(--color-${color}))`
  }
}

/**
 * Utility to combine theme settings with component-specific overrides
 */
export function mergeThemeStyles(
  baseTheme: ThemeSettings | null,
  overrides: Partial<ThemeSettings>
): ThemeSettings {
  return {
    ...baseTheme,
    ...overrides,
  } as ThemeSettings
}
