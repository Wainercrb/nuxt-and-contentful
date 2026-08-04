<script setup lang="ts">
interface Props {
  options: string[]
  selectedIndex: number | null
  correctIndex: number
  isAnswered: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  select: [index: number]
}>()

type OptionState = 'neutral' | 'correct' | 'incorrect' | 'dimmed'

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E']

const OPTION_STATE_CLASSES: Record<OptionState, string> = {
  neutral: 'border-gray-200 dark:border-gray-700 hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30 cursor-pointer',
  correct: 'border-green-500 bg-green-50 dark:bg-green-950/30 text-green-900 dark:text-green-200',
  incorrect: 'border-red-500 bg-red-50 dark:bg-red-950/30 text-red-900 dark:text-red-200',
  dimmed: 'border-gray-200 dark:border-gray-700 opacity-50',
}

function optionState(index: number): OptionState {
  if (!props.isAnswered) return 'neutral'
  if (index === props.correctIndex) return 'correct'
  if (index === props.selectedIndex) return 'incorrect'
  return 'dimmed'
}

function optionMarker(index: number): string {
  const state = optionState(index)
  if (state === 'correct') return '✓'
  if (state === 'incorrect') return '✗'
  return ''
}

function handleSelect(index: number): void {
  if (props.isAnswered) return
  emit('select', index)
}
</script>

<template>
  <div class="flex flex-col gap-2 mt-4">
    <button
      v-for="(option, index) in options"
      :key="index"
      type="button"
      class="w-full text-left flex gap-3 items-start rounded-lg border p-3 transition-colors duration-200"
      :class="OPTION_STATE_CLASSES[optionState(index)]"
      :disabled="isAnswered"
      :aria-pressed="index === selectedIndex"
      @click="handleSelect(index)"
    >
      <span class="font-bold shrink-0">{{ OPTION_LETTERS[index] }}</span>
      <span class="flex-1">{{ option }}</span>
      <span v-if="optionMarker(index)" class="shrink-0">{{ optionMarker(index) }}</span>
    </button>
  </div>
</template>
