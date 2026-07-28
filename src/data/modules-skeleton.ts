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
    'm10',
    'supabase',
    10,
    'Backend com Supabase',
    'Auth, RLS, Realtime e Edge Functions — Estante com dados reais.',
    'Estante com login, RLS em pedidos, catálogo real e realtime de estoque. [INT] React + Supabase.',
    [
      { slug: 'arquitetura-supabase', title: 'Arquitetura do Supabase', summary: 'Do mock à produção em semanas.' },
      { slug: 'modelagem-er', title: 'Modelagem ER básica', summary: 'books, orders, order_items, profiles.' },
      { slug: 'sql-essencial', title: 'SQL essencial', summary: 'Queries do catálogo e pedidos.' },
      {
        slug: 'conexao-client',
        title: 'Conexão e client JS',
        summary: 'createClient na Estante. [INT] React + Supabase client.',
      },
      { slug: 'crud-rest', title: 'CRUD com o client + REST API', summary: 'Livros reais no lugar do mock.' },
      { slug: 'auth', title: 'Auth: autenticação', summary: 'Login do cliente e pedidos.' },
      { slug: 'rls', title: 'Autorização, roles e RLS', summary: 'Cada cliente só vê os próprios pedidos.' },
      { slug: 'realtime', title: 'Realtime', summary: 'Estoque ao vivo em duas abas.' },
      { slug: 'edge-functions', title: 'Edge Functions e Webhooks', summary: 'E-mail de confirmação do pedido.' },
      { slug: 'schemas-deploy', title: 'Schemas, migrações e deploy', summary: 'Checklist de deploy da Estante.' },
    ],
  ),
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
