export const APP_NAME = 'DFL Base de Ensino'

export const EXAMPLE_APP = {
  name: 'Estante',
  tagline: 'e-commerce de livros',
  description:
    'Aplicação-exemplo que evolui módulo a módulo: landing, catálogo com filtros, carrinho, tipagem, React, arquitetura, react-query e Supabase — até o projeto de portfólio.',
} as const

export const ROUTES = {
  home: '/',
  modules: '/modulos',
  module: (moduleSlug: string) => `/modulos/${moduleSlug}`,
  lesson: (moduleSlug: string, lessonSlug: string) =>
    `/modulos/${moduleSlug}/${lessonSlug}`,
  search: '/busca',
} as const

export const QUERY_KEYS = {
  modules: ['modules'] as const,
  module: (slug: string) => ['modules', slug] as const,
  lesson: (moduleSlug: string, lessonSlug: string) =>
    ['lessons', moduleSlug, lessonSlug] as const,
  search: (term: string) => ['search', term] as const,
  flatLessons: ['flat-lessons'] as const,
}
