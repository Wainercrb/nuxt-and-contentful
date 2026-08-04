# Proposal: Multi-Theme System (nature / light / dark)

## Intent

The site currently has no theme control: appearance is dictated by the OS via Tailwind's default `darkMode: 'media'`, and 83 ad-hoc `dark:` utilities across 22 components. Visitors cannot choose an appearance, the brand cannot express its "nature" identity, and any future palette requires touching every component. This change gives users an explicit, persisted theme choice and gives the codebase one extension point for adding palettes.

## Scope

### In Scope
- `tailwind.config.ts` (new): `darkMode: ['selector', '[data-theme="dark"]']` + custom plugin using `addVariant()` to expose `nature:` and `light:` variants bound to `[data-theme="..."]`.
- `app/app.config.ts` (new): the three palettes as data (nature = greens, light = light grays, dark = dark grays).
- `app/composables/useTheme.ts` (new): `useState`-backed current theme, `setTheme()`, localStorage persistence, `data-theme` write to `<html>`.
- `app/components/molecules/ThemeToggle.vue` (new): 3-way theme selector.
- `app/components/organisms/AppHeader.vue`: mount the toggle.
- `app/app.vue`: initialize `data-theme` from storage on mount.

### Out of Scope
- Rewriting the 83 existing `dark:` utilities into palette tokens — they keep working through selector dark mode; token migration is a later slice.
- Applying `nature:` styling across all 22 components (nature ships as an available variant + palette, broad restyle is follow-up).
- Tailwind v4 migration, server-side theme cookie/SSR pre-render, per-user account-level preference, `prefers-color-scheme` auto mode.

## Capabilities

### New Capabilities
- `theming`: available themes, selection, persistence, and application to the document root.

### Modified Capabilities
- None (no existing specs in `openspec/specs/`).

## Approach

Tailwind v3 stays; `@custom-variant` (v4-only) is emulated with a v3 plugin calling `addVariant('nature', '[data-theme="nature"] &')`. A single `data-theme` attribute on `<html>` is the only runtime switch, so existing `dark:` classes continue to work unchanged once dark mode moves from `media` to `selector`. Theme state lives in `useState` (SSR-safe singleton); localStorage read and attribute write happen client-side only, which is why initialization is deferred to `onMounted`.

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `tailwind.config.ts` | New | Variants + palette wiring |
| `app/app.config.ts` | New | Palette definitions |
| `app/composables/useTheme.ts` | New | State + persistence |
| `app/components/molecules/ThemeToggle.vue` | New | Selector UI |
| `app/components/organisms/AppHeader.vue` | Modified | Hosts toggle |
| `app/app.vue` | Modified | Theme bootstrap |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Theme flash (FOUC) on first paint because attribute is set after hydration | High | Accepted for v1; default `data-theme="light"` in SSR markup so the flash is only for non-default choosers. Inline head script is the documented follow-up. |
| Switching `darkMode` from `media` to `selector` silently drops dark styling for OS-dark users who never picked a theme | Medium | Explicitly declare "no automatic OS following in v1"; verify all 22 files render acceptably under `data-theme="light"`. |
| `nature` palette defined but barely visible, since components use literal gray utilities | Medium | Prove the variant on the header/toggle and at least one page surface; treat full restyle as scoped follow-up. |
| `localStorage` unavailable (private mode, SSR) | Low | Guard access, fall back to in-memory default. |

## Rollback Plan

Revert the commit. `tailwind.config.ts` and `app.config.ts` are new files (deleting them restores Tailwind defaults incl. `darkMode: 'media'`), and the only edits to existing files are additive (`ThemeToggle` mount in `AppHeader.vue`, bootstrap in `app.vue`). Stale `localStorage.theme` values are inert once `useTheme` is gone.

## Dependencies

- None. No new packages; `addVariant` ships with `tailwindcss@3.4.19`.

## Success Criteria

- [ ] Selecting each of nature / light / dark from the header visibly changes the page.
- [ ] Choice survives a full reload and applies on other routes.
- [ ] `npm run build` passes with no TypeScript errors; no `any` in theming code.
- [ ] Existing `dark:` utilities still take effect under `data-theme="dark"`.
- [ ] Adding a fourth palette requires editing only `app.config.ts` + `tailwind.config.ts`.

## Proposal question round

Unable to ask interactively (sub-agent). Assumptions above needing user confirmation:

1. **Automatic OS preference**: v1 drops `prefers-color-scheme` following entirely — a user with OS dark and no saved choice gets `light`. Acceptable, or must "system" be a fourth option in v1?
2. **Nature scope**: nature ships as an *available* variant + palette, not a full site restyle. Is a visibly-nature-themed whole site required for this change to be considered done?
3. **Default theme**: `light` assumed as the SSR/first-visit default. Should `nature` be the brand default instead?
4. **Flash tolerance**: is a brief default-theme flash for returning non-default users acceptable, or is the inline head script required in this slice?
5. **Toggle shape**: 3-button segmented control assumed (all themes visible). Preferred over a cycling single button or a dropdown?
