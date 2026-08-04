<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string

const { post, isLoading, error, notFound } = usePostDetail(slug)

// SEO Configuration - Dynamic based on post data
watch(
  () => post.value,
  (newPost) => {
    if (newPost) {
      usePageSeo({
        title: newPost.title,
        description: newPost.description || newPost.title,
        image: newPost.heroImage?.url,
        author: newPost.author ? { name: newPost.author.name } : undefined,
        publishDate: newPost.publishDate,
        articleBody: newPost.body,
        type: 'article',
        canonicalUrl: `https://example.com/posts/${slug}`,
      })
    }
  },
  { immediate: true }
)
</script>

<template>
  <main class="container mx-auto px-4 py-8 md:py-12 max-w-3xl">
    <NuxtLink
      to="/posts"
      class="inline-block mb-6 text-blue-600 hover:text-blue-700 dark:text-blue-400"
    >
      &larr; Volver al índice
    </NuxtLink>

    <div v-if="isLoading" class="flex justify-center py-12">
      <div
        class="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"
      ></div>
    </div>

    <div
      v-else-if="error"
      class="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 text-center"
    >
      <p class="text-red-600 dark:text-red-400">{{ error }}</p>
    </div>

    <div
      v-else-if="notFound"
      class="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 text-center"
    >
      <p class="text-lg font-bold text-gray-900 dark:text-white">
        Post not found
      </p>
    </div>

    <article v-else-if="post">
      <div
        v-if="post.heroImage?.url"
        class="aspect-video rounded-md overflow-hidden mb-6"
      >
        <img
          :src="post.heroImage.url"
          :alt="post.title"
          class="w-full h-full object-cover"
        />
      </div>
      <div
        v-else
        class="aspect-video bg-gray-200 dark:bg-gray-700 rounded-md flex items-center justify-center mb-6"
      >
        <span class="text-gray-500">No image</span>
      </div>

      <h1 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
        {{ post.title }}
      </h1>
      <p class="text-sm text-gray-500 dark:text-gray-400 mb-6">
        {{ post.publishDate }}
      </p>

      <div
        v-if="post.body"
        class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-8 prose dark:prose-invert"
      >
        {{ post.body }}
      </div>

      <div
        v-if="post.tags?.length"
        class="flex flex-wrap gap-2 mb-8"
      >
        <span
          v-for="tag in post.tags"
          :key="tag"
          class="px-3 py-1 text-sm bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-full"
        >
          {{ tag }}
        </span>
      </div>

      <div
        v-if="post.author"
        class="bg-white dark:bg-gray-900 rounded-lg shadow-md p-4 md:p-6 flex items-center gap-4"
      >
        <img
          v-if="post.author.image?.url"
          :src="post.author.image.url"
          :alt="post.author.name"
          class="h-12 w-12 rounded-full object-cover"
        />
        <div>
          <p v-if="post.author.name" class="font-bold text-gray-900 dark:text-white">
            {{ post.author.name }}
          </p>
          <p v-if="post.author.title || post.author.company" class="text-sm text-gray-500 dark:text-gray-400">
            {{ [post.author.title, post.author.company].filter(Boolean).join(' · ') }}
          </p>
          <p v-if="post.author.email" class="text-sm text-gray-500 dark:text-gray-400">
            {{ post.author.email }}
          </p>
        </div>
      </div>
    </article>

    <NuxtLink
      to="/posts"
      class="inline-block mt-8 text-blue-600 hover:text-blue-700 dark:text-blue-400"
    >
      &larr; Volver al índice
    </NuxtLink>
  </main>
</template>
