<script setup>
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import ProductCard from "../components/ProductCard.vue";
import { products, categories } from "../data/products";

const route = useRoute();
const router = useRouter();

const q = ref(route.query.q || "");
const category = ref(route.query.category || "All");
const sort = ref("popular");

watch(
  () => route.query,
  (qv) => {
    q.value = qv.q || "";
    category.value = qv.category || "All";
  },
);

const filtered = computed(() => {
  let list = products;
  if (category.value !== "All")
    list = list.filter((p) => p.category === category.value);
  if (q.value) {
    const s = q.value.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(s) ||
        p.description.toLowerCase().includes(s),
    );
  }
  if (sort.value === "price-asc")
    list = [...list].sort((a, b) => a.price - b.price);
  if (sort.value === "price-desc")
    list = [...list].sort((a, b) => b.price - a.price);
  if (sort.value === "rating")
    list = [...list].sort((a, b) => b.rating - a.rating);
  return list;
});

const pickCategory = (c) => {
  category.value = c;
  router.replace({
    query: { ...route.query, category: c.name === "All" ? undefined : c },
  });
};
</script>

<template>
  <div class="container my-4">
    <div
      class="d-flex flex-column flex-md-row justify-content-between gap-3 mb-3"
    >
      <h3 class="mb-0">All products</h3>
      <div class="d-flex gap-2">
        <input
          v-model="q"
          class="form-control rounded-pill"
          placeholder="Search…"
        />
        <select v-model="sort" class="form-select rounded-pill">
          <option value="popular">Popular</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="rating">Top rated</option>
        </select>
      </div>
    </div>

    <div class="d-flex flex-wrap gap-2 mb-4">
      <span
        v-for="c in categories"
        :key="c.name"
        class="category-chip small"
        :class="{ active: category === c.name }"
        @click="pickCategory(c.name)"
        >{{ c.name }}</span
      >
    </div>

    <div v-if="filtered.length === 0" class="text-center py-5 text-muted">
      <i class="bi bi-search fs-2"></i>
      <p class="mt-2">No products match your search.</p>
    </div>

    <div class="row g-4">
      <div v-for="p in filtered" :key="p.id" class="col-6 col-md-4 col-lg-3">
        <ProductCard :product="p" />
      </div>
    </div>
  </div>
</template>
