import plugin from 'tailwindcss/plugin'
import type { Config } from 'tailwindcss'

// Attribute-based theming: `dark:` stays wired to Tailwind's built-in
// darkMode selector strategy so the 83 existing `dark:` utilities keep
// working unchanged. `nature:`/`light:` are added as custom variants
// bound to the same `data-theme` attribute — do NOT addVariant('dark'),
// that would collide with and silently break the built-in variant.
export default <Config>{
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        theme: {
          bg: 'var(--color-bg)',
          surface: 'var(--color-surface)',
          text: 'var(--color-text)',
          border: 'var(--color-border)',
          accent: 'var(--color-accent)',
        },
      },
    },
  },
  plugins: [
    plugin(({ addVariant }) => {
      addVariant('nature', ['[data-theme="nature"] &', '&[data-theme="nature"]'])
      addVariant('light', ['[data-theme="light"] &', '&[data-theme="light"]'])
    }),
  ],
}
