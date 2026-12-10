<script setup>
import { useRouter } from 'vue-router'
import { Search } from 'lucide-vue-next'
import { useStudyStore } from '../stores/studyStore'
import CourseCard from '../components/CourseCard.vue'

const router = useRouter()
const studyStore = useStudyStore()

const handleOpenCourse = (courseId) => {
  router.push(`/course/${courseId}`)
}
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <h1 class="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Your Learning Tracks
        </h1>
        <p class="text-slate-600 mt-1">
          Work through structured lessons, track progress, and keep per-lesson study notes.
        </p>
      </div>

      <div class="relative w-full md:w-80">
        <Search class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          v-model="studyStore.searchQuery"
          type="text"
          placeholder="Search courses or topics..."
          class="w-full pl-9 pr-4 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>
    </div>

    <div
      v-if="studyStore.filteredCourses.length > 0"
      class="grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      <CourseCard
        v-for="course in studyStore.filteredCourses"
        :key="course.id"
        :course="course"
        @open-course="handleOpenCourse"
      />
    </div>

    <div
      v-else
      class="bg-white border border-dashed border-slate-300 rounded-xl p-10 text-center space-y-2"
    >
      <p class="font-semibold text-slate-800">No matching courses found</p>
      <p class="text-sm text-slate-500">
        Try clearing your search filter to view all available tracks.
      </p>
      <button
        @click="studyStore.searchQuery = ''"
        class="mt-2 px-4 py-2 text-sm font-medium bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
      >
        Reset Search
      </button>
    </div>
  </div>
</template>