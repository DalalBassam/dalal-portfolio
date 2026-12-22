<script setup lang="ts">
import { faGithub, faInstagram, faLinkedinIn } from '@fortawesome/free-brands-svg-icons'
const { t } = useLang()
const socials = [['LinkedIn', faLinkedinIn], ['GitHub', faGithub], ['Instagram', faInstagram]] as const
</script>
<template>
  <section id="contact" class="mx-auto mt-5 max-w-[1214px] px-4">
    <div class="grid items-center gap-4 rounded-[2rem] bg-soft/70 px-6 py-3 lg:grid-cols-[1fr_auto_1fr]">
      <svg viewBox="0 0 220 60" class="w-56 justify-self-center text-navy rtl:justify-self-start ltr:-scale-x-100" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path d="M5 22L52 8 40 46 27 34zM27 34L52 8" />
        <path d="M58 30c30-12 45 30 90 20s50-45 30-42-5 38 38 24" stroke-dasharray="4 5" />
      </svg>
      <div class="text-center">
        <h2 class="text-xl font-bold text-navy">{{ t.contact }}</h2>
        <p class="my-1 text-[.7rem]">{{ t.contactText }}</p>
        <a href="mailto:dalal.dev@gmail.com" class="btn mt-1"><AppIcon name="mail" class="size-4" />{{ t.send }}</a>
      </div>
      <ul class="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold lg:justify-end">
        <li><a href="https://linkedin.com/in/dalal-dev" dir="ltr" class="flex items-center gap-2"><span class="grid size-6 place-items-center rounded bg-navy text-white"><svg :viewBox="`0 0 ${faLinkedinIn.icon[0]} ${faLinkedinIn.icon[1]}`" class="size-4" fill="currentColor"><path :d="String(faLinkedinIn.icon[4])" /></svg></span>/dalal-dev</a></li>
        <li><a href="mailto:dalal.dev@gmail.com">dalal.dev@gmail.com</a></li>
        <li class="flex items-center gap-2"><AppIcon name="pin" class="size-6 text-navy" />{{ t.city }}</li>
      </ul>
    </div>
  </section>
  <footer class="mt-5 bg-navy py-7 text-xs text-white">
    <div class="wrap flex flex-col items-center justify-between gap-4 sm:flex-row">
      <p class="flex items-center gap-2"><span class="text-xl">♥</span>{{ t.slogan }}</p>
      <p>{{ t.rights }} - <bdi>Dalal.dev 2026 ©</bdi></p>
      <div dir="ltr" class="flex gap-9">
        <a v-for="[label, icon] in socials" :key="label" href="#" :aria-label="label"><svg :viewBox="`0 0 ${icon.icon[0]} ${icon.icon[1]}`" class="size-5" fill="currentColor"><path :d="String(icon.icon[4])" /></svg></a>
      </div>
    </div>
  </footer>
</template>
