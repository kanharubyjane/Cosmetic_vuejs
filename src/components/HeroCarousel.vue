<script setup>
const slides = [
  {
    title: "Glow into Spring",
    subtitle: "New pastel collection now live.",
    img: "https://i.pinimg.com/1200x/22/50/7d/22507db10f8a29235efc501fccd7cf97.jpg",
  },
  {
    title: "Skincare, simplified",
    subtitle: "Clean formulas your skin will love.",
    img: "https://i.pinimg.com/1200x/16/2e/0c/162e0c32142771785bd7ee8ffaa1988f.jpg",
  },
  {
    title: "Soft, dreamy, you",
    subtitle: "Discover signature scents.",
    img: "https://i.pinimg.com/736x/5a/43/28/5a4328690a8f56a5c849d1392252328f.jpg",
  },
];
</script>

<template>
  <div
    id="heroCarousel"
    class="carousel slide rounded-4 overflow-hidden shadow-sm"
    data-bs-ride="carousel"
  >
    <div class="carousel-indicators">
      <button
        v-for="(s, i) in slides"
        :key="i"
        type="button"
        data-bs-target="#heroCarousel"
        :data-bs-slide-to="i"
        :class="{ active: i === 0 }"
      ></button>
    </div>
    <div class="carousel-inner">
      <div
        v-for="(s, i) in slides"
        :key="s.title"
        class="carousel-item"
        :class="{ active: i === 0 }"
      >
        <img
          :src="s.img"
          class="d-block w-100"
          style="height: 420px; object-fit: cover"
          :alt="s.title"
        />
        <div
          class="carousel-caption text-start"
          style="
            background: rgba(0, 0, 0, 0.25);
            border-radius: 0.75rem;
            padding: 1rem;
          "
        >
          <h2 class="fw-bold">{{ s.title }}</h2>
          <p class="mb-0">{{ s.subtitle }}</p>
        </div>
      </div>
    </div>
    <button
      class="carousel-control-prev"
      type="button"
      data-bs-target="#heroCarousel"
      data-bs-slide="prev"
    >
      <span class="carousel-control-prev-icon"></span>
    </button>
    <button
      class="carousel-control-next"
      type="button"
      data-bs-target="#heroCarousel"
      data-bs-slide="next"
    >
      <span class="carousel-control-next-icon"></span>
    </button>
  </div>
</template>
