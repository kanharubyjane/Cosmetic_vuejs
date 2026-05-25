<script setup>
import { RouterLink } from 'vue-router'
</script>
<template>
  <div class="container my-5 text-center py-5">
    <h1 class="display-1 text-brand">404</h1>
    <h4>Page not found</h4>
    <p class="text-muted">The page you're looking for doesn't exist.</p>
    <RouterLink to="/" class="btn btn-brand rounded-pill px-4">Back home</RouterLink>
  </div>
</template>
