<script setup lang="ts">
import { computed } from 'vue'

type AvatarSize = 'sm' | 'md' | 'lg'

interface Props {
  name: string
  src?: string
  size?: AvatarSize
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
})

const sizeClasses = computed(() => {
  const sizes = {
    sm: 'h-6 w-6 text-xs',
    md: 'h-8 w-8 text-sm',
    lg: 'h-10 w-10 text-base',
  }
  return sizes[props.size]
})

const initials = computed(() =>
  props.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
)
</script>

<template>
  <div
    v-if="src"
    :class="['rounded-full overflow-hidden flex-shrink-0 flex items-center justify-center bg-blue-200 dark:bg-blue-900', sizeClasses]"
  >
    <img :src="src" :alt="name" class="w-full h-full object-cover" />
  </div>
  <div
    v-else
    :class="['rounded-full flex items-center justify-center font-semibold bg-blue-200 dark:bg-blue-900 text-blue-700 dark:text-blue-300', sizeClasses]"
  >
    {{ initials }}
  </div>
</template>
