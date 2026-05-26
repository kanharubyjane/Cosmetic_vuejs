<script setup>
import { reactive } from "vue";
import { useUiStore } from "../stores/ui";

const ui = useUiStore();

const form = reactive({
  name: "",
  email: "",
  message: "",
});

const send = () => {
  ui.toast("Message sent — we will reply soon!", "success");

  form.name = "";
  form.email = "";
  form.message = "";
};
</script>

<template>
  <div class="container my-5">
    <h3 class="mb-4">Contact Us</h3>

    <div class="row g-4">
      <!-- Contact Form -->
      <div class="col-12 col-lg-6">
        <form class="card border-0 shadow-sm p-4 h-100" @submit.prevent="send">
          <div class="mb-3">
            <input
              v-model="form.name"
              type="text"
              class="form-control"
              placeholder="Your name"
              required
            />
          </div>

          <div class="mb-3">
            <input
              v-model="form.email"
              type="email"
              class="form-control"
              placeholder="Email address"
              required
            />
          </div>

          <div class="mb-3">
            <textarea
              v-model="form.message"
              class="form-control"
              rows="5"
              placeholder="How can we help?"
              required
            ></textarea>
          </div>

          <button type="submit" class="btn btn-brand rounded-pill w-100">
            Send Message
          </button>
        </form>
      </div>

      <!-- Google Map -->
      <div class="col-12 col-lg-6">
        <div class="card border-0 shadow-sm overflow-hidden h-100">
          <iframe class="w-100"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.8197783822707!2d104.89354247481728!3d11.56477398863601!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109510b13bc2357%3A0x597605a20d478cea!2sAsia%20Euro%20University%20(AEU)%20Gold%20Building!5e0!3m2!1sen!2skh!4v1779793934154!5m2!1sen!2skh"
            height="450"
            style="border: 0"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  </div>
</template>
