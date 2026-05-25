<script setup>
import { reactive } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useUserStore } from '../stores/user'

const form = reactive({ name: '', email: '', password: '' })
const user = useUserStore()
const router = useRouter()
const submit = () => { if (user.register(form)) router.push('/profile') }
</script>

<template>
  <div class="container my-5" style="max-width:420px">
    <div class="card border-0 shadow-sm p-4">
      <h4 class="mb-3 text-center">Create your account</h4>
      <form @submit.prevent="submit" class="vstack gap-3">
        <input v-model="form.name" required class="form-control" placeholder="Name" />
        <input v-model="form.email" type="email" required class="form-control" placeholder="Email" />
        <input v-model="form.password" type="password" required class="form-control" placeholder="Password" />
        <button class="btn btn-brand rounded-pill">Sign up</button>
      </form>
      <p class="text-center small mt-3 mb-0">Have an account? <RouterLink to="/login">Sign in</RouterLink></p>
    </div>
  </div>
</template>
