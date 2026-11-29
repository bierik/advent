<template>
  <div
    class="relative flex items-center justify-center aspect-square doorframe perspective-midrange ring-2 ring-red-950 text-white"
    @click="open"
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
      <img class="absolute top-3" src="~/assets/images/ribbon.svg" />
    </div>
  </div>
</template>

<script setup>
import { useAnimate } from "@vueuse/core";

const doorWrapper = useTemplateRef("doorWrapper");

const { playState, play } = useAnimate(
  doorWrapper,
  [
    { transform: "rotateY(0deg)", offset: 0 },
    { transform: "rotateY(-16deg)", offset: 0.1 },
    { transform: "rotateY(0deg)", offset: 0.2 },
    { transform: "rotateY(-16deg)", offset: 0.3 },
    { transform: "rotateY(0deg)", offset: 0.4 },
    { transform: "rotateY(-16deg)", offset: 0.5 },
    { transform: "rotateY(0deg)", offset: 0.6 },
    { transform: "rotateY(-16deg)", offset: 0.7 },
    { transform: "rotateY(0deg)", offset: 0.8 },
    { transform: "rotateY(-16deg)", offset: 0.9 },
    { transform: "rotateY(0deg)", offset: 1 },
  ],
  { duration: 1000, immediate: false },
);

function open() {
  if (playState.value === "running") return;
  play();
}
</script>
