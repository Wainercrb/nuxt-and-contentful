<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  tags: string[]
  max?: number
}

const props = withDefaults(defineProps<Props>(), {
  max: 3,
})

const visibleTags = computed(() => props.tags.slice(0, props.max))
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <Badge
      v-for="tag in visibleTags"
      :key="tag"
      :label="tag"
      color="blue"
    />
  </div>
</template>
