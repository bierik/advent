<template>
  <LockedDoor v-if="isLocked">
    <template #day>{{ day }}</template>
  </LockedDoor>
  <SimpleDoor v-else>
    <template #day>{{ day }}</template>
    <template #behind>{{ present }}</template>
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
  now: {
    type: Date,
    required: true,
  },
  present: {
    type: String,
    required: true,
  },
});

const storage = useStorage(`storage__${props.day}`, {
  challengeBeaten: false,
});

const isDayLocked = computed(() => {
  const unlockDate = new Date(2026, 11, props.day);
  return props.now < unlockDate;
});

const hasChallenge = computed(() => props.challenge !== null);
const challengeBeaten = computed(() => props.challenge?.() === true);

watch(
  [challengeBeaten, isDayLocked],
  ([beaten, isDayLocked]) => {
    if (beaten && !isDayLocked) {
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
