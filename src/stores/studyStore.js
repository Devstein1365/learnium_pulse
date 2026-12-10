import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

const initialCourses = [
  {
    id: 'vue-3-mastery',
    title: 'Vue 3 & Composition API',
    category: 'Frontend',
    level: 'Intermediate',
    description: 'Build reactive interfaces using <script setup>, composables, Vue Router, and Pinia.',
    lessons: [
      {
        id: 'vue-l1',
        title: 'Reactivity & The Proxy System',
        duration: '12 min',
        completed: true,
        summary: 'Vue 3 tracks dependencies via ES6 Proxies and updates only affected DOM nodes rather than re-running full component functions.',
        keyPoints: [
          'Use .value inside <script setup> for refs; templates unwrap them automatically.',
          'computed() caches derived state and recalculates only when dependencies change.',
          'Prefer ref() consistently so reassignment stays predictable.'
        ]
      },
      {
        id: 'vue-l2',
        title: 'Props, Emits & One-Way Data Flow',
        duration: '15 min',
        completed: false,
        summary: 'Keep child components predictable by receiving data via defineProps and notifying parents via defineEmits.',
        keyPoints: [
          'Never mutate props directly inside a child component.',
          'Emit semantic events like @select-course or @toggle-lesson.',
          'Use slots when passing custom markup into reusable shells.'
        ]
      },
      {
        id: 'vue-l3',
        title: 'State Management with Pinia',
        duration: '18 min',
        completed: false,
        summary: 'Share global state across routes cleanly using Pinia setup stores and reactive watchers.',
        keyPoints: [
          'Setup stores return state refs, computed getters, and action functions.',
          'Use watch() with { deep: true } to persist nested state to localStorage.',
          'Keep derived metrics inside computed() instead of duplicating state.'
        ]
      }
    ]
  },
  {
    id: 'system-design-core',
    title: 'Scalable APIs & System Design',
    category: 'Architecture',
    level: 'Intermediate',
    description: 'Design resilient REST APIs, caching layers, and clean frontend-backend contracts.',
    lessons: [
      {
        id: 'sys-l1',
        title: 'REST API Contracts & Error States',
        duration: '14 min',
        completed: false,
        summary: 'Handle loading, empty, success, and error states intentionally so UIs feel responsive even on slow networks.',
        keyPoints: [
          'Always model loading and error states explicitly in async flows.',
          'Normalize API responses before storing them in client state.',
          'Validate inputs early to prevent bad requests.'
        ]
      },
      {
        id: 'sys-l2',
        title: 'Caching & Performance Basics',
        duration: '16 min',
        completed: false,
        summary: 'Reduce redundant network calls and expensive computations with smart caching and debouncing.',
        keyPoints: [
          'Use TTLs so cached items do not stay stale indefinitely.',
          'Debounce high-frequency search inputs before triggering expensive work.',
          'Measure bottlenecks before optimizing.'
        ]
      }
    ]
  }
]

export const useStudyStore = defineStore('study', () => {
  const savedCourses = localStorage.getItem('learnium_pulse_courses_v1')
  const savedNotes = localStorage.getItem('learnium_pulse_notes_v1')

  const courses = ref(savedCourses ? JSON.parse(savedCourses) : initialCourses)
  const notes = ref(savedNotes ? JSON.parse(savedNotes) : {})
  const searchQuery = ref('')

  watch(
    courses,
    (updated) => {
      localStorage.setItem('learnium_pulse_courses_v1', JSON.stringify(updated))
    },
    { deep: true }
  )

  watch(
    notes,
    (updated) => {
      localStorage.setItem('learnium_pulse_notes_v1', JSON.stringify(updated))
    },
    { deep: true }
  )

  const filteredCourses = computed(() => {
    const query = searchQuery.value.trim().toLowerCase()
    if (!query) return courses.value

    return courses.value.filter(
      (course) =>
        course.title.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query)
    )
  })

  const overallProgress = computed(() => {
    let total = 0
    let completed = 0

    courses.value.forEach((course) => {
      total += course.lessons.length
      completed += course.lessons.filter((lesson) => lesson.completed).length
    })

    const percent = total === 0 ? 0 : Math.round((completed / total) * 100)
    return { total, completed, percent }
  })

  const toggleLessonCompleted = (courseId, lessonId) => {
    const targetCourse = courses.value.find((c) => c.id === courseId)
    if (!targetCourse) return

    const targetLesson = targetCourse.lessons.find((l) => l.id === lessonId)
    if (!targetLesson) return

    targetLesson.completed = !targetLesson.completed
  }

  const updateLessonNote = (lessonId, content) => {
    notes.value[lessonId] = content
  }

  return {
    courses,
    notes,
    searchQuery,
    filteredCourses,
    overallProgress,
    toggleLessonCompleted,
    updateLessonNote
  }
})