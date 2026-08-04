<script setup lang="ts">
import type { QuizId } from '#shared/types/education'

interface QuizTab {
  id: QuizId
  label: string
}

interface Props {
  activeBank: QuizId
}

const props = defineProps<Props>()

const emit = defineEmits<{
  select: [bank: QuizId]
}>()

const tabs: QuizTab[] = [
  { id: 'contentful', label: 'Contentful' },
  { id: 'nuxt', label: 'Nuxt' },
  { id: 'vue', label: 'Vue' },
]

function isActive(tab: QuizId): boolean {
  return props.activeBank === tab
}
</script>

<template>
  <div class="flex gap-2 flex-wrap">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      type="button"
      :class="[
        'px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200',
        isActive(tab.id)
          ? 'bg-blue-600 text-white dark:bg-blue-700'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700',
      ]"
      @click="emit('select', tab.id)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>
