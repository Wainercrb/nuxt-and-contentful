import { computed, readonly } from 'vue'
import type { ThemeName, ThemePalette, ThemeOption } from '#shared/types/theme'

const THEME_STORAGE_KEY = 'theme'

function readStoredTheme(): string | null {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY)
  } catch {
    return null
  }
}

function writeStoredTheme(theme: ThemeName): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // localStorage unavailable (private mode, disabled storage) — in-memory state still works
  }
}

export function useTheme() {
  const appConfig = useAppConfig()
  const palettes = appConfig.theme.palettes as Record<ThemeName, ThemePalette>
  const options = appConfig.theme.options as ThemeOption[]
  const defaultTheme = appConfig.theme.defaultTheme as ThemeName

  const currentTheme = useState<ThemeName>('theme', () => defaultTheme)

  const palette = computed<ThemePalette>(() => palettes[currentTheme.value])

  const cssVariables = computed<string>(() => {
    const p = palette.value
    return `:root{--color-bg:${p.bg};--color-surface:${p.surface};--color-text:${p.text};--color-border:${p.border};--color-accent:${p.accent}}`
  })

  function isThemeName(value: string): value is ThemeName {
    return value in palettes
  }

  function setTheme(theme: ThemeName): void {
    if (!isThemeName(theme)) return
    currentTheme.value = theme
    writeStoredTheme(theme)
  }

  function initTheme(): void {
    const stored = readStoredTheme()
    if (stored && isThemeName(stored)) {
      currentTheme.value = stored
    }
  }

  return {
    currentTheme: readonly(currentTheme),
    palette,
    cssVariables,
    options,
    setTheme,
    initTheme,
  }
}
