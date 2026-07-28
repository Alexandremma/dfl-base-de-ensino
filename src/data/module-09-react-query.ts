import {
  CalloutVariant,
  ExerciseType,
  LessonLevel,
  ReferenceSource,
  SectionKind,
} from '@/enums/content'
import type { Module } from '@/types/content'

export const module09ReactQuery: Module = {
  id: 'm9',
  slug: 'react-query',
  order: 9,
  title: 'react-query',
  description:
    'Server state, cache e mutations — catálogo da Estante com TanStack Query sobre os services do M8.',
  milestone:
    'Catálogo da Estante com react-query (listagem, detalhe e mutation). [INT] service + react-query.',
  lessons: [
    {
      id: 'm9-l1',
      slug: 'por-que-react-query',
      order: 1,
      title: 'Por que react-query',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 25,
      summary:
        'Server state vs client state — livros no servidor, carrinho no Context; o que o useEffect+fetch deixa de fazer sozinho.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Dois tipos de estado',
          content:
            'No M8 você separou camadas. Agora separa **tipos de estado**:\n\n| Tipo | Onde mora | Exemplo Estante |\n| --- | --- | --- |\n| **Client state** | React (`useState`, Context) | itens do carrinho, tema, texto do filtro *enquanto digita* |\n| **Server state** | remoto + cache | lista de livros, detalhe, pedidos |\n\nServer state é especial: pode estar **desatualizado**, precisa **loading/error**, pode ser **compartilhado** entre rotas, e você não quer refetch manual bagunçado em todo `useEffect`.\n\n**TanStack Query (react-query)** é a lib de mercado para server state no React.',
        },
        {
          kind: SectionKind.Theory,
          title: 'O que ele substitui (e o que não)',
          content:
            '**Substitui / melhora:** o padrão `useEffect` → `setLoading` → `fetch` → `setData` → `setError` em cada página.\n\n**Não substitui:** Context do carrinho, formulários controlados, UI state.\n\n**Ganhos imediatos:**\n\n1. Cache por **query key**\n2. Deduplicação de requests\n3. Estados `isPending` / `isError` / `data` padronizados\n4. Refetch (foco na janela, reconexão) configurável\n5. Mutations + invalidação (próximas lições)\n\nEsta **app de ensino** já usa react-query em `useContentQueries` + `contentService` — o mesmo desenho que a Estante deve seguir para livros.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'QueryClient',
          content:
            'Um `QueryClient` (com `QueryClientProvider` na raiz) é o cérebro do cache. Em `lib/query-client.ts` desta app há `staleTime` e `retry` padrão — a Estante pode espelhar.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: instalar e plugar o Provider',
          content:
            '**Cenário:** preparar a Estante para queries sem ainda migrar o catálogo.\n\n**Pré-requisitos:** app do M8 com `bookService.listBooks()`.\n\n**Passo a passo:**\n\n1. `npm install @tanstack/react-query`\n2. Crie `src/lib/query-client.ts` com `new QueryClient({ defaultOptions: { queries: { staleTime: 60_000, retry: 1 } } })`.\n3. Em `main.tsx`, envolva o app: `<QueryClientProvider client={queryClient}>...</QueryClientProvider>` (por fora ou por dentro do router — desde que cubra as páginas).\n4. (Opcional) React Query Devtools em dev.\n5. Commit: `chore: add TanStack Query provider`.\n\n**Checkpoint:** a app sobe; ainda não mudou o catálogo — só a infra.\n\n**Erro comum:** Provider abaixo das páginas que chamam `useQuery` — hooks ficam fora do contexto.',
          code: [
            {
              language: 'tsx',
              caption: 'main.tsx (essência)',
              code: `import { QueryClientProvider } from "@tanstack/react-query"
import { queryClient } from "@/lib/query-client"

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <CartProvider>
      <App />
    </CartProvider>
  </QueryClientProvider>,
)`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm9-l1-q1',
          type: ExerciseType.Quiz,
          question: 'Na Estante, o que costuma ser server state?',
          options: [
            { id: 'a', text: 'A lista de livros vinda do bookService / API', correct: true },
            { id: 'b', text: 'Se o Dialog do carrinho está aberto', correct: false },
            { id: 'c', text: 'A classe .dark do tema', correct: false },
            { id: 'd', text: 'O texto digitado no input antes de filtrar', correct: false },
          ],
          explanation: 'Dados remotos/cacheáveis = server state. UI local = client state.',
        },
        {
          id: 'm9-l1-c1',
          type: ExerciseType.Code,
          statement:
            'Qual componente Provider do TanStack Query envolve a árvore React? Digite o nome exato.',
          expectedAnswer: 'QueryClientProvider',
          hint: 'Client + Provider.',
          solution: 'QueryClientProvider',
        },
        {
          id: 'm9-l1-p1',
          type: ExerciseType.Proposed,
          statement:
            'Instale TanStack Query, crie queryClient e Provider na Estante. Commit de infra.',
          checklist: [
            'Dependência instalada',
            'query-client.ts',
            'Provider na raiz',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'TanStack Query — Overview',
          url: 'https://tanstack.com/query/latest/docs/framework/react/overview',
          source: ReferenceSource.TanStack,
        },
      ],
    },
    {
      id: 'm9-l2',
      slug: 'queries',
      order: 2,
      title: 'Queries',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 30,
      summary: 'useQuery, query keys, estados e stale time — useBooksQuery e useBookQuery(id).',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'useQuery em uma frase',
          content:
            '`useQuery` declara: “para esta **queryKey**, rode esta **queryFn** e me dê `data` / status”.\n\n```ts\nconst { data, isPending, isError, error, refetch } = useQuery({\n  queryKey: ["books"],\n  queryFn: listBooks,\n})\n```\n\n**queryKey** — identidade no cache. Mesma key = mesmo cache. Inclua params: `["books", id]`.\n\n**enabled** — não roda até ter id (`enabled: Boolean(id)`), útil no detalhe.\n\n**staleTime** — quanto tempo o dado é “fresco” sem refetch automático.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Estados na UI da Estante',
          content:
            'Na `CatalogPage`:\n\n1. `isPending` → skeleton ou “Carregando livros…”\n2. `isError` → mensagem + botão `refetch`\n3. `data` → passa para `useBookFilters` / `BookList`\n\nNo detalhe: `useQuery({ queryKey: ["books", id], queryFn: () => getBookById(id!), enabled: !!id })`.\n\nCentralize keys em `constants` (como `QUERY_KEYS` nesta app) para não espalhar strings mágicas.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'queryFn deve retornar Promise',
          content:
            'Se `listBooks` já é `async`, passe a referência `queryFn: listBooks`. Se precisar de argumento: `queryFn: () => getBookById(id)`.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: migrar useBooks para useQuery',
          content:
            '**Cenário:** remover o `useEffect` de fetch do `useBooks`.\n\n**Passo a passo:**\n\n1. Crie `constants/queryKeys.ts`: `books: ["books"] as const`, `book: (id: string) => ["books", id] as const`.\n2. Crie `hooks/useBooksQuery.ts` com `useQuery({ queryKey: queryKeys.books, queryFn: listBooks })`.\n3. Crie `hooks/useBookQuery.ts` para o detalhe.\n4. Em `CatalogPage`, troque `useBooks()` pelo novo hook; trate pending/error.\n5. Navegue catálogo → detalhe → voltar: observe que a lista pode aparecer **na hora** (cache).\n6. Commit: `feat: load Estante books with useQuery`.\n\n**Checkpoint:** Network (se mock com delay) mostra uma ida; voltar à rota reutiliza cache conforme `staleTime`.\n\n**Erro comum:** `queryKey: ["books", filters]` mudando a cada keypress — cache explode; filtre **depois** no client ou debounce a key.',
          code: [
            {
              language: 'typescript',
              caption: 'useBooksQuery.ts',
              code: `import { useQuery } from "@tanstack/react-query"
import { queryKeys } from "@/constants/queryKeys"
import { listBooks } from "@/services/bookService"

export function useBooksQuery() {
  return useQuery({
    queryKey: queryKeys.books,
    queryFn: listBooks,
  })
}`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm9-l2-q1',
          type: ExerciseType.Quiz,
          question: 'Para que serve a queryKey?',
          options: [
            {
              id: 'a',
              text: 'Identificar o dado no cache e controlar quando refetch/compartilhar resultado',
              correct: true,
            },
            { id: 'b', text: 'Definir a cor do Button shadcn', correct: false },
            { id: 'c', text: 'Substituir o TypeScript', correct: false },
            { id: 'd', text: 'Criar rotas do react-router', correct: false },
          ],
          explanation: 'A key é o endereço do cache daquela query.',
        },
        {
          id: 'm9-l2-c1',
          type: ExerciseType.Code,
          statement:
            'Qual opção do useQuery evita disparar a query até o id existir? Digite só o nome da opção.',
          expectedAnswer: 'enabled',
          hint: 'Boolean gate.',
          solution: 'enabled',
        },
        {
          id: 'm9-l2-p1',
          type: ExerciseType.Proposed,
          statement:
            'Implemente useBooksQuery e useBookQuery; migre catálogo e detalhe. Commit.',
          checklist: [
            'queryKeys centralizadas',
            'Hooks de query',
            'UI pending/error',
            'Cache perceptível ao navegar',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'TanStack Query — useQuery',
          url: 'https://tanstack.com/query/latest/docs/framework/react/reference/useQuery',
          source: ReferenceSource.TanStack,
        },
        {
          label: 'TanStack Query — Query Keys',
          url: 'https://tanstack.com/query/latest/docs/framework/react/guides/query-keys',
          source: ReferenceSource.TanStack,
        },
      ],
    },
    {
      id: 'm9-l3',
      slug: 'mutations',
      order: 3,
      title: 'Mutations e invalidação',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 30,
      summary:
        'useMutation, invalidateQueries e noção de optimistic update — pedido mock e estoque na Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Queries leem; mutations escrevem',
          content:
            '`useMutation` cobre ações que **alteram** o servidor: criar pedido, atualizar estoque, etc.\n\n```ts\nconst mutation = useMutation({\n  mutationFn: createOrder,\n  onSuccess: () => {\n    queryClient.invalidateQueries({ queryKey: queryKeys.books })\n  },\n})\n```\n\n**Invalidação** marca queries como stale e as refetch — a lista “fica certa” depois da escrita.\n\nEstados: `isPending` (desabilitar botão), `isError`, `isSuccess`.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Optimistic updates (noção)',
          content:
            '**Optimistic update** atualiza a UI *antes* da resposta e reverte se falhar. É avançado: comece com invalidação simples no MVP da Estante.\n\nCarrinho local (Context) **não** precisa de mutation — já é client state. Mutation entra quando o pedido “existe” no backend (mesmo mock async).',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Não invalide o universo',
          content:
            'Invalide keys específicas (`["books"]` ou `["orders"]`), não tudo sem critério — evita refetch em cascata inútil.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: createOrder mock',
          content:
            '**Cenário:** no checkout, “Confirmar pedido” grava um pedido mock e atualiza estoque no mock.\n\n**Passo a passo:**\n\n1. Em `orderService.ts`, `createOrder(items)` com `await delay` e push em array mock; opcionalmente decrementa `stock` nos books.\n2. Hook `useCreateOrderMutation` com `useMutation({ mutationFn: createOrder, onSuccess: () => { queryClient.invalidateQueries({ queryKey: queryKeys.books }); clearCart() } })`.\n3. Botão: `mutation.mutate(items)` / `disabled={mutation.isPending}`.\n4. Feedback: toast ou texto “Pedido #… criado”.\n5. Volte ao catálogo — estoque/refetch reflete a mudança se o service alterar o mock.\n6. Commit: `feat: create order mutation with cache invalidation`.\n\n**Checkpoint:** após pedido, lista refetch; carrinho limpa via Context.\n\n**Erro comum:** mutation sucesso mas esquecer `invalidateQueries` — UI mostra estoque velho.',
          code: [
            {
              language: 'typescript',
              caption: 'useCreateOrderMutation (essência)',
              code: `import { useMutation, useQueryClient } from "@tanstack/react-query"
import { queryKeys } from "@/constants/queryKeys"
import { createOrder } from "@/services/orderService"
import { useCartContext } from "@/hooks/CartProvider"

export function useCreateOrderMutation() {
  const queryClient = useQueryClient()
  const { items, clear } = useCartContext()

  return useMutation({
    mutationFn: () => createOrder(items),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.books })
      clear()
    },
  })
}`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm9-l3-q1',
          type: ExerciseType.Quiz,
          question: 'Por que invalidar queries após createOrder?',
          options: [
            {
              id: 'a',
              text: 'Para o cache refetchar dados que podem ter mudado no servidor (ex.: estoque)',
              correct: true,
            },
            { id: 'b', text: 'Para apagar o React Router', correct: false },
            { id: 'c', text: 'Para converter Context em CSS', correct: false },
            { id: 'd', text: 'Porque useQuery não aceita arrays', correct: false },
          ],
          explanation: 'Invalidação sincroniza server state após escrita.',
        },
        {
          id: 'm9-l3-c1',
          type: ExerciseType.Code,
          statement:
            'Qual hook do TanStack Query você usa para criar/atualizar dados no servidor? Digite o nome.',
          expectedAnswer: 'useMutation',
          hint: 'Oposto de useQuery para escrita.',
          solution: 'useMutation',
        },
        {
          id: 'm9-l3-p1',
          type: ExerciseType.Proposed,
          statement:
            'Implemente createOrder + mutation com invalidação de books e limpeza do carrinho. Commit.',
          checklist: [
            'orderService mock',
            'useMutation',
            'invalidateQueries',
            'Botão com isPending',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'TanStack Query — Mutations',
          url: 'https://tanstack.com/query/latest/docs/framework/react/guides/mutations',
          source: ReferenceSource.TanStack,
        },
        {
          label: 'TanStack Query — Invalidation',
          url: 'https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation',
          source: ReferenceSource.TanStack,
        },
      ],
    },
    {
      id: 'm9-l4',
      slug: 'service-mais-query',
      order: 4,
      title: 'Padrão service + react-query',
      level: LessonLevel.Applied,
      estimatedMinutes: 30,
      summary:
        'Hooks de query consumindo services, chaves centralizadas — [INT] camadas + TanStack Query.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'O desenho que escala até o Supabase',
          content:
            'Camada ideal:\n\n```\nPage → useBooksQuery → bookService.listBooks → (mock | HTTP | supabase)\n```\n\nRegras:\n\n1. **Service** não conhece react-query.\n2. **Hook de query** não monta JSX.\n3. **Page** trata pending/error e compõe UI.\n4. **Keys** em um módulo só.\n\nQuando o M10 trocar o miolo do `bookService` para o client Supabase, os hooks quase não mudam — esse é o prêmio da arquitetura.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Organização por feature (leve)',
          content:
            'Opcional na Estante:\n\n```\nhooks/books/useBooksQuery.ts\nhooks/books/useBookQuery.ts\nhooks/orders/useCreateOrderMutation.ts\nservices/bookService.ts\nservices/orderService.ts\n```\n\nEspelhe esta app: `useContentQueries.ts` + `contentService.ts` + `QUERY_KEYS`.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Estudo de caso nesta app',
          content:
            'Abra `src/hooks/useContentQueries.ts` e `src/services/contentService.ts`. O delay artificial simula rede — o mesmo truque ajuda a ver loading na Estante.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: fechar o milestone M9',
          content:
            '**Cenário:** checklist do catálogo com react-query.\n\n**Passo a passo:**\n\n1. Confirme Provider + queryKeys + book/order services.\n2. Catálogo e detalhe só via `useBooksQuery` / `useBookQuery`.\n3. Checkout com mutation + invalidação.\n4. Carrinho permanece no Context (sem query).\n5. README: “server state vs client state” em 5 linhas + como rodar.\n6. Commit: `feat: Estante catalog with react-query list detail orders`.\n\n**Checkpoint:** alguém novo acha `listBooks` e `useBooksQuery` em menos de um minuto.',
        },
        {
          kind: SectionKind.Integration,
          title: 'Integrando o que você já sabe — service + react-query',
          integrates: ['Services', 'Hooks', 'Context', 'TanStack Query', 'React'],
          content:
            'O M9 não inventa outra Estante — **plugue** no M8:\n\n| Camada M8 | Papel com react-query |\n| --- | --- |\n| `bookService` | `queryFn` / `mutationFn` |\n| hooks | `useQuery` / `useMutation` |\n| Context | carrinho e tema (client) |\n| pages/components | loading, erro, sucesso |\n\n**Tour de verificação:**\n\n1. Abra o catálogo — pending → lista.\n2. Abra um livro — query `["books", id]`.\n3. Volte — lista cacheada.\n4. Finalize pedido mock — mutation + lista atualiza.\n5. Compare com `useLessonQuery` desta app de ensino.\n\n**Próximo (M10):** o service passa a falar com **Supabase**; queries continuam iguais na forma.\n\n**Checkpoint do milestone:** listagem + detalhe + mutation de pedido mock documentados no README.',
        },
      ],
      exercises: [
        {
          id: 'm9-l4-q1',
          type: ExerciseType.Quiz,
          question: 'Onde NÃO deve ficar a chamada useQuery?',
          options: [
            { id: 'a', text: 'Dentro de bookService.ts misturado com fetch puro', correct: true },
            { id: 'b', text: 'Em um hook useBooksQuery', correct: false },
            { id: 'c', text: 'Indiretamente usado por uma page', correct: false },
            { id: 'd', text: 'Com queryFn apontando para o service', correct: false },
          ],
          explanation: 'Service permanece agnóstico de React/query; o hook faz a ponte.',
        },
        {
          id: 'm9-l4-p1',
          type: ExerciseType.Proposed,
          statement:
            'Entregue o milestone M9 completo (queries + mutation + README do padrão). Commit/PR.',
          checklist: [
            'Services limpos',
            'Hooks de query/mutation',
            'Carrinho no Context',
            'README server vs client state',
            'Commit de milestone',
          ],
        },
      ],
      references: [
        {
          label: 'TanStack Query — Important Defaults',
          url: 'https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults',
          source: ReferenceSource.TanStack,
        },
        {
          label: 'TanStack Query — Query Functions',
          url: 'https://tanstack.com/query/latest/docs/framework/react/guides/query-functions',
          source: ReferenceSource.TanStack,
        },
      ],
    },
  ],
}
