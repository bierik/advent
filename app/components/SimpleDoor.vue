<template>
  <div
    class="relative flex items-center justify-center aspect-square doorframe perspective-midrange ring-2 ring-red-950 text-white"
    @click="toggle"
  >
    <slot name="behind" />
    <div
      ref="doorWrapper"
      class="door-wrapper absolute inset-0 origin-left rounded-xs transform-3d"
      style="background-color: #2c0109"
    >
      <div
        class="door absolute inset-0 bg-contain flex items-center justify-center text-7xl text-white text-shadow-md shadow-[inset_0_0_70px_black] backface-hidden font-[Imperial_Script] border border-red-950"
      >
        <slot name="day" />
      </div>
      <div
        class="absolute inset-0 bg-gray-950 flex items-center justify-center backface-hidden transform-[rotateY(180deg)]"
      />
    </div>
  </div>
</template>

<script setup>
import { useAnimate } from "@vueuse/core";

const doorWrapper = useTemplateRef("doorWrapper");

const { isOpen } = defineProps({
  isOpen: { type: Boolean, required: true },
});

const emit = defineEmits(["toggled"]);

const { playState, reverse } = useAnimate(
  doorWrapper,
  [
    { transform: "rotateY(0deg)", offset: 0 },
    { transform: "rotateY(-150deg)", offset: 1 },
  ],
  {
    fill: "both",
    duration: 1000,
    immediate: false,
    playbackRate: -1,
  },
);

function toggle() {
  if (playState.value === "running") return;
  reverse();
  emit("toggled");
}
</script>
