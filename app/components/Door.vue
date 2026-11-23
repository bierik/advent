<template>
  <div
    class="relative flex items-center justify-center aspect-square doorframe perspective-midrange ring-2 ring-red-950 text-white"
    @click="isOpen = !isOpen"
  >
    gugus
    <div
      class="door-wrapper absolute inset-0 origin-left rounded-xs transform-3d"
      style="background-color: #2c0109"
      :class="{ 'open z-10': isOpen }"
    >
      <div
        class="door absolute inset-0 bg-contain flex items-center justify-center text-7xl text-white text-shadow-md shadow-[inset_0_0_70px_black] backface-hidden font-[Imperial_Script] border border-red-950"
      >
        {{ day }}
      </div>
      <div
        class="absolute inset-0 bg-gray-950 flex items-center justify-center backface-hidden transform-[rotateY(180deg)]"
      />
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

.door-wrapper.open {
  animation: open 2s ease-in-out forwards;
}

@keyframes open {
  0% {
    transform: rotateY(0);
  }
  100% {
    transform: rotateY(-150deg);
  }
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
