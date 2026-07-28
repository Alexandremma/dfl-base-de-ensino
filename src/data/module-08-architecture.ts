import {
  CalloutVariant,
  ExerciseType,
  LessonLevel,
  ReferenceSource,
  SectionKind,
} from '@/enums/content'
import type { Module } from '@/types/content'

export const module08Architecture: Module = {
  id: 'm8',
  slug: 'arquitetura-react',
  order: 8,
  title: 'Arquitetura Frontend',
  description:
    'Camadas, services, hooks, router e Context — Estante profissional sem misturar tudo no componente.',
  milestone:
    'Estante refatorada em camadas (pages/components/hooks/services/types/constants/enums).',
  lessons: [
    {
      id: 'm8-l1',
      slug: 'programacao-em-camadas',
      order: 1,
      title: 'Programação em camadas',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 25,
      summary:
        'Separação de responsabilidades: UI → hooks → services → dados — por que o BookCard não fala com a API.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Por que camadas existem',
          content:
            'Até o M7, a Estante já tem catálogo, filtros, carrinho e UI profissional. Se tudo isso mora **dentro do mesmo arquivo** (`App.tsx` gigante), qualquer mudança dói: trocar a fonte de livros (mock → HTTP → Supabase) força reescrever o card; testar regra de carrinho exige montar a tela inteira.\n\n**Programação em camadas** separa **o quê a tela mostra** do **como os dados são obtidos** e do **estado de UI**. Cada camada tem uma responsabilidade clara e depende só da de baixo (ou de contratos tipados).\n\nNo mercado, isso aparece como “clean architecture light” no front: não é dogma acadêmico — é sobrevivência em time.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Mapa mental da Estante',
          content:
            'Uma fatia típica:\n\n| Camada | Responsabilidade | Exemplo Estante |\n| --- | --- | --- |\n| **pages** | Orquestra a rota: monta layout, chama hooks | `CatalogPage` |\n| **components** | UI pura ou quase pura (props in, eventos out) | `BookCard` |\n| **hooks** | Estado + efeitos + composição para a página | `useCart`, `useBookFilters` |\n| **services** | Funções de acesso a dados / regras sem JSX | `bookService.list()` |\n| **types / enums / constants** | Contratos e valores fixos | `Book`, `Category` |\n\n**Regra de ouro:** `BookCard` **não** importa `fetch` nem conhece URL da API. Ele recebe `book` e `onAdd`. Quem busca livros é o service (via hook/página).\n\nIsso prepara o M9 (react-query) e o M10 (Supabase): você troca o *miolo* do service sem reescrever a UI.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Dependência aponta para dentro',
          content:
            'UI pode chamar hook → hook pode chamar service → service pode falar com rede/storage. O service **não** importa componentes React. Se isso acontecer, a camada vazou.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: achar a violação',
          content:
            '**Cenário:** no código atual da Estante (pós-M7), localize onde as responsabilidades estão misturadas.\n\n**Passo a passo:**\n\n1. Abra o arquivo que lista livros (pode ser `App.tsx` ou `Catalog.tsx`).\n2. Marque com comentário `// UI` tudo que é JSX/className.\n3. Marque `// ESTADO` os `useState` / handlers.\n4. Marque `// DADOS` arrays mock, `fetch`, `localStorage`.\n5. Se `BookCard` contém `fetch` ou o array `books` hardcoded interno — anote como **violação**.\n6. Escreva no README um mini-plano: “mover X para service, Y para hook”.\n7. Commit: `docs: note layering plan for Estante catalog`.\n\n**Checkpoint:** você explica em uma frase por que o card não deve falar com a API.\n\n**Erro comum:** “camadas” virarem pastas vazias copiadas de tutorial sem mover código de verdade.',
        },
      ],
      exercises: [
        {
          id: 'm8-l1-q1',
          type: ExerciseType.Quiz,
          question: 'Por que o BookCard não deve chamar a API diretamente?',
          options: [
            {
              id: 'a',
              text: 'Porque assim a UI fica acoplada à fonte de dados e fica difícil reusar/testar/trocar o backend',
              correct: true,
            },
            { id: 'b', text: 'Porque o React proíbe fetch em componentes', correct: false },
            { id: 'c', text: 'Porque Tailwind não funciona com fetch', correct: false },
            { id: 'd', text: 'Porque TypeScript não tipa props', correct: false },
          ],
          explanation:
            'Separar UI de dados permite trocar mock/HTTP/Supabase sem reescrever o card.',
        },
        {
          id: 'm8-l1-c1',
          type: ExerciseType.Code,
          statement:
            'Na ordem UI → lógica de tela → dados, qual camada costuma encapsular fetch/listagem sem JSX? Digite o nome em inglês no plural usado nesta trilha (ex.: hooks).',
          expectedAnswer: 'services',
          hint: 'bookService mora aí.',
          solution: 'services\n\nServices isolam acesso a dados; hooks/páginas os consomem.',
        },
        {
          id: 'm8-l1-p1',
          type: ExerciseType.Proposed,
          statement:
            'No repo da Estante, faça o inventário UI/ESTADO/DADOS e liste 3 movimentações planejadas para as próximas lições. Commit no README.',
          checklist: [
            'Comentários ou nota de inventário',
            '3 movimentações listadas',
            'Commit de documentação',
          ],
        },
      ],
      references: [
        {
          label: 'React — Thinking in React',
          url: 'https://react.dev/learn/thinking-in-react',
          source: ReferenceSource.React,
        },
      ],
    },
    {
      id: 'm8-l2',
      slug: 'estrutura-de-pastas',
      order: 2,
      title: 'Estrutura de pastas e padrões de arquivo',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 25,
      summary:
        'components/hooks/services/types + nomenclatura — Estante e esta app de ensino como estudo de caso.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Pastas que o mercado reconhece',
          content:
            'No M0.5 você viu camelCase, PascalCase, kebab-case e pastas. Agora isso vira **mapa do app**:\n\n```\nsrc/\n  pages/          # rotas / telas\n  components/     # UI reutilizável (ui/ = shadcn)\n  hooks/          # useX\n  services/       # acesso a dados\n  types/          # tipos de domínio\n  enums/          # enums / mapas const\n  constants/      # strings/números fixos\n  lib/            # utils (cn, clients)\n  data/           # conteúdo estático (nesta app de ensino)\n```\n\n**Arquivos:** componentes em `PascalCase.tsx` (`BookCard.tsx`); services/hooks em `camelCase.ts` (`bookService.ts`, `useCart.ts`).',
        },
        {
          kind: SectionKind.Theory,
          title: 'Estudo de caso: esta base de ensino',
          content:
            'Abra o repo **dfl-base-de-ensino** (esta aplicação). Ela ensina o que pratica:\n\n- `pages/` — Home, Module, Lesson, Search\n- `components/lesson` + `components/ui` — UI de lição e shadcn\n- `hooks/useContentQueries.ts` — ponte para dados\n- `services/contentService.ts`, `searchService.ts` — leitura do track\n- `data/module-0X-*.ts` — conteúdo estático tipado\n- `types/`, `enums/`, `constants/`\n\nA Estante deve **espelhar** essa disciplina (mesmo que o domínio seja livros, não lições).',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Feature folders vs camadas',
          content:
            'Times grandes às vezes agrupam por feature (`features/cart/...`). Para a Estante MVP, **camadas por tipo** bastam. O importante é consistência, não a moda do ano.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: criar o esqueleto de pastas',
          content:
            '**Cenário:** preparar o terreno antes de mover código.\n\n**Passo a passo:**\n\n1. Em `estante-app/src`, crie `pages`, `components`, `hooks`, `services`, `types`, `enums`, `constants` (se faltarem).\n2. Mova tipos `Book` / `CartItem` para `types/`.\n3. Mova categorias fixas para `constants/` ou `enums/`.\n4. Deixe `BookCard` em `components/books/BookCard.tsx` (ou `components/BookCard.tsx`).\n5. Atualize imports; confira `npm run build`.\n6. Commit: `refactor: scaffold Estante folder layers`.\n\n**Checkpoint:** um colega acha `bookService` sem perguntar — o nome e a pasta batem.\n\n**Erro comum:** pastas criadas mas arquivos ainda em `App.tsx` com imports relativos `../../../` caóticos — use alias `@/`.',
        },
        {
          kind: SectionKind.Integration,
          title: 'Integrando o que você já sabe — nomenclatura + React + UI',
          integrates: ['Nomenclatura', 'React', 'Tailwind', 'TypeScript'],
          content:
            'O M0.5 (nomes/pastas) + M5 (tipos) + M6–M7 (React/UI) se encontram na estrutura:\n\n1. **PascalCase** nos componentes Tailwind/shadcn.\n2. **camelCase** nos hooks/services.\n3. **Tipos** em `types/` importados pela UI e pelos services.\n4. Alias `@/` igual ao da app de ensino.\n\n**Verificação:** abra esta app e a Estante lado a lado; compare 3 pastas equivalentes (`components`, `hooks`, `services`).\n\n**Checkpoint:** você narra “UI aqui, dados ali” apontando pastas reais.',
        },
      ],
      exercises: [
        {
          id: 'm8-l2-q1',
          type: ExerciseType.Quiz,
          question: 'Qual convenção de nome de arquivo combina com um componente React BookCard?',
          options: [
            { id: 'a', text: 'book-card.ts em services/', correct: false },
            { id: 'b', text: 'BookCard.tsx em components/', correct: true },
            { id: 'c', text: 'BOOKCARD.JSON na raiz', correct: false },
            { id: 'd', text: 'useBookCard.css em enums/', correct: false },
          ],
          explanation: 'Componentes: PascalCase + .tsx na pasta de components.',
        },
        {
          id: 'm8-l2-p1',
          type: ExerciseType.Proposed,
          statement:
            'Scaffold das pastas na Estante + mover types/constants. Build limpo. Documente o mapa no README (espelhando esta app). Commit.',
          checklist: [
            'Pastas criadas',
            'Types/constants movidos',
            'Build ok',
            'README com mapa',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'Vite — Path aliases',
          url: 'https://vite.dev/guide/features.html#path-resolution',
          source: ReferenceSource.Other,
        },
      ],
    },
    {
      id: 'm8-l3',
      slug: 'padrao-service',
      order: 3,
      title: 'Padrão service',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 30,
      summary: 'Isolar acesso a dados em funções tipadas — bookService e cartService.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'O que é um service no front',
          content:
            'Um **service** é um módulo de funções (ou objeto de funções) que:\n\n1. Fala com a fonte de dados (array mock, `fetch`, client Supabase — depois).\n2. Devolve dados **já no formato do domínio** (`Book[]`, `CartItem`).\n3. **Não** renderiza JSX e **não** chama hooks.\n\nTratamento de erro: o service lança ou retorna `Result` tipado; a UI decide o toast/empty state.\n\nBenefício: a mesma `bookService.list()` serve para um `useEffect` hoje e para `useQuery` amanhã (M9).',
        },
        {
          kind: SectionKind.Theory,
          title: 'Contratos tipados',
          content:
            'Assinaturas claras:\n\n```ts\nexport async function listBooks(): Promise<Book[]>\nexport async function getBookById(id: string): Promise<Book | null>\nexport function addToCart(items: CartItem[], book: Book): CartItem[]\n```\n\n`cartService` pode ser **puro** (recebe estado, devolve novo estado) — fácil de testar sem React.\n\nEvite services “Deus” com 40 métodos misturando livros, auth e analytics. Por domínio: `bookService`, `cartService`, `orderService`.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Service ≠ Context',
          content:
            'Service não guarda estado global de UI. Carrinho “vivo” na tela pode viver em Context/hook; as **regras** de adicionar/remover podem ser funções puras no service.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: bookService + cartService',
          content:
            '**Cenário:** extrair o mock de livros e as regras do carrinho para services.\n\n**Passo a passo:**\n\n1. Crie `src/services/bookService.ts` com `listBooks()` lendo o mock (pode importar de `data/books.ts`).\n2. Crie `getBookById(id)`.\n3. Crie `src/services/cartService.ts` com `addItem`, `updateQuantity`, `removeItem`, `total` — funções puras.\n4. Na página do catálogo, troque o array inline por `await listBooks()` (ou sync mock por enquanto).\n5. Handlers do carrinho delegam para `cartService`.\n6. Commit: `refactor: extract bookService and cartService`.\n\n**Checkpoint:** `BookCard` continua sem importar o service; só a página/hook importa.\n\n**Erro comum:** service importar `useState` — isso não é service.',
          code: [
            {
              language: 'typescript',
              caption: 'bookService.ts (mock)',
              code: `import { books } from "@/data/books"
import type { Book } from "@/types/book"

export async function listBooks(): Promise<Book[]> {
  return books
}

export async function getBookById(id: string): Promise<Book | null> {
  return books.find((book) => book.id === id) ?? null
}`,
            },
            {
              language: 'typescript',
              caption: 'cartService.ts (puro)',
              code: `import type { Book, CartItem } from "@/types/book"

export function addItem(items: CartItem[], book: Book): CartItem[] {
  const existing = items.find((item) => item.bookId === book.id)
  if (existing) {
    return items.map((item) =>
      item.bookId === book.id
        ? { ...item, quantity: item.quantity + 1 }
        : item,
    )
  }
  return [...items, { bookId: book.id, title: book.title, price: book.price, quantity: 1 }]
}

export function cartTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm8-l3-q1',
          type: ExerciseType.Quiz,
          question: 'O que um service de frontend NÃO deve fazer?',
          options: [
            { id: 'a', text: 'Retornar Promise<Book[]>', correct: false },
            { id: 'b', text: 'Renderizar JSX / chamar hooks de UI', correct: true },
            { id: 'c', text: 'Centralizar fetch tipado', correct: false },
            { id: 'd', text: 'Expor funções puras de carrinho', correct: false },
          ],
          explanation: 'Service não é componente: sem JSX e sem hooks de interface.',
        },
        {
          id: 'm8-l3-c1',
          type: ExerciseType.Code,
          statement:
            'Qual nome de arquivo (camelCase) combina com o service de listagem de livros? Digite só o nome do arquivo com extensão.',
          expectedAnswer: 'bookService.ts',
          hint: 'book + Service.',
          solution: 'bookService.ts',
        },
        {
          id: 'm8-l3-p1',
          type: ExerciseType.Proposed,
          statement:
            'Implemente bookService e cartService na Estante; página só orquestra. Commit.',
          checklist: [
            'listBooks / getBookById',
            'regras de carrinho puras',
            'UI sem array mock interno',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'TypeScript — Handbook Modules',
          url: 'https://www.typescriptlang.org/docs/handbook/modules.html',
          source: ReferenceSource.TypeScript,
        },
      ],
    },
    {
      id: 'm8-l4',
      slug: 'custom-hooks',
      order: 4,
      title: 'Custom hooks',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 30,
      summary: 'Extrair lógica com estado — useBooks, useCart, useBookFilters.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'O que é um custom hook',
          content:
            'Um **custom hook** é uma função `useAlgo` que chama outros hooks (`useState`, `useEffect`, …) e devolve estado + ações para a UI.\n\nServe para:\n\n- Tirar lógica repetida da página\n- Testar/comportar a fatia sem o JSX inteiro\n- Preparar o terreno para react-query (M9), onde `useBooksQuery` substitui boa parte do `useEffect`+`useState` de fetch\n\n**Regras dos hooks** continuam valendo: só no topo, só em componentes/hooks, nome com `use`.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Composição na Estante',
          content:
            '| Hook | Responsabilidade |\n| --- | --- |\n| `useBooks()` | carrega lista via `bookService`, expõe `books`, `loading`, `error` |\n| `useBookFilters(books)` | `query` + `category` → `filtered` |\n| `useCart()` | items + add/update/remove + total (usando `cartService`) |\n\nA `CatalogPage` fica magra: chama os três e passa props para `BookGrid` / `FilterBar` / `CartDialog`.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Hook fino vs gordo',
          content:
            'Se o hook mistura filtros + carrinho + tema + auth, quebre. Um hook por preocupação facilita o M9/M10.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: useCart e useBookFilters',
          content:
            '**Cenário:** a página do catálogo está inchada; vamos extrair.\n\n**Passo a passo:**\n\n1. Crie `hooks/useCart.ts`: estado `items`, wrappers que chamam `cartService`, `total` derivado.\n2. Crie `hooks/useBookFilters.ts`: recebe `books`, gerencia `category`/`query`, devolve `filtered`.\n3. Crie `hooks/useBooks.ts`: `useEffect` + `listBooks()` (temporário até M9).\n4. Em `CatalogPage`, substitua a lógica inline pelos hooks.\n5. Confirme que filtros e carrinho ainda funcionam.\n6. Commit: `refactor: extract useBooks useCart useBookFilters`.\n\n**Checkpoint:** `CatalogPage` tem poucos `useState` próprios — a maioria veio dos hooks.\n\n**Erro comum:** hook retornar JSX — aí é componente disfarçado.',
          code: [
            {
              language: 'tsx',
              caption: 'useCart.ts (essência)',
              code: `import { useMemo, useState } from "react"
import * as cartService from "@/services/cartService"
import type { Book, CartItem } from "@/types/book"

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([])

  function add(book: Book) {
    setItems((current) => cartService.addItem(current, book))
  }

  const total = useMemo(() => cartService.cartTotal(items), [items])

  return { items, add, total }
}`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm8-l4-q1',
          type: ExerciseType.Quiz,
          question: 'Qual afirmação sobre custom hooks é correta?',
          options: [
            { id: 'a', text: 'Podem chamar useState/useEffect e encapsular lógica reutilizável', correct: true },
            { id: 'b', text: 'Devem sempre retornar JSX', correct: false },
            { id: 'c', text: 'Substituem a necessidade de TypeScript', correct: false },
            { id: 'd', text: 'Só existem no Vue', correct: false },
          ],
          explanation: 'Custom hooks compostam hooks do React sem serem componentes.',
        },
        {
          id: 'm8-l4-p1',
          type: ExerciseType.Proposed,
          statement:
            'Extraia useBooks, useCart e useBookFilters na Estante. Página só compõe. Commit.',
          checklist: [
            'Três hooks criados',
            'Services usados dentro dos hooks',
            'CatalogPage enxuta',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'React — Reusing Logic with Custom Hooks',
          url: 'https://react.dev/learn/reusing-logic-with-custom-hooks',
          source: ReferenceSource.React,
        },
      ],
    },
    {
      id: 'm8-l5',
      slug: 'react-router',
      order: 5,
      title: 'react-router',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 35,
      summary: 'Rotas, Link, params, layouts, 404 — /livros/:id e /carrinho na Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'SPA e o papel do router',
          content:
            'Uma **SPA** (Single Page Application) não recarrega o HTML a cada clique. O **react-router** troca a árvore de componentes conforme a URL.\n\nConceitos:\n\n- `BrowserRouter` / `createBrowserRouter` — provedor de rotas\n- `Routes` / `Route` — mapa path → elemento\n- `Link` / `NavLink` — navegação sem reload\n- `useParams` — `:id` da URL\n- `useNavigate` — navegação programática (após “finalizar pedido”)\n- layout aninhado — header comum + `<Outlet />`\n- rota `*` — 404\n\nEsta app de ensino já usa o mesmo padrão (`/modulos/:slug/:lesson`).',
        },
        {
          kind: SectionKind.Theory,
          title: 'Rotas da Estante',
          content:
            '| Path | Página |\n| --- | --- |\n| `/` | Home / destaques |\n| `/livros` | Catálogo |\n| `/livros/:id` | Detalhe do livro |\n| `/carrinho` | Carrinho (além ou em vez do Dialog) |\n| `/checkout` | Checkout simplificado |\n| `*` | Não encontrado |\n\n**Params:** em `/livros/:id`, `const { id } = useParams()` → `getBookById(id)`.\n\n**Layout:** `AppShell` com header + `<Outlet />` para as páginas filhas.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Anchor vs Link',
          content:
            '`<a href="/livros">` recarrega a app. Prefira `<Link to="/livros">` na navegação interna.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: rotas do catálogo',
          content:
            '**Cenário:** sair do “tudo em uma tela” para URLs compartilháveis.\n\n**Passo a passo:**\n\n1. Instale `react-router` (se preciso) e envolva o app com o router.\n2. Defina rotas `/`, `/livros`, `/livros/:id`, `/carrinho`, `*`.\n3. `BookCard` vira link para `/livros/${book.id}` (título ou botão “Ver”).\n4. `BookDetailPage`: `useParams` + `getBookById` + botão adicionar.\n5. Header com `NavLink` para Catálogo e Carrinho.\n6. Página 404 amigável.\n7. Commit: `feat: add Estante routes with react-router`.\n\n**Checkpoint:** colar `/livros/algum-id` na barra abre o detalhe direto.\n\n**Erro comum:** esquecer o `BrowserRouter` e `useParams` quebrar fora do contexto.',
          code: [
            {
              language: 'tsx',
              caption: 'Rotas (essência)',
              code: `import { BrowserRouter, NavLink, Route, Routes } from "react-router"
import { BookDetailPage } from "@/pages/BookDetailPage"
import { CartPage } from "@/pages/CartPage"
import { CatalogPage } from "@/pages/CatalogPage"
import { HomePage } from "@/pages/HomePage"
import { NotFoundPage } from "@/pages/NotFoundPage"

export function App() {
  return (
    <BrowserRouter>
      <header>
        <NavLink to="/livros">Catálogo</NavLink>
        <NavLink to="/carrinho">Carrinho</NavLink>
      </header>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/livros" element={<CatalogPage />} />
        <Route path="/livros/:id" element={<BookDetailPage />} />
        <Route path="/carrinho" element={<CartPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm8-l5-q1',
          type: ExerciseType.Quiz,
          question: 'Como ler o id em uma rota /livros/:id?',
          options: [
            { id: 'a', text: 'const { id } = useParams()', correct: true },
            { id: 'b', text: 'document.cookie.id', correct: false },
            { id: 'c', text: 'localStorage.getItem("id")', correct: false },
            { id: 'd', text: 'useState obrigatório com nome id', correct: false },
          ],
          explanation: 'useParams devolve os segmentos dinâmicos da URL.',
        },
        {
          id: 'm8-l5-c1',
          type: ExerciseType.Code,
          statement:
            'Qual componente do react-router você usa no lugar de <a> para navegação interna sem reload? Digite só o nome.',
          expectedAnswer: 'Link',
          hint: 'Também existe NavLink.',
          solution: 'Link\n\n(NavLink também vale para nav com estado ativo.)',
        },
        {
          id: 'm8-l5-p1',
          type: ExerciseType.Proposed,
          statement:
            'Implemente as rotas da tabela na Estante, detalhe por id, 404 e NavLinks. Commit.',
          checklist: [
            'Rotas definidas',
            'Detalhe com useParams',
            '404',
            'NavLink no header',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'React Router — Main concepts',
          url: 'https://reactrouter.com/home',
          source: ReferenceSource.Other,
        },
      ],
    },
    {
      id: 'm8-l6',
      slug: 'context-api',
      order: 6,
      title: 'Context API',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 30,
      summary: 'Prop drilling, Provider, useContext — CartProvider e ThemeProvider na Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Prop drilling e quando Context ajuda',
          content:
            '**Prop drilling** é passar props só para repassar (`App` → `Layout` → `Header` → `CartButton`). Funciona, mas polui.\n\n**Context API** (`createContext`, `Provider`, `useContext`) compartilha valor com qualquer filho sem repasse manual.\n\nBom para: tema, locale, sessão, **carrinho** (várias páginas precisam dos mesmos items).\n\nRuim para: todo estado do app (vira “global bagunçado”). Prefira Context por domínio (`CartProvider`, `ThemeProvider`).',
        },
        {
          kind: SectionKind.Theory,
          title: 'Padrão Provider + hook',
          content:
            '1. `createContext<CartContextValue | null>(null)`\n2. `CartProvider` usa `useCart()` (ou estado interno) e faz `value={{...}}`\n3. `useCartContext()` lê o contexto e lança erro se estiver fora do Provider\n4. Envolva o router: `<ThemeProvider><CartProvider><AppRouter /></CartProvider></ThemeProvider>`\n\nAssim `BookDetailPage` e `CartPage` compartilham o mesmo carrinho.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Context vs react-query',
          content:
            'Context brilha em **client state** (carrinho, tema). Lista de livros do servidor é **server state** — no M9 vai para react-query. Não meta fetch de catálogo no Context “porque sim”.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: CartProvider',
          content:
            '**Cenário:** adicionar no detalhe e ver o contador no header em qualquer rota.\n\n**Passo a passo:**\n\n1. Crie `hooks/CartProvider.tsx` (ou `context/cart.tsx`) com Provider + `useCartContext`.\n2. Mova o estado do `useCart` para dentro do Provider (reutilize o hook).\n3. Envolva a árvore no `main.tsx` / `App`.\n4. Header consome `items.length`; detalhe chama `add(book)`.\n5. (Opcional) `ThemeProvider` com classe `.dark` — espelhe esta app de ensino.\n6. Commit: `feat: share cart state with CartProvider`.\n\n**Checkpoint:** navegar entre `/livros` e `/carrinho` preserva os itens.\n\n**Erro comum:** esquecer o Provider e ver o erro do hook customizado — bom sinal, documente a mensagem.',
          code: [
            {
              language: 'tsx',
              caption: 'useCartContext (essência)',
              code: `import { createContext, useContext } from "react"
import { useCart } from "@/hooks/useCart"

const CartContext = createContext<ReturnType<typeof useCart> | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const cart = useCart()
  return <CartContext.Provider value={cart}>{children}</CartContext.Provider>
}

export function useCartContext() {
  const value = useContext(CartContext)
  if (!value) throw new Error("useCartContext must be used within CartProvider")
  return value
}`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm8-l6-q1',
          type: ExerciseType.Quiz,
          question: 'Quando Context API é uma boa escolha na Estante?',
          options: [
            {
              id: 'a',
              text: 'Para estado compartilhado entre rotas (carrinho, tema), evitando prop drilling',
              correct: true,
            },
            { id: 'b', text: 'Para substituir HTML', correct: false },
            { id: 'c', text: 'Para obrigar todo fetch a passar pelo mesmo objeto global', correct: false },
            { id: 'd', text: 'Só para animar CSS', correct: false },
          ],
          explanation: 'Context resolve compartilhamento de client state na árvore.',
        },
        {
          id: 'm8-l6-p1',
          type: ExerciseType.Proposed,
          statement:
            'Implemente CartProvider (e ThemeProvider se quiser). Header e páginas consomem o contexto. Commit.',
          checklist: [
            'Provider na raiz',
            'Header com contador',
            'Add no detalhe reflete no carrinho',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'React — Passing Data Deeply with Context',
          url: 'https://react.dev/learn/passing-data-deeply-with-context',
          source: ReferenceSource.React,
        },
      ],
    },
    {
      id: 'm8-l7',
      slug: 'devtools',
      order: 7,
      title: 'React DevTools e depuração',
      level: LessonLevel.Applied,
      estimatedMinutes: 20,
      summary: 'Inspecionar árvore, props e estado — investigar re-renders do BookCard ao filtrar.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'O que olhar no DevTools',
          content:
            'Extensão **React Developer Tools** (Chrome/Firefox/Edge):\n\n- **Components:** árvore, props, hooks state\n- **Profiler:** o que re-renderizou e por quê (noção)\n\nCombine com DevTools do browser: Network (depois), Console (erros), Elements (DOM gerado).\n\nObjetivo: ler o erro com calma — stack trace aponta o arquivo; props “undefined” quase sempre são dados que não chegaram na camada certa.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Re-renders ao filtrar',
          content:
            'Ao digitar na busca, `useBookFilters` atualiza → lista muda → `BookCard`s re-renderizam. Isso é **normal**.\n\nVira problema quando:\n\n- o Context do carrinho muda a cada keypress e **toda** a árvore re-renderiza à toa\n- você cria funções/objetos inline que forçam filhos memoizados a atualizar (avançado)\n\nPor ora: use o Profiler para **ver**, não para otimizar prematuramente. Entenda o fluxo dados → UI.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Strict Mode',
          content:
            'No dev, o React Strict Mode pode montar/desmontar efeitos duas vezes. Não é bug da Estante — é ajuda para achar efeitos impuros.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: sessão de debug',
          content:
            '**Cenário:** o contador do carrinho “não atualiza” ou o filtro “limpa” o carrinho.\n\n**Passo a passo:**\n\n1. Abra React DevTools → selecione `CartProvider` / `CatalogPage`.\n2. Filtre por categoria; observe props de `BookCard`.\n3. Adicione um livro; confira `items` no Context.\n4. Se `items` muda mas a UI não, o componente não está consumindo o contexto certo.\n5. Se `items` reseta ao filtrar, o estado está no lugar errado (estado local da página em vez do Provider).\n6. Anote a causa raiz no README (2–3 linhas).\n7. Commit: `docs: note cart debug findings` (ou o fix: `fix: keep cart state in CartProvider`).\n\n**Checkpoint:** você explica a causa com evidência do DevTools, não com achismo.',
        },
      ],
      exercises: [
        {
          id: 'm8-l7-q1',
          type: ExerciseType.Quiz,
          question: 'Se o carrinho zera ao filtrar livros, a causa mais provável é…',
          options: [
            {
              id: 'a',
              text: 'Estado do carrinho vivendo no componente que remonta/desmonta com o filtro, em vez do Provider estável',
              correct: true,
            },
            { id: 'b', text: 'Tailwind apagar o localStorage', correct: false },
            { id: 'c', text: 'TypeScript remover arrays em compile time', correct: false },
            { id: 'd', text: 'NavLink proibir useState', correct: false },
          ],
          explanation:
            'Filtro re-renderiza a lista; se o state do carrinho está no lugar errado, parece “reset”.',
        },
        {
          id: 'm8-l7-p1',
          type: ExerciseType.Proposed,
          statement:
            'Faça a sessão de debug com React DevTools e registre achados (ou o fix). Commit.',
          checklist: [
            'DevTools usado',
            'Nota ou fix commitado',
            'Carrinho estável ao filtrar',
          ],
        },
      ],
      references: [
        {
          label: 'React — React Developer Tools',
          url: 'https://react.dev/learn/react-developer-tools',
          source: ReferenceSource.React,
        },
      ],
    },
    {
      id: 'm8-l8',
      slug: 'component-patterns',
      order: 8,
      title: 'Component patterns',
      level: LessonLevel.Applied,
      estimatedMinutes: 30,
      summary:
        'Composição, presentational vs container, children — BookList + BookCard no milestone M8.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Composição em vez de configuração infinita',
          content:
            'Componentes crescem de dois jeitos ruins: 40 props booleanas (`showBadge`, `isPromo`, `compact`…) ou um único arquivo monstro.\n\n**Composição:** componentes pequenos que se aninham.\n\n```tsx\n<Card>\n  <CardHeader>...</CardHeader>\n  <CardContent>...</CardContent>\n</Card>\n```\n\n**children** permite o pai definir o miolo sem o filho conhecer todos os casos.\n\n**Presentational vs container (ideia):**\n\n- `BookCard` — apresenta um livro (props)\n- `BookList` — recebe `books` + `onAdd` e mapeia cards (ainda “burro”)\n- página/hook — container que busca dados e liga eventos',
        },
        {
          kind: SectionKind.Theory,
          title: 'Controlados e limites',
          content:
            'Inputs controlados (M6) continuam a regra: valor vem do estado, `onChange` atualiza.\n\n**Limite saudável:** não extraia componente antes da segunda repetição real. Arquitetura a serviço da Estante — não o contrário.\n\nCom services + hooks + router + context + UI composta, você fecha o **milestone M8**.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'A app de ensino como espelho',
          content:
            '`LessonSections` recebe seções e escolhe o layout; `Exercises` isola interatividade; pages só orquestram. Use isso como referência ao revisar a Estante.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: BookList presentational',
          content:
            '**Cenário:** limpar o catálogo para o milestone.\n\n**Passo a passo:**\n\n1. Crie `BookList` que só faz `books.map` → `BookCard`.\n2. `FilterBar` só emite `onCategoryChange` / `onQueryChange` (controlado pela página).\n3. Página: hooks + Context + passa props.\n4. Remova imports indevidos do card (sem service, sem router pesado — no máximo `Link`).\n5. README: diagrama em texto das pastas + “como rodar”.\n6. Commit de milestone: `feat: Estante layered architecture pages hooks services`.\n\n**Checkpoint:** pasta `services/` e `hooks/` existem e são usadas; rotas funcionam; UI do M7 preservada.',
          code: [
            {
              language: 'tsx',
              caption: 'BookList',
              code: `import { BookCard } from "@/components/BookCard"
import type { Book } from "@/types/book"

type BookListProps = {
  books: Book[]
  onAdd: (book: Book) => void
}

export function BookList({ books, onAdd }: BookListProps) {
  if (books.length === 0) {
    return <p className="text-sm text-muted-foreground">Nenhum livro encontrado.</p>
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {books.map((book) => (
        <BookCard key={book.id} book={book} onAdd={() => onAdd(book)} />
      ))}
    </div>
  )
}`,
            },
          ],
        },
        {
          kind: SectionKind.Integration,
          title: 'Integrando o que você já sabe — milestone M8',
          integrates: ['React', 'TypeScript', 'Tailwind', 'shadcn/ui', 'Router', 'Context', 'Services'],
          content:
            'A Estante agora é um **front de produto em camadas**:\n\n| Peça | Origem na trilha |\n| --- | --- |\n| Componentes + estado | M6 |\n| UI profissional | M7 |\n| Pastas + types | M0.5 + M5 + M8.2 |\n| Services / hooks | M8.3–M8.4 |\n| URLs | M8.5 |\n| Carrinho compartilhado | M8.6 |\n\n**Tour final:**\n\n1. Home → Catálogo → Detalhe (`/livros/:id`) → Carrinho.\n2. Adicionar em uma rota; ver contador em outra.\n3. Filtrar; carrinho permanece.\n4. Abrir `bookService` e `BookCard` — card sem fetch.\n5. Comparar mentalmente com `contentService` desta app de ensino.\n\n**Próximo (M9):** `useBooks` deixa de ser `useEffect`+state e vira **react-query** consumindo o mesmo service.\n\n**Checkpoint do milestone:** README descreve camadas; build verde; fluxo de compra navegável.',
        },
      ],
      exercises: [
        {
          id: 'm8-l8-q1',
          type: ExerciseType.Quiz,
          question: 'O que caracteriza um BookCard “presentational” saudável?',
          options: [
            {
              id: 'a',
              text: 'Recebe dados/callbacks por props e não busca livros na API',
              correct: true,
            },
            { id: 'b', text: 'Importa o CartProvider por dentro do CSS', correct: false },
            { id: 'c', text: 'Chama listBooks() no render', correct: false },
            { id: 'd', text: 'Só funciona sem TypeScript', correct: false },
          ],
          explanation: 'Presentational foca em exibir; dados vêm de fora.',
        },
        {
          id: 'm8-l8-p1',
          type: ExerciseType.Proposed,
          statement:
            'Feche o milestone M8: BookList composto, camadas usadas de ponta a ponta, README com mapa e fluxo de rotas. Commit/PR.',
          checklist: [
            'BookList + BookCard',
            'services + hooks + context + router',
            'UI M7 preservada',
            'README',
            'Commit de milestone',
          ],
        },
      ],
      references: [
        {
          label: 'React — Your First Component',
          url: 'https://react.dev/learn/your-first-component',
          source: ReferenceSource.React,
        },
        {
          label: 'React — Passing Props to a Component',
          url: 'https://react.dev/learn/passing-props-to-a-component',
          source: ReferenceSource.React,
        },
      ],
    },
  ],
}
