<script setup>
import { RouterLink } from "vue-router";
import HeroCarousel from "../components/HeroCarousel.vue";
import ProductCard from "../components/ProductCard.vue";
import { products, categories } from "../data/products";
const featured = products.slice(0, 8);
const cats = categories.filter((c) => c.name !== "All");
</script>

<template>
  <div class="container my-4">
    <HeroCarousel />
    <section class="my-5">
      <div class="d-flex justify-content-between align-items-end mb-3">
        <h3 class="mb-0">Shop by category</h3>
        <RouterLink to="/products" class="small text-brand text-decoration-none"
          >View all <i class="bi bi-arrow-right"></i
        ></RouterLink>
      </div>
      <div class="row g-3">
        <div v-for="c in cats" :key="c.name" class="col-6 col-md-4 col-lg-2">
          <RouterLink
            :to="{ name: 'products', query: { category: c.name } }"
            class="text-decoration-none"
          >
            <div class="card border-0 text-center p-3 bg-pastel">
              <i :class="c.icon + ' fs-3 text-brand'"></i>
              <div class="mt-2 small fw-semibold text-dark">
                {{ c.name }}
              </div>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="my-5">
      <h3 class="mb-3">Featured</h3>
      <div class="row g-4">
        <div v-for="p in featured" :key="p.id" class="col-6 col-md-4 col-lg-3">
          <ProductCard :product="p" />
        </div>
      </div>
    </section>

    <section class="hero p-4 p-md-5 my-5 text-center">
      <h2 class="fw-bold">Free shipping on orders over $50</h2>
      <p class="mb-3">Cruelty-free. Dermatologist tested. Made with love.</p>
      <RouterLink to="/products" class="btn btn-brand rounded-pill px-4"
        >Shop now</RouterLink
      >
    </section>
  </div>
</template>
