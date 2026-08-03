<script setup lang="ts">
interface Props {
  modelValue: string | number
  type?: string
  placeholder?: string
  disabled?: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
}>()

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <input
    :value="modelValue"
    :type="type || 'text'"
    :placeholder="placeholder"
    :disabled="disabled"
    :class="[
      'w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600',
      'bg-white dark:bg-gray-800 text-gray-900 dark:text-white',
      'placeholder-gray-400 dark:placeholder-gray-500',
      'focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400',
      'transition-colors duration-200',
      disabled ? 'opacity-50 cursor-not-allowed' : '',
    ]"
    @input="handleInput"
  />
</template>
