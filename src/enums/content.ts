/** Preferimos `as const` + union types (compatível com erasableSyntaxOnly). */

export const ExerciseType = {
  Quiz: 'quiz',
  Code: 'code',
  Proposed: 'proposed',
} as const

export type ExerciseType = (typeof ExerciseType)[keyof typeof ExerciseType]

export const LessonLevel = {
  Fundamentals: 'fundamentals',
  Intermediate: 'intermediate',
  Applied: 'applied',
} as const

export type LessonLevel = (typeof LessonLevel)[keyof typeof LessonLevel]

export const SectionKind = {
  Theory: 'theory',
  RealExample: 'real-example',
  Callout: 'callout',
  Integration: 'integration',
} as const

export type SectionKind = (typeof SectionKind)[keyof typeof SectionKind]

export const CalloutVariant = {
  Tip: 'tip',
  Warning: 'warning',
  Concept: 'concept',
} as const

export type CalloutVariant = (typeof CalloutVariant)[keyof typeof CalloutVariant]

export const ReferenceSource = {
  MDN: 'MDN',
  React: 'react.dev',
  Supabase: 'supabase',
  Git: 'git-scm',
  GitHub: 'github',
  TypeScript: 'typescript',
  Tailwind: 'tailwind',
  TanStack: 'tanstack',
  Shadcn: 'shadcn',
  Lucide: 'lucide',
  Other: 'other',
} as const

export type ReferenceSource = (typeof ReferenceSource)[keyof typeof ReferenceSource]
