import { ref, onMounted, onUnmounted } from "vue";

export default function useCopyTracker() {
  const copied = ref(false);

  const onCopy = () => {
    copied.value = true;
  };

  onMounted(() => document.addEventListener("copy", onCopy));
  onUnmounted(() => document.removeEventListener("copy", onCopy));

  return copied;
}
