import type {
  CalloutVariant,
  ExerciseType,
  LessonLevel,
  ReferenceSource,
  SectionKind,
} from '@/enums/content'

export type CodeBlock = {
  language: string
  code: string
  caption?: string
}

export type LessonSection = {
  kind: SectionKind
  title?: string
  content: string
  calloutVariant?: CalloutVariant
  /** Conhecimentos que esta integração conecta (ex.: ["HTML", "CSS"]). Só para kind integration. */
  integrates?: string[]
  code?: CodeBlock[]
}

export type QuizOption = {
  id: string
  text: string
  correct: boolean
}

export type QuizExercise = {
  id: string
  type: typeof ExerciseType.Quiz
  question: string
  options: QuizOption[]
  explanation: string
}

export type CodeExercise = {
  id: string
  type: typeof ExerciseType.Code
  statement: string
  expectedAnswer: string
  solution: string
  hint?: string
}

export type ProposedExercise = {
  id: string
  type: typeof ExerciseType.Proposed
  statement: string
  checklist: string[]
}

export type Exercise = QuizExercise | CodeExercise | ProposedExercise

export type Reference = {
  label: string
  url: string
  source: ReferenceSource
}

export type Lesson = {
  id: string
  slug: string
  order: number
  title: string
  level: LessonLevel
  estimatedMinutes: number
  summary: string
  sections: LessonSection[]
  exercises: Exercise[]
  references: Reference[]
}

export type Module = {
  id: string
  slug: string
  order: number
  title: string
  description: string
  milestone: string
  lessons: Lesson[]
}

export type Track = {
  id: string
  title: string
  description: string
  exampleApp: {
    name: string
    tagline: string
    description: string
  }
  modules: Module[]
}

export type LessonNavItem = {
  moduleSlug: string
  moduleTitle: string
  lessonSlug: string
  lessonTitle: string
  orderLabel: string
}

export type SearchResult = {
  moduleSlug: string
  moduleTitle: string
  lessonSlug: string
  lessonTitle: string
  summary: string
  snippet: string
}
