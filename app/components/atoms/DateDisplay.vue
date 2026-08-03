<script setup lang="ts">
import { computed } from 'vue'

type DateFormat = 'short' | 'long' | 'full'
type DateLocale = 'es-ES' | 'en-US'

interface Props {
  date: string
  locale?: DateLocale
  format?: DateFormat
}

const props = withDefaults(defineProps<Props>(), {
  locale: 'es-ES',
  format: 'long',
})

const formattedDate = computed(() => {
  if (!props.date) return ''

  const formatOptions: Record<DateFormat, Intl.DateTimeFormatOptions> = {
    short: { year: 'numeric', month: '2-digit', day: '2-digit' },
    long: { year: 'numeric', month: 'long', day: 'numeric' },
    full: { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' },
  }

  return new Date(props.date).toLocaleDateString(props.locale, formatOptions[props.format])
})
</script>

<template>
  <time :datetime="date" class="text-gray-600 dark:text-gray-400">
    {{ formattedDate }}
  </time>
</template>
