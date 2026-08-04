# Design: Multi-Theme System (nature / light / dark)

## Technical Approach

One `data-theme` attribute on `<html>` is the single runtime switch. Palettes live as typed data in `app/app.config.ts`; `useTheme()` exposes the active theme from `useState` (SSR-safe singleton) and derives a CSS-variable block; `app.vue` renders both the attribute and that block through **reactive `useHead()`**, so the server already emits the default theme and no imperative DOM writes are needed. Tailwind (v3.4.19, `@nuxtjs/tailwindcss` 6.14) moves `darkMode` from `media` to `['selector','[data-theme="dark"]']`, keeping all 83 existing `dark:` utilities working, and gains `nature:` / `light:` variants plus `theme-*` color tokens bound to the CSS variables.

## Architecture Decisions

| Decision | Choice | Rejected alternative | Rationale |
|---|---|---|---|
| Palette source of truth | `app/app.config.ts` data → CSS vars injected via `useHead({ style })` | Static `[data-theme]` blocks in a CSS file | Satisfies "4th palette = 2 files"; avoids duplicating hex values in CSS and TS; reactive head keeps SSR + client in sync |
| Theme application | Reactive `useHead({ htmlAttrs, style })` | `document.documentElement.setAttribute` in `onMounted`/watcher | No hydration attribute mismatch, no flash of *default* theme, works in `nuxt generate` |
| Theme state | `useState<ThemeName>('theme')` | module-scoped `ref` / Pinia store | `useState` is the Nuxt-native SSR-safe singleton; Pinia is overkill for one scalar |
| `dark:` variant | Provided **only** by `darkMode: ['selector','[data-theme="dark"]']` — do **not** `addVariant('dark')` | Registering all three via `addVariant` | A manual `dark` variant collides with Tailwind's built-in and silently breaks the 83 existing utilities. Deviation from the initial sketch, intentional. |
| Variant selectors | Each variant registers two selectors: `[data-theme="x"] &` and `&[data-theme="x"]` | Descendant selector only | Descendant-only never matches `<html>` itself |
| ThemeToggle contract | Presentational: `props.current` + `emit('select')`; `AppHeader` wires `useTheme()` | Toggle calls `useTheme()` internally | Mirrors the existing `QuizTabSelector` container/presentational pattern |
| Persistence | `localStorage.theme`, read in `onMounted`, written in `setTheme` | Cookie / `useCookie` | Cookie is the SSR-per-request follow-up; out of scope here |

## Data Flow

    app.config.ts (palettes)      localStorage.theme
            │                             │ onMounted
            ▼                             ▼
        useAppConfig() ──→ useTheme() [useState 'theme'] ◄── setTheme()
                               │                                 ▲
                 ┌─────────────┴──────────────┐                  │
                 ▼                            ▼                  │
       app.vue useHead()              AppHeader ──props──→ ThemeToggle
   htmlAttrs['data-theme']            (current)   ◄─emit('select')─┘
   style ":root{--color-bg:…}"
                 │
                 ▼
     Tailwind: dark: / nature: / light: variants + bg-theme-bg, text-theme-text

## File Changes

| File | Action | Description |
|---|---|---|
| `shared/types/theme.ts` | Create | `ThemeName`, `ThemePalette`, `ThemeOption` types |
| `tailwind.config.ts` | Create | `darkMode` selector, `nature:`/`light:` variants via plugin, `theme.extend.colors.theme.*` var tokens. No `content` override (module derives it from `srcDir`) |
| `app/app.config.ts` | Create | `defineAppConfig({ theme: { defaultTheme, palettes, options } })` |
| `app/composables/useTheme.ts` | Create | State, `setTheme`, `initTheme`, `palette`, `cssVariables` |
| `app/app.vue` | Modify | `useTheme()` + reactive `useHead()`; `onMounted(initTheme)` |
| `app/components/molecules/ThemeToggle.vue` | Create | 3-button segmented control, `aria-pressed`, theme tokens |
| `app/components/organisms/AppHeader.vue` | Modify | Wire `useTheme()`, mount `<ThemeToggle>`; nav uses `bg-theme-bg`/`text-theme-text` so nature is provably visible |

## Interfaces / Contracts

```ts
// shared/types/theme.ts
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
```

```ts
// app/app.config.ts — palettes are the only place hex values exist
theme: {
  defaultTheme: 'light' as ThemeName,
  palettes: {
    nature: { bg: '#2d5016', surface: '#3f6b21', text: '#f0fdf4', border: '#4d7c0f', accent: '#a3e635' },
    light:  { bg: '#ffffff', surface: '#f3f4f6', text: '#1f2937', border: '#e5e7eb', accent: '#2563eb' },
    dark:   { bg: '#1f2937', surface: '#111827', text: '#f9fafb', border: '#374151', accent: '#60a5fa' },
  } satisfies Record<ThemeName, ThemePalette>,
  options: [ /* ThemeOption[] — drives ThemeToggle */ ],
}
```

```ts
// app/composables/useTheme.ts
interface UseThemeReturn {
  currentTheme: Readonly<Ref<ThemeName>>
  palette: ComputedRef<ThemePalette>
  cssVariables: ComputedRef<string>   // ":root{--color-bg:…;--color-text:…}"
  options: ThemeOption[]
  setTheme: (theme: ThemeName) => void
  initTheme: () => void               // client-only; reads localStorage
}
```

Rules: `setTheme` validates against `palettes` keys before assigning (unknown value ignored); every `localStorage` access is `try/catch`-guarded and falls back to in-memory state; no `any`; Tailwind tokens map as `bg-theme-bg`, `text-theme-text`, `border-theme-border`, `bg-theme-surface`, `text-theme-accent`.

## Testing Strategy

No test runner is installed in this repo, so verification is build- plus behaviour-based; do not invent a framework in this slice.

| Layer | What to Test | Approach |
|---|---|---|
| Type/build | No TS errors, palettes typed, `app.config` inference | `npm run build` (mandatory gate per CLAUDE.md) |
| Behaviour (manual) | Each of 3 themes changes the page; choice survives reload and route change | `npm run dev`, toggle from header, reload, navigate |
| Regression (manual) | The 22 components with `dark:` still render correctly under `data-theme="dark"` **and** under `light` (OS-dark users lose auto-dark) | Visual pass over `/`, `/services`, `/contact`, `/posts`, education pages |
| Resilience (manual) | Storage-blocked browser and stale/invalid `localStorage.theme` | Private mode with storage disabled; set `localStorage.theme = 'bogus'` → falls back to default |

## Threat Matrix

N/A — no routing changes, shell commands, subprocesses, VCS/PR automation, executable-file classification, or process-integration boundary. Only untrusted input is `localStorage.theme`, handled by allow-list validation in `setTheme`/`initTheme`.

## Migration / Rollout

No data migration. Single commit, no feature flag: both config files are new, and edits to `app.vue`/`AppHeader.vue` are additive, so revert restores Tailwind's `darkMode: 'media'` default. Stale `localStorage.theme` is inert after revert.

## Open Questions

- [ ] Proposal Q1 unresolved: no `system`/auto option in v1 — OS-dark users who never chose get `light`. Confirm acceptable.
- [ ] Proposal Q2: nature ships as variant + tokens with only header/nav restyled; site-wide nature restyle is a follow-up slice.
- [ ] Proposal Q3: `defaultTheme` assumed `light` (safest for the 83 existing `dark:` utilities), not `nature`.
