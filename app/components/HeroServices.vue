<script setup lang="ts">
const { t } = useLang()
const icons = ['code', 'globe', 'cart', 'cloud', 'gear']
</script>
<template>
  <section id="home" class="relative overflow-hidden bg-linear-to-b from-white to-soft">
    <div class="mx-auto flex max-w-[1214px] flex-col lg:min-h-[342px] lg:flex-row lg:items-center">
      <div class="relative z-10 flex-1 px-5 py-8 lg:px-[60px]">
        <span class="inline-flex items-center gap-2 rounded-full bg-soft px-4 py-1.5 text-xs font-semibold"><i class="size-2 rounded-full bg-navy" />{{ t.badge }}</span>
        <h1 class="mt-4 text-3xl font-bold leading-snug text-navy lg:text-[2.2rem]">{{ t.h1[0] }}<br>{{ t.h1[1] }}</h1>
        <p class="mt-3 text-[.95rem] leading-7">{{ t.lead[0] }}<br class="max-lg:hidden"> {{ t.lead[1] }}</p>
        <div class="mt-5 flex flex-wrap gap-4">
          <a href="#works" class="btn px-5"><AppIcon name="image" class="size-4" />{{ t.seeWork }}</a>
          <a href="#contact" class="btn bg-transparent! px-6 text-navy!"><AppIcon name="send" class="size-4" />{{ t.contact }}</a>
        </div>
      </div>
      <img src="/images/hero.png" alt="" class="hero-img w-full self-end lg:w-[60.5%]">
    </div>
  </section>
  <section id="services" class="wrap pt-1">
    <h2 class="title">{{ t.services }}</h2>
    <div class="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      <a v-for="(s, i) in t.items" :key="i" href="#contact" class="card flex flex-col items-center px-2 py-2 text-center transition hover:-translate-y-1">
        <span class="grid size-12 place-items-center rounded-full bg-soft text-navy"><AppIcon :name="icons[i]!" class="size-7" /></span>
        <h3 class="mt-2 text-sm font-bold">{{ s[0] }}</h3>
        <p class="mt-1 text-xs">{{ s[1] }}</p>
        <span class="text-lg font-bold leading-5">‹</span>
      </a>
    </div>
  </section>
</template>
