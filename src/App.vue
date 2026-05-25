~
<script setup>
import { onMounted, watch } from "vue";
import { useUiStore } from "./stores/ui";
import Navbar from "./components/Navbar.vue";
import Footer from "./components/Footer.vue";
import ToastHost from "./components/ToastHost.vue";
import Spinner from "./components/Spinner.vue";

const ui = useUiStore();
onMounted(() => ui.initTheme());
watch(
  () => ui.theme,
  (t) => document.documentElement.setAttribute("data-bs-theme", t),
  { immediate: true },
);
</script>

<template>
  <Navbar />
  <main class="flex-grow-1">
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </main>
  <Footer />
  <ToastHost />
  <Spinner v-if="ui.loading" />
</template>
