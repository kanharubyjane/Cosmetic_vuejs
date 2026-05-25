<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useUiStore } from '../stores/ui'

const cart = useCartStore()
const ui = useUiStore()
const router = useRouter()
const form = reactive({ name: '', address: '', city: '', zip: '', card: '' })
const placing = ref(false)

const place = async () => {
  placing.value = true
  ui.setLoading(true)
  await new Promise((r) => setTimeout(r, 900))
  ui.setLoading(false)
  placing.value = false
  cart.clear()
  ui.toast('Order placed! Thank you ', 'success')
  router.push('/')
}
</script>

<template>
  <div class="container my-4">
    <h3 class="mb-4">Checkout</h3>
    <div class="row g-4">
      <div class="col-lg-7">
        <form class="card border-0 shadow-sm p-4" @submit.prevent="place">
          <h6 class="mb-3">Shipping</h6>
          <div class="row g-3">
            <div class="col-12"><input v-model="form.name" required class="form-control" placeholder="Full name" /></div>
            <div class="col-12"><input v-model="form.address" required class="form-control" placeholder="Address" /></div>
            <div class="col-7"><input v-model="form.city" required class="form-control" placeholder="City" /></div>
            <div class="col-5"><input v-model="form.zip" required class="form-control" placeholder="ZIP" /></div>
          </div>
          <h6 class="mt-4 mb-3">Payment</h6>
          <input v-model="form.card" required class="form-control" placeholder="Card number" maxlength="19" />
          <button class="btn btn-brand rounded-pill mt-4" :disabled="placing || cart.items.length===0">
            {{ placing ? 'Placing…' : `Pay $${cart.total.toFixed(2)}` }}
          </button>
        </form>
      </div>
      <div class="col-lg-5">
        <div class="card border-0 shadow-sm p-4">
          <h6>Your order</h6>
          <ul class="list-unstyled small">
            <li v-for="i in cart.items" :key="i.id" class="d-flex justify-content-between py-1">
              <span>{{ i.name }} × {{ i.qty }}</span><span>${{ (i.price*i.qty).toFixed(2) }}</span>
            </li>
          </ul>
          <hr />
          <div class="d-flex justify-content-between fw-bold"><span>Total</span><span>${{ cart.total.toFixed(2) }}</span></div>
        </div>
      </div>
    </div>
  </div>
</template>
