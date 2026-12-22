<template>
  <section id="contact" class="py-10 border-t border-white/5">
    <div class="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
      <!-- Contact Form -->
      <div>
        <h2
          class="section-dot font-syne font-bold text-2xl text-white mb-8 flex items-center"
        >
          Contact Me
        </h2>

        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <input
                v-model="form.name"
                @blur="touch('name')"
                type="text"
                placeholder="Your Name"
                :class="[
                  'w-full bg-dark-700 border rounded-lg px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none transition-all duration-300',
                  errors.name
                    ? 'border-red-500/60 focus:border-red-500 focus:ring-1 focus:ring-red-500/20'
                    : 'border-white/10 focus:border-accent-green/50 focus:ring-1 focus:ring-accent-green/20',
                ]"
              />
              <p v-if="errors.name" class="text-red-400 text-xs mt-1 font-mono">
                {{ errors.name }}
              </p>
            </div>
            <div>
              <input
                v-model="form.email"
                @blur="touch('email')"
                type="email"
                placeholder="Your Email"
                :class="[
                  'w-full bg-dark-700 border rounded-lg px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none transition-all duration-300',
                  errors.email
                    ? 'border-red-500/60 focus:border-red-500 focus:ring-1 focus:ring-red-500/20'
                    : 'border-white/10 focus:border-accent-green/50 focus:ring-1 focus:ring-accent-green/20',
                ]"
              />
              <p v-if="errors.email" class="text-red-400 text-xs mt-1 font-mono">
                {{ errors.email }}
              </p>
            </div>
          </div>

          <div>
            <textarea
              v-model="form.message"
              @blur="touch('message')"
              rows="5"
              placeholder="Your Message"
              :class="[
                'w-full bg-dark-700 border rounded-lg px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none transition-all duration-300 resize-none',
                errors.message
                  ? 'border-red-500/60 focus:border-red-500 focus:ring-1 focus:ring-red-500/20'
                  : 'border-white/10 focus:border-accent-green/50 focus:ring-1 focus:ring-accent-green/20',
              ]"
            ></textarea>
            <p v-if="errors.message" class="text-red-400 text-xs mt-1 font-mono">
              {{ errors.message }}
            </p>
          </div>

          <button
            @click="sendMessage"
            :disabled="loading"
            class="flex items-center gap-2 px-6 py-3 rounded-lg bg-accent-green text-dark-900 font-semibold hover:bg-accent-green/90 hover:shadow-lg hover:shadow-accent-green/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="loading">Sending...</span>
            <span v-else>Send Message</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
          <Transition name="fade">
            <p v-if="sent" class="text-accent-green text-sm font-mono">
              ✓ Message sent successfully!
            </p>
          </Transition>
        </div>
      </div>
      <!-- Let's Work Together -->
      <div class="space-y-6">
        <div>
          <h3 class="font-syne font-bold text-2xl text-white mb-2">
            Let's work together!
          </h3>
          <p class="text-gray-400">
            Have a project in mind or want to work together? Feel free to reach out.
          </p>
        </div>

        <div class="space-y-4">
          <a
            href="mailto:dalal.dev@example.com"
            class="flex items-center gap-3 text-gray-300 hover:text-accent-green transition-colors group"
          >
            <div
              class="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-accent-green/10 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            dalalbassam2@gmail.com
          </a>

          <a
            href="tel:+20123456789"
            class="flex items-center gap-3 text-gray-300 hover:text-accent-green transition-colors group"
          >
            <div
              class="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-accent-green/10 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
            +962 797381979
          </a>

          <div class="flex items-center gap-3 text-gray-300">
            <div
              class="w-10 h-10 rounded-lg bg-white/5 flex items-center hover:text-accent-green transition-colors justify-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            Amman, Jordan
          </div>
        </div>
        <!-- Social Links -->
        <div class="flex gap-3 pt-4">
          <!-- LinkedIn -->
          <a
            href="https://www.linkedin.com/in/dalal-bassam-287048157/"
            target="_blank"
            rel="noopener noreferrer"
            class="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-gray-400 hover:text-blue-400 hover:border-blue-400/30 transition-all duration-300"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
              />
            </svg>
          </a>

          <!-- GitHub -->
          <a
            href="https://github.com/DalalBassam"
            target="_blank"
            rel="noopener noreferrer"
            class="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/40 transition-all duration-300"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.087-.744.082-.729.082-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.775.42-1.305.763-1.605-2.665-.3-5.467-1.333-5.467-5.93 0-1.31.468-2.38 1.236-3.22-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23A11.5 11.5 0 0112 5.8c1.02.005 2.045.138 3.003.404 2.29-1.552 3.295-1.23 3.295-1.23.653 1.653.242 2.873.118 3.176.77.84 1.234 1.91 1.234 3.22 0 4.61-2.807 5.625-5.48 5.92.43.372.814 1.102.814 2.222 0 1.606-.015 2.898-.015 3.293 0 .322.216.694.825.576C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"
              />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const form = reactive({ name: "", email: "", message: "" });
const errors = reactive({ name: "", email: "", message: "" });
const touched = reactive({ name: false, email: false, message: false });
const sent = ref(false);
const loading = ref(false);

function validate() {
  errors.name = !form.name.trim() ? "Name is required" : "";

  errors.email = !form.email.trim()
    ? "Email is required"
    : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ? "Enter a valid email"
    : "";

  errors.message = !form.message.trim()
    ? "Message is required"
    : form.message.trim().length < 10
    ? "Message is too short"
    : "";

  return !errors.name && !errors.email && !errors.message;
}

function touch(field: keyof typeof form) {
  touched[field] = true;
  validate();
}

async function sendMessage() {
  // تحقق من كل الحقول عند الضغط
  touched.name = true;
  touched.email = true;
  touched.message = true;

  if (!validate()) return;

  loading.value = true;

  const res = await fetch("https://formspree.io/f/mvznqene", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: form.name,
      email: form.email,
      message: form.message,
    }),
  });

  loading.value = false;

  if (res.ok) {
    sent.value = true;
    form.name = "";
    form.email = "";
    form.message = "";
    Object.assign(touched, { name: false, email: false, message: false });
    setTimeout(() => {
      sent.value = false;
    }, 4000);
  }
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
