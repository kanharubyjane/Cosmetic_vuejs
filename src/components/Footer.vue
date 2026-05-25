<script setup>
const toggleDark = () => {
  const html = document.documentElement;
  const currentTheme = html.getAttribute("data-bs-theme");

  html.setAttribute(
    "data-bs-theme",
    currentTheme === "dark" ? "light" : "dark",
  );
};
</script>

<template>
  <footer class="footer-section border-top mt-5 pt-5 pb-3">
    <div class="container">
      <div class="row gy-4">
        <!-- Brand -->
        <div class="col-12 col-md-6 col-lg-4">
          <h2 class="navbar-brand-script text-brand fw-bold mb-3">
            Luxe Cosmetics
          </h2>

          <p class="footer-text">
            Discover beauty essentials made to inspire confidence and elegance.
            From skincare to makeup, we bring luxury beauty closer to you.
          </p>

          <!-- Social -->
          <div class="d-flex gap-3 mt-3">
            <a href="#" class="icon-circle">
              <i class="bi bi-instagram"></i>
            </a>

            <a href="#" class="icon-circle">
              <i class="bi bi-tiktok"></i>
            </a>

            <a href="#" class="icon-circle">
              <i class="bi bi-pinterest"></i>
            </a>

            <a href="#" class="icon-circle">
              <i class="bi bi-facebook"></i>
            </a>
          </div>
        </div>

        <!-- Shop Links -->
        <div class="col-6 col-md-3 col-lg-2">
          <h5 class="fw-bold mb-3">Shop</h5>

          <ul class="list-unstyled footer-links">
            <li><a href="#">Skincare</a></li>
            <li><a href="#">Makeup</a></li>
            <li><a href="#">Haircare</a></li>
            <li><a href="#">Fragrance</a></li>
            <li><a href="#">Body Care</a></li>
          </ul>
        </div>

        <!-- Company -->
        <div class="col-6 col-md-3 col-lg-2">
          <h5 class="fw-bold mb-3">Company</h5>

          <ul class="list-unstyled footer-links">
            <li><a href="#">About Us</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">FAQs</a></li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div class="col-12 col-lg-4">
          <h5 class="fw-bold mb-3">Join Our Beauty Club</h5>

          <p class="footer-text">
            Subscribe to get exclusive offers, beauty tips, and new arrivals.
          </p>

          <div class="input-group mt-3">
            <input
              type="email"
              class="form-control rounded-start-pill"
              placeholder="Enter your email"
            />

            <button class="btn btn-dark rounded-end-pill px-4">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <!-- Bottom -->
      <div
        class="border-top mt-4 pt-3 d-flex flex-column flex-md-row justify-content-between align-items-center"
      >
        <small class="footer-text">
          © {{ new Date().getFullYear() }} Luxe Cosmetics. All rights reserved.
        </small>

        <div class="d-flex gap-3 mt-2 mt-md-0">
          <a href="#" class="footer-bottom-link"> Privacy Policy </a>

          <a href="#" class="footer-bottom-link"> Terms of Service </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-section {
  background-color: var(--bs-body-bg);
  color: var(--bs-body-color);
  transition: 0.3s;
}

.text-brand {
  color: #d66b8a;
}

.footer-text {
  color: var(--bs-secondary-color);
}

.footer-links li {
  margin-bottom: 10px;
}

.footer-links a {
  text-decoration: none;
  color: var(--bs-secondary-color);
  transition: 0.3s;
}

.footer-links a:hover {
  color: #d66b8a;
  padding-left: 4px;
}

.icon-circle {
  width: 40px;
  height: 40px;
  background: var(--bs-tertiary-bg);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  color: #d66b8a;
  border: 1px solid var(--bs-border-color);
  transition: 0.3s;
}

.icon-circle:hover {
  background: #d66b8a;
  color: white;
  transform: translateY(-3px);
}

.form-control {
  background-color: var(--bs-body-bg);
  color: var(--bs-body-color);
  border-color: var(--bs-border-color);
}

.form-control::placeholder {
  color: var(--bs-secondary-color);
}

.form-control:focus {
  box-shadow: none;
  border-color: #d66b8a;
  background-color: var(--bs-body-bg);
  color: var(--bs-body-color);
}

.footer-bottom-link {
  text-decoration: none;
  color: var(--bs-secondary-color);
  transition: 0.3s;
}

.footer-bottom-link:hover {
  color: #d66b8a;
}
</style>
