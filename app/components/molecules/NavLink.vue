<script setup lang="ts">
interface Props {
  to: string
  label: string
  icon?: string
  external?: boolean
}

withDefaults(defineProps<Props>(), {
  external: false,
})
</script>

<template>
  <Link :to="to" :external="external" class="flex items-center gap-2 py-2">
    <Icon v-if="icon" :name="icon" size="md" />
    <span>{{ label }}</span>
  </Link>
</template>
