<script setup lang="ts">
import { computed } from 'vue'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface Props {
  label: string
  variant?: ButtonVariant
  size?: ButtonSize
  disabled?: boolean
  as?: 'button' | 'a'
  href?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  as: 'button',
})

const variantClasses = computed(() => {
  const base = 'font-semibold transition-all duration-200 rounded-lg focus:outline-none'
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-700 dark:hover:bg-blue-600',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-900 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white',
    ghost: 'bg-transparent hover:bg-gray-100 text-gray-900 dark:hover:bg-gray-800 dark:text-white',
  }
  return `${base} ${variants[props.variant]}`
})

const sizeClasses = computed(() => {
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  }
  return sizes[props.size]
})

const disabledClasses = computed(() =>
  props.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
)
</script>

<template>
  <component
    :is="as"
    :href="href"
    :disabled="disabled && as === 'button'"
    :class="[variantClasses, sizeClasses, disabledClasses]"
  >
    {{ label }}
  </component>
</template>
