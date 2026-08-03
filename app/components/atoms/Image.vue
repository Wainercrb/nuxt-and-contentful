<script setup lang="ts">
import { computed } from 'vue'

type AspectRatio = 'video' | 'square' | 'auto'

interface Props {
  src: string
  alt: string
  aspectRatio?: AspectRatio
}

const props = withDefaults(defineProps<Props>(), {
  aspectRatio: 'auto',
})

const aspectClasses = computed(() => {
  const aspects = {
    video: 'aspect-video',
    square: 'aspect-square',
    auto: '',
  }
  return aspects[props.aspectRatio]
})
</script>

<template>
  <img
    :src="src"
    :alt="alt"
    :class="['w-full h-full object-cover rounded-md', aspectClasses]"
  />
</template>
