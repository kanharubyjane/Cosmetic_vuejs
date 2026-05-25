<script setup>
import { products } from '../data/products'
import { useCartStore } from '../stores/cart'
const cart = useCartStore()
const stats = [
  { label: 'Products', value: products.length, icon: 'bi-box-seam' },
  { label: 'Cart items', value: cart.count, icon: 'bi-bag' },
  { label: 'Revenue (demo)', value: `$${(products.reduce((n,p)=>n+p.price,0)).toFixed(0)}`, icon: 'bi-graph-up' },
  { label: 'Categories', value: new Set(products.map(p=>p.category)).size, icon: 'bi-grid' },
]
</script>

<template>
  <div class="container my-4">
    <h3 class="mb-4">Admin dashboard</h3>
    <div class="row g-3 mb-4">
      <div v-for="s in stats" :key="s.label" class="col-6 col-md-3">
        <div class="card border-0 shadow-sm p-3">
          <div class="d-flex align-items-center gap-3">
            <div class="rounded-circle d-flex align-items-center justify-content-center" style="width:48px;height:48px;background:var(--pastel-pink);color:var(--brand)">
              <i class="bi" :class="s.icon"></i>
            </div>
            <div>
              <div class="small text-muted">{{ s.label }}</div>
              <div class="fs-5 fw-bold">{{ s.value }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="card border-0 shadow-sm">
      <div class="card-body">
        <h5 class="mb-3">Products</h5>
        <div class="table-responsive">
          <table class="table align-middle">
            <thead><tr><th></th><th>Name</th><th>Category</th><th>Price</th><th>Rating</th></tr></thead>
            <tbody>
              <tr v-for="p in products" :key="p.id">
                <td><img :src="p.image" style="width:48px;height:48px;object-fit:cover;border-radius:.5rem" /></td>
                <td>{{ p.name }}</td>
                <td><span class="badge text-bg-light">{{ p.category }}</span></td>
                <td>${{ p.price.toFixed(2) }}</td>
                <td><i class="bi bi-star-fill text-warning"></i> {{ p.rating }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
