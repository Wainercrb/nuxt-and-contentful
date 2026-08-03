<script setup lang="ts">
interface Author {
  name: string
  src?: string
}

interface Props {
  date: string
  author?: Author
}

defineProps<Props>()
</script>

<template>
  <div class="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
    <DateDisplay :date="date" format="short" />
    <span v-if="author && date" class="hidden sm:inline">•</span>
    <span v-if="author" class="hidden sm:inline">
      {{ author.name }}
    </span>
  </div>
</template>
