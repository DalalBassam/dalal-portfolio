<template>
  <div class="min-h-screen bg-dark-900">
    <!-- Navbar -->
    <nav class="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-dark-900/80 backdrop-blur-md">
      <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <!-- Logo -->
        <a href="#home" class="flex items-center gap-2 font-mono text-accent-green font-semibold text-lg">
          <span class="text-gray-400">&lt;/&gt;</span>
          <span>Dalal</span>
        </a>

        <!-- Nav Links Desktop -->
        <div class="hidden md:flex items-center gap-8">
          <a
            v-for="item in navItems"
            :key="item.href"
            :href="item.href"
            class="text-gray-400 hover:text-accent-green transition-colors duration-300 text-sm font-medium relative group"
          >
            {{ item.label }}
            <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-green transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>

        <!-- Right Side -->
        <div class="flex items-center gap-3">
          <!-- Dark/Light toggle (decorative) -->
   
         <!-- <a
            href="#contact"
            class="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg border border-accent-green text-accent-green text-sm font-medium hover:bg-accent-green hover:text-dark-900 transition-all duration-300"
          >
            Download CV
          </a>-->
          
          <!-- Mobile menu toggle -->
          <button
            @click="mobileOpen = !mobileOpen"
            class="md:hidden w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white"
          >
            <svg v-if="!mobileOpen" xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <Transition name="slide-down">
        <div v-if="mobileOpen" class="md:hidden bg-dark-800 border-t border-white/5 px-6 py-4 flex flex-col gap-4">
          <a
            v-for="item in navItems"
            :key="item.href"
            :href="item.href"
            @click="mobileOpen = false"
            class="text-gray-400 hover:text-accent-green transition-colors py-2 border-b border-white/5 last:border-0"
          >
            {{ item.label }}
          </a>
        </div>
      </Transition>
    </nav>

    <!-- Main Content -->
    <main>
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const mobileOpen = ref(false)

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]
</script>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
