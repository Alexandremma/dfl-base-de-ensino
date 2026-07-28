import { track } from '@/data/track'
import type { Lesson, Module, Track } from '@/types/content'

const delay = (ms = 120) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getTrack(): Promise<Track> {
  await delay()
  return track
}

export async function getModules(): Promise<Module[]> {
  await delay()
  return track.modules
}

export async function getModule(moduleSlug: string): Promise<Module | undefined> {
  await delay()
  return track.modules.find((module) => module.slug === moduleSlug)
}

export async function getLesson(
  moduleSlug: string,
  lessonSlug: string,
): Promise<{ module: Module; lesson: Lesson } | undefined> {
  await delay()
  const module = track.modules.find((item) => item.slug === moduleSlug)
  if (!module) return undefined
  const lesson = module.lessons.find((item) => item.slug === lessonSlug)
  if (!lesson) return undefined
  return { module, lesson }
}

export async function getAdjacentLessons(
  moduleSlug: string,
  lessonSlug: string,
): Promise<{
  previous?: { moduleSlug: string; lessonSlug: string; title: string }
  next?: { moduleSlug: string; lessonSlug: string; title: string }
}> {
  await delay()
  const flat = track.modules.flatMap((module) =>
    module.lessons.map((lesson) => ({
      moduleSlug: module.slug,
      lessonSlug: lesson.slug,
      title: lesson.title,
    })),
  )
  const index = flat.findIndex(
    (item) => item.moduleSlug === moduleSlug && item.lessonSlug === lessonSlug,
  )
  if (index < 0) return {}
  return {
    previous: index > 0 ? flat[index - 1] : undefined,
    next: index < flat.length - 1 ? flat[index + 1] : undefined,
  }
}
