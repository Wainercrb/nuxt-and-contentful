import type { EducationQuestion, QuizId } from '#shared/types/education'
import contentfulQuestions from '~~/shared/education/contentful-questions.json'
import nuxtQuestions from '~~/shared/education/nuxt-questions.json'
import vueQuestions from '~~/shared/education/vue-questions.json'

const QUESTION_BANKS: Record<QuizId, EducationQuestion[]> = {
  contentful: contentfulQuestions as EducationQuestion[],
  nuxt: nuxtQuestions as EducationQuestion[],
  vue: vueQuestions as EducationQuestion[],
}

const DEFAULT_BANK: QuizId = 'contentful'
const MIN_OPTIONS_REQUIRED = 2

interface UseQuizNavigationReturn {
  activeBank: Readonly<Ref<QuizId>>
  currentIndex: Readonly<Ref<number>>
  total: ComputedRef<number>
  currentQuestion: ComputedRef<EducationQuestion>
  progress: ComputedRef<string>
  selectedIndex: Readonly<Ref<number | null>>
  isAnswered: ComputedRef<boolean>
  isCorrect: ComputedRef<boolean>
  canGoNext: ComputedRef<boolean>
  canGoPrev: ComputedRef<boolean>
  selectBank: (bank: QuizId) => void
  goNext: () => void
  goPrev: () => void
  selectOption: (index: number) => void
}

// Malformed items (options.length < 2) would otherwise trap the user behind
// the isAnswered navigation gate forever — fall back to bounds-only gating.
function isMalformedQuestion(question: EducationQuestion): boolean {
  return question.options.length < MIN_OPTIONS_REQUIRED
}

function assertValidQuestion(question: EducationQuestion): void {
  if (!import.meta.dev) return

  if (isMalformedQuestion(question)) {
    console.warn(
      `[useQuizNavigation] question "${question.id}" has fewer than ${MIN_OPTIONS_REQUIRED} options.`,
    )
    return
  }

  const hasValidCorrectIndex
    = question.correctIndex >= 0 && question.correctIndex < question.options.length

  if (!hasValidCorrectIndex) {
    console.warn(
      `[useQuizNavigation] question "${question.id}" has an out-of-bounds correctIndex (${question.correctIndex}).`,
    )
  }
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export function useQuizNavigation(): UseQuizNavigationReturn {
  const activeBank = ref<QuizId>(DEFAULT_BANK)
  const currentIndex = ref(0)
  const selectedIndex = ref<number | null>(null)
  const shuffledQuestions = ref<EducationQuestion[]>([])

  const questions = computed(() => {
    if (shuffledQuestions.value.length === 0) {
      const bank = QUESTION_BANKS[activeBank.value]
      shuffledQuestions.value = shuffleArray(bank)
    }
    return shuffledQuestions.value
  })

  const total = computed(() => questions.value.length)
  const currentQuestion = computed(() => {
    const question = questions.value[currentIndex.value]
    assertValidQuestion(question)
    return question
  })
  const progress = computed(() => `${currentIndex.value + 1} de ${total.value}`)

  const isAnswered = computed(() => selectedIndex.value !== null)
  const isCorrect = computed(() => selectedIndex.value === currentQuestion.value.correctIndex)

  const canGoNext = computed(() => {
    const hasNextQuestion = currentIndex.value < total.value - 1
    if (isMalformedQuestion(currentQuestion.value)) return hasNextQuestion
    return isAnswered.value && hasNextQuestion
  })

  const canGoPrev = computed(() => {
    const hasPrevQuestion = currentIndex.value > 0
    if (isMalformedQuestion(currentQuestion.value)) return hasPrevQuestion
    return isAnswered.value && hasPrevQuestion
  })

  function selectBank(bank: QuizId): void {
    activeBank.value = bank
    currentIndex.value = 0
    selectedIndex.value = null
    shuffledQuestions.value = shuffleArray(QUESTION_BANKS[bank])
  }

  function goNext(): void {
    if (!canGoNext.value) return
    currentIndex.value += 1
    selectedIndex.value = null
  }

  function goPrev(): void {
    if (!canGoPrev.value) return
    currentIndex.value -= 1
    selectedIndex.value = null
  }

  function selectOption(index: number): void {
    if (selectedIndex.value !== null) return
    selectedIndex.value = index
  }

  return {
    activeBank: readonly(activeBank),
    currentIndex: readonly(currentIndex),
    total,
    currentQuestion,
    progress,
    selectedIndex: readonly(selectedIndex),
    isAnswered,
    isCorrect,
    canGoNext,
    canGoPrev,
    selectBank,
    goNext,
    goPrev,
    selectOption,
  }
}
