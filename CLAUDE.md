# nuxt-and-contentful — Project Guidelines

## Overview
This is a Nuxt 4 + Vue 3 + TypeScript project with Contentful CMS integration and Tailwind CSS styling. All code follows Clean Code principles, SOLID patterns, and modern Vue 3 best practices.

---

## Clean Code Principles

### 1. Naming
- Use clear, descriptive names that reveal intent
- Functions: use verbs (`fetchPosts`, `validateEmail`, `calculateTotal`)
- Variables: use nouns (`user`, `postCount`, `isLoading`)
- Avoid single-letter variables except in loops (`i`, `j`) or short-lived scopes
- No magic numbers or strings — use named constants

```typescript
// ❌ Bad
const d = new Date()
const x = posts.length > 5

// ✅ Good
const currentDate = new Date()
const hasMultiplePosts = posts.length > 5
```

### 2. Functions
- Do one thing well (single responsibility)
- Keep them small and focused (< 20 lines ideally)
- Use default parameters for optional values
- Return early to reduce nesting

```typescript
// ❌ Bad
function processPost(post: Post) {
  if (post && post.title && post.slug) {
    if (post.publishDate) {
      // ... process
    }
  }
}

// ✅ Good
function processPost(post: Post) {
  if (!isValidPost(post)) return
  // ... process
}

function isValidPost(post: Post): boolean {
  return !!post?.title && !!post?.slug && !!post?.publishDate
}
```

### 3. Comments
- No comments explaining WHAT the code does — the code itself should be clear
- Comments explain WHY a decision was made, gotchas, or non-obvious constraints
- No stale comments — remove them if they become inaccurate

```typescript
// ❌ Bad
// Set isLoading to true
const isLoading = ref(true)

// ✅ Good
// Contentful queries can take 2-3s on slow networks; show spinner early
const isLoading = ref(true)
```

### 4. DRY (Don't Repeat Yourself)
- Extract repeated logic into functions or composables
- Use composition over duplication
- Three similar lines → extract; two identical blocks → refactor

### 5. Error Handling
- Catch errors at system boundaries (API calls, user input)
- Validate input at boundaries, trust internal code
- Provide meaningful error messages for users
- Log errors for debugging

```typescript
try {
  const { data } = await client.query({ query: GET_POSTS })
  posts.value = data.blogPostCollection.items
} catch (err) {
  error.value = err instanceof Error ? err.message : 'Failed to load posts'
  console.error('GraphQL error:', err)
}
```

---

## SOLID Principles

### S — Single Responsibility
Each function/component/module has one reason to change.

```typescript
// ❌ Bad: composable does fetching + caching + pagination
export function usePostsMessy() {
  // ... everything together
}

// ✅ Good: separate concerns
export function usePostsPaginated() {
  // Only handles pagination logic
}

export function usePostCache() {
  // Only handles caching
}
```

### O — Open/Closed
Open for extension, closed for modification.

```typescript
// ✅ Pass configuration to make composables extensible
export function usePostsPaginated(options: {
  limit?: number
  sortBy?: 'date' | 'title'
} = {}) {
  const limit = options.limit ?? 6
  const sortBy = options.sortBy ?? 'date'
  // ...
}
```

### L — Liskov Substitution
Subtypes must be substitutable for base types without breaking.

```typescript
// ✅ All Post implementations have the same contract
interface Post {
  id: string
  title: string
  slug: string
  publishDate: string
}

// Any function accepting Post works with any Post type
function renderPost(post: Post) {
  // ...
}
```

### I — Interface Segregation
Depend on small, focused interfaces, not large monolithic ones.

```typescript
// ❌ Bad: client depends on everything
interface FullPost {
  id: string
  title: string
  body: string
  author: Author
  tags: string[]
  comments: Comment[]
  // 20 more fields
}

// ✅ Good: use specific interfaces per context
interface PostSummary {
  id: string
  title: string
  slug: string
}

interface PostDetail extends PostSummary {
  body: string
  author: Author
  tags: string[]
}
```

### D — Dependency Inversion
Depend on abstractions, not concrete implementations.

```typescript
// ✅ Accept generic client, not hardcoded Apollo
export function usePostsPaginated(client: GraphQLClient) {
  // client is abstracted; implementation details are hidden
}
```

---

## Vue 3 & Nuxt Best Practices

### Composables
- Use `<script setup>` syntax (cleaner, better tree-shaking)
- Extract reusable logic into composables (naming: `useXxx`)
- Keep composables pure — avoid side effects in exports
- Use `readonly()` for state the caller shouldn't mutate

```typescript
// ✅ Good composable
export function usePostsPaginated(limit = 6) {
  const posts = ref<Post[]>([])
  const isLoading = ref(true)

  async function fetchPosts() {
    // ...
  }

  return {
    posts: readonly(posts),
    isLoading: readonly(isLoading),
    fetchPosts, // caller can invoke
  }
}
```

### Components
- Prefer functional components (use `<script setup>`)
- One component per file; naming matches filename (PascalCase)
- Keep components focused — if it does multiple things, split it
- Props should be simple, validated with TypeScript
- Emit custom events with clear names

```typescript
// ✅ Good component
<script setup lang="ts">
interface Props {
  post: Post
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
})

const emit = defineEmits<{
  select: [id: string]
}>()
</script>
```

### Reactivity
- Use `ref()` for primitives and objects
- Use `computed()` for derived state (auto-tracks dependencies)
- Use `watch()` sparingly and with specific triggers
- Avoid unnecessary watchers — use computed instead

```typescript
// ❌ Bad: watcher recalculates when not needed
watch(posts, () => {
  filteredPosts.value = posts.value.filter(...)
})

// ✅ Good: computed auto-tracks dependency
const filteredPosts = computed(() =>
  posts.value.filter(...)
)
```

---

## TypeScript Standards

### Type Safety
- Use strict mode (`strict: true` in tsconfig.json)
- Avoid `any` — use `unknown` if needed, then narrow
- Use discriminated unions for state machines
- Type function parameters and returns explicitly

```typescript
// ❌ Bad
function processPost(post: any) {
  return post.title.toUpperCase()
}

// ✅ Good
function processPost(post: Post): string {
  return post.title.toUpperCase()
}
```

### Generics
- Use generics to write DRY, reusable code
- Keep generic constraints readable

```typescript
// ✅ Good: generic composable for any API response
export function useFetch<T>(url: string) {
  const data = ref<T | null>(null)
  const error = ref<Error | null>(null)

  onMounted(async () => {
    try {
      const response = await fetch(url)
      data.value = await response.json()
    } catch (err) {
      error.value = err as Error
    }
  })

  return { data: readonly(data), error: readonly(error) }
}
```

### SEO & Meta Tags (usePageSeo Composable)
- All SEO implementations must be **fully typed** with TypeScript
- Use `usePageSeo` composable from `app/composables/usePageSeo.ts` for all page meta tags
- Interface `PageSeoInput` defines required/optional fields — follow it strictly
- All page titles, descriptions, and schema data must be typed
- JSON-LD schema generation must use typed helpers from `app/utils/seoSchema.ts`
- Verify TypeScript compatibility with **`npm run build`** before committing SEO changes
- Example: When setting meta tags, always type the input object

```typescript
// ✅ Good: fully typed SEO implementation
const seoData: PageSeoInput = {
  title: 'My Page',
  description: 'Page description',
  image: post?.heroImage?.url,
  author: post?.author ? { name: post.author.name } : undefined,
  publishDate: post?.publishDate,
  type: 'article',
}

usePageSeo(seoData)

// ❌ Bad: untyped, may cause build errors
usePageSeo({
  title: 'My Page',
  foo: 'bar',  // ← not in interface, TypeScript error
})
```

**TypeScript Verification Checklist for SEO Changes**:
- [ ] Build passes: `npm run build` completes with no TypeScript errors
- [ ] All composable parameters match `PageSeoInput` interface
- [ ] Schema generators return properly typed objects
- [ ] No `any` types used in SEO utilities or page components
- [ ] Dynamic data (from Contentful) properly typed before passing to `usePageSeo`

---

## Tailwind CSS

### Rules
- Use utility classes only — no `<style>` blocks for layout/spacing
- Responsive-first: design mobile, use `md:` and `lg:` breakpoints
- Dark mode: use `dark:` prefixes for dark-mode variants
- Group related utilities: colors, spacing, typography in logical order
- No arbitrary values unless absolutely necessary

```vue
<!-- ✅ Good: utility-first, responsive, dark-mode aware -->
<div class="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  <div class="bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 md:p-6">
    <h2 class="text-lg md:text-xl font-bold text-gray-900 dark:text-white">Title</h2>
  </div>
</div>
```

---

## Apollo GraphQL

### Query Best Practices
- Define queries in composables, not components
- Use `gql` tag for syntax highlighting and validation
- Pass variables explicitly, not string interpolation
- Use `fetchPolicy: 'network-only'` for fresh data, `cache-first` for static data

```typescript
// ✅ Good: explicit query, variables, error handling
const GET_POST_BY_SLUG = gql`
  query GetPostBySlug($slug: String!) {
    blogPostCollection(where: { slug: $slug }, limit: 1) {
      items { ...fields }
    }
  }
`

const { data } = await client.query({
  query: GET_POST_BY_SLUG,
  variables: { slug },
  fetchPolicy: 'network-only',
})
```

---

## Project Structure

```
app/
  composables/     # Reusable logic (usePostsPaginated, usePostDetail)
  components/      # Reusable Vue components
  pages/          # Route pages (auto-routed by Nuxt)
    posts/
      index.vue   # /posts — list view
      [slug].vue  # /posts/:slug — detail view
  layouts/        # Layout wrappers (default.vue)

shared/
  types/          # TypeScript interfaces (Post, Author, PaginationInfo)

nuxt.config.ts    # Nuxt configuration
```

---

## Testing

### When Tests Are Required
- Composables: unit tests for complex logic (pagination, filtering)
- API mocking: test error states, empty states
- E2E: critical user flows (navigate list → view detail → back)

### Best Practices
- Test behavior, not implementation details
- Use descriptive test names (e.g., `should show error when query fails`)
- Mock Contentful API responses; don't hit live endpoints

---

## Code Review Checklist

- [ ] Names are clear and reveal intent
- [ ] No duplicated code (DRY principle)
- [ ] Functions/components are small and focused (SRP)
- [ ] TypeScript is strict (`any` avoided)
- [ ] Error handling is present at boundaries
- [ ] Tailwind classes only, no `<style>` blocks
- [ ] No stale comments
- [ ] Props are validated, returns are typed
- [ ] Responsive design tested on mobile/tablet/desktop
- [ ] Dark mode tested with `dark:` prefixes

---

## Common Gotchas

1. **Infinite Scroll & Duplicate Requests**
   - Lock `fetchNext()` while request is in-flight
   - Stop fetching when `remaining === 0`

2. **Dynamic Routes in Nuxt**
   - `posts/[slug].vue` is NOT anidated under `posts.vue`
   - Use `posts/index.vue` + `posts/[slug].vue` in same folder

3. **Apollo Caching**
   - `useAsyncQuery` caches by query+variables
   - For pagination, use imperative `client.query()` instead

4. **Tailwind Dark Mode**
   - Ensure `darkMode: 'class'` in tailwind.config
   - Always pair light and dark: `bg-white dark:bg-gray-900`

---

## Resources

- [Vue 3 Docs](https://vuejs.org/)
- [Nuxt 4 Docs](https://nuxt.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Contentful GraphQL API](https://www.contentful.com/developers/docs/references/graphql-api/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Last Updated**: 2026-07-31  
**Owner**: wainerwise
