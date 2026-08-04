<script setup lang="ts">
interface Props {
  current: number
  total: number
}

const props = defineProps<Props>()

const progressPercent = computed(() => {
  if (props.total === 0) return 0
  return ((props.current + 1) / props.total) * 100
})
</script>

<template>
  <div>
    <div class="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-1">
      <span>{{ current + 1 }} de {{ total }}</span>
    </div>
    <div class="w-full h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
      <div
        class="h-full bg-blue-600 dark:bg-blue-500 transition-all duration-200"
        :style="{ width: `${progressPercent}%` }"
      />
    </div>
  </div>
</template>
