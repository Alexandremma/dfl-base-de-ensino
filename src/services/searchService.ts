import { track } from '@/data/track'
import type { SearchResult } from '@/types/content'

const delay = (ms = 100) => new Promise((resolve) => setTimeout(resolve, ms))

function normalize(value: string) {
  return value
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
}

export async function searchLessons(term: string): Promise<SearchResult[]> {
  await delay()
  const query = normalize(term.trim())
  if (!query) return []

  const results: SearchResult[] = []

  for (const module of track.modules) {
    for (const lesson of module.lessons) {
      const haystack = normalize(
        [
          lesson.title,
          lesson.summary,
          ...lesson.sections.map((section) => section.content),
          ...lesson.sections.map((section) => section.title ?? ''),
        ].join(' '),
      )

      if (!haystack.includes(query) && !normalize(module.title).includes(query)) {
        continue
      }

      results.push({
        moduleSlug: module.slug,
        moduleTitle: module.title,
        lessonSlug: lesson.slug,
        lessonTitle: lesson.title,
        summary: lesson.summary,
        snippet: lesson.summary,
      })
    }
  }

  return results
}
