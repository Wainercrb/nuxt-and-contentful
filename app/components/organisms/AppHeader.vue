<script lang="ts" setup>
import { ref } from 'vue'

const isOpen = ref(false)

const links = [
  { name: "Inicio", href: "/" },
  { name: "Servicios", href: "/services" },
  { name: "Contacto", href: "/contact" },
]

const { currentTheme, options, setTheme } = useTheme()
</script>

<template>
  <nav
    class="bg-theme-bg dark:bg-gray-900 border-b border-theme-border dark:border-gray-800 px-4 py-3 flex flex-wrap items-center justify-between"
  >
    <NuxtLink to="/" class="text-xl font-bold text-theme-text dark:text-white no-underline hover:no-underline">
      MiLogo
    </NuxtLink>

    <button
      @click="isOpen = !isOpen"
      class="sm:hidden text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 focus:outline-none transition-colors"
    >
      <svg
        class="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          :d="isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'"
        />
      </svg>
    </button>

    <div
      :class="isOpen ? 'block' : 'hidden'"
      class="w-full sm:flex sm:w-auto sm:items-center gap-6 mt-3 sm:mt-0"
    >
      <NuxtLink
        v-for="link in links"
        :key="link.name"
        :to="link.href"
        class="text-theme-text dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
      >
        {{ link.name }}
      </NuxtLink>

      <ThemeToggle :current="currentTheme" :options="options" @select="setTheme" />
    </div>
  </nav>
</template>
