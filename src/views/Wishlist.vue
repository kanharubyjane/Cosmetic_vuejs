<script setup>
import { computed } from 'vue'
import { useWishlistStore } from '../stores/wishlist'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard.vue'
import { RouterLink } from 'vue-router'

const wishlist = useWishlistStore()
const items = computed(() => products.filter((p) => wishlist.ids.includes(p.id)))
</script>

<template>
  <div class="container my-4">
    <h3 class="mb-4">Wishlist</h3>
    <div v-if="items.length === 0" class="text-center py-5 text-muted">
      <i class="bi bi-heart fs-1"></i>
      <p class="mt-2">Your wishlist is empty.</p>
      <RouterLink to="/products" class="btn btn-brand rounded-pill">Browse products</RouterLink>
    </div>
    <div class="row g-4">
      <div v-for="p in items" :key="p.id" class="col-6 col-md-4 col-lg-3"><ProductCard :product="p" /></div>
    </div>
  </div>
</template>
