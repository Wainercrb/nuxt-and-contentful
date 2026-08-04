<script setup lang="ts">
const sentinel = ref<HTMLElement | null>(null)
let observer: IntersectionObserver | null = null

const { posts, isLoading, error, hasMore, loadMore, initialize } = usePostsPaginated()

await useAsyncData('posts-initial', () => initialize())

// SEO Configuration
usePageSeo({
  title: 'Blog - Artículos sobre Desarrollo Web',
  description: 'Explora todos nuestros artículos sobre Nuxt, Vue 3, TypeScript, arquitectura de software y mejores prácticas de desarrollo web.',
  type: 'page',
})

const setupObserver = () => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry?.isIntersecting) {
        loadMore()
      }
    },
    { rootMargin: '200px' },
  )

  if (sentinel.value) {
    observer.observe(sentinel.value)
  }
}

const cleanupObserver = () => {
  if (observer) {
    observer.disconnect()
  }
}

onMounted(() => {
  setupObserver()
})

onUnmounted(() => {
  cleanupObserver()
})
</script>

<template>
  <main class="container mx-auto px-4 py-8 md:py-12">
    <h1 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6 md:mb-8">
      Artículos del Blog
    </h1>

    <div v-if="error" class="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 text-center">
      <p class="text-red-600 dark:text-red-400 mb-4">Error al cargar artículos</p>
    </div>

    <div v-show="!error" class="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      <PostCard
        v-for="post in posts"
        :key="post.sys.id"
        :post="post"
        variant="featured"
      />
    </div>

    <div v-if="isLoading" class="flex justify-center py-8">
      <div class="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>

    <div ref="sentinel" class="h-1" />

    <p v-if="!hasMore" class="text-center text-gray-500 dark:text-gray-400 py-6">
      No hay más artículos
    </p>
  </main>
</template>
