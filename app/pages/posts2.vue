<script setup lang="ts">
const { data, pending: loading, error } = await usePosts(5);
const posts = computed(() => data.value?.blogPostCollection?.items ?? []);
</script>

<template>
  <main class="container">
    <h1>Artículos del Blog (página 2, mismo composable)</h1>

    <div v-if="loading">Cargando contenido...</div>
    <div v-else-if="error" class="error">{{ error }}</div>

    <div v-else class="grid">
      <article v-for="post in posts" :key="post.sys.id" class="card">
        <img
          v-if="post.coverImage"
          :src="post.coverImage.url"
          :alt="post.title"
        />
        <h2>{{ post.title }}</h2>
        <p>{{ post.publishedDate }}</p>
      </article>
    </div>
  </main>
</template>
