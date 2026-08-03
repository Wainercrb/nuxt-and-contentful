<script setup lang="ts">
import { computed } from 'vue'

type AspectRatio = 'video' | 'square'

interface Props {
  src?: string
  alt: string
  aspectRatio?: AspectRatio
}

const props = withDefaults(defineProps<Props>(), {
  aspectRatio: 'video',
})

const aspectClasses = computed(() => {
  const aspects = {
    video: 'aspect-video',
    square: 'aspect-square',
  }
  return aspects[props.aspectRatio]
})

const hasImage = computed(() => !!props.src)
</script>

<template>
  <div :class="['rounded-md overflow-hidden flex-shrink-0', aspectClasses]">
    <Image
      v-if="hasImage"
      :src="src"
      :alt="alt"
      aspect-ratio="auto"
    />
    <div
      v-else
      class="w-full h-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center"
    >
      <span class="text-gray-500 text-sm">{{ alt }}</span>
    </div>
  </div>
</template>
