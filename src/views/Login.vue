<script setup>
import { reactive } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { useUserStore } from '../stores/user'

const form = reactive({ email: '', password: '' })
const user = useUserStore()
const router = useRouter()
const route = useRoute()

const submit = () => {
  if (user.login(form)) router.push(route.query.redirect || '/')
}
</script>

<template>
  <div class="container my-5" style="max-width:420px">
    <div class="card border-0 shadow-sm p-4">
      <h4 class="mb-3 text-center">Welcome back</h4>
      <form @submit.prevent="submit" class="vstack gap-3">
        <input v-model="form.email" type="email" required class="form-control" placeholder="Email (try admin@luxe.com)" />
        <input v-model="form.password" type="password" required class="form-control" placeholder="Password" />
        <button class="btn btn-brand rounded-pill">Sign in</button>
      </form>
      <p class="text-center small mt-3 mb-0">No account? <RouterLink to="/register">Create one</RouterLink></p>
    </div>
  </div>
</template>
