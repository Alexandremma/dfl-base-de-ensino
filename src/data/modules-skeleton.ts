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
    'm4',
    'dom-eventos',
    4,
    'DOM e Eventos',
    'Manipular a página e reagir a cliques — carrinho da Estante em JS puro.',
    'Catálogo + carrinho da Estante em HTML/CSS/JS puro (bloco [INT] HTML+CSS+JS).',
    [
      { slug: 'o-dom', title: 'O DOM', summary: 'Renderizar a grade de livros via JS.' },
      {
        slug: 'eventos',
        title: 'Eventos e disparo de eventos',
        summary: 'Adicionar ao carrinho e filtrar. [INT] como o JS entra no HTML.',
      },
      {
        slug: 'crud-dom',
        title: 'Projeto DOM: CRUD em memória',
        summary: 'Carrinho completo. [INT] HTML + CSS + JS conversando de ponta a ponta.',
      },
    ],
  ),
  buildSkeletonModule(
    'm5',
    'typescript',
    5,
    'TypeScript Essencial',
    'Tipos, const, enums e generics — tipando Book, CartItem e OrderStatus.',
    'Migrar catálogo + carrinho da Estante para TypeScript.',
    [
      { slug: 'por-que-typescript', title: 'Por que TypeScript', summary: 'Refatorar o carrinho com segurança.' },
      { slug: 'tipos-fundamentais', title: 'Tipos fundamentais', summary: 'Tipar Book, CartItem e User.' },
      { slug: 'const-e-enum', title: 'const, enum e literais', summary: 'CATEGORIES e OrderStatus.' },
      { slug: 'funcoes-e-generics', title: 'Funções e generics', summary: 'formatPrice e Array<Book>.' },
    ],
  ),
  buildSkeletonModule(
    'm6',
    'react-fundamentos',
    6,
    'React: Fundamentos',
    'Componentes, props, estado e efeitos — catálogo da Estante em React.',
    'Catálogo da Estante em React + TypeScript com filtros e carrinho básico.',
    [
      {
        slug: 'ambiente-e-render',
        title: 'Ambiente e render',
        summary:
          'Bootstrap Vite da Estante + tour pelos arquivos/pastas do projeto (package.json, src/, main.tsx).',
      },
      { slug: 'componentizacao', title: 'Componentização e props', summary: 'BookCard, Navbar, PriceTag.' },
      { slug: 'listas-e-condicional', title: 'Listas com .map() e condicional', summary: 'Lista de livros e badge Esgotado.' },
      { slug: 'eventos-react', title: 'Eventos no React', summary: 'Busca, categoria e adicionar ao carrinho.' },
      { slug: 'usestate', title: 'useState', summary: 'Filtros e estado do carrinho.' },
      { slug: 'useeffect', title: 'useEffect', summary: 'Carregar livros ao abrir o catálogo.' },
      { slug: 'formularios', title: 'Formulários controlados', summary: 'Busca avançada e checkout.' },
    ],
  ),
  buildSkeletonModule(
    'm7',
    'ui-profissional',
    7,
    'UI Profissional',
    'Tailwind, shadcn/ui e lucide — cara de produto na Estante.',
    'UI da Estante redesenhada com Tailwind + shadcn/ui + lucide. [INT] React + Tailwind.',
    [
      { slug: 'tailwind-fundamentos', title: 'Tailwind CSS: fundamentos', summary: 'Estilizar BookCard com utilities.' },
      { slug: 'tailwind-layout', title: 'Tailwind: layout e responsividade', summary: 'Grade do catálogo + dark mode.' },
      {
        slug: 'shadcn-ui',
        title: 'shadcn/ui',
        summary: 'Dialog do carrinho e Card de livro. [INT] React + Tailwind + shadcn.',
      },
      { slug: 'lucide-polimento', title: 'lucide-icons e polimento', summary: 'Ícones de carrinho, livro e filtro.' },
    ],
  ),
  buildSkeletonModule(
    'm8',
    'arquitetura-react',
    8,
    'Arquitetura Frontend',
    'Camadas, services, hooks, router e Context — Estante profissional.',
    'Estante refatorada em camadas (pages/components/hooks/services/types).',
    [
      { slug: 'programacao-em-camadas', title: 'Programação em camadas', summary: 'BookCard não fala com a API.' },
      {
        slug: 'estrutura-de-pastas',
        title: 'Estrutura de pastas e padrões de arquivo',
        summary:
          'Padrões components/hooks/services/types + nomenclatura de pastas/arquivos na Estante (aprofundamento do M0.5).',
      },
      { slug: 'padrao-service', title: 'Padrão service', summary: 'bookService e cartService.' },
      { slug: 'custom-hooks', title: 'Custom hooks', summary: 'useBooks, useCart, useBookFilters.' },
      { slug: 'react-router', title: 'react-router', summary: 'Rotas /livros/:id e /carrinho.' },
      { slug: 'context-api', title: 'Context API', summary: 'CartProvider e ThemeProvider.' },
      { slug: 'devtools', title: 'React DevTools', summary: 'Depurar re-renders do BookCard.' },
      { slug: 'component-patterns', title: 'Component patterns', summary: 'BookList + BookCard.' },
    ],
  ),
  buildSkeletonModule(
    'm9',
    'react-query',
    9,
    'react-query',
    'Server state, cache e mutations — catálogo da Estante com TanStack Query.',
    'Catálogo da Estante com react-query (listagem, detalhe e mutation). [INT] service + react-query.',
    [
      { slug: 'por-que-react-query', title: 'Por que react-query', summary: 'Livros no servidor, carrinho no Context.' },
      { slug: 'queries', title: 'Queries', summary: 'useBooksQuery e useBookQuery.' },
      { slug: 'mutations', title: 'Mutations e invalidação', summary: 'Criar pedido e invalidar listagem.' },
      {
        slug: 'service-mais-query',
        title: 'Padrão service + react-query',
        summary: 'Hooks consumindo bookService. [INT] camadas + TanStack Query.',
      },
    ],
  ),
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
