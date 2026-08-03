<script setup lang="ts">
const { posts, remaining, isLoading, error, fetchNext } = usePostsPaginated(6)

const sentinel = ref<HTMLElement | null>(null)
let observer: IntersectionObserver | null = null

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        fetchNext()
      }
    },
    { rootMargin: '200px' },
  )
  if (sentinel.value) {
    observer.observe(sentinel.value)
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <main class="container mx-auto px-4 py-8 md:py-12">
    <h1 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6 md:mb-8">
      Artículos del Blog
    </h1>

    <div
      v-if="error && posts.length === 0"
      class="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 text-center"
    >
      <p class="text-red-600 dark:text-red-400 mb-4">{{ error }}</p>
      <button
        class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        @click="fetchNext"
      >
        Reintentar
      </button>
    </div>

    <template v-else>
      <div class="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      <NuxtLink
        v-for="post in posts"
        :key="post.sys.id"
        :to="`/posts/${post.slug}`"
        class="bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 md:p-6 block"
      >
        <div
          v-if="post.heroImage?.url"
          class="aspect-video rounded-md overflow-hidden mb-4"
        >
          <img
            :src="post.heroImage.url"
            :alt="post.title"
            class="w-full h-full object-cover"
          />
        </div>
        <div
          v-else
          class="aspect-video bg-gray-200 dark:bg-gray-700 rounded-md flex items-center justify-center mb-4"
        >
          <span class="text-gray-500">No image</span>
        </div>

        <h2 class="text-lg font-bold text-gray-900 dark:text-white mb-1">
          {{ post.title }}
        </h2>
        <p v-if="post.publishDate" class="text-sm text-gray-500 dark:text-gray-400 mb-2">
          {{ post.publishDate }}
        </p>
        <p v-if="post.description" class="text-sm text-gray-600 dark:text-gray-300">
          {{ post.description }}
        </p>
      </NuxtLink>
      </div>

      <div ref="sentinel" class="h-1"></div>

      <div v-if="isLoading" class="flex justify-center py-8">
        <div
          class="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"
        ></div>
      </div>

      <div
        v-else-if="error && posts.length > 0"
        class="text-center py-6"
      >
        <p class="text-red-600 dark:text-red-400 mb-2">{{ error }}</p>
        <button
          class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          @click="fetchNext"
        >
          Reintentar
        </button>
      </div>

      <p
        v-else-if="remaining === 0 && posts.length > 0"
        class="text-center text-gray-500 dark:text-gray-400 py-6"
      >
        No hay más artículos
      </p>
    </template>
  </main>
</template>
