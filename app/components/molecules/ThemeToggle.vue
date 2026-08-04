<script setup lang="ts">
import type { ThemeName, ThemeOption } from '#shared/types/theme'

interface Props {
  current: ThemeName
  options: ThemeOption[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  select: [theme: ThemeName]
}>()

function isActive(option: ThemeOption): boolean {
  return props.current === option.id
}
</script>

<template>
  <div class="flex gap-1 rounded-lg border border-theme-border p-1">
    <button
      v-for="option in options"
      :key="option.id"
      type="button"
      :aria-pressed="isActive(option)"
      :class="[
        'px-3 py-1 rounded-md text-sm font-semibold transition-colors duration-200',
        isActive(option)
          ? 'bg-theme-accent text-theme-bg'
          : 'text-theme-text hover:bg-theme-surface',
      ]"
      @click="emit('select', option.id)"
    >
      {{ option.label }}
    </button>
  </div>
</template>
