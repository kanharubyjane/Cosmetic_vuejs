<script setup>
import { reactive } from "vue";
import { useUserStore } from "../stores/user";
const user = useUserStore();
const form = reactive({
  name: user.user?.name || "",
  email: user.user?.email || "",
});
const save = () => user.updateProfile(form);
</script>

<template>
  <div class="container my-5" style="max-width: 600px">
    <h3 class="mb-4">My profile</h3>
    <div class="card border-0 shadow-sm p-4">
      <form @submit.prevent="save" class="vstack gap-3">
        <div>
          <label class="form-label small">Name</label>
          <input v-model="form.name" class="form-control" />
        </div>
        <div>
          <label class="form-label small">Email</label>
          <input v-model="form.email" type="email" class="form-control" />
        </div>
        <div class="small text-muted">
          Role: <span class="badge text-bg-light">{{ user.user?.role }}</span>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-brand rounded-pill">Save changes</button>
          <button
            type="button"
            class="btn btn-outline-secondary rounded-pill"
            @click="user.logout()"
          >
            Sign out
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
