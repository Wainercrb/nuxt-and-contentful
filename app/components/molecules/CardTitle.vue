<script setup lang="ts">
type HeadingLevel = 'h1' | 'h2' | 'h3'

interface Props {
  title: string
  subtitle?: string
  level?: HeadingLevel
}

withDefaults(defineProps<Props>(), {
  level: 'h2',
})
</script>

<template>
  <div>
    <Text :tag="level" variant="heading" class="mb-1">
      {{ title }}
    </Text>
    <Text v-if="subtitle" tag="p" variant="body" class="text-sm mb-2">
      {{ subtitle }}
    </Text>
    <slot />
  </div>
</template>
