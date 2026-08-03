<script setup lang="ts">
interface Props {
  tags: string[]
  max?: number
}

withDefaults(defineProps<Props>(), {
  max: 3,
})

const visibleTags = computed(() => tags.slice(0, max))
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
