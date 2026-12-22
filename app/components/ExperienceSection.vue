<template>
  <section id="experience" class="py-10 border-t border-white/5">
    <div class="max-w-7xl mx-auto px-6">
      <h2
        class="section-dot font-syne font-bold text-2xl text-white mb-10 flex items-center"
      >
        Experience
      </h2>

      <div class="grid md:grid-cols-2 gap-8 items-start">
        <!-- Timeline -->
        <div class="relative space-y-0">
          <div
            class="absolute left-3.5 top-2 bottom-2 w-px bg-gradient-to-b from-accent-green/60 via-accent-green/30 to-transparent"
          ></div>

          <div
            v-for="(exp, i) in experiences"
            :key="i"
            class="relative pl-10 pb-8 last:pb-0 group cursor-pointer"
            @click="activeExp = i"
          >
            <div
              class="absolute left-0 top-1.5 w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-300"
              :class="
                activeExp === i
                  ? 'border-accent-green bg-accent-green/20'
                  : 'border-gray-600 bg-dark-800 group-hover:border-accent-green/50'
              "
            >
              <div
                class="w-2 h-2 rounded-full"
                :class="
                  activeExp === i
                    ? 'bg-accent-green'
                    : 'bg-gray-600 group-hover:bg-accent-green/50'
                "
              ></div>
            </div>

            <div>
              <div class="text-gray-500 text-xs font-mono mb-1">
                {{ exp.period }}
              </div>

              <h3 class="text-white font-syne font-semibold text-base">
                {{ exp.role }}
              </h3>

              <span class="text-accent-green text-sm">
                {{ exp.company }}
              </span>
            </div>
          </div>
        </div>

        <!-- Details -->
        <div class="card-bg rounded-2xl p-6">
          <div v-if="currentExp">
            <div class="flex items-start justify-between mb-4">
              <div>
                <h3 class="text-white font-syne font-bold text-lg">
                  {{ currentExp.role }}
                </h3>

                <p class="text-accent-green text-sm">
                  {{ currentExp.company }}
                </p>
              </div>

              <span
                class="text-gray-500 text-xs font-mono bg-white/5 px-3 py-1 rounded-full"
              >
                {{ currentExp.period }}
              </span>
            </div>

            <p class="text-gray-400 leading-relaxed">
              {{ currentExp.description }}
            </p>

            <!-- Links -->
            <div
              v-if="currentExp.links?.length"
              class="flex flex-wrap gap-3 mt-6"
            >
              <a
                v-for="link in currentExp.links"
                :key="link.url"
                :href="link.url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-accent-green/30 text-accent-green hover:bg-accent-green hover:text-black transition-all"
              ><svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
                {{ link.label }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
const activeExp = ref(0);

const experiences = [
  {
    period: "June 2024 – February 2026",
    role: "Full Stack Developer (Laravel, Vue.js)",
    company: "Remote - Full time",
    description:
      "Developed an ERP system, including backend logic, REST APIs, and the admin panel. Developed and maintained the Vue.js frontends of TazejFood and Khutabaa, delivering new features, bug fixes, and performance improvements.",
    links: [
      { label: "Live Demo TazejFood", url: "https://tazejfood.com" },
      { label: "Live Demo Khutabaa", url: "https://khutabaa.com" },
    ],
  },
  {
    period: "November 2022 – October 2023",
    role: "Full Stack Developer (Laravel, Vue.js, Nuxt.js)",
    company: "Action Mobile",
    description:
      "Contributed to the development of the Action e-commerce platform and its admin dashboard, implementing features for product, category, brand, and order management.",
    links: [{ label: "Live Demo Action", url: "https://action.jo" }],
  },
  {
    period: "April 2022 – June 2022",
    role: "Vue.js Developer",
    company: "JetOrder (Freelance)",
    description:
      "Developed front-end features using Vue.js for the JetOrder platform.",
  },
  {
    period: "September 2020 – September 2021",
    role: "PHP / Laravel Developer",
    company: "Kadimena",
    description:
      "Contributed to the development and maintenance of educational platforms using Laravel, delivering new features and working on the admin dashboard.",
  },
];

const currentExp = computed(() => experiences[activeExp.value]);
</script>