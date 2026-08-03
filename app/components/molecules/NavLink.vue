<script setup lang="ts">
interface Props {
  to: string
  label: string
  icon?: string
  external?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  external: false,
})
</script>

<template>
  <Link :to="props.to" :external="props.external" class="flex items-center gap-2 py-2">
    <Icon v-if="props.icon" :name="props.icon" size="md" />
    <span>{{ props.label }}</span>
  </Link>
</template>
