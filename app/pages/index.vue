<script setup lang="ts">
import { tools } from '~/config/tools'

const { posts, error, initialize } = usePostsPaginated()

await useAsyncData('home-featured-posts', async () => {
  await initialize()
})

// SEO Configuration
usePageSeo({
  title: 'Blog de Desarrollo Web - Nuxt, Vue 3 y TypeScript',
  description: 'Descubre artículos sobre desarrollo web, arquitectura de software y mejores prácticas con Vue, Nuxt y TypeScript.',
  image: 'https://example.com/og-home.jpg',
  type: 'page',
})

const featuredPosts = computed(() => posts.value.slice(0, 3))
const hasContent = computed(() => featuredPosts.value.length > 0)
</script>

<template>
  <main>
    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-900 dark:to-blue-950 text-white py-12 md:py-20">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl md:text-5xl font-bold mb-4">
          Bienvenido a Nuestro Blog
        </h1>
        <p class="text-lg md:text-xl text-blue-100 max-w-2xl">
          Descubre artículos sobre desarrollo web, arquitectura de software y mejores prácticas con Vue, Nuxt y TypeScript.
        </p>
        <NuxtLink
          to="/posts"
          class="inline-block mt-6 px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
        >
          Ver todos los artículos →
        </NuxtLink>
      </div>
    </section>

    <!-- Featured Posts Section -->
    <section v-if="hasContent" class="py-12 md:py-20 bg-white dark:bg-gray-950">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Artículos Destacados
        </h2>
        <p class="text-gray-600 dark:text-gray-300 mb-12">
          Los últimos artículos del blog
        </p>

        <div v-if="!error" class="space-y-8">
          <PostCard
            v-for="post in featuredPosts"
            :key="post.sys.id"
            :post="post"
            variant="featured"
          />
        </div>

        <div
          v-else
          class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 text-center"
        >
          <p class="text-red-600 dark:text-red-400">
            Error al cargar los artículos. Intenta de nuevo más tarde.
          </p>
        </div>
      </div>
    </section>

    <!-- Empty State -->
    <section v-else class="py-12 md:py-20 bg-white dark:bg-gray-950">
      <div class="container mx-auto px-4 text-center">
        <p class="text-gray-600 dark:text-gray-300 mb-6">
          No hay artículos disponibles en este momento.
        </p>
        <NuxtLink
          to="/posts"
          class="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
        >
          Ver página de posts
        </NuxtLink>
      </div>
    </section>

    <!-- Tools Section -->
    <section class="py-12 md:py-20 bg-white dark:bg-gray-950">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Herramientas
        </h2>
        <p class="text-gray-600 dark:text-gray-300 mb-12">
          Utilidades para facilitarte el desarrollo
        </p>

        <div class="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <ToolCard
            v-for="tool in tools"
            :key="tool.id"
            :tool="tool"
          />
        </div>
      </div>
    </section>

    <!-- Navigation Section -->
    <section class="py-12 md:py-16 bg-gray-50 dark:bg-gray-900">
      <div class="container mx-auto px-4">
        <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-8">
          Explorar
        </h3>
        <div class="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <!-- Posts Card -->
          <NuxtLink
            to="/posts"
            class="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 block"
          >
            <div class="flex items-start gap-4">
              <div class="text-3xl">📝</div>
              <div>
                <h4 class="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  Blog
                </h4>
                <p class="text-sm text-gray-600 dark:text-gray-300">
                  Lee todos nuestros artículos sobre desarrollo, arquitectura y mejores prácticas.
                </p>
              </div>
            </div>
          </NuxtLink>

          <!-- Placeholder for future sections -->
          <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 opacity-50 cursor-not-allowed">
            <div class="flex items-start gap-4">
              <div class="text-3xl">🎓</div>
              <div>
                <h4 class="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  Tutoriales
                </h4>
                <p class="text-sm text-gray-600 dark:text-gray-300">
                  Próximamente: guías paso a paso para aprender.
                </p>
              </div>
            </div>
          </div>

          <!-- Placeholder for future sections -->
          <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 opacity-50 cursor-not-allowed">
            <div class="flex items-start gap-4">
              <div class="text-3xl">🎓</div>
              <div>
                <h4 class="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  Documentación
                </h4>
                <p class="text-sm text-gray-600 dark:text-gray-300">
                  Próximamente: guías y referencias detalladas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>