<script setup lang="ts">
type CardVariant = 'grid' | 'list' | 'featured'

interface Props {
  post: Post
  variant?: CardVariant
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'grid',
})

const formattedDate = computed(() => {
  if (!props.post.publishDate) return ''
  return new Date(props.post.publishDate).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
})

const isGridVariant = computed(() => props.variant === 'grid')
const isListVariant = computed(() => props.variant === 'list')
const isFeaturedVariant = computed(() => props.variant === 'featured')
const hasHeroImage = computed(() => !!props.post.heroImage?.url)
</script>

<template>
  <NuxtLink
    :to="`/posts/${post.slug}`"
    :class="[
      'block rounded-lg transition-all duration-200',
      'bg-white dark:bg-gray-900 shadow-md hover:shadow-lg',
      {
        // Grid variant: standard card layout
        'p-4 md:p-6': isGridVariant,

        // List variant: horizontal layout with image on left
        'p-4 md:p-5 flex gap-4 md:gap-6': isListVariant,

        // Featured variant: larger card with prominent image
        'p-5 md:p-8': isFeaturedVariant,
      },
    ]"
  >
    <!-- Image section -->
    <div
      v-if="hasHeroImage"
      :class="[
        'rounded-md overflow-hidden flex-shrink-0',
        {
          'aspect-video mb-4 w-full': isGridVariant,
          'aspect-square w-32 md:w-40': isListVariant,
          'aspect-video mb-6 w-full': isFeaturedVariant,
        },
      ]"
    >
      <img
        :src="post.heroImage!.url"
        :alt="post.title"
        class="w-full h-full object-cover"
      />
    </div>

    <!-- Placeholder for missing image -->
    <div
      v-else
      :class="[
        'bg-gray-200 dark:bg-gray-700 rounded-md flex items-center justify-center flex-shrink-0',
        {
          'aspect-video mb-4 w-full': isGridVariant,
          'aspect-square w-32 md:w-40': isListVariant,
          'aspect-video mb-6 w-full': isFeaturedVariant,
        },
      ]"
    >
      <span class="text-gray-500 text-sm">No image</span>
    </div>

    <!-- Content section -->
    <div :class="{ 'flex-1': isListVariant || isFeaturedVariant }">
      <!-- Title -->
      <h2
        :class="[
          'font-bold text-gray-900 dark:text-white mb-1',
          {
            'text-lg': isGridVariant,
            'text-base md:text-lg': isListVariant,
            'text-xl md:text-2xl': isFeaturedVariant,
          },
        ]"
      >
        {{ post.title }}
      </h2>

      <!-- Date and author info -->
      <div
        :class="[
          'flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-2',
          { 'mb-3 md:mb-4': isFeaturedVariant },
        ]"
      >
        <time v-if="formattedDate" :datetime="post.publishDate">
          {{ formattedDate }}
        </time>
        <span v-if="post.author?.name && formattedDate" class="hidden sm:inline">•</span>
        <span v-if="post.author?.name" class="hidden sm:inline">
          {{ post.author.name }}
        </span>
      </div>

      <!-- Description -->
      <p
        v-if="post.description"
        :class="[
          'text-gray-600 dark:text-gray-300',
          {
            'text-sm line-clamp-2': isGridVariant || isListVariant,
            'text-base line-clamp-3': isFeaturedVariant,
          },
        ]"
      >
        {{ post.description }}
      </p>

      <!-- Tags (featured variant only) -->
      <div v-if="isFeaturedVariant && post.tags?.length" class="flex flex-wrap gap-2 mt-4">
        <span
          v-for="tag in post.tags.slice(0, 3)"
          :key="tag"
          class="inline-block px-3 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded"
        >
          {{ tag }}
        </span>
      </div>
    </div>
  </NuxtLink>
</template>
