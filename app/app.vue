<script lang="ts" setup>
const { currentTheme, cssVariables, initTheme } = useTheme()

useHead({
  htmlAttrs: {
    'data-theme': currentTheme,
  },
  style: [
    {
      innerHTML: cssVariables,
    },
  ],
})

onMounted(() => {
  initTheme()
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
