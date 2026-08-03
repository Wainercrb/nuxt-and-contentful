<script setup lang="ts">
import { computed } from 'vue'

type IconSize = 'sm' | 'md' | 'lg'

interface Props {
  name: string
  size?: IconSize
  color?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  color: 'currentColor',
})

const sizeClasses = computed(() => {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8',
  }
  return sizes[props.size]
})
</script>

<template>
  <span :class="sizeClasses" :style="{ color }">
    {{ name }}
  </span>
</template>
