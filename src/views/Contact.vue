<script setup>
import { reactive } from 'vue'
import { useUiStore } from '../stores/ui'
const ui = useUiStore()
const form = reactive({ name: '', email: '', message: '' })
const send = () => {
  ui.toast('Message sent — we will reply soon!', 'success')
  form.name = ''; form.email = ''; form.message = ''
}
</script>
<template>
  <div class="container my-5" style="max-width:640px">
    <h3 class="mb-4">Contact us</h3>
    <form class="card border-0 shadow-sm p-4 vstack gap-3" @submit.prevent="send">
      <input v-model="form.name" class="form-control" required placeholder="Your name" />
      <input v-model="form.email" type="email" class="form-control" required placeholder="Email" />
      <textarea v-model="form.message" class="form-control" rows="5" required placeholder="How can we help?"></textarea>
      <button class="btn btn-brand rounded-pill">Send message</button>
    </form>
  </div>
</template>
