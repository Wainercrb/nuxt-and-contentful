<script setup lang="ts">
const currentYear = new Date().getFullYear()

const footerLinks = [
  { label: "Privacidad", to: "/privacy" },
  { label: "Términos", to: "/terms" },
  { label: "Contacto", to: "/contact" },
]
</script>

<template>
  <footer class="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 px-4 py-8">
    <div class="max-w-4xl mx-auto">
      <!-- Links -->
      <div class="flex flex-wrap justify-center gap-6 mb-6">
        <NavLink
          v-for="link in footerLinks"
          :key="link.label"
          :to="link.to"
          :label="link.label"
        />
      </div>

      <!-- Copyright -->
      <Text tag="p" variant="caption" class="text-center">
        © {{ currentYear }} MiLogo. Todos los derechos reservados.
      </Text>
    </div>
  </footer>
</template>
