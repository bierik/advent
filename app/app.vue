<template>
  <img src="~/assets/images/header-background.png" class="fixed top-0 z-50" />
  <div class="pt-40 pb-10">
    <span class="block">{{ useDateFormat(now, "DD.MM.YYYY") }}</span>
    <span v-if="christmasComing" class="block"
      >No {{ daysLeft }} {{ pluralizedDay }} bis Wiehnachte 😩</span
    >
    <span v-else-if="isChrismasDay" class="block"
      >Schöni Wiehnachte mini Muus ❤️</span
    >
    <span v-else class="block">Wueeeh es isch verbi!! 😅</span>
  </div>
  <div class="grid grid-cols-2 gap-4 px-4">
    <Door v-for="day in days" :key="day" :day="day" />
  </div>
</template>
<script setup>
import { useNow, useDateFormat } from "@vueuse/core";

const days = Array.from(new Array(24)).map((_, i) => i + 1);
const now = useNow({ interval: 1000 });
const christmas = new Date("2026-11-23");
const daysLeft = computed(() =>
  Math.ceil((christmas.getTime() - now.value.getTime()) / 86400000),
);
const pluralizedDay = computed(() => (daysLeft.value === 1 ? "Tag" : "Täg"));
const christmasComing = computed(() => daysLeft.value > 0);
const isChrismasDay = computed(() => daysLeft.value === 0);
</script>
