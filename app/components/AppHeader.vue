<script lang="ts" setup>
import { ref } from "vue";

const isOpen = ref(false);

const links = [
  { name: "Inicio", href: "#" },
  { name: "Servicios", href: "#" },
  { name: "Contacto", href: "#" },
];
</script>

<template>
  <nav
    class="bg-white border-b border-gray-200 px-4 py-3 flex flex-wrap items-center justify-between"
  >
    <a href="#" class="text-xl font-bold text-gray-800">MiLogo</a>

    <button
      @click="isOpen = !isOpen"
      class="sm:hidden text-gray-500 hover:text-gray-700 focus:outline-none"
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
      class="w-full sm:flex sm:w-auto sm:items-center gap-4 mt-3 sm:mt-0"
    >
      <a
        v-for="{ name, href } in links"
        :key="name"
        :href="href"
        class="block py-1 text-gray-600 hover:text-blue-600"
        >{{ name }}</a
      >
    </div>
  </nav>
</template>

<style></style>
