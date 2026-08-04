<script setup lang="ts">
interface Props {
  answerMarkdown: string
  code?: string
  revealed: boolean
}

const props = withDefaults(defineProps<Props>(), {
  code: undefined,
})

// SSR-safe: markdown-it has no browser-only APIs, so this is fine on server and client.
const renderedAnswer = computed(() => renderMarkdown(props.answerMarkdown))
</script>

<template>
  <div v-if="revealed" class="mt-4 p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900">
    <div
      class="text-sm text-gray-800 dark:text-gray-200 leading-relaxed [&_strong]:font-bold [&_em]:italic [&_p]:mb-2 [&_ul]:list-disc [&_ul]:ml-5 [&_ul]:mb-2 [&_ol]:list-decimal [&_ol]:ml-5 [&_ol]:mb-2 [&_li]:mb-1 [&_table]:w-full [&_table]:border-collapse [&_table]:mb-2 [&_th]:border [&_th]:border-gray-300 [&_th]:dark:border-gray-700 [&_th]:p-2 [&_th]:bg-gray-100 [&_th]:dark:bg-gray-800 [&_td]:border [&_td]:border-gray-300 [&_td]:dark:border-gray-700 [&_td]:p-2 [&_code]:bg-gray-100 [&_code]:dark:bg-gray-800 [&_code]:px-1 [&_code]:rounded [&_code]:text-xs"
      v-html="renderedAnswer"
    />
    <pre
      v-if="code"
      class="mt-3 p-3 rounded-md bg-gray-900 text-gray-100 text-xs overflow-x-auto"
    ><code>{{ code }}</code></pre>
  </div>
</template>
