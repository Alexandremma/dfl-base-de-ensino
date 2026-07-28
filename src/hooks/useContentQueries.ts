import { useQuery } from '@tanstack/react-query'
import { QUERY_KEYS } from '@/constants/app'
import {
  getAdjacentLessons,
  getLesson,
  getModule,
  getModules,
  getTrack,
} from '@/services/contentService'
import { searchLessons } from '@/services/searchService'

export function useTrackQuery() {
  return useQuery({
    queryKey: ['track'],
    queryFn: getTrack,
  })
}

export function useModulesQuery() {
  return useQuery({
    queryKey: QUERY_KEYS.modules,
    queryFn: getModules,
  })
}

export function useModuleQuery(moduleSlug: string) {
  return useQuery({
    queryKey: QUERY_KEYS.module(moduleSlug),
    queryFn: () => getModule(moduleSlug),
    enabled: Boolean(moduleSlug),
  })
}

export function useLessonQuery(moduleSlug: string, lessonSlug: string) {
  return useQuery({
    queryKey: QUERY_KEYS.lesson(moduleSlug, lessonSlug),
    queryFn: () => getLesson(moduleSlug, lessonSlug),
    enabled: Boolean(moduleSlug && lessonSlug),
  })
}

export function useAdjacentLessonsQuery(moduleSlug: string, lessonSlug: string) {
  return useQuery({
    queryKey: ['adjacent', moduleSlug, lessonSlug],
    queryFn: () => getAdjacentLessons(moduleSlug, lessonSlug),
    enabled: Boolean(moduleSlug && lessonSlug),
  })
}

export function useSearchQuery(term: string) {
  return useQuery({
    queryKey: QUERY_KEYS.search(term),
    queryFn: () => searchLessons(term),
    enabled: term.trim().length >= 2,
  })
}
