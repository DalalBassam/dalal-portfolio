<template>
  <section id="about" class="py-10 border-t border-white/5">
    <div class="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-start">
      <!-- About Me -->
      <div>
        <h2
          class="section-dot font-syne font-bold text-2xl text-white mb-4 flex items-center"
        >
          About Me
        </h2>
        <div class="space-y-4">
          <p class="text-gray-400 leading-relaxed">
            I'm a Full Stack Developer with 4 years of experience building performant and
            scalable web applications. I love clean code, great UI/UX and turning ideas
            into real products.
          </p>
          <p class="text-gray-400 leading-relaxed">
            Passionate about crafting elegant digital solutions with modern technologies
            including
            <span class="text-accent-orange">Laravel</span>,
            <span class="text-accent-orange">Livewire</span>,
            <span class="text-accent-orange">Inertia JS</span>,
            <span class="text-accent-green">Vue JS</span>,
            <span class="text-accent-green">Nuxt JS</span>,
            <span class="text-accent-blue">React JS</span>,
            <span class="text-accent-blue">Next JS</span> &
            <span class="text-accent-blue">TypeScript</span>.
          </p>
        </div>
      </div>

      <!-- Skills -->
      <div id="skills">
        <h2
          class="section-dot font-syne font-bold text-2xl text-white mb-4 flex items-center"
        >
          Skills
        </h2>

        <!-- 4 cards in one row -->

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div
            v-for="category in skillCategories"
            :key="category.name"
            class="card-bg rounded-xl p-3 flex flex-col items-center gap-1"
          >
            <h3
              :class="category.color"
              class="font-syne font-semibold text-xs text-center w-full"
            >
              {{ category.name }}
            </h3>
            <div class="flex flex-wrap justify-center">
              <div
                v-for="skill in category.skills"
                :key="skill.name"
                class="flex flex-col items-center group"
              >
                <div
                  class="w-20 h-20 rounded-lg flex items-center justify-center overflow-hidden transition-transform duration-200 group-hover:scale-110"
                >
                  <img
                    :src="skill.icon"
                    :alt="skill.name"
                    class="w-20 h-20 object-contain"
                  />
                </div>
                <span class="text-gray-400 text-[10px] text-center leading-tight">{{
                  skill.name
                }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const skillCategories = [
  {
    name: "Backend",
    color: "text-accent-orange",
    skills: [
      { name: "Laravel", icon: "/icons/laravel.png" },
      { name: "PHP", icon: "/icons/php.png" },
      { name: "MySQL", icon: "/icons/mysql.png" },
      // { name: "Livewire", icon: "/icons/livewire.png" },
    ],
  },
  {
    name: "Frontend",
    color: "text-accent-green",
    skills: [
      { name: "Vue JS", icon: "/icons/vuejs.png" },
      { name: "Nuxt JS", icon: "/icons/nuxtjs.png" },
      { name: "React JS", icon: "/icons/reactjs.png" },
      { name: "Next JS", icon: "/icons/nextjs.png" },
      { name: "tailwindcss", icon: "/icons/tailwindcss.png" },
      { name: "TypeScript", icon: "/icons/ts.png" },
    ],
  },
];
</script>
