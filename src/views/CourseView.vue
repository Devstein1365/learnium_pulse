<script setup>
import { ref, computed, watch } from "vue";
import { useRoute, RouterLink } from "vue-router";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Sparkles,
  BookOpen,
  StickyNote,
  RotateCcw,
} from "lucide-vue-next";
import { useStudyStore } from "../stores/studyStore";
import { useStudyAssistant } from "../composables/useStudyAssistant";
// import useStudyAssistant from "../composables/useStudyAssistants";

const route = useRoute();
const studyStore = useStudyStore();
const { output, isLoading, errorMessage, generateInsight, clearInsight } =
  useStudyAssistant();

const course = computed(() =>
  studyStore.courses.find((item) => item.id === route.params.courseId),
);

const selectedLessonId = ref("");
const draftNote = ref("");

// Whenever the course loads or changes, select its first lesson
watch(
  course,
  (currentCourse) => {
    if (currentCourse && currentCourse.lessons.length > 0) {
      const exists = currentCourse.lessons.some(
        (l) => l.id === selectedLessonId.value,
      );
      if (!exists) {
        selectedLessonId.value = currentCourse.lessons[0].id;
      }
    }
  },
  { immediate: true },
);

const activeLesson = computed(() => {
  if (!course.value) return null;
  return (
    course.value.lessons.find(
      (lesson) => lesson.id === selectedLessonId.value,
    ) ||
    course.value.lessons[0] ||
    null
  );
});

// Load saved note and clear old AI output when switching lessons
watch(
  activeLesson,
  (lesson) => {
    if (!lesson) return;
    draftNote.value = studyStore.notes[lesson.id] || "";
    clearInsight();
  },
  { immediate: true },
);

// Save note automatically as the learner types
watch(draftNote, (newText) => {
  if (!activeLesson.value) return;
  studyStore.updateLessonNote(activeLesson.value.id, newText);
});

const selectLesson = (lessonId) => {
  selectedLessonId.value = lessonId;
};

const toggleCurrentLesson = () => {
  if (!course.value || !activeLesson.value) return;
  studyStore.toggleLessonCompleted(course.value.id, activeLesson.value.id);
};

const currentLessonIndex = computed(() => {
  if (!course.value || !activeLesson.value) return -1
  return course.value.lessons.findIndex((l) => l.id === activeLesson.value.id)
})

const previousLesson = computed(() => {
  if (currentLessonIndex.value <= 0) return null
  return course.value.lessons[currentLessonIndex.value - 1]
})

const nextLesson = computed(() => {
  if (!course.value || currentLessonIndex.value === -1) return null
  return course.value.lessons[currentLessonIndex.value + 1] || null
})
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 py-8">
    <div class="mb-6">
      <RouterLink
        to="/"
        class="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-emerald-700"
      >
        <ArrowLeft class="w-4 h-4" />
        Back to All Tracks
      </RouterLink>
    </div>

    <div class="flex items-center justify-between pt-3 mb-5 border-t border-slate-100">
  <button
    v-if="previousLesson"
    @click="selectLesson(previousLesson.id)"
    class="px-3.5 py-2 text-sm font-medium rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer"
  >
    ← {{ previousLesson.title }}
  </button>
  <span v-else></span>

  <button
    v-if="nextLesson"
    @click="selectLesson(nextLesson.id)"
    class="px-3.5 py-2 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
  >
    {{ nextLesson.title }} →
  </button>
</div>

    <!-- Course Not Found Guard -->
    <div
      v-if="!course"
      class="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3"
    >
      <h1 class="text-xl font-bold text-slate-900">Course not found</h1>
      <p class="text-sm text-slate-600">
        The learning track you requested does not exist or may have been moved.
      </p>
      <RouterLink
        to="/"
        class="inline-block px-4 py-2 text-sm font-medium bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
      >
        Return to Catalog
      </RouterLink>
    </div>

    

    <!-- Active Course Workspace -->
    <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <!-- Left Sidebar: Lesson List -->
      <aside
        class="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-4 space-y-4"
      >
        <div class="border-b border-slate-100 pb-3">
          <span
            class="text-xs font-semibold uppercase tracking-wider text-emerald-700"
          >
            {{ course.category }}
          </span>
          <h1 class="text-lg font-bold text-slate-900 mt-1">
            {{ course.title }}
          </h1>
          <p class="text-xs text-slate-500 mt-1">
            {{ course.lessons.length }} lessons • {{ course.level }}
          </p>
        </div>

        <ul class="space-y-1.5">
          <li v-for="(lesson, index) in course.lessons" :key="lesson.id">
            <button
              @click="selectLesson(lesson.id)"
              :class="[
                'w-full text-left px-3 py-2.5 rounded-lg text-sm transition flex items-start justify-between gap-2',
                activeLesson && activeLesson.id === lesson.id
                  ? 'bg-emerald-50 text-emerald-900 font-semibold border border-emerald-200'
                  : 'text-slate-700 hover:bg-slate-50',
              ]"
            >
              <span class="flex items-start gap-2.5">
                <CheckCircle2
                  v-if="lesson.completed"
                  class="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                />
                <Circle v-else class="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>{{ index + 1 }}. {{ lesson.title }}</span>
              </span>

              <span class="text-xs text-slate-400 shrink-0">
                {{ lesson.duration }}
              </span>
            </button>
          </li>
        </ul>
      </aside>

      <!-- Right Main Area: Lesson Content, Notes & AI Study Aid -->
      <section v-if="activeLesson" class="lg:col-span-8 space-y-6">
        <!-- Lesson Card -->
        <div class="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div
            class="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4"
          >
            <div>
              <span
                class="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500"
              >
                <BookOpen class="w-3.5 h-3.5 text-emerald-600" />
                Lesson Duration: {{ activeLesson.duration }}
              </span>
              <h2 class="text-2xl font-bold text-slate-900 mt-1">
                {{ activeLesson.title }}
              </h2>
            </div>

            <button
              @click="toggleCurrentLesson"
              :class="[
                'px-3.5 py-2 rounded-lg text-sm font-semibold inline-flex items-center gap-2 transition cursor-pointer',
                activeLesson.completed
                  ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700',
              ]"
            >
              <CheckCircle2 class="w-4 h-4" />
              <span>{{
                activeLesson.completed ? "Completed" : "Mark Completed"
              }}</span>
            </button>
          </div>

          <p class="text-slate-700 leading-relaxed">
            {{ activeLesson.summary }}
          </p>

          <div class="bg-slate-50 rounded-lg p-4 space-y-2">
            <h3
              class="text-xs font-bold uppercase tracking-wider text-slate-500"
            >
              Key Takeaways
            </h3>
            <ul class="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
              <li v-for="(point, idx) in activeLesson.keyPoints" :key="idx">
                {{ point }}
              </li>
            </ul>
          </div>
        </div>

        <!-- AI Study Assistant Panel -->
        <div class="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-2">
              <Sparkles class="w-4 h-4 text-emerald-600" />
              <h3 class="font-bold text-slate-900">AI Study Assistant</h3>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <button
                @click="generateInsight(activeLesson, 'recap')"
                :disabled="isLoading"
                class="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
              >
                {{ isLoading ? "Thinking..." : "Generate Recap" }}
              </button>

              <button
                @click="generateInsight(activeLesson, 'question')"
                :disabled="isLoading"
                class="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
              >
                Self-Check Prompt
              </button>

              <button
                v-if="output || errorMessage"
                @click="clearInsight"
                class="p-1.5 text-slate-500 hover:text-slate-800 rounded-lg cursor-pointer"
                title="Clear output"
              >
                <RotateCcw class="w-4 h-4" />
              </button>
            </div>
          </div>

          <p
            v-if="errorMessage"
            class="text-sm text-red-600 bg-red-50 p-3 rounded-lg"
          >
            {{ errorMessage }}
          </p>

          <div
            v-else-if="output"
            class="text-sm text-slate-800 bg-emerald-50/70 border border-emerald-200/80 rounded-lg p-4 leading-relaxed"
          >
            {{ output }}
          </div>

          <p v-else class="text-xs text-slate-500">
            Click <strong>Generate Recap</strong> for a concise summary or
            <strong>Self-Check Prompt</strong> to test your recall on this
            lesson.
          </p>
        </div>

        <!-- Per-Lesson Notes Scratchpad -->
        <div class="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <div class="flex items-center justify-between">
            <label
              for="lesson-notes"
              class="inline-flex items-center gap-2 font-bold text-slate-900"
            >
              <StickyNote class="w-4 h-4 text-emerald-600" />
              <span>Your Lesson Notes</span>
            </label>
            <span class="text-xs text-slate-400">Auto-saved locally</span>
          </div>

          <textarea
            id="lesson-notes"
            v-model="draftNote"
            rows="4"
            placeholder="Write your notes, questions, or code takeaways for this lesson..."
            class="w-full p-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          ></textarea>
        </div>
      </section>
    </div>
    
  </div>
</template>
