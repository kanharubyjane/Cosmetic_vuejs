<script setup>
import { RouterLink } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useWishlistStore } from '../stores/wishlist'

const props = defineProps({ product: { type: Object, required: true } })
const cart = useCartStore()
const wishlist = useWishlistStore()
</script>

<template>
  <div class="card product-card h-100 shadow-sm">
    <RouterLink :to="`/products/${product.id}`" class="position-relative d-block">
      <img :src="product.image" :alt="product.name" class="card-img-top product-img" />
      <button
        type="button"
        class="btn btn-light btn-sm rounded-circle position-absolute top-0 end-0 m-2"
        @click.prevent="wishlist.toggle(product)"
        :title="wishlist.has(product.id) ? 'Remove from wishlist' : 'Add to wishlist'"
      >
        <i class="bi" :class="wishlist.has(product.id) ? 'bi-heart-fill text-danger' : 'bi-heart'"></i>
      </button>
    </RouterLink>
    <div class="card-body d-flex flex-column">
      <small class="text-muted text-uppercase">{{ product.category }}</small>
      <h6 class="card-title mt-1 mb-1">
        <RouterLink :to="`/products/${product.id}`" class="text-decoration-none text-reset">{{ product.name }}</RouterLink>
      </h6>
      <div class="small text-warning mb-2"><i class="bi bi-star-fill"></i> {{ product.rating }}</div>
      <div class="d-flex justify-content-between align-items-center mt-auto">
        <span class="fw-bold">${{ product.price.toFixed(2) }}</span>
        <button class="btn btn-brand btn-sm rounded-pill" @click="cart.add(product)">
          <i class="bi bi-bag-plus me-1"></i>Add
        </button>
      </div>
    </div>
  </div>
</template>
