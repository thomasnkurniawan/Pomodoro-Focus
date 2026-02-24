import { onUnmounted, ref, computed, watch } from "vue";

export function usePomodoro() {
  const FOCUS_DURATION = 25 * 60;
  const BREAK_DURATION = 5 * 60;

  const mode = ref("focus"); // focus or break
  const timeLeft = ref(FOCUS_DURATION);
  const isRunning = ref(false);

  let interval = null;

  const totalDuration = computed(() => {
    return mode.value === "focus" ? FOCUS_DURATION : BREAK_DURATION;
  });

  const formattedTime = computed(() => {
    const m = Math.floor(timeLeft.value / 60);
    const s = timeLeft.value % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  });

  function start() {
    if (isRunning.value) return;

    isRunning.value = true;

    interval = setInterval(() => {
      if (timeLeft.value > 0) {
        timeLeft.value--;
      } else {
        switchMode();
      }
    }, 1000);
  }

  function pause() {
    clearInterval(interval);
    isRunning.value = false;
  }

  function reset() {
    clearInterval(interval);
    isRunning.value = false;
    timeLeft.value = totalDuration.value;
  }

  function switchMode() {
    clearInterval(interval);

    mode.value = mode.value === "focus" ? "break" : "focus";
    timeLeft.value = mode.value === "focus" ? FOCUS_DURATION : BREAK_DURATION;

    isRunning.value = false;
  }
  // Cleanup kalau component unmount
  onUnmounted(() => {
    clearInterval(interval);
  });

  // Optional: update document title
  watch(timeLeft, () => {
    document.title = `${formattedTime.value} - ${mode.value}`;
  });

  return {
    mode,
    timeLeft,
    isRunning,
    formattedTime,
    totalDuration,
    start,
    pause,
    reset,
    switchMode,
  };
}
