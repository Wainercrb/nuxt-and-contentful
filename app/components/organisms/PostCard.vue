<script setup lang="ts">
type CardVariant = 'grid' | 'list' | 'featured'

interface Props {
  post: Post
  variant?: CardVariant
}

withDefaults(defineProps<Props>(), {
  variant: 'grid',
})

const isGridVariant = computed(() => variant === 'grid')
const isListVariant = computed(() => variant === 'list')
const isFeaturedVariant = computed(() => variant === 'featured')
const hasHeroImage = computed(() => !!post.heroImage?.url)
</script>

<template>
  <NuxtLink
    :to="`/posts/${post.slug}`"
    :class="[
      'block rounded-lg transition-all duration-200',
      'bg-white dark:bg-gray-900 shadow-md hover:shadow-lg',
      {
        'p-4 md:p-6': isGridVariant,
        'p-4 md:p-5 flex gap-4 md:gap-6': isListVariant,
        'p-5 md:p-8': isFeaturedVariant,
      },
    ]"
  >
    <!-- Image section -->
    <CardImage
      v-if="hasHeroImage"
      :src="post.heroImage?.url"
      :alt="post.title"
      :aspect-ratio="isFeaturedVariant || isGridVariant ? 'video' : 'square'"
      :class="{
        'mb-4': isGridVariant,
        'mb-6': isFeaturedVariant,
      }"
    />

    <!-- Content section -->
    <div :class="{ 'flex-1': isListVariant || isFeaturedVariant }">
      <!-- Title and metadata -->
      <CardTitle
        :title="post.title"
        :level="isFeaturedVariant ? 'h1' : 'h3'"
        class="mb-2"
      />

      <CardMeta
        :date="post.publishDate"
        :author="post.author"
        :class="{ 'mb-3 md:mb-4': isFeaturedVariant, 'mb-2': !isFeaturedVariant }"
      />

      <!-- Description -->
      <Text
        v-if="post.description"
        tag="p"
        variant="body"
        :class="[
          {
            'text-sm line-clamp-2': isGridVariant || isListVariant,
            'text-base line-clamp-3': isFeaturedVariant,
          },
        ]"
      >
        {{ post.description }}
      </Text>

      <!-- Tags (featured variant only) -->
      <TagList
        v-if="isFeaturedVariant && post.tags?.length"
        :tags="post.tags"
        :max="3"
        class="mt-4"
      />
    </div>
  </NuxtLink>
</template>
