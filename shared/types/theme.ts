export type ThemeName = 'nature' | 'light' | 'dark'

export interface ThemePalette {
  bg: string
  surface: string
  text: string
  border: string
  accent: string
}

export interface ThemeOption {
  id: ThemeName
  label: string
}
