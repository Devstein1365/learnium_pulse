<script setup>
import { computed } from 'vue'
import { BookOpen, ArrowRight } from 'lucide-vue-next'

// 1. Receive course object from parent
const props = defineProps({
  course: {
    type: Object,
    required: true
  }
})

// 2. Declare custom events this component can emit upward
const emit = defineEmits(['open-course'])

// 3. Compute progress locally for this course
const progress = computed(() => {
  const total = props.course.lessons.length
  if (total === 0) return { completed: 0, total: 0, percent: 0 }

  const completed = props.course.lessons.filter((lesson) => lesson.completed).length
  const percent = Math.round((completed / total) * 100)
  return { completed, total, percent }
})

const handleSelect = () => {
  emit('open-course', props.course.id)
}
</script>

<template>
  <article
    @click="handleSelect"
    :class="[
      'bg-white rounded-xl border p-6 shadow-xs transition cursor-pointer flex flex-col justify-between gap-6',
      progress.percent === 100
        ? 'border-emerald-400 hover:shadow-md'
        : 'border-slate-200 hover:border-emerald-500 hover:shadow-md'
    ]"
  >
    <div class="space-y-3">
      <div class="flex items-center justify-between gap-2">
        <span class="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">
          {{ course.category }}
        </span>

        <span
          v-if="progress.percent === 100"
          class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-600 text-white"
        >
          Completed
        </span>
        <span v-else class="text-xs font-medium text-slate-500">
          {{ course.level }}
        </span>
      </div>

      <h2 class="text-xl font-bold text-slate-900">
        {{ course.title }}
      </h2>

      <p class="text-sm text-slate-600 leading-relaxed">
        {{ course.description }}
      </p>
    </div>

    <div class="space-y-3 pt-2 border-t border-slate-100">
      <div class="flex items-center justify-between text-xs font-medium text-slate-600">
        <span class="flex items-center gap-1.5">
          <BookOpen class="w-3.5 h-3.5 text-emerald-600" />
          {{ progress.completed }} / {{ progress.total }} lessons completed
        </span>
        <span class="text-emerald-700 font-semibold">
          {{ progress.percent }}%
        </span>
      </div>

      <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          class="h-full bg-emerald-600 transition-all duration-300"
          :style="{ width: `${progress.percent}%` }"
        ></div>
      </div>

      <div class="flex items-center justify-end text-sm font-semibold text-emerald-700 pt-1">
        <span class="inline-flex items-center gap-1">
          Open Workspace
          <ArrowRight class="w-4 h-4" />
        </span>
      </div>
    </div>
  </article>
</template>