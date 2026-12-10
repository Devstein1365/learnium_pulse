<script setup>
import { RouterView, RouterLink } from 'vue-router'
import { Sparkles } from 'lucide-vue-next'
import { useStudyStore } from './stores/studyStore'

const studyStore = useStudyStore()
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-900">
    <header class="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <RouterLink to="/" class="flex items-center gap-2 font-bold text-lg tracking-tight">
          <span class="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
            <Sparkles class="w-4 h-4" />
          </span>
          <span>Learnium<span class="text-emerald-600">Pulse</span></span>
        </RouterLink>

        <div class="text-sm font-medium bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full border border-emerald-200">
          Progress: {{ studyStore.overallProgress.percent }}%
          ({{ studyStore.overallProgress.completed }}/{{ studyStore.overallProgress.total }})
        </div>
      </div>
    </header>

    <main>
      <RouterView />
    </main>
  </div>
</template>