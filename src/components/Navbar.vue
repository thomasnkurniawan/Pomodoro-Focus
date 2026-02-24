<script setup>
</script>

<template>
    <nav class="fixed top-0 w-full z-50 px-6 py-4 flex items-center justify-between">
        <div class="flex items-center gap-3 select-none">
            <div class="w-8 h-8 text-primary flex items-center justify-center bg-primary/10 rounded-lg">
                <span class="material-symbols-outlined text-[20px]">spa</span>
            </div>
            <h1 class="font-display font-medium text-xl tracking-tight text-slate-900 dark:text-slate-100">Zen Flow</h1>
        </div>
        <div class="flex items-center gap-4">
            <!-- User Profile / minimal action -->
            <button
                class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-300 group">
                <span
                    class="material-symbols-outlined text-stone group-hover:text-charcoal dark:group-hover:text-white transition-colors">account_circle</span>
            </button>
        </div>
    </nav>
</template>