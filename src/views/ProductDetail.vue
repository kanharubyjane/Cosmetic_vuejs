<script setup>
import { computed, ref } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { findProduct, products } from '../data/products'
import { useCartStore } from '../stores/cart'
import { useWishlistStore } from '../stores/wishlist'
import ProductCard from '../components/ProductCard.vue'

const route = useRoute()
const product = computed(() => findProduct(route.params.id))
const qty = ref(1)
const cart = useCartStore()
const wishlist = useWishlistStore()
const related = computed(() => product.value ? products.filter((p)=>p.category===product.value.category && p.id!==product.value.id).slice(0,4) : [])
</script>

<template>
  <div class="container my-4" v-if="product">
    <nav aria-label="breadcrumb" class="small">
      <ol class="breadcrumb">
        <li class="breadcrumb-item"><RouterLink to="/">Home</RouterLink></li>
        <li class="breadcrumb-item"><RouterLink to="/products">Shop</RouterLink></li>
        <li class="breadcrumb-item active">{{ product.name }}</li>
      </ol>
    </nav>

    <div class="row g-4">
      <div class="col-md-6">
        <img :src="product.image" :alt="product.name" class="img-fluid rounded-4 shadow-sm" />
      </div>
      <div class="col-md-6">
        <small class="text-muted text-uppercase">{{ product.category }}</small>
        <h2 class="mt-1">{{ product.name }}</h2>
        <div class="text-warning mb-2"><i class="bi bi-star-fill"></i> {{ product.rating }} <span class="text-muted small">(124 reviews)</span></div>
        <h4 class="text-brand">${{ product.price.toFixed(2) }}</h4>
        <p class="mt-3">{{ product.description }}</p>

        <div class="d-flex align-items-center gap-2 mt-4">
          <div class="input-group" style="max-width:140px">
            <button class="btn btn-outline-secondary" @click="qty=Math.max(1,qty-1)">−</button>
            <input type="number" min="1" v-model.number="qty" class="form-control text-center" />
            <button class="btn btn-outline-secondary" @click="qty++">+</button>
          </div>
          <button class="btn btn-brand rounded-pill px-4" @click="cart.add(product, qty)"><i class="bi bi-bag-plus me-1"></i>Add to cart</button>
          <button class="btn btn-light rounded-circle" @click="wishlist.toggle(product)">
            <i class="bi" :class="wishlist.has(product.id) ? 'bi-heart-fill text-danger' : 'bi-heart'"></i>
          </button>
        </div>

        <ul class="list-unstyled mt-4 small text-muted">
          <li><i class="bi bi-truck me-2"></i>Free shipping over $50</li>
          <li><i class="bi bi-shield-check me-2"></i>30-day returns</li>
          <li><i class="bi bi-flower2 me-2"></i>Cruelty-free & vegan</li>
        </ul>
      </div>
    </div>

    <section class="mt-5" v-if="related.length">
      <h4 class="mb-3">You may also like</h4>
      <div class="row g-4">
        <div v-for="p in related" :key="p.id" class="col-6 col-md-3">
          <ProductCard :product="p" />
        </div>
      </div>
    </section>
  </div>

  <div v-else class="container my-5 text-center text-muted">
    Product not found. <RouterLink to="/products">Back to shop</RouterLink>
  </div>
</template>
