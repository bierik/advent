<template>
  <div
    ref="wrapper"
    class="fixed top-0 left-0 w-screen h-screen pointer-events-none overflow-hidden z-40"
  >
    <canvas
      ref="canvas"
      class="absolute top-0 left-0 w-full h-full pointer-events-none bg-transparent"
    />
  </div>
</template>
<script setup>
import { useResizeObserver, useElementSize } from "@vueuse/core";

const TWO_PI = Math.PI * 2;
const FRAME_TIME = 1000 / 60;

const props = defineProps({
  color: { type: String, default: "#dee4fd" },
  radius: { type: Array, default: () => [0.5, 1.6] },
  speed: { type: Array, default: () => [0.5, 0.5] },
  wind: { type: Array, default: () => [-0.5, 1] },
  changeFrequency: { type: Number, default: 250 },
  rotationSpeed: { type: Array, default: () => [-1, 1] },
  opacity: { type: Array, default: () => [1, 1] },
  snowflakeCount: { type: Number, default: 250 },
});

const wrapper = useTemplateRef("wrapper");
const canvas = useTemplateRef("canvas");

function randomRange(min, max) {
  if (Number.isInteger(min) && Number.isInteger(max)) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  return Math.random() * (max - min) + min;
}

function lerp(start, end, amount) {
  return (1 - amount) * start + amount * end;
}

class Snowflake {
  constructor(canvasEl) {
    this.framesSinceLastUpdate = 0;
    const { radius, wind, speed, rotationSpeed, opacity } = props;
    this.params = {
      x: Math.random() * canvasEl.offsetWidth,
      y: randomRange(-canvasEl.offsetHeight, 0),
      rotation: randomRange(0, 360),
      radius: randomRange(...radius),
      speed: randomRange(...speed),
      wind: randomRange(...wind),
      rotationSpeed: randomRange(...rotationSpeed),
      nextSpeed: randomRange(...speed),
      nextWind: randomRange(...wind),
      nextRotationSpeed: randomRange(...rotationSpeed),
      opacity: randomRange(...opacity),
    };
  }

  updateTargetParams() {
    this.params.nextSpeed = randomRange(...props.speed);
    this.params.nextWind = randomRange(...props.wind);
    this.params.nextRotationSpeed = randomRange(...props.rotationSpeed);
  }

  update(canvasWidth, canvasHeight, delta = 1) {
    const p = this.params;
    p.x = (p.x + p.wind * delta) % (canvasWidth + 2 * p.radius);
    if (p.x > canvasWidth + p.radius) p.x = -p.radius;
    if (p.x < -p.radius) p.x = canvasWidth + p.radius;
    p.y = p.y + p.speed * delta;
    if (p.y > canvasHeight + p.radius) p.y = -p.radius;
    p.rotation = (p.rotation + p.rotationSpeed) % 360;
    p.speed = lerp(p.speed, p.nextSpeed, 0.01);
    p.wind = lerp(p.wind, p.nextWind, 0.01);
    p.rotationSpeed = lerp(p.rotationSpeed, p.nextRotationSpeed, 0.01);
    this.framesSinceLastUpdate++;
    if (this.framesSinceLastUpdate > props.changeFrequency) {
      this.updateTargetParams();
      this.framesSinceLastUpdate = 0;
    }
  }

  drawCircle(ctx) {
    ctx.moveTo(this.params.x + this.params.radius, this.params.y);
    ctx.arc(this.params.x, this.params.y, this.params.radius, 0, TWO_PI);
  }
}

let ctx = null;
let snowflakes = [];
let animationFrame = null;
let lastUpdate = 0;

function spawn(count) {
  for (let i = 0; i < count; i++) {
    snowflakes.push(new Snowflake(canvas.value));
  }
}

function render(delta = 1) {
  const el = canvas.value;
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  for (const flake of snowflakes) {
    flake.update(w, h, delta);
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.beginPath();
  for (const flake of snowflakes) {
    ctx.globalAlpha = flake.params.opacity;
    flake.drawCircle(ctx);
  }
  ctx.fillStyle = props.color;
  ctx.fill();
  ctx.globalAlpha = 1;
}

function loop() {
  const now = Date.now();
  const delta = Math.max(1, (now - lastUpdate) / FRAME_TIME);
  lastUpdate = now;
  render(delta);
  animationFrame = requestAnimationFrame(loop);
}

function play() {
  if (!animationFrame) {
    lastUpdate = Date.now();
    loop();
  }
}

function pause() {
  if (animationFrame) {
    cancelAnimationFrame(animationFrame);
    animationFrame = null;
  }
}

function updateSize() {
  const { width, height } = useElementSize(wrapper);
  canvas.value.width = width.value;
  canvas.value.height = height.value;
}

useResizeObserver(wrapper, updateSize);

onMounted(() => {
  ctx = canvas.value.getContext("2d");
  updateSize();
  spawn(props.snowflakeCount);
  play();
});

onBeforeUnmount(() => {
  pause();
});
</script>
