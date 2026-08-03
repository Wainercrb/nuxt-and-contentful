<script setup lang="ts">
import type { Post } from '~/shared/types/post'

const demoPost: Post = {
  sys: { id: 'demo-1' },
  title: 'Cómo construir aplicaciones escalables con Nuxt',
  slug: 'como-construir-aplicaciones-escalables',
  publishDate: '2026-07-31T10:00:00Z',
  description: 'Aprende las mejores prácticas para construir aplicaciones de gran escala con Nuxt 4 y Vue 3, siguiendo principios SOLID y Clean Code.',
  heroImage: {
    url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800',
  },
  tags: ['Nuxt', 'Vue', 'Desarrollo'],
  author: {
    name: 'Wainer Rodríguez',
    email: 'wrodriguez@gap.com',
  },
}
</script>

<template>
  <div class="bg-gray-50 dark:bg-gray-800 p-8 md:p-12">
    <div class="container mx-auto">
      <!-- Grid Variant -->
      <section class="mb-16">
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Variante: Grid
        </h2>
        <p class="text-gray-600 dark:text-gray-300 mb-6">
          Óptima para listas de posts en grillas responsivas (1-3 columnas)
        </p>
        <div class="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <PostCard :post="demoPost" variant="grid" />
          <PostCard :post="demoPost" variant="grid" />
          <PostCard :post="demoPost" variant="grid" />
        </div>
      </section>

      <!-- List Variant -->
      <section class="mb-16">
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Variante: List
        </h2>
        <p class="text-gray-600 dark:text-gray-300 mb-6">
          Ideal para listas lineales con imagen en el lado izquierdo
        </p>
        <div class="space-y-4">
          <PostCard :post="demoPost" variant="list" />
          <PostCard :post="demoPost" variant="list" />
        </div>
      </section>

      <!-- Featured Variant -->
      <section>
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Variante: Featured
        </h2>
        <p class="text-gray-600 dark:text-gray-300 mb-6">
          Para destacar posts principales con imagen prominente y tags
        </p>
        <div class="max-w-2xl">
          <PostCard :post="demoPost" variant="featured" />
        </div>
      </section>
    </div>
  </div>
</template>
