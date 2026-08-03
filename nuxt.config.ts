// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@pinia/nuxt', '@nuxtjs/apollo'],

  apollo: {
    clients: {
      default: {
        httpEndpoint: 'https://graphql.contentful.com/content/v1/spaces/spum39znfi6i?access_token=pVBAtxlzp4zQM4yKYuk5aa0ZPfTcaajbERcTUiAm88g',
      },
    },
  },
})