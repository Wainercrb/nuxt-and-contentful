export type QuizId = 'contentful' | 'nuxt' | 'vue'

export interface EducationQuestion {
  id: string
  topic: string
  question: string
  options: string[]
  correctIndex: number
  answerMarkdown: string
  code?: string
}
