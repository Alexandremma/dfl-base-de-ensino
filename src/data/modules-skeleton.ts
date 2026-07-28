import { LessonLevel, SectionKind } from '@/enums/content'
import type { Lesson, Module } from '@/types/content'

function skeletonLesson(
  moduleId: string,
  order: number,
  slug: string,
  title: string,
  summary: string,
): Lesson {
  return {
    id: `${moduleId}-l${order}`,
    slug,
    order,
    title,
    level: LessonLevel.Fundamentals,
    estimatedMinutes: 12,
    summary,
    sections: [
      {
        kind: SectionKind.Theory,
        title: 'Em breve',
        content:
          'Conteúdo completo desta lição será escrito na Fase 6, com teoria embasada e exemplo passo a passo da **Estante** (ver docs/04-padrao-de-conteudo.md).',
      },
    ],
    exercises: [],
    references: [],
  }
}

function buildSkeletonModule(
  id: string,
  slug: string,
  order: number,
  title: string,
  description: string,
  milestone: string,
  lessons: Array<{ slug: string; title: string; summary: string }>,
): Module {
  return {
    id,
    slug,
    order,
    title,
    description,
    milestone,
    lessons: lessons.map((lesson, index) =>
      skeletonLesson(id, index + 1, lesson.slug, lesson.title, lesson.summary),
    ),
  }
}

export const skeletonModules: Module[] = [
  buildSkeletonModule(
    'm11',
    'projeto-integrador',
    11,
    'Projeto Integrador',
    'A Estante completa como peça de portfólio — do requisito ao README.',
    'Estante completa no GitHub como peça central do portfólio.',
    [
      { slug: 'especificacao', title: 'Projeto final: especificação', summary: 'Spec MVP da Estante.' },
      { slug: 'construcao', title: 'Projeto final: construção', summary: 'Construir a Estante completa.' },
      { slug: 'portfolio', title: 'Qualidade e portfólio', summary: 'README pronto para o recrutador.' },
    ],
  ),
]
