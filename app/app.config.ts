import type { ThemeName, ThemePalette, ThemeOption } from '#shared/types/theme'

export default defineAppConfig({
  theme: {
    defaultTheme: 'light' as ThemeName,
    palettes: {
      nature: {
        bg: '#2d5016',
        surface: '#3f6b21',
        text: '#f0fdf4',
        border: '#4d7c0f',
        accent: '#a3e635',
      },
      light: {
        bg: '#ffffff',
        surface: '#f3f4f6',
        text: '#1f2937',
        border: '#e5e7eb',
        accent: '#2563eb',
      },
      dark: {
        bg: '#1f2937',
        surface: '#111827',
        text: '#f9fafb',
        border: '#374151',
        accent: '#60a5fa',
      },
    } satisfies Record<ThemeName, ThemePalette>,
    options: [
      { id: 'nature', label: 'Nature' },
      { id: 'light', label: 'Light' },
      { id: 'dark', label: 'Dark' },
    ] satisfies ThemeOption[],
  },
})
