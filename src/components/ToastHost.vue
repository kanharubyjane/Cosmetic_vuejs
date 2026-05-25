<script setup>
import { useUiStore } from '../stores/ui'
const ui = useUiStore()
</script>
<template>
  <div class="toast-stack">
    <div
      v-for="t in ui.toasts"
      :key="t.id"
      class="toast show align-items-center text-bg-light border-0 shadow"
      role="alert"
    >
      <div class="d-flex">
        <div class="toast-body">
          <i class="bi me-2" :class="{
            'bi-check-circle-fill text-success': t.variant==='success',
            'bi-info-circle-fill text-primary': t.variant==='info' || t.variant==='primary',
            'bi-exclamation-triangle-fill text-danger': t.variant==='danger',
          }"></i>{{ t.message }}
        </div>
      </div>
    </div>
  </div>
</template>
