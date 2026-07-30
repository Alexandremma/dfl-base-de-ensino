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
      estimatedMinutes: 40,
      summary:
        'Server state vs client state na Estante; a dor do useEffect+fetch; QueryClient, Provider e o modelo mental de cache.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'A dor: cada página reinventa o fetch',
          content:
            'No M8 você isolou `bookService.listBooks()` — ótimo. Mas muitas Estantes ainda fazem **isso em cada página**:\n\n```tsx\nfunction CatalogPage() {\n  const [books, setBooks] = useState<Book[]>([])\n  const [loading, setLoading] = useState(true)\n  const [error, setError] = useState<string | null>(null)\n\n  useEffect(() => {\n    let cancelled = false\n    setLoading(true)\n    listBooks()\n      .then((data) => { if (!cancelled) setBooks(data) })\n      .catch((e) => { if (!cancelled) setError(e.message) })\n      .finally(() => { if (!cancelled) setLoading(false) })\n    return () => { cancelled = true }\n  }, [])\n\n  if (loading) return <p>Carregando...</p>\n  if (error) return <p>{error}</p>\n  return <BookList books={books} />\n}\n```\n\nFunciona **uma vez**. Depois vira dor:\n\n| Problema | O que acontece na Estante |\n| --- | --- |\n| **Duplicação** | `BookDetailPage` repete loading/error/fetch com `getBookById` |\n| **Sem cache** | Catálogo → detalhe → voltar = **novo fetch** da lista inteira |\n| **Race conditions** | Usuário troca de rota rápido; resposta velha sobrescreve a nova |\n| **Estados inconsistentes** | Uma tela mostra estoque 5, outra ainda 8 (dado velho) |\n| **Refetch manual** | "Atualizar lista" vira botão + flag + useEffect em todo lugar |\n\nVocê não precisa memorizar 200 linhas de boilerplate por tela. Precisa de uma **camada de server state**.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Dois tipos de estado — e onde cada um mora na Estante',
          content:
            'Antes de instalar qualquer lib, separe **dois universos**:\n\n| Tipo | Definição | Onde guardar | Exemplos na Estante |\n| --- | --- | --- | --- |\n| **Client state** | Existe só na sessão/UI do browser; você controla 100% | `useState`, Context, URL (query params) | itens do **carrinho**, tema dark/light, Dialog aberto, texto do filtro *enquanto digita*, tab ativa |\n| **Server state** | Vive no backend (ou mock async); pode estar **desatualizado** em relação ao servidor | remoto + **cache local** | lista de **livros**, detalhe de um livro, **pedidos**, estoque vindo do service |\n\n**Server state é especial** porque:\n\n1. Você **não é dono** — outro usuário ou processo pode alterar o estoque.\n2. Precisa de **loading**, **error** e **retry** padronizados.\n3. Pode ser **compartilhado** entre rotas (catálogo e detalhe usam o mesmo livro).\n4. Refetch não pode ser "quando der vontade" — precisa de regras.\n\n**TanStack Query** (nome antigo: react-query) é a lib de mercado para **server state no React**. Ela **não** substitui o Context do carrinho — o carrinho continua client state até o checkout gravar no backend.',
        },
        {
          kind: SectionKind.Theory,
          title: 'O que o TanStack Query resolve (e o que não)',
          content:
            'Compare o padrão manual com o declarativo:\n\n| Aspecto | useEffect + useState | TanStack Query |\n| --- | --- | --- |\n| Identidade do dado | você inventa variáveis | **queryKey** (endereço no cache) |\n| Buscar dados | useEffect + flags | **queryFn** + cache automático |\n| Loading/erro | setLoading, setError | `isPending`, `isError`, `error` |\n| Cache entre rotas | nada (refetch sempre) | reutiliza se a key existir |\n| Requests duplicados | dois useEffect = dois fetch | **deduplica** mesma key |\n| Atualizar após escrita | refetch manual espalhado | **invalidateQueries** (próxima lição) |\n\n**Substitui / melhora:** o bloco `useEffect → setLoading → fetch → setData → setError` em cada página.\n\n**Não substitui:**\n\n- Context do carrinho (até o pedido existir no servidor)\n- Formulários controlados (`useState` nos inputs)\n- Animações, modais, tema\n\n**Modelo mental do cache:** imagine um **armário de gavetas**. Cada **queryKey** é uma gaveta (`["books"]`, `["books", "abc-123"]`). A **queryFn** enche a gaveta. Quando outro componente pede a mesma key, TanStack Query abre a gaveta — se ainda estiver "fresca" (`staleTime`), nem vai à rede. Se estiver "velha" (*stale*), mostra o cache **e** refetch em background.\n\nEsta **app de ensino** já usa esse desenho: `useContentQueries.ts` + `contentService.ts` + `query-client.ts`. A Estante deve espelhar para livros.',
        },
        {
          kind: SectionKind.Theory,
          title: 'QueryClient e QueryClientProvider',
          content:
            'O **QueryClient** é o cérebro do cache — um objeto fora da árvore React que guarda todas as gavetas.\n\n```ts\n// lib/query-client.ts (esta app de ensino)\nexport const queryClient = new QueryClient({\n  defaultOptions: {\n    queries: {\n      staleTime: 1000 * 60, // 1 min "fresco"\n      retry: 1,\n    },\n  },\n})\n```\n\n**QueryClientProvider** injeta esse client via Context para todos os hooks `useQuery` / `useMutation` abaixo dele:\n\n```tsx\n<QueryClientProvider client={queryClient}>\n  <CartProvider>   {/* client state — fica aqui */}\n    <App />\n  </CartProvider>\n</QueryClientProvider>\n```\n\n| Peça | Papel |\n| --- | --- |\n| `QueryClient` | armazena cache, defaults, invalidação |\n| `QueryClientProvider` | torna o client acessível aos hooks |\n| `useQueryClient()` | pega o client dentro de hooks (mutations, invalidação manual) |\n\n**Ordem importa:** o Provider deve **envolver** qualquer componente que chame `useQuery`. Se a `CatalogPage` estiver *fora* do Provider, o hook quebra.\n\n**Defaults globais** (`staleTime`, `retry`) valem para todas as queries — você pode sobrescrever por query na próxima lição.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Stale vs garbage — noção para não confundir depois',
          content:
            '**staleTime** — por quanto tempo o dado é considerado "fresco" (sem refetch automático ao remount).\n\n**gcTime** (antes `cacheTime`) — quanto tempo o dado **fica na gaveta** depois que ninguém usa aquela query. Default ~5 min. Dado *stale* ainda pode estar em cache; *garbage collected* sumiu de verdade.\n\nNa Estante MVP: configure `staleTime: 60_000` global e não se preocupe com `gcTime` até sentir necessidade.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Erro clássico: misturar server e client state',
          content:
            'Não coloque a lista de livros no Context "porque é global". Livros vêm do servidor — use query. Context é para coisas que **só existem no browser** (carrinho, UI). Misturar os dois gera refetch impossível de invalidar e bugs de sincronização.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: instalar infra do TanStack Query',
          content:
            '**Cenário:** preparar a Estante para queries **sem** ainda migrar o catálogo — só a infra que todas as lições seguintes usam.\n\n**Pré-requisitos:** app do M8 com `bookService.listBooks()` funcionando; `main.tsx` acessível.\n\n**Passo a passo:**\n\n1. `npm install @tanstack/react-query`\n2. Crie `src/lib/query-client.ts` espelhando esta app (`staleTime: 60_000`, `retry: 1`).\n3. Em `main.tsx`, envolva a árvore com `QueryClientProvider` **por fora** das rotas que vão usar queries (pode ficar dentro ou fora do `BrowserRouter`, desde que cubra as pages).\n4. (Opcional dev) `@tanstack/react-query-devtools` — visualiza gavetas do cache.\n5. Suba a app; confirme que nada quebrou (catálogo ainda pode usar o hook antigo com useEffect).\n6. Commit: `chore: add TanStack Query provider`.\n\n**Se der errado:**\n\n- `No QueryClient set` → Provider ausente ou componente renderizado fora dele.\n- App branca após wrap → import path errado em `@/lib/query-client`.\n- Devtools não aparece → instale pacote devtools separado ou verifique `import.meta.env.DEV`.\n\n**Checkpoint:** app sobe; Network igual ao antes; você consegue apontar onde fica o `QueryClient` e por que o carrinho **não** entrou nele.',
          code: [
            {
              language: 'typescript',
              caption: 'lib/query-client.ts (espelhe esta app)',
              code: `import { QueryClient } from "@tanstack/react-query"

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,
      retry: 1,
    },
  },
})`,
            },
            {
              language: 'tsx',
              caption: 'main.tsx — Provider envolvendo client state + rotas',
              code: `import { QueryClientProvider } from "@tanstack/react-query"
import { queryClient } from "@/lib/query-client"

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <CartProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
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
            { id: 'd', text: 'O texto digitado no input antes de aplicar o filtro', correct: false },
          ],
          explanation:
            'Dados remotos, cacheáveis e possivelmente desatualizados = server state. UI local e efêmera = client state.',
        },
        {
          id: 'm9-l1-q2',
          type: ExerciseType.Quiz,
          question: 'Por que voltar do detalhe ao catálogo dispara fetch de novo no padrão useEffect puro?',
          options: [
            { id: 'a', text: 'Porque o componente desmonta e o estado local (books) é perdido — não há cache compartilhado', correct: true },
            { id: 'b', text: 'Porque o React proíbe reutilizar arrays', correct: false },
            { id: 'c', text: 'Porque bookService sempre retorna erro na segunda chamada', correct: false },
            { id: 'd', text: 'Porque Context apaga livros automaticamente', correct: false },
          ],
          explanation:
            'useState morre com o unmount. TanStack Query mantém cache fora do ciclo de vida do componente.',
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
            'Instale TanStack Query, crie queryClient e Provider na Estante. Compare com src/lib/query-client.ts desta app. Commit de infra.',
          checklist: [
            'Dependência @tanstack/react-query instalada',
            'src/lib/query-client.ts criado',
            'QueryClientProvider na raiz envolvendo rotas',
            '(Opcional) Devtools em dev',
            'Commit chore: add TanStack Query provider',
          ],
        },
      ],
      references: [
        {
          label: 'TanStack Query — Overview',
          url: 'https://tanstack.com/query/latest/docs/framework/react/overview',
          source: ReferenceSource.TanStack,
        },
        {
          label: 'TanStack Query — Important Defaults',
          url: 'https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults',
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
      estimatedMinutes: 50,
      summary:
        'useQuery campo a campo, status flags, query keys, enabled, UI de loading/erro — de useBooksQuery a useBookQuery(id).',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'A dor: três páginas, três cópias do mesmo fetch',
          content:
            'Depois da infra (L1), a Estante ainda pode ter:\n\n- `CatalogPage` — `useEffect` + `listBooks`\n- `BookDetailPage` — `useEffect` + `getBookById(id)`\n- `HomePage` — "destaques" com **outro** fetch da mesma lista\n\nCada uma com `loading`, `error`, cleanup, e **zero compartilhamento**. Navegar catálogo → livro → voltar refaz tudo.\n\n**Conceito:** `useQuery` declara em uma linha o que antes eram 15 linhas de estado + efeito.\n\n**Mínimo funcional:**\n\n```ts\nconst { data, isPending, isError, error } = useQuery({\n  queryKey: ["books"],\n  queryFn: listBooks,\n})\n```\n\nPronto: cache, deduplicação, loading e erro padronizados. Agora vamos abrir o capô.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Anatomia do useQuery — campo a campo',
          content:
            '```ts\nuseQuery({\n  queryKey,    // identidade no cache\n  queryFn,     // função async que busca os dados\n  enabled,     // gate: roda ou não\n  staleTime,   // tempo "fresco"\n  gcTime,      // tempo até garbage collect\n  retry,       // tentativas em erro\n  // ... mais opções avançadas depois\n})\n```\n\n| Campo | Obrigatório? | Papel na Estante |\n| --- | --- | --- |\n| **queryKey** | sim | Endereço da gaveta. `["books"]` = lista; `["books", id]` = detalhe |\n| **queryFn** | sim | Função que retorna `Promise`. Geralmente aponta para o service: `listBooks` ou `() => getBookById(id)` |\n| **enabled** | não (default `true`) | `enabled: Boolean(id)` — detalhe só busca quando a rota tem id |\n| **staleTime** | não | Ms sem refetch automático. Global 60s na Estante; detalhe pode ser igual |\n| **gcTime** | não | Quanto tempo mantém cache após último observer sair. Raramente precisa mudar no MVP |\n\n**queryFn e o service (M8):** o service **não sabe** de react-query. O hook passa `queryFn: listBooks` se a assinatura bate, ou `queryFn: () => getBookById(id!)` quando precisa fechar sobre `id`.\n\n**Esta app:** `useLessonQuery(moduleSlug, lessonSlug)` usa exatamente esse padrão — veja `src/hooks/useContentQueries.ts`.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Status flags — o que mostrar na UI',
          content:
            'TanStack Query v5 expõe flags que substituem suas variáveis manuais:\n\n| Flag | Significado | UI típica na Estante |\n| --- | --- | --- |\n| **isPending** | Ainda não há `data` e a query está buscando pela 1ª vez | Skeleton, spinner, "Carregando livros..." |\n| **isError** | queryFn rejeitou / lançou | Alert + botão "Tentar de novo" (`refetch`) |\n| **isSuccess** | Dados disponíveis (pode ser array vazio) | Renderiza `BookList` |\n| **isFetching** | Qualquer fetch em andamento (inclui background) | Indicador sutil opcional — spinner no canto |\n| **data** | Último sucesso | `Book[]` ou `Book` |\n| **error** | Objeto de erro | `error.message` na UI |\n| **refetch** | Função manual | Botão "Recarregar" |\n\n**Armadilha:** `isLoading` existia em v4; em v5 prefira **`isPending`** para "ainda não tenho data".\n\n**Padrão de página (CatalogPage):**\n\n```tsx\nconst { data: books = [], isPending, isError, error, refetch } = useBooksQuery()\n\nif (isPending) return <CatalogSkeleton />\nif (isError) return <ErrorState message={error.message} onRetry={refetch} />\nreturn <BookList books={books} />\n```\n\nFiltro por título? **Filtre `data` no client** com `useBookFilters(books, searchTerm)` — não coloque o termo digitado na queryKey a cada tecla (próxima seção).',
        },
        {
          kind: SectionKind.Theory,
          title: 'Query keys — design ruim vs design bom',
          content:
            'A key deve ser **estável**, **serializável** e **única por combinação de parâmetros**.\n\n**Ruim — key muda a cada keystroke:**\n\n```ts\n// ERRADO: nova gaveta a cada letra\nuseQuery({\n  queryKey: ["books", { search: filterText }],\n  queryFn: () => listBooks(filterText),\n})\n```\n\nResultado: dezenas de requests, cache inútil, Devtools ilegível.\n\n**Bom — lista estável + filtro no client:**\n\n```ts\nuseQuery({ queryKey: queryKeys.books, queryFn: listBooks })\n// na page: const visible = useBookFilters(books, filterText)\n```\n\n**Bom — detalhe com id na key:**\n\n```ts\nuseQuery({\n  queryKey: queryKeys.book(id),\n  queryFn: () => getBookById(id!),\n  enabled: Boolean(id),\n})\n```\n\n**Centralize keys** (como `QUERY_KEYS` em `src/constants/app.ts`):\n\n```ts\nexport const queryKeys = {\n  books: ["books"] as const,\n  book: (id: string) => ["books", id] as const,\n}\n```\n\n| Regra | Por quê |\n| --- | --- |\n| Arrays de strings/primitivos | fácil comparar e invalidar |\n| Factory `book(id)` | evita typo `["book", id]` vs `["books", id]` |\n| Mesmo prefixo `["books", ...]` | invalidar `["books"]` refetch lista **e** detalhes relacionados (comportamento de prefix match) |\n\n**enabled na rota de detalhe:** sem `enabled`, `getBookById("")` dispara antes do router preencher `id` — erro evitável.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Progressão: do mais simples ao hook da Estante',
          content:
            '**Nível 1 — inline na page (só para aprender, não ficar assim):**\n\n```tsx\nconst { data } = useQuery({ queryKey: ["books"], queryFn: listBooks })\n```\n\n**Nível 2 — hook dedicado (padrão Estante):**\n\n```ts\nexport function useBooksQuery() {\n  return useQuery({ queryKey: queryKeys.books, queryFn: listBooks })\n}\n```\n\n**Nível 3 — detalhe com enabled:**\n\n```ts\nexport function useBookQuery(id: string | undefined) {\n  return useQuery({\n    queryKey: queryKeys.book(id ?? ""),\n    queryFn: () => getBookById(id!),\n    enabled: Boolean(id),\n  })\n}\n```\n\n**Nível 4 — page orquestra, não busca:**\n\n```tsx\nfunction BookDetailPage() {\n  const { id } = useParams()\n  const { data: book, isPending, isError } = useBookQuery(id)\n  // ... UI\n}\n```\n\nEspelhe `useModuleQuery` / `useLessonQuery` desta app — mesma progressão, domínio de lições em vez de livros.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'queryFn deve retornar Promise',
          content:
            'Se `listBooks` já é `async`, passe a referência: `queryFn: listBooks`. Se precisa argumento da closure: `queryFn: () => getBookById(id)`. Nunca esqueça de **retornar** a Promise dentro da arrow: `queryFn: () => getBookById(id)` — não `queryFn: () => { getBookById(id) }` (undefined).',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Erros comuns em queries',
          content:
            '1. **Key instável** — objeto/array recriado inline a cada render na key.\n2. **Esquecer enabled** no detalhe — fetch com id vazio.\n3. **Confundir isPending com array vazio** — `data: []` é sucesso, não loading.\n4. **useQuery dentro do service** — service permanece agnóstico; hook faz a ponte.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: migrar catálogo e detalhe para useQuery',
          content:
            '**Cenário:** remover `useEffect` de fetch do catálogo e do detalhe; sentir cache ao navegar.\n\n**Pré-requisitos:** Provider (L1); `bookService` do M8; rotas catálogo e detalhe.\n\n**Passo a passo:**\n\n1. Crie `constants/queryKeys.ts` com `books` e `book(id)`.\n2. Crie `hooks/useBooksQuery.ts` e `hooks/useBookQuery.ts` (código abaixo).\n3. Em `CatalogPage`, troque hook antigo por `useBooksQuery()`; trate `isPending` / `isError` / `refetch`.\n4. Em `BookDetailPage`, use `useBookQuery(id)` com `useParams()`.\n5. Abra DevTools → Queries; navegue catálogo → livro → voltar.\n6. Observe: lista reaparece **instantânea** (cache) se dentro do `staleTime`.\n7. (Opcional) adicione delay no mock do service para ver skeleton na 1ª visita só.\n8. Commit: `feat: load Estante books with useQuery`.\n\n**Se der errado:**\n\n- Lista sempre loading → `queryFn` não retorna Promise.\n- Detalhe busca com id undefined → falta `enabled: Boolean(id)`.\n- Cache nunca funciona → keys diferentes entre mount (objeto na key).\n\n**Checkpoint:** Network mostra **uma** ida à lista na 1ª visita; voltar ao catálogo não refetch se fresco; detalhe usa key `["books", id]`.',
          code: [
            {
              language: 'typescript',
              caption: 'constants/queryKeys.ts',
              code: `export const queryKeys = {
  books: ["books"] as const,
  book: (id: string) => ["books", id] as const,
}`,
            },
            {
              language: 'typescript',
              caption: 'hooks/useBooksQuery.ts',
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
            {
              language: 'typescript',
              caption: 'hooks/useBookQuery.ts',
              code: `import { useQuery } from "@tanstack/react-query"
import { queryKeys } from "@/constants/queryKeys"
import { getBookById } from "@/services/bookService"

export function useBookQuery(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.book(id ?? ""),
    queryFn: () => getBookById(id!),
    enabled: Boolean(id),
  })
}`,
            },
            {
              language: 'tsx',
              caption: 'CatalogPage — UI de estados',
              code: `function CatalogPage() {
  const { data: books = [], isPending, isError, error, refetch } = useBooksQuery()
  const [filter, setFilter] = useState("")
  const visible = useBookFilters(books, filter)

  if (isPending) return <p className="text-muted-foreground">Carregando livros...</p>
  if (isError) {
    return (
      <div>
        <p>{error.message}</p>
        <Button onClick={() => refetch()}>Tentar de novo</Button>
      </div>
    )
  }
  return (
    <>
      <SearchInput value={filter} onChange={setFilter} />
      <BookList books={visible} />
    </>
  )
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
              text: 'Identificar o dado no cache, deduplicar requests e controlar invalidação/refetch',
              correct: true,
            },
            { id: 'b', text: 'Definir a cor do Button shadcn', correct: false },
            { id: 'c', text: 'Substituir o TypeScript em runtime', correct: false },
            { id: 'd', text: 'Criar rotas do react-router automaticamente', correct: false },
          ],
          explanation: 'A key é o endereço da gaveta no cache — mesma key, mesmo dado compartilhado.',
        },
        {
          id: 'm9-l2-q2',
          type: ExerciseType.Quiz,
          question: 'Por que NÃO colocar o texto do filtro na queryKey a cada keystroke?',
          options: [
            {
              id: 'a',
              text: 'Cria uma gaveta nova por letra, estoura requests e anula o benefício do cache',
              correct: true,
            },
            { id: 'b', text: 'Porque useQuery não aceita strings', correct: false },
            { id: 'c', text: 'Porque filtros são sempre server state', correct: false },
            { id: 'd', text: 'Porque o React re-renderiza mais devagar', correct: false },
          ],
          explanation: 'Filtro local enquanto digita = client state. Busque a lista uma vez; filtre no client.',
        },
        {
          id: 'm9-l2-c1',
          type: ExerciseType.Code,
          statement:
            'Qual opção do useQuery evita disparar a query até o id existir? Digite só o nome da opção.',
          expectedAnswer: 'enabled',
          hint: 'Boolean gate — true para rodar.',
          solution: 'enabled',
        },
        {
          id: 'm9-l2-c2',
          type: ExerciseType.Code,
          statement:
            'Em TanStack Query v5, qual flag indica que ainda não há data na primeira busca? Digite o nome exato.',
          expectedAnswer: 'isPending',
          hint: 'Substituto de isLoading na v5.',
          solution: 'isPending',
        },
        {
          id: 'm9-l2-p1',
          type: ExerciseType.Proposed,
          statement:
            'Implemente useBooksQuery e useBookQuery; migre catálogo e detalhe; trate pending/error. Commit.',
          checklist: [
            'queryKeys centralizadas',
            'useBooksQuery + useBookQuery',
            'UI pending/error com refetch',
            'enabled no detalhe',
            'Cache perceptível ao navegar (DevTools ou Network)',
            'Commit feat: load Estante books with useQuery',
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
        {
          label: 'TanStack Query — Queries',
          url: 'https://tanstack.com/query/latest/docs/framework/react/guides/queries',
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
      estimatedMinutes: 50,
      summary:
        'useMutation campo a campo, mutate vs mutateAsync, callbacks, invalidateQueries, isPending no botão, noção de optimistic update — createOrder na Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'A dor: pedido criado, catálogo ainda mostra estoque velho',
          content:
            'Com queries (L2), a Estante **lê** livros do cache. No checkout você chama `createOrder(items)` direto no handler:\n\n```tsx\nasync function handleCheckout() {\n  setSubmitting(true)\n  await createOrder(items)\n  clearCart()\n  setSubmitting(false)\n  navigate("/catalogo")\n}\n```\n\nO pedido "funciona", o carrinho limpa — mas a **lista cacheada** ainda tem estoque antigo. O usuário compra o último exemplar e o card ainda mostra "2 disponíveis".\n\n**Conceito:** **queries leem** (GET mental); **mutations escrevem** (POST/PUT/DELETE mental).\n\n**Mínimo funcional:**\n\n```ts\nconst mutation = useMutation({ mutationFn: createOrder })\nmutation.mutate(cartItems)\n```\n\nA mutation não guarda cache de lista — ela **dispara ação** e, no sucesso, você **invalida** queries afetadas para refetch.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Anatomia do useMutation',
          content:
            '```ts\nconst mutation = useMutation({\n  mutationFn,   // (variables) => Promise\n  onMutate,     // opcional — antes do request (optimistic)\n  onSuccess,    // dados gravados OK\n  onError,      // falhou\n  onSettled,    // sempre (success ou error)\n})\n```\n\n| Campo / retorno | Papel |\n| --- | --- |\n| **mutationFn** | Recebe variáveis (ex.: `CartItem[]`), chama service, retorna Promise |\n| **mutate(vars)** | Dispara fire-and-forget; erros vão pro callback ou `mutation.isError` |\n| **mutateAsync(vars)** | Retorna Promise — use com `try/catch` ou `await` no handler |\n| **isPending** | Substitui `submitting` manual — desabilita botão |\n| **isError / error** | Feedback de falha |\n| **isSuccess / data** | Resposta do service (ex.: `{ orderId }`) |\n| **reset()** | Limpa estado da mutation entre tentativas |\n\n**mutate vs mutateAsync:**\n\n| | mutate | mutateAsync |\n| --- | --- | --- |\n| Estilo | callbacks (`onSuccess`) | async/await no handler |\n| Erro | callback `onError` | `try/catch` |\n| Quando usar | fluxo simples, toast no callback | lógica sequencial complexa |\n\nPara a Estante MVP, **`mutate` + `onSuccess`** costuma bastar.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Callbacks e invalidateQueries — sincronizar cache após escrita',
          content:
            'Depois de `createOrder`, livros no mock podem ter **estoque decrementado**. O cache de `["books"]` ficou mentiroso.\n\n**Invalidação** marca queries como *stale* e dispara refetch das que estão ativas:\n\n```ts\nconst queryClient = useQueryClient()\n\nonSuccess: async () => {\n  await queryClient.invalidateQueries({ queryKey: queryKeys.books })\n  clearCart()\n}\n```\n\n| Pergunta | Resposta prática |\n| --- | --- |\n| Quais keys invalidar? | As que **podem** ter mudado. Pedido altera estoque → `["books"]` e, se quiser, `["books", id]` específico |\n| Invalidar tudo? | `invalidateQueries()` sem filtro — evite; refetch em cascata |\n| Prefix match | `{ queryKey: ["books"] }` invalida `["books"]` **e** `["books", "x"]` |\n| await ou não? | `await` garante refetch iniciado antes de navegar — UX mais consistente |\n\n**onSettled** roda sempre — útil para `setSubmitting(false)` se você não usar só `isPending`.\n\n**Carrinho:** `clearCart()` continua no **Context** (client state). Mutation cuida do servidor; Context limpa a UI local.',
        },
        {
          kind: SectionKind.Theory,
          title: 'UI do botão e optimistic update (noção com cautela)',
          content:
            '**Botão de checkout:**\n\n```tsx\n<Button\n  disabled={mutation.isPending}\n  onClick={() => mutation.mutate(items)}\n>\n  {mutation.isPending ? "Processando..." : "Confirmar pedido"}\n</Button>\n```\n\nSem `useState` extra para submitting — a mutation já expõe `isPending`.\n\n**Optimistic update (noção):** atualizar a UI **antes** da resposta do servidor.\n\n```ts\nonMutate: async (items) => {\n  await queryClient.cancelQueries({ queryKey: queryKeys.books })\n  const previous = queryClient.getQueryData(queryKeys.books)\n  // ... merge otimista no cache\n  return { previous }\n},\nonError: (_err, _vars, context) => {\n  queryClient.setQueryData(queryKeys.books, context?.previous)\n},\n```\n\n**Cautela:** exige rollback, race com refetch e testes. Na Estante MVP, **invalidação simples** após sucesso é suficiente e muito mais segura. Optimistic fica como "existiu, vi no artigo" — não como requisito do milestone.\n\n**O que NÃO mutar:** abrir/fechar carrinho, quantidade **local** antes de confirmar — isso é Context/`useState`, não `useMutation`.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Erros clássicos em mutations',
          content:
            '1. **Sucesso sem invalidateQueries** — estoque velho na UI.\n2. **Invalidar o universo** — performance ruim.\n3. **clearCart antes do sucesso** — usuário perde carrinho se a API falhar.\n4. **mutationFn que não retorna Promise** — estados quebrados.\n5. **Confundir mutate (void) com mutateAsync** — esquecer await/tratamento de erro.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Ordem recomendada no onSuccess',
          content:
            '1. `invalidateQueries` (server state atualiza)\n2. `clearCart()` (client state limpa)\n3. toast / navigate\n\nAssim, se invalidação falhar, você ainda pode tratar — e o carrinho só limpa quando o pedido realmente existiu.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: createOrder mock passo a passo',
          content:
            '**Cenário:** botão "Confirmar pedido" grava pedido mock, decrementa estoque no array mock, invalida cache de livros e limpa carrinho.\n\n**Pré-requisitos:** queries de livros (L2); `CartProvider`; rota checkout.\n\n**Passo a passo:**\n\n1. Em `services/orderService.ts`, implemente `createOrder(items: CartItem[]): Promise<Order>` com `await delay(800)` e push em array mock.\n2. Opcional: dentro de `createOrder`, decremente `stock` nos livros do mock compartilhado com `bookService`.\n3. Crie `hooks/useCreateOrderMutation.ts` (código abaixo).\n4. Em `CheckoutPage`, use o hook; botão chama `mutation.mutate(items)` com `disabled={mutation.isPending}`.\n5. Em sucesso, toast "Pedido #123 criado".\n6. Navegue ao catálogo — lista refetch; estoque atualizado.\n7. DevTools: veja query `["books"]` passar por fetching após mutation.\n8. Commit: `feat: create order mutation with cache invalidation`.\n\n**Se der errado:**\n\n- Estoque não muda → mock não altera dados / invalidate esquecido.\n- Botão trava → mutation nunca resolve (esqueceu delay return).\n- Carrinho some com erro → `clearCart` no lugar errado (deve ser onSuccess).\n\n**Checkpoint:** após pedido, catálogo reflete estoque; carrinho vazio; botão mostrou pending durante o request.',
          code: [
            {
              language: 'typescript',
              caption: 'services/orderService.ts (essência)',
              code: `const delay = (ms = 800) => new Promise((r) => setTimeout(r, ms))
const orders: Order[] = []

export async function createOrder(items: CartItem[]): Promise<Order> {
  await delay()
  const order: Order = { id: crypto.randomUUID(), items, createdAt: new Date().toISOString() }
  orders.push(order)
  // opcional: decrementar stock no mock de books
  return order
}`,
            },
            {
              language: 'typescript',
              caption: 'hooks/useCreateOrderMutation.ts',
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
            {
              language: 'tsx',
              caption: 'CheckoutPage — botão e feedback',
              code: `function CheckoutPage() {
  const { items } = useCartContext()
  const mutation = useCreateOrderMutation()
  const navigate = useNavigate()

  return (
    <Button
      disabled={mutation.isPending || items.length === 0}
      onClick={() =>
        mutation.mutate(undefined, {
          onSuccess: (order) => {
            toast.success(\`Pedido \${order.id.slice(0, 8)} criado\`)
            navigate("/catalogo")
          },
        })
      }
    >
      {mutation.isPending ? "Processando..." : "Confirmar pedido"}
    </Button>
  )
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
            { id: 'd', text: 'Porque useQuery não aceita arrays na key', correct: false },
          ],
          explanation: 'Invalidação sincroniza server state após escrita — cache de leitura ficaria stale.',
        },
        {
          id: 'm9-l3-q2',
          type: ExerciseType.Quiz,
          question: 'Quando usar mutateAsync em vez de mutate?',
          options: [
            {
              id: 'a',
              text: 'Quando você precisa await no handler e try/catch em fluxo sequencial',
              correct: true,
            },
            { id: 'b', text: 'Sempre — mutate está deprecated', correct: false },
            { id: 'c', text: 'Nunca — mutations não podem ser async', correct: false },
            { id: 'd', text: 'Apenas para queries, não mutations', correct: false },
          ],
          explanation: 'mutate usa callbacks; mutateAsync retorna Promise para controle imperativo.',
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
          id: 'm9-l3-c2',
          type: ExerciseType.Code,
          statement:
            'Qual método do QueryClient marca queries como stale e dispara refetch? Digite no formato camelCase usado na API.',
          expectedAnswer: 'invalidateQueries',
          hint: 'invalidate + Queries.',
          solution: 'invalidateQueries',
        },
        {
          id: 'm9-l3-p1',
          type: ExerciseType.Proposed,
          statement:
            'Implemente createOrder + useCreateOrderMutation com invalidação de books, isPending no botão e limpeza do carrinho só no sucesso. Commit.',
          checklist: [
            'orderService mock com delay',
            'useMutation + mutationFn createOrder',
            'invalidateQueries em queryKeys.books',
            'Botão disabled com mutation.isPending',
            'clearCart apenas onSuccess',
            'Commit feat: create order mutation with cache invalidation',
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
        {
          label: 'TanStack Query — useMutation',
          url: 'https://tanstack.com/query/latest/docs/framework/react/reference/useMutation',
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
      estimatedMinutes: 40,
      summary:
        'Page → hook → service; useContentQueries como estudo de caso; organização; milestone M9; [INT] camadas + TanStack Query.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'A dor: useQuery espalhado e service importando React',
          content:
            'Dois extremos ruins depois do M9:\n\n**Extremo A — query na page:**\n\n```tsx\nfunction CatalogPage() {\n  const { data } = useQuery({ queryKey: ["books"], queryFn: listBooks })\n  // ... JSX misturado com config de cache\n}\n```\n\n**Extremo B — react-query no service:**\n\n```ts\n// ERRADO\nexport function useBooksFromService() {\n  return useQuery({ ... }) // hook dentro de service\n}\n```\n\n**Conceito:** camada ideal que escala até Supabase (M10):\n\n```\nPage → useBooksQuery → bookService.listBooks → (mock | HTTP | supabase)\n```\n\n| Camada | Pode | Não pode |\n| --- | --- | --- |\n| **Page** | `isPending`, JSX, chamar hooks | `fetch` direto, queryKey inline espalhada |\n| **Hook de query** | `useQuery`, keys importadas | JSX, regra de negócio pesada |\n| **Service** | async puro, tipos do domínio | hooks React, JSX, `useQueryClient` |\n\nQuando o M10 trocar o miolo do `bookService` para Supabase, **hooks e pages quase não mudam** — esse é o prêmio do M8 + M9.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Estudo de caso: useContentQueries nesta app de ensino',
          content:
            'Abra os arquivos reais — eles são o modelo da Estante com domínio de lições:\n\n**1. `src/lib/query-client.ts`** — defaults globais (`staleTime`, `retry`).\n\n**2. `src/constants/app.ts` — `QUERY_KEYS`:**\n\n```ts\nexport const QUERY_KEYS = {\n  modules: ["modules"] as const,\n  module: (slug: string) => ["modules", slug] as const,\n  lesson: (moduleSlug, lessonSlug) => ["lessons", moduleSlug, lessonSlug] as const,\n  search: (term: string) => ["search", term] as const,\n}\n```\n\n**3. `src/services/contentService.ts`** — funções async com `delay()` simulando rede; **zero** react-query.\n\n**4. `src/hooks/useContentQueries.ts`** — um hook por query de negócio:\n\n| Hook | queryKey | enabled |\n| --- | --- | --- |\n| `useModulesQuery` | `QUERY_KEYS.modules` | sempre |\n| `useModuleQuery(slug)` | `QUERY_KEYS.module(slug)` | `Boolean(slug)` |\n| `useLessonQuery(m, l)` | `QUERY_KEYS.lesson(m, l)` | ambos truthy |\n| `useSearchQuery(term)` | `QUERY_KEYS.search(term)` | `term.trim().length >= 2` |\n\n**5. Pages** (`ModulePage`, `LessonPage`) — só consomem hooks e tratam UI.\n\nO delay artificial do `contentService` existe para você **ver** skeleton — use o mesmo truque no mock da Estante.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Organização por camada (e feature leve)',
          content:
            'Estrutura recomendada para a Estante pós-M9:\n\n```\nsrc/\n  constants/queryKeys.ts      # ou queryKeys dentro de constants/\n  lib/query-client.ts\n  services/\n    bookService.ts            # listBooks, getBookById — sem React\n    orderService.ts           # createOrder\n  hooks/\n    useBooksQuery.ts\n    useBookQuery.ts\n    useCreateOrderMutation.ts\n    CartProvider.tsx          # client state — permanece aqui\n  pages/\n    CatalogPage.tsx           # pending/error/success\n    BookDetailPage.tsx\n    CheckoutPage.tsx\n```\n\n**Feature folders (opcional):** times grandes usam `features/books/hooks/...`. Para MVP, **camadas por tipo** + nomes claros bastam.\n\n**Mutations:** arquivo separado `useCreateOrderMutation.ts` ou pasta `hooks/orders/` — consistência > dogma.\n\n**Regra de ouro:** se você precisa achar `listBooks`, vai em `bookService`; se precisa cache, vai em `useBooksQuery`. Um colega novo acha em menos de um minuto.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Checklist antes do M10 (Supabase)',
          content:
            'Services retornam tipos do domínio (`Book`, `Order`). Hooks não conhecem JSX. Keys centralizadas. Nenhum `useEffect+fetch` restante em pages de catálogo/detalhe. Carrinho no Context. Checkout usa mutation + invalidate. README explica server vs client state em 5 linhas.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: fechar o milestone M9',
          content:
            '**Cenário:** entregar catálogo completo com react-query — listagem, detalhe, pedido mock — documentado.\n\n**Pré-requisitos:** L1–L3 concluídos na Estante.\n\n**Passo a passo:**\n\n1. Confirme `QueryClientProvider` + `query-client.ts` + `queryKeys.ts`.\n2. Catálogo e detalhe **só** via `useBooksQuery` / `useBookQuery` — remova hooks antigos com useEffect de fetch.\n3. Checkout com `useCreateOrderMutation` + invalidação de `books`.\n4. Carrinho permanece no Context — sem query.\n5. Adicione delay no mock se loading for imperceptível.\n6. README — seção "Arquitetura de dados":\n   - server state (livros, pedidos) → TanStack Query\n   - client state (carrinho, UI) → Context/useState\n   - diagrama Page → hook → service\n7. (Opcional) compare lado a lado com `useContentQueries.ts` desta app.\n8. Commit: `feat: Estante catalog with react-query list detail orders`.\n\n**Se der errado:**\n\n- "Funciona mas código duplicado" → falta extrair hooks.\n- "Supabase later scary" → se service está limpo, M10 só troca implementação interna.\n\n**Checkpoint:** reviewer acha `listBooks` e `useBooksQuery` em < 1 min; navegação catálogo ↔ detalhe mostra cache; pedido atualiza estoque.',
        },
        {
          kind: SectionKind.Integration,
          title: 'Integrando o que você já sabe — service + react-query + Context',
          integrates: ['Services', 'Hooks', 'Context', 'TanStack Query', 'React', 'Router'],
          content:
            'O M9 **pluga** no M8 — não reinventa a Estante:\n\n| Peça do M8 | Papel com TanStack Query |\n| --- | --- |\n| `bookService` | vira `queryFn` / `mutationFn` — implementação trocável no M10 |\n| hooks de query | substituem useEffect+fetch; expõem `data` e flags |\n| `CartProvider` (Context) | client state até confirmar pedido |\n| pages + components | loading, erro, sucesso — zero fetch inline |\n| react-router | `useParams().id` alimenta `useBookQuery` + `enabled` |\n\n**Tour de verificação na Estante (faça na ordem):**\n\n1. Abra catálogo — observe `isPending` → lista (`["books"]`).\n2. Clique um livro — query `["books", id]`; catálogo fica em cache.\n3. Volte — lista instantânea dentro do `staleTime`.\n4. Adicione ao carrinho — Context muda; **nenhuma** query de livros refetch (correto).\n5. Finalize pedido mock — mutation → `invalidateQueries` → lista refetch.\n6. Abra esta app de ensino — `LessonPage` + `useLessonQuery`: mesma forma, outro domínio.\n\n**Compare com esta app:**\n\n- `contentService.getLesson` ↔ `bookService.getBookById`\n- `useLessonQuery` ↔ `useBookQuery`\n- `QUERY_KEYS.lesson(m, l)` ↔ `queryKeys.book(id)`\n\n**Próximo (M10):** `bookService` passa a usar **Supabase client**; hooks mantêm assinatura; você sente o ROI das camadas.\n\n**Checkpoint do milestone:** listagem + detalhe + mutation documentados; você explica em voz alta o que é server state vs client state apontando arquivos reais.',
        },
      ],
      exercises: [
        {
          id: 'm9-l4-q1',
          type: ExerciseType.Quiz,
          question: 'Onde NÃO deve ficar a chamada useQuery?',
          options: [
            { id: 'a', text: 'Dentro de bookService.ts misturado com fetch puro', correct: true },
            { id: 'b', text: 'Em um hook useBooksQuery dedicado', correct: false },
            { id: 'c', text: 'Indiretamente consumido por uma page', correct: false },
            { id: 'd', text: 'Com queryFn apontando para função do service', correct: false },
          ],
          explanation: 'Service permanece agnóstico de React; o hook de query faz a ponte.',
        },
        {
          id: 'm9-l4-q2',
          type: ExerciseType.Quiz,
          question: 'Na app de ensino, por que contentService usa delay() artificial?',
          options: [
            {
              id: 'a',
              text: 'Simular latência de rede para visualizar loading/error como em produção',
              correct: true,
            },
            { id: 'b', text: 'Porque TanStack Query exige delay mínimo', correct: false },
            { id: 'c', text: 'Para substituir o Supabase', correct: false },
            { id: 'd', text: 'Porque JSON estático carrega devagar', correct: false },
          ],
          explanation: 'Mock instantâneo esconde UX de pending — delay didático espelha API real.',
        },
        {
          id: 'm9-l4-c1',
          type: ExerciseType.Code,
          statement:
            'Nesta app, em qual pasta ficam os hooks useModuleQuery e useLessonQuery? Digite só o nome da pasta.',
          expectedAnswer: 'hooks',
          hint: 'useContentQueries.ts mora lá.',
          solution: 'hooks',
        },
        {
          id: 'm9-l4-p1',
          type: ExerciseType.Proposed,
          statement:
            'Entregue o milestone M9 completo (queries + mutation + README do padrão Page→hook→service). Commit ou PR.',
          checklist: [
            'Services limpos sem useQuery',
            'Hooks useBooksQuery / useBookQuery / useCreateOrderMutation',
            'Carrinho permanece no Context',
            'README server vs client state + diagrama de camadas',
            'Tour de verificação (cache + mutation) passando',
            'Commit feat: Estante catalog with react-query list detail orders',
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
        {
          label: 'TanStack Query — Query Options',
          url: 'https://tanstack.com/query/latest/docs/framework/react/guides/query-options',
          source: ReferenceSource.TanStack,
        },
      ],
    },
  ],
}
