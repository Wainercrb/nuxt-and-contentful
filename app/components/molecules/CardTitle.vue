<script setup lang="ts">
type HeadingLevel = 'h1' | 'h2' | 'h3'

interface Props {
  title: string
  subtitle?: string
  level?: HeadingLevel
}

const props = withDefaults(defineProps<Props>(), {
  level: 'h2',
})
</script>

<template>
  <div>
    <Text :tag="props.level" variant="heading" class="mb-1">
      {{ props.title }}
    </Text>
    <Text v-if="props.subtitle" tag="p" variant="body" class="text-sm mb-2">
      {{ props.subtitle }}
    </Text>
    <slot />
  </div>
</template>
