<script setup lang="ts">
defineProps<{ name: string }>()
const paths: Record<string, string> = {
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
  globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  cart: 'M3 4h2l3 11h10l3-8H6M9 20h.01M17 20h.01',
  cloud: 'M7 18a5 5 0 01-.5-10A6 6 0 0118 9a4.500 4.500 0 010 9h-2M12 19v-7M9 15l3-3 3 3',
  gear: 'M12 9a3 3 0 100 6 3 3 0 000-6zM10 3h4l.5 2.500 2 1 2.500-1 2 3.500-2 1.700v2.600l2 1.700-2 3.500-2.500-1-2 1-.5 2.500h-4l-.5-2.500-2-1-2.500 1-2-3.500 2-1.700v-2.600L3 9l2-3.500 2.500 1 2-1z',
  send: 'M21 3L3 10l7 3 3 7zM10 13L21 3',
  image: 'M4 4h16v16H4zM4 17l5-5 4 4 2-2 5 5M15 8h.01',
  external: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
  user: 'M12 4a4 4 0 100 8 4 4 0 000-8zM4 21c0-8 16-8 16 0',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  pin: 'M12 22s7-7 7-12a7 7 0 10-14 0c0 5 7 12 7 12zM12 8a2 2 0 100 4 2 2 0 000-4z',
  check: 'M5 12l4 4 10-10',
  menu: 'M4 6h16M4 12h16M4 18h16',
}
</script>
<template>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="paths[name]" /></svg>
</template>
