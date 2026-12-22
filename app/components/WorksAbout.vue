<script setup lang="ts">
const { t } = useLang()
const images = ['mobiles', 'electronics', 'gifts']
</script>
<template>
  <section id="works" class="wrap mt-5">
    <div class="relative">
      <h2 class="title">{{ t.works }}</h2>
      <a href="#" class="block text-center text-xs font-bold text-navy sm:absolute sm:end-0 sm:top-2">{{ t.all }} <span class="inline-block ltr:rotate-180">←</span></a>
    </div>
    <div class="mt-3 grid gap-6 md:grid-cols-3">
      <article v-for="(img, i) in images" :key="img" class="card overflow-hidden">
        <div class="relative">
          <img :src="`/images/${img}.png`" :alt="t.projects[i]" class="w-full">
          <!-- يغطي الزر الموجود داخل الصورة. احذف left/h/w عند استبدال الصورة -->
          <a href="#" class="btn absolute bottom-0 left-[33%] h-[20%] w-[34%] gap-1! rounded-lg! p-0! text-[.65rem]!"><AppIcon name="external" class="size-3" />{{ t.view }}</a>
        </div>
        <h3 class="py-2.5 text-center text-sm font-bold">{{ t.projects[i] }}</h3>
      </article>
    </div>
  </section>
  <section id="about" class="wrap mt-9 grid gap-3 lg:grid-cols-[1.45fr_1fr]">
    <div class="flex flex-col items-center gap-3 rounded-2xl bg-soft/50 p-4 sm:flex-row">
      <div class="flex-1">
        <h2 class="text-2xl font-bold text-navy">{{ t.aboutTitle }}</h2>
        <p class="mt-2 text-[.8rem] leading-6">{{ t.about }}</p>
        <a href="#contact" class="btn mt-3"><AppIcon name="user" class="size-4" />{{ t.more }}</a>
      </div>
      <img src="/images/about.png" alt="" class="w-56 rounded-2xl mix-blend-multiply">
    </div>
    <div class="flex items-center justify-between gap-3 rounded-2xl bg-soft p-5">
      <div>
        <h2 class="text-2xl font-bold text-navy">{{ t.whyTitle }}</h2>
        <ul class="mt-3 space-y-2 text-[.8rem] font-medium">
          <li v-for="w in t.why" :key="w" class="flex items-center gap-2"><span class="grid size-5 shrink-0 place-items-center rounded-full bg-navy text-white"><AppIcon name="check" class="size-3" /></span>{{ w }}</li>
        </ul>
      </div>
      <svg viewBox="0 0 80 100" class="w-20 shrink-0 text-navy" aria-hidden="true">
        <path fill="currentColor" d="M22 58L8 92l15-3 8 11 10-34zM58 58l14 34-15-3-8 11-10-34z" />
        <circle cx="40" cy="38" r="35" fill="currentColor" stroke="#dce8fd" stroke-width="3" stroke-dasharray="6 3" />
        <circle cx="40" cy="38" r="25" fill="none" stroke="#fff" stroke-width="2" />
        <path fill="#fff" d="M40 22l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" />
      </svg>
    </div>
  </section>
</template>
