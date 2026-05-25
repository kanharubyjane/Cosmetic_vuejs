<script setup>
import { RouterLink } from 'vue-router'
import { useCartStore } from '../stores/cart'
const cart = useCartStore()
</script>

<template>
  <div class="container my-4">
    <h3 class="mb-4">Your bag</h3>
    <div v-if="cart.items.length === 0" class="text-center py-5">
      <i class="bi bi-bag fs-1 text-muted"></i>
      <p class="mt-3">Your bag is empty.</p>
      <RouterLink to="/products" class="btn btn-brand rounded-pill px-4">Start shopping</RouterLink>
    </div>

    <div v-else class="row g-4">
      <div class="col-lg-8">
        <div v-for="item in cart.items" :key="item.id" class="card mb-3 border-0 shadow-sm">
          <div class="row g-0 align-items-center">
            <div class="col-3 col-md-2">
              <img :src="item.image" :alt="item.name" class="img-fluid rounded-start" />
            </div>
            <div class="col-9 col-md-10">
              <div class="card-body d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                <div>
                  <h6 class="mb-1">{{ item.name }}</h6>
                  <small class="text-muted">${{ item.price.toFixed(2) }}</small>
                </div>
                <div class="input-group" style="max-width:130px">
                  <button class="btn btn-outline-secondary btn-sm" @click="cart.setQty(item.id, item.qty-1)">−</button>
                  <input class="form-control form-control-sm text-center" type="number" min="1" :value="item.qty" @input="(e)=>cart.setQty(item.id, +e.target.value)" />
                  <button class="btn btn-outline-secondary btn-sm" @click="cart.setQty(item.id, item.qty+1)">+</button>
                </div>
                <div class="fw-bold">${{ (item.price*item.qty).toFixed(2) }}</div>
                <button class="btn btn-link text-danger" @click="cart.remove(item.id)"><i class="bi bi-trash"></i></button>
              </div>
            </div>
          </div>
        </div>
        <button class="btn btn-outline-secondary btn-sm rounded-pill" @click="cart.clear()">Clear bag</button>
      </div>

      <div class="col-lg-4">
        <div class="card border-0 shadow-sm">
          <div class="card-body">
            <h5 class="mb-3">Summary</h5>
            <div class="d-flex justify-content-between"><span>Subtotal</span><span>${{ cart.subtotal.toFixed(2) }}</span></div>
            <div class="d-flex justify-content-between"><span>Shipping</span><span>{{ cart.shipping === 0 ? 'Free' : `$${cart.shipping.toFixed(2)}` }}</span></div>
            <hr />
            <div class="d-flex justify-content-between fw-bold"><span>Total</span><span>${{ cart.total.toFixed(2) }}</span></div>
            <RouterLink to="/checkout" class="btn btn-brand w-100 mt-3 rounded-pill">Checkout</RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
