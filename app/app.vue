<template>
  <img
    src="~/assets/images/header-background.png"
    class="fixed top-0 z-50 pointer-events-none"
  />

  <div
    class="pt-40 pb-10 text-white flex items-center flex-col gap-4 font-[Quicksand]"
  >
    <span class="text-4xl">
      {{ useDateFormat(now, "DD.MM.YYYY") }}
    </span>

    <span v-if="isChristmasDay" class="text-md">
      Schöni Wiehnachte mini Muus ❤️
    </span>

    <span v-else-if="hasChallenge" ref="challengeText" class="text-md">
      {{ challengeText }}
    </span>
  </div>

  <div class="grid grid-cols-2 gap-4 px-4 pb-20">
    <Door
      v-for="(day, index) in days"
      :key="index"
      :day="index + 1"
      :challenge="day.challenge"
      :challenge-text="day.challengeText"
    />
  </div>
  <Snowfall />
</template>

<script setup>
import {
  useNow,
  useDateFormat,
  useNetwork,
  useBattery,
  useDocumentVisibility,
  useSwipe,
  useWindowScroll,
  usePreferredLanguages,
  onLongPress,
  usePreferredDark,
} from "@vueuse/core";

// const now = useNow({ interval: 1000 });
const now = ref(new Date(2026, 11, 9));

const challengeTextRef = useTemplateRef("challengeText");

const { isOnline } = useNetwork();
const { charging } = useBattery();
const visibility = useDocumentVisibility();
const { isSwiping, direction, lengthX } = useSwipe(challengeTextRef);
const copied = ref(false);
const { arrivedState } = useWindowScroll();
const languages = usePreferredLanguages();
const longPressed = shallowRef(false);
const isDark = usePreferredDark();
onLongPress(challengeTextRef, () => (longPressed.value = true), {
  delay: 10000,
});

const isChristmasDay = computed(() => {
  const date = now.value;
  return (
    date.getDate() === 25 &&
    date.getMonth() === 11 &&
    date.getFullYear() === 2026
  );
});

function onCopy() {
  copied.value = true;
}

onMounted(() => {
  document.addEventListener("copy", onCopy);
});

onUnmounted(() => {
  document.removeEventListener("copy", onCopy);
});

const days = [
  {
    challenge: () => !isOnline.value,
    challengeText: "Hüt bruchsch gloub nid viu Empfang.",
  },
  {
    challenge: () => charging.value,
    challengeText: "Hüt bruchsch gloub chli meh Energie.",
  },
  {
    challenge: () => visibility.value === "hidden",
    challengeText: "Hüt bruchsch gloub chli meh Energie.",
  },
  {
    challenge: () =>
      isSwiping.value && direction.value === "left" && lengthX.value >= 200,
    challengeText: "Hüt bruchsch gloub chli meh Energie.",
  },
  {
    challenge: () => copied.value,
    challengeText: "Hüt bruchsch gloub chli meh Energie.",
  },
  {
    challenge: () => arrivedState.bottom,
    challengeText: "Hüt bruchsch gloub chli meh Energie.",
  },
  {
    challenge: () => languages.value.includes("is"),
    challengeText: "Hüt bruchsch gloub chli meh Energie.",
  },
  {
    challenge: () => longPressed.value,
    challengeText: "Hüt bruchsch gloub chli meh Energie.",
  },
  {
    challenge: () => isDark.value,
    challengeText: "Hüt bruchsch gloub chli meh Energie.",
  },
  {},
  {},
  {},
  {},
  {},
  {},
  {},
  {},
  {},
  {},
  {},
  {},
  {},
  {},
  {},
];

const todayChallenge = computed(() => days[now.value.getDate() - 1]);
const challengeText = computed(() => todayChallenge.value?.challengeText);
const hasChallenge = computed(() => !!todayChallenge.value?.challenge);
</script>
