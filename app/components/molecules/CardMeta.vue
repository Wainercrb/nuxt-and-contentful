<script setup lang="ts">
interface Author {
  name: string
  src?: string
}

interface Props {
  date: string
  author?: Author
}

const props = defineProps<Props>()
</script>

<template>
  <div class="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
    <DateDisplay :date="props.date" format="short" />
    <span v-if="props.author && props.date" class="hidden sm:inline">•</span>
    <span v-if="props.author" class="hidden sm:inline">
      {{ props.author.name }}
    </span>
  </div>
</template>
