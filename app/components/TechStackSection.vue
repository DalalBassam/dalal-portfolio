<script setup lang="ts">
const technologies = [
  { name: 'Laravel', role: 'Backend', icon: 'simple-icons:laravel' },
  { name: 'PHP', role: 'Backend', icon: 'simple-icons:php' },
  { name: 'MySQL', role: 'Database', icon: 'simple-icons:mysql' },
  { name: 'Vue.js', role: 'Frontend', icon: 'simple-icons:vuedotjs' },
  { name: 'Nuxt.js', role: 'Frontend', icon: 'simple-icons:nuxtdotjs' },
  { name: 'Tailwind CSS', role: 'Styling', icon: 'simple-icons:tailwindcss' },
  { name: 'Git', role: 'Version Control', icon: 'simple-icons:git' },
]
</script>

<template>
  <section class="bg-navy-50/60 py-16 lg:py-20">
    <div class="container-app">
      <span class="section-eyebrow">Tech Stack</span>
      <h2 class="mt-3 text-3xl font-extrabold text-navy-700">Technologies I Work With</h2>

      <div class="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-7 lg:gap-4">
        <div
          v-for="tech in technologies"
          :key="tech.name"
          class="flex flex-col items-center gap-3 rounded-2xl bg-white/60 py-6 text-center transition hover:bg-white hover:shadow-card lg:bg-transparent lg:hover:bg-white"
        >
          <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-card">
            <Icon :name="tech.icon" class="h-6 w-6 text-navy-700" />
          </span>
          <div>
            <p class="text-sm font-semibold text-navy-700">{{ tech.name }}</p>
            <p class="text-xs text-navy-400">{{ tech.role }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
