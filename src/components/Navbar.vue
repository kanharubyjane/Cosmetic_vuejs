<script setup>
import { RouterLink, useRouter } from 'vue-router'
import { computed, ref } from 'vue'
import { useCartStore } from '../stores/cart'
import { useUserStore } from '../stores/user'
import { useWishlistStore } from '../stores/wishlist'
import { useUiStore } from '../stores/ui'

const cart = useCartStore()
const user = useUserStore()
const wishlist = useWishlistStore()
const ui = useUiStore()
const router = useRouter()
const q = ref('')

const search = () => {
  router.push({ name: 'products', query: q.value ? { q: q.value } : {} })
}
const themeIcon = computed(() => (ui.theme === 'light' ? 'bi-moon-stars' : 'bi-sun'))
</script>

<template>
  <nav class="navbar navbar-expand-lg bg-pastel-soft sticky-top border-bottom">
    <div class="container">
      <RouterLink class="navbar-brand navbar-brand-script text-brand fs-3" to="/">Luxe</RouterLink>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="mainNav">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item"><RouterLink class="nav-link" to="/">Home</RouterLink></li>
          <li class="nav-item"><RouterLink class="nav-link" to="/products">Shop</RouterLink></li>
          <li class="nav-item"><RouterLink class="nav-link" to="/about">About</RouterLink></li>
          <li class="nav-item"><RouterLink class="nav-link" to="/contact">Contact</RouterLink></li>
          <li v-if="user.isAdmin" class="nav-item"><RouterLink class="nav-link" to="/admin">Admin</RouterLink></li>
        </ul>
        <form class="d-flex me-lg-3 my-2 my-lg-0" role="search" @submit.prevent="search">
          <input v-model="q" class="form-control rounded-pill" type="search" placeholder="Search products" />
        </form>
        <div class="d-flex align-items-center gap-2">
          <button class="btn btn-light rounded-circle" @click="ui.toggleTheme()" :title="ui.theme">
            <i class="bi" :class="themeIcon"></i>
          </button>
          <RouterLink to="/wishlist" class="btn btn-light position-relative rounded-circle">
            <i class="bi bi-heart"></i>
            <span v-if="wishlist.count" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-brand" style="background:var(--brand)">{{ wishlist.count }}</span>
          </RouterLink>
          <RouterLink to="/cart" class="btn btn-light position-relative rounded-circle">
            <i class="bi bi-bag"></i>
            <span v-if="cart.count" class="position-absolute top-0 start-100 translate-middle badge rounded-pill" style="background:var(--brand)">{{ cart.count }}</span>
          </RouterLink>
          <div class="dropdown">
            <button class="btn btn-light rounded-circle" data-bs-toggle="dropdown"><i class="bi bi-person"></i></button>
            <ul class="dropdown-menu dropdown-menu-end">
              <template v-if="user.isLoggedIn">
                <li class="dropdown-item-text small text-muted">{{ user.user.email }}</li>
                <li><RouterLink class="dropdown-item" to="/profile">Profile</RouterLink></li>
                <li><hr class="dropdown-divider"></li>
                <li><button class="dropdown-item" @click="user.logout()">Sign out</button></li>
              </template>
              <template v-else>
                <li><RouterLink class="dropdown-item" to="/login">Sign in</RouterLink></li>
                <li><RouterLink class="dropdown-item" to="/register">Create account</RouterLink></li>
              </template>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>
