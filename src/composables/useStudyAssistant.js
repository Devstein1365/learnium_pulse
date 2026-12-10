import { ref } from 'vue'

export const useStudyAssistant = () => {
  const output = ref('')
  const isLoading = ref(false)
  const errorMessage = ref('')

  const generateInsight = async (lesson, mode = 'recap') => {
    if (!lesson) return

    isLoading.value = true
    errorMessage.value = ''
    output.value = ''

    try {
      await new Promise((resolve) => setTimeout(resolve, 650))

      if (mode === 'question') {
        const firstPoint = lesson.keyPoints?.[0] || lesson.summary
        output.value = `Quick Check on "${lesson.title}": Why does this matter in practice — "${firstPoint}"? Try explaining it in two plain sentences before moving to the next lesson.`
      } else {
        const pointsSummary = (lesson.keyPoints || []).join(' • ')
        output.value = `Study Recap (${lesson.duration}): ${lesson.summary} Focus on: ${pointsSummary}.`
      }
    } catch (err) {
      errorMessage.value = 'Could not generate study aid right now. Please try again.'
    } finally {
      isLoading.value = false
    }
  }

  const clearInsight = () => {
    output.value = ''
    errorMessage.value = ''
  }

  return {
    output,
    isLoading,
    errorMessage,
    generateInsight,
    clearInsight
  }
}