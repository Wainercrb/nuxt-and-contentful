<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  to: string
  external?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  external: false,
})

const component = computed(() => (props.external ? 'a' : 'NuxtLink'))
const attrs = computed(() =>
  props.external ? { href: props.to } : { to: props.to }
)
</script>

<template>
  <component
    :is="component"
    v-bind="attrs"
    :class="['text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors', { 'cursor-pointer': !external }]"
  >
    <slot />
  </component>
</template>
