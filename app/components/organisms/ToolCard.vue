<script setup lang="ts">
import type { ToolConfig } from '#shared/types/tools'

interface Props {
  tool: ToolConfig
}

defineProps<Props>()
</script>

<template>
  <NuxtLink
    :to="tool.path"
    class="block bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 p-6 h-full hover:scale-105"
  >
    <!-- Icon -->
    <div class="text-5xl mb-4">
      {{ tool.icon }}
    </div>

    <!-- Name -->
    <Text tag="h3" variant="heading" class="mb-2">
      {{ tool.name }}
    </Text>

    <!-- Description -->
    <Text tag="p" variant="body" class="mb-4 line-clamp-3 text-sm">
      {{ tool.description }}
    </Text>

    <!-- Tags -->
    <TagList
      v-if="tool.tags?.length"
      :tags="tool.tags"
      :max="2"
    />

    <!-- CTA Arrow -->
    <div class="mt-4 text-blue-600 dark:text-blue-400 text-sm font-semibold flex items-center gap-1">
      Abrir →
    </div>
  </NuxtLink>
</template>
