<script setup lang="ts">
import { computed } from 'vue'

type TextTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span'
type TextVariant = 'heading' | 'body' | 'caption'

interface Props {
  tag?: TextTag
  variant?: TextVariant
}

const props = withDefaults(defineProps<Props>(), {
  tag: 'p',
  variant: 'body',
})

const variantClasses = computed(() => {
  const variants = {
    heading: 'font-bold text-gray-900 dark:text-white',
    body: 'text-gray-700 dark:text-gray-300',
    caption: 'text-sm text-gray-500 dark:text-gray-400',
  }
  return variants[props.variant]
})

const headingClasses = computed(() => {
  const headings = {
    h1: 'text-4xl',
    h2: 'text-3xl',
    h3: 'text-2xl',
    h4: 'text-xl',
    h5: 'text-lg',
    h6: 'text-base',
    p: '',
    span: '',
  }
  return headings[props.tag]
})
</script>

<template>
  <component :is="tag" :class="[variantClasses, headingClasses]">
    <slot />
  </component>
</template>
