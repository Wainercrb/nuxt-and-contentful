<script setup lang="ts">
import type { ToolConfig } from '#shared/types/tools'

interface Props {
  tool: ToolConfig
}

const { tool } = defineProps<Props>()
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
    <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2">
      {{ tool.name }}
    </h3>

    <!-- Description -->
    <p class="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
      {{ tool.description }}
    </p>

    <!-- Tags -->
    <div v-if="tool.tags?.length" class="flex flex-wrap gap-2">
      <span
        v-for="tag in tool.tags.slice(0, 2)"
        :key="tag"
        class="inline-block px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded"
      >
        {{ tag }}
      </span>
    </div>

    <!-- CTA Arrow -->
    <div class="mt-4 text-blue-600 dark:text-blue-400 text-sm font-semibold flex items-center gap-1">
      Abrir →
    </div>
  </NuxtLink>
</template>
