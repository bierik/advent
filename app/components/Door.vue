<template>
  <div
    style="font-family: Imperial Script"
    class="relative flex items-center justify-center text-orange-400 aspect-square doorframe perspective-midrange"
    @click="isOpen = !isOpen"
  >
    gugus
    <div
      class="door bg-contain flex items-center justify-center text-6xl absolute inset-0 origin-left"
      :class="{ 'open z-10': isOpen }"
    >
      {{ day }}
    </div>
  </div>
</template>

<script setup>
const isOpen = ref(false);

defineProps({
  day: { type: Number, required: true },
});
</script>

<style>
.door {
  background-image: url("~/assets/images/door.png");
}

.door.open {
  animation: struggle-open 4s ease-in-out forwards;
}

@keyframes struggle-open {
  0% {
    transform: rotateY(0);
  }
  8% {
    transform: rotateY(-12deg);
  }
  12% {
    transform: rotateY(-6deg);
  }
  22% {
    transform: rotateY(-14deg) rotateZ(0.5deg);
  } /* strain warps it */
  26% {
    transform: rotateY(-2deg) rotateZ(-0.5deg);
  }
  38% {
    transform: rotateY(-9deg) rotateZ(-1deg);
  } /* hinge bending */
  42% {
    transform: rotateY(-1deg) rotateZ(-1.5deg);
  }
  50% {
    transform: rotateY(-4deg) rotateZ(-1.5deg);
  }
  54% {
    transform: rotateY(0) rotateZ(-2deg);
  } /* gives up... */
  62% {
    transform: rotateY(0) rotateZ(-2.6deg);
  } /* sags crooked */
  66% {
    transform: rotateY(0) rotateZ(-1.8deg);
  } /* tiny wobble */
  70% {
    transform: rotateY(0) rotateZ(-2.2deg);
  }
  74% {
    transform: rotateY(0) rotateZ(-2deg);
  } /* final droop */
  100% {
    transform: rotateY(0) rotateZ(30deg);
  }
}
</style>
