<template>
  <LockedDoor v-if="isLocked">
    <template #day>{{ day }}</template>
  </LockedDoor>

  <SimpleDoor
    v-else
    :is-open="storage.isOpen"
    @toggled="storage.isOpen = !storage.isOpen"
  >
    <template #day>{{ day }}</template>
  </SimpleDoor>
</template>

<script setup>
import { useStorage } from "@vueuse/core";

const props = defineProps({
  day: {
    type: Number,
    required: true,
  },
  challenge: {
    type: Function,
    default: null,
  },
});

const storage = useStorage(`storage__${props.day}`, {
  challengeBeaten: false,
  isOpen: false,
});

// const now = useNow({ interval: 1000 });
const now = ref(new Date(2026, 11, 9));

const isDayLocked = computed(() => {
  const unlockDate = new Date(2026, 11, props.day);
  return now.value < unlockDate;
});

const hasChallenge = computed(() => props.challenge !== null);
const challengeBeaten = computed(() => props.challenge?.() === true);

watch(
  challengeBeaten,
  (beaten) => {
    console.log(beaten);
    if (beaten) {
      storage.value.challengeBeaten = true;
    }
  },
  { immediate: true },
);

const isLocked = computed(() => {
  return (
    isDayLocked.value || (hasChallenge.value && !storage.value.challengeBeaten)
  );
});
</script>
<style>
.door {
  background-image: url("~/assets/images/door.png");
}
</style>
