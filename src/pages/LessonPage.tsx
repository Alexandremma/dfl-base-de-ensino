import { Link, useParams } from 'react-router-dom'
import {
  CodeExerciseCard,
  ProposedExerciseCard,
  QuizExerciseCard,
} from '@/components/lesson/Exercises'
import { LessonNav, ReferenceList } from '@/components/lesson/LessonNav'
import {
  CalloutSection,
  IntegrationSection,
  RealExampleSection,
  TheorySection,
} from '@/components/lesson/LessonSections'
import { Badge } from '@/components/ui/badge'
import { ROUTES } from '@/constants/app'
import { ExerciseType, SectionKind } from '@/enums/content'
import { useAdjacentLessonsQuery, useLessonQuery } from '@/hooks/useContentQueries'

export function LessonPage() {
  const { moduleSlug = '', lessonSlug = '' } = useParams()
  const { data, isLoading, isError } = useLessonQuery(moduleSlug, lessonSlug)
  const { data: adjacent } = useAdjacentLessonsQuery(moduleSlug, lessonSlug)

  if (isLoading) return <p className="text-sm text-muted-foreground">Carregando lição...</p>
  if (isError || !data) {
    return <p className="text-sm text-destructive">Lição não encontrada.</p>
  }

  const { module, lesson } = data

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Link to={ROUTES.module(module.slug)} className="text-sm text-primary hover:underline">
            M{module.order} · {module.title}
          </Link>
          <Badge>
            {module.order}.{lesson.order}
          </Badge>
          <Badge className="bg-transparent">{lesson.estimatedMinutes} min</Badge>
          <Badge className="bg-transparent">{lesson.level}</Badge>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">{lesson.title}</h1>
        <p className="text-muted-foreground">{lesson.summary}</p>
      </header>

      <div className="space-y-8">
        {lesson.sections.map((section, index) => {
          const key = `${section.kind}-${section.title ?? index}`
          if (section.kind === SectionKind.Theory) {
            return <TheorySection key={key} section={section} />
          }
          if (section.kind === SectionKind.RealExample) {
            return <RealExampleSection key={key} section={section} />
          }
          if (section.kind === SectionKind.Integration) {
            return <IntegrationSection key={key} section={section} />
          }
          return <CalloutSection key={key} section={section} />
        })}
      </div>

      {lesson.exercises.length > 0 ? (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Exercícios</h2>
          {lesson.exercises.map((exercise) => {
            if (exercise.type === ExerciseType.Quiz) {
              return <QuizExerciseCard key={exercise.id} exercise={exercise} />
            }
            if (exercise.type === ExerciseType.Code) {
              return <CodeExerciseCard key={exercise.id} exercise={exercise} />
            }
            return <ProposedExerciseCard key={exercise.id} exercise={exercise} />
          })}
        </section>
      ) : (
        <p className="rounded-lg border border-dashed border-border px-4 py-3 text-sm text-muted-foreground">
          Conteúdo completo (teoria aprofundada + exercícios) será preenchido na Fase 6. O
          esqueleto e o fio da Estante já estão definidos.
        </p>
      )}

      <ReferenceList references={lesson.references} />
      <LessonNav previous={adjacent?.previous} next={adjacent?.next} />
    </article>
  )
}
