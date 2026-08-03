<script setup lang="ts">
import { computed } from 'vue'

type BadgeColor = 'blue' | 'gray' | 'green'

interface Props {
  label: string
  color?: BadgeColor
}

const props = withDefaults(defineProps<Props>(), {
  color: 'blue',
})

const colorClasses = computed(() => {
  const colors = {
    blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
    gray: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300',
    green: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300',
  }
  return colors[props.color]
})
</script>

<template>
  <span :class="['inline-block px-3 py-1 text-xs font-medium rounded', colorClasses]">
    {{ label }}
  </span>
</template>
