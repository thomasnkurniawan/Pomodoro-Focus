<script setup>
import { usePomodoro } from "./composables/usePomodoro"
import Navbar from "./components/Navbar.vue"

const {
  mode,
  formattedTime,
  isRunning,
  start,
  pause,
  reset,
  switchMode
} = usePomodoro()
</script>
<template>
  <div
    class="min-h-screen flex flex-col items-center justify-center bg-background-light dark:bg-background-dark text-charcoal dark:text-slate-100 font-sans antialiased overflow-hidden selection:bg-primary/30">
    <h1 class="text-2xl font-semibold">
      {{ mode === "focus" ? "Focus Time" : "Break Time" }}
    </h1>

    <div class="text-6xl font-bold tracking-widest">
      {{ formattedTime }}
    </div>

    <div class="space-x-4">
      <button v-if="!isRunning" class="px-4 py-2 bg-red-500 rounded-lg" @click="start">
        Start
      </button>

      <button v-else class="px-4 py-2 bg-yellow-500 rounded-lg" @click="pause">
        Pause
      </button>

      <button class="px-4 py-2 bg-gray-600 rounded-lg" @click="reset">
        Reset
      </button>

      <button @click="switchMode" class="px-4 py-2 bg-neutral-700 rounded-lg">
        Switch
      </button>
    </div>

  </div>
</template>

<style scoped></style>
