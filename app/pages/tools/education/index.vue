<script lang="ts" setup>
const seoData: PageSeoInput = {
  title: 'Quiz de Educación — Contentful, Nuxt y Vue',
  description: 'Practica activa de conceptos de Contentful, Nuxt y Vue con preguntas y respuestas formateadas.',
  type: 'page',
}

usePageSeo(seoData)
</script>

<template>
  <div class="container mx-auto px-4 py-8 md:py-12">
    <Text tag="h1" variant="heading" class="text-2xl md:text-3xl font-bold mb-6 text-center">
      Quiz de Educación
    </Text>

    <ClientOnly>
      <QuizCard />
    </ClientOnly>
  </div>
</template>
