<script setup lang="ts">
const { t, toggle } = useLang()
const ids = ['home', 'works', 'services', 'about', 'contact']
const active = ref('home')
const open = ref(false)
const go = (id: string) => { active.value = id; open.value = false }
</script>
<template>
  <header class="sticky top-0 z-30 bg-mist/95 backdrop-blur">
    <div class="wrap flex h-[61px] items-center justify-between gap-3">
      <a href="#home" dir="ltr" class="flex items-center gap-2 font-bold"><AppIcon name="code" class="size-10 text-navy" />Dalal.dev</a>
      <nav :class="open ? 'flex' : 'hidden'" class="absolute inset-x-0 top-full flex-col gap-4 bg-mist p-5 shadow lg:static lg:flex lg:flex-row lg:gap-11 lg:bg-transparent lg:p-0 lg:shadow-none">
        <a v-for="(id, i) in ids" :key="id" :href="`#${id}`" class="border-b-2 text-sm font-semibold lg:py-5" :class="active === id ? 'border-navy' : 'border-transparent'" @click="go(id)">{{ t.nav[i] }}</a>
      </nav>
      <div class="flex items-center gap-2">
        <button class="rounded-lg border border-navy px-3 py-1.5 text-xs font-bold" @click="toggle">{{ t.other }}</button>
        <a href="#contact" class="btn max-sm:hidden"><AppIcon name="send" class="size-4" />{{ t.start }}</a>
        <button class="lg:hidden" aria-label="Menu" :aria-expanded="open" @click="open = !open"><AppIcon name="menu" class="size-7" /></button>
      </div>
    </div>
  </header>
</template>
