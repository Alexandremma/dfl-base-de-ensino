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
      estimatedMinutes: 35,
      summary:
        'Separação de responsabilidades: UI → hooks → services → dados — por que o BookCard não fala com a API.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'O problema do arquivo monolítico',
          content:
            'Até o M7, a Estante já tem catálogo, filtros, carrinho e UI profissional com Tailwind/shadcn. Isso é um marco — mas muitos alunos ainda concentram **tudo** em um único arquivo (`App.tsx` ou `CatalogPage.tsx` com centenas de linhas).\n\nQuando UI, estado e acesso a dados moram juntos, três dores aparecem cedo:\n\n1. **Mudança cara** — trocar mock por HTTP ou Supabase (M9/M10) exige caçar `fetch` espalhado dentro de JSX.\n2. **Teste impossível** — validar regra de carrinho ("somar quantidade se o livro já existe") exige montar a tela inteira.\n3. **Reuso zero** — o mesmo `BookCard` não serve em outra página se ele carrega dados sozinho.\n\n**Programação em camadas** (*layered architecture*) é a resposta pragmática: cada camada tem **uma responsabilidade** e conversa com a de baixo por **contratos tipados** (funções, tipos), não copiando implementação.',
        },
        {
          kind: SectionKind.Theory,
          title: 'As camadas da Estante (de cima para baixo)',
          content:
            'Pense em um corte vertical da app — da tela até o dado:\n\n| Camada | Pergunta que responde | Exemplo Estante | Pode usar hooks? |\n| --- | --- | --- | --- |\n| **pages** | O que esta **rota** monta? | `CatalogPage`, `BookDetailPage` | Sim |\n| **components** | Como **exibir** um pedaço de UI? | `BookCard`, `FilterBar` | Raramente (só UI local) |\n| **hooks** | Qual **estado/efeito** esta tela precisa? | `useCart`, `useBookFilters` | Sim (é o ofício) |\n| **services** | Como **obter/transformar** dados? | `bookService.list()` | **Não** |\n| **types / enums / constants** | Quais são os **contratos**? | `Book`, `Category` | Não |\n| **data** (opcional) | Onde ficam mocks estáticos? | `data/books.ts` | Não |\n\n**Fluxo típico ao abrir o catálogo:**\n\n1. `CatalogPage` chama `useBooks()` e `useBookFilters(books)`.\n2. `useBooks` chama `bookService.list()` dentro de um `useEffect` (até o M9).\n3. A página passa `filtered` e `onAdd` para `BookList` → `BookCard`.\n4. `BookCard` só renderiza props — **nunca** importa `bookService`.\n\nEsta base de ensino segue o mesmo desenho: `LessonPage` orquestra; `LessonSections` renderiza; `useLessonQuery` chama `contentService.getLesson`. O card de lição não lê `module-08-architecture.ts` diretamente.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Direção das dependências e anti-padrões',
          content:
            '**Regra de ouro:** dependências apontam **para baixo** (UI → hook → service → rede/storage). Nunca o contrário.\n\n```\n  pages / components\n        ↓\n      hooks\n        ↓\n    services\n        ↓\n   API / mock / DB\n```\n\n**BookCard vs API — o contraste didático:**\n\n| Abordagem | O que o BookCard sabe | Consequência |\n| --- | --- | --- |\n| ❌ Acoplado | URL da API, formato JSON cru, token de auth | Quebra ao trocar backend; difícil testar |\n| ✅ Em camadas | `book: Book`, `onAdd: () => void` | Reutilizável; service muda sozinho |\n\n**Anti-padrões comuns (marque no seu código):**\n\n- **God component** — um arquivo com fetch + filtro + carrinho + JSX de 400 linhas.\n- **Service com JSX** — `bookService` que retorna `<div>` ou chama `useState`.\n- **Componente que fetcha** — `BookCard` com `useEffect` + `fetch("/api/books")`.\n- **Pastas vazias** — `services/` existe, mas o mock ainda está inline no componente.\n- **Import circular** — service importa hook que importa service (sinal de camada errada).\n\nSeparar camadas **não** significa micro-arquivos para tudo. Significa que, ao ler um arquivo, você sabe **que tipo de pergunta** ele responde.',
        },
        {
          kind: SectionKind.Theory,
          title: 'O que levar desta lição',
          content:
            'Camadas são **disciplina de front profissional**, não teoria de faculdade. Você já viu React (M6), TypeScript (M5) e UI (M7); agora organiza **onde** cada peça mora.\n\n**Resumo em uma frase:** a UI mostra; o hook coordena estado; o service fala com dados; tipos amarram o contrato.\n\nIsso prepara o M9 (react-query — o hook fica mais fino) e o M10 (Supabase — só o service muda a implementação). O `BookCard` que você estilizou no M7 **permanece** — só para de carregar dados por conta própria.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Dependência aponta para dentro',
          content:
            'UI pode chamar hook → hook pode chamar service → service pode falar com rede/storage. O service **não** importa componentes React. Se `bookService.ts` importa `BookCard`, a camada vazou — inverta a seta.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Camada ≠ pasta obrigatória no dia 1',
          content:
            'Comece **movendo código** para o lugar certo; a pasta segue. O erro é criar `services/` vazio e continuar com `const books = [...]` dentro do JSX. Refatore em passos pequenos com build verde a cada commit.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: inventário e violações',
          content:
            '**Cenário:** antes de extrair services e hooks, mapeie onde a Estante (pós-M7) mistura responsabilidades — igual um code review de arquitetura.\n\n**Pré-requisitos:** repo da Estante aberto; `npm run dev` funcionando.\n\n**Passo a passo:**\n\n1. Abra o arquivo principal do catálogo (`App.tsx`, `CatalogPage.tsx` ou equivalente).\n2. Com comentários temporários, marque cada bloco:\n   - `// UI` — JSX, `className`, handlers que só atualizam visual.\n   - `// ESTADO` — `useState`, `useReducer`, handlers que mudam estado.\n   - `// DADOS` — arrays mock, `fetch`, `localStorage`, imports de JSON.\n3. Abra `BookCard.tsx`. Se houver `fetch`, mock interno ou import de service — anote **violação de camada**.\n4. Compare com esta app: abra `LessonPage.tsx` (orquestra) e `contentService.ts` (dados). O componente de lição não importa `@/data/module-08-architecture.ts`.\n5. No README da Estante, escreva um mini-plano numerado:\n   - "Mover mock de livros → `data/books.ts` + `bookService`"\n   - "Mover regras de carrinho → `cartService`"\n   - "Extrair filtros → `useBookFilters`"\n6. Commit: `docs: layering inventory for Estante catalog`.\n\n**Se der errado:**\n\n- Não acha onde estão os livros → busque no projeto por `useState` com array ou por `mock`.\n- Tudo está em um único `App.tsx` → normal no MVP; o inventário **é** o primeiro passo.\n- Medo de quebrar → faça só comentários + README neste passo; código na lição 3.\n\n**Checkpoint:** você explica em uma frase por que `BookCard` recebe `book` por props em vez de chamar a API — e aponta uma violação real no seu repo.',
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
      estimatedMinutes: 35,
      summary:
        'components/hooks/services/types + nomenclatura — Estante e esta app de ensino como estudo de caso.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Por que a estrutura de pastas importa',
          content:
            'No M0.5 você viu **camelCase**, **PascalCase**, **kebab-case** e convenções de pasta. Até aqui eram regras de nome; agora viram **mapa cognitivo** do projeto: ao abrir um arquivo, você já sabe que tipo de código esperar.\n\nTimes profissionais não debatem "onde coloco isso?" toda sprint — seguem um esqueleto reconhecível. Para a Estante (e para esta base de ensino), o mapa padrão é:\n\n```\nsrc/\n  pages/          # uma tela por rota — orquestra hooks e layout\n  components/     # UI reutilizável\n    ui/           # shadcn (Button, Card, Dialog…)\n    layout/       # AppShell, header, sidebar\n    books/        # domínio livros (BookCard, BookList…)\n  hooks/          # useX — estado e efeitos compartilhados\n  services/       # funções de acesso a dados (sem JSX)\n  types/          # interfaces e tipos de domínio\n  enums/          # enums e mapas const\n  constants/      # strings, rotas, query keys\n  lib/            # utilitários (cn, queryClient)\n  data/           # mocks estáticos / conteúdo (ensino)\n```\n\n**Nomenclatura de arquivo (resumo):**\n\n| Tipo | Pasta | Arquivo | Exemplo |\n| --- | --- | --- | --- |\n| Componente React | `components/` | `PascalCase.tsx` | `BookCard.tsx` |\n| Página/rota | `pages/` | `PascalCase.tsx` | `CatalogPage.tsx` |\n| Hook | `hooks/` | `camelCase.ts(x)` | `useCart.ts` |\n| Service | `services/` | `camelCase.ts` | `bookService.ts` |\n| Tipo | `types/` | `camelCase.ts` | `book.ts` |\n\n**Alias `@/`:** importe `@/components/BookCard` em vez de `../../../components/BookCard`. Esta app e a Estante usam o mesmo padrão Vite.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Estudo de caso: dfl-base-de-ensino (esta app)',
          content:
            'Esta aplicação **pratica o que ensina**. Abra o repo `dfl-base-de-ensino` e percorra o fluxo de uma lição — é o mesmo desenho que você aplicará na Estante:\n\n| Pasta/arquivo | Papel | Equivalente Estante |\n| --- | --- | --- |\n| `pages/LessonPage.tsx` | Orquestra rota: params, hooks, monta seções | `BookDetailPage.tsx` |\n| `components/lesson/LessonSections.tsx` | Renderiza teoria/callouts por `kind` | `BookList`, `FilterBar` |\n| `hooks/useContentQueries.ts` | Encapsula `useQuery` + service | `useBooks.ts` (M9) |\n| `services/contentService.ts` | `getLesson()`, `getModule()` — sem JSX | `bookService.ts` |\n| `data/module-08-architecture.ts` | Conteúdo estático tipado | `data/books.ts` |\n| `types/content.ts` | Contratos `Module`, `Lesson` | `types/book.ts` |\n| `enums/content.ts` | `SectionKind`, `ExerciseType` | `enums/orderStatus.ts` |\n| `constants/app.ts` | `ROUTES`, `QUERY_KEYS` | `constants/routes.ts` |\n\n**Exercício mental:** em `LessonPage.tsx`, note que a página **não** contém o texto das lições — só chama `useLessonQuery` e passa dados para `LessonSections`. Na Estante, `CatalogPage` não deve conter o array de livros inline; deve chamar `useBooks()`.\n\n**Espelhe, não copie cegamente:** domínio diferente (lições vs livros), mesma **disciplina** de pastas.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Organizando subpastas e imports',
          content:
            'Dentro de `components/`, agrupe por **domínio** ou **função** — não jogue 40 arquivos soltos na raiz.\n\n```\ncomponents/\n  ui/           # shadcn — não editar manualmente\n  layout/       # AppShell, Header\n  books/        # BookCard, BookList, FilterBar\n  cart/         # CartDialog, CartItemRow\n```\n\n**Imports limpos:**\n\n- De `pages/` → pode importar `components/`, `hooks/`, `services/` (via hook preferencialmente).\n- De `components/` → importa `types/`, `components/ui/`; **evite** importar `services/` direto.\n- De `services/` → importa `types/`, `data/`; **nunca** `components/` ou `pages/`.\n\n**Barrel files (`index.ts`):** opcionais. Úteis em `components/ui/`; evite barrel gigante que puxa o app inteiro num import.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Feature folders vs camadas',
          content:
            'Times grandes às vezes agrupam por feature (`features/cart/hooks`, `features/cart/components`). Para a Estante MVP, **camadas por tipo** (`hooks/`, `services/`) bastam e são mais fáceis de ensinar. O importante é **consistência** — todo mundo acha `bookService` sem perguntar.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: criar o esqueleto de pastas',
          content:
            '**Cenário:** preparar o esqueleto de pastas na Estante **antes** de extrair services (lição 3) — espelhando esta app.\n\n**Pré-requisitos:** Estante pós-M7; alias `@/` configurado no `vite.config.ts` (igual à doc Vite).\n\n**Passo a passo:**\n\n1. Em `estante-app/src`, crie as pastas que faltarem: `pages`, `components/books`, `hooks`, `services`, `types`, `enums`, `constants`, `data`.\n2. Mova `Book`, `CartItem` para `types/book.ts` (ou arquivos separados).\n3. Mova categorias fixas (`"Ficção"`, `"Tecnologia"`…) para `constants/categories.ts` ou `enums/category.ts`.\n4. Coloque `BookCard` em `components/books/BookCard.tsx`.\n5. Abra esta app lado a lado: compare `src/pages/`, `src/hooks/`, `src/services/` — desenhe o mesmo mapa no README da Estante.\n6. Atualize **todos** os imports para `@/`; rode `npm run build`.\n7. Commit: `refactor: scaffold Estante folder layers`.\n\n**Se der errado:**\n\n- `Cannot find module \'@/...\'` → confira `paths` no `tsconfig.json` e alias no Vite.\n- Build quebra após mover → use busca global pelo nome do arquivo antigo.\n- Pastas vazias → normal neste passo; o código migra nas lições 3–4.\n\n**Checkpoint:** README da Estante tem mapa de pastas; build verde; colega encontra `BookCard` em `components/books/` sem perguntar.',
        },
        {
          kind: SectionKind.Integration,
          title: 'Integrando o que você já sabe — nomenclatura + React + UI',
          integrates: ['Nomenclatura', 'React', 'Tailwind', 'TypeScript'],
          content:
            'O M0.5 (nomes/pastas) + M5 (tipos) + M6–M7 (React/UI) se encontram na **estrutura física** do projeto:\n\n1. **PascalCase** nos componentes Tailwind/shadcn (`BookCard.tsx`).\n2. **camelCase** nos hooks/services (`useCart.ts`, `bookService.ts`).\n3. **Tipos** em `types/` importados pela UI **e** pelos services — uma única fonte de verdade.\n4. Alias `@/` igual ao da app de ensino — imports legíveis.\n\n**Passo a passo integrado:**\n\n1. Abra `components/ui/button.tsx` (shadcn + Tailwind do M7).\n2. Abra `types/content.ts` (TypeScript do M5).\n3. Abra `pages/LessonPage.tsx` (React do M6) — orquestra hooks, não contém dados crus.\n4. Repita o trio na Estante após o scaffold.\n\n**Checkpoint:** você aponta, em cada repo, o que é **UI** (`components/`), **contrato** (`types/`) e **orquestração** (`pages/`) — sem abrir o conteúdo dos arquivos.',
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
      estimatedMinutes: 40,
      summary: 'Isolar acesso a dados em funções tipadas — bookService e cartService.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'O que é um service no frontend',
          content:
            'Um **service** (*service layer*) é um módulo TypeScript de **funções puras ou assíncronas** que encapsula **como** o app obtém e transforma dados — sem saber **onde** esses dados serão exibidos.\n\nNo frontend profissional, o service:\n\n1. **Fala com a fonte** — array mock em `data/`, `fetch`, `localStorage`, client Supabase (M10).\n2. **Devolve tipos de domínio** — `Book[]`, `CartItem[]`, nunca JSON cru sem tipar.\n3. **Não renderiza JSX** — zero `return <div>`.\n4. **Não chama hooks React** — zero `useState`, `useEffect`.\n\n**Espelho desta app:** `contentService.ts` exporta `getLesson()`, `getModule()`, `getTrack()`. Ele importa `track` de `@/data/track`, simula delay com `Promise`, e retorna tipos de `@/types/content`. Nenhum componente React aparece nesse arquivo.\n\n**Por que separar?** Amanhã você troca `return books` por `fetch(...)` ou por `supabase.from("books").select()` — **só dentro do service**. `BookCard`, `useBooks` e `CatalogPage` continuam iguais se a assinatura `listBooks(): Promise<Book[]>` não mudar.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Contratos tipados e funções puras',
          content:
            '**Contrato** = assinatura TypeScript + comportamento documentado. A UI e os hooks dependem do contrato, não da implementação.\n\n**bookService (I/O assíncrono):**\n\n```ts\nexport async function listBooks(): Promise<Book[]>\nexport async function getBookById(id: string): Promise<Book | null>\nexport async function searchBooks(query: string): Promise<Book[]>\n```\n\n**cartService (funções puras — mesma entrada → mesma saída):**\n\n```ts\nexport function addItem(items: CartItem[], book: Book): CartItem[]\nexport function updateQuantity(items: CartItem[], bookId: string, qty: number): CartItem[]\nexport function removeItem(items: CartItem[], bookId: string): CartItem[]\nexport function cartTotal(items: CartItem[]): number\n```\n\n| Tipo | Quando usar | Teste | Exemplo |\n| --- | --- | --- | --- |\n| Assíncrono | Rede, DB, delay | mock de fetch / mock de módulo | `listBooks()` |\n| Puro | Regras de negócio locais | `expect(addItem([], book)).toEqual(...)` | `cartTotal(items)` |\n\n**Um service por domínio:** `bookService`, `cartService`, `orderService`. Evite `appService.ts` com 40 métodos — vira ponto único de acoplamento.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Tratamento de erros na camada de service',
          content:
            'O service **detecta e propaga** falhas; a UI **decide como mostrar**.\n\n**Padrões comuns:**\n\n1. **Lançar erro** — `throw new Error("Book not found")` — hook captura e seta `error` no estado (ou react-query no M9).\n2. **Retorno nullable** — `getBookById` devolve `null` se não achar — página renderiza "Livro não encontrado".\n3. **Result tipado (avançado)** — `{ ok: true, data } | { ok: false, error }` — evita try/catch espalhado.\n\n```ts\nexport async function getBookById(id: string): Promise<Book | null> {\n  const book = books.find((b) => b.id === id)\n  return book ?? null  // página trata null como 404\n}\n```\n\n**Não faça no service:** `alert()`, `toast()`, JSX de "Erro ao carregar". Isso é responsabilidade da **page** ou de um componente de feedback.\n\n**Espelho:** `contentService.getLesson` retorna `undefined` se não achar — `LessonPage` mostra "Lição não encontrada".',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Service ≠ Context',
          content:
            'Service **não guarda estado global de UI**. O array `items` do carrinho "vivo" vive no `useCart` ou `CartProvider`; o `cartService` só aplica **regras puras** (`addItem`, `cartTotal`). Confundir os dois leva a `let cart = []` solto no service — difícil de sincronizar com React.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: extrair bookService e cartService',
          content:
            '**Cenário:** tirar mock e regras de carrinho dos componentes — como `contentService` faz com o track nesta app.\n\n**Pré-requisitos:** pastas da lição 2; mock de livros identificado no inventário (lição 1).\n\n**Passo a passo:**\n\n1. Crie `src/data/books.ts` com o array mock (se ainda inline).\n2. Crie `src/services/bookService.ts` com `listBooks()` e `getBookById(id)` — importe de `@/data/books`.\n3. Crie `src/services/cartService.ts` com `addItem`, `updateQuantity`, `removeItem`, `cartTotal` — funções puras, sem React.\n4. Na página do catálogo, remova o array inline; chame `listBooks()` (via `useEffect` por enquanto).\n5. Handlers `onAdd` / `onRemove` delegam para `cartService` antes de `setItems`.\n6. Confirme: `BookCard.tsx` **não** importa `bookService`.\n7. Compare com `contentService.ts` desta app — mesma separação.\n8. Commit: `refactor: extract bookService and cartService`.\n\n**Se der errado:**\n\n- `useState` dentro de service → mova estado para hook; service fica puro.\n- Tipos quebram → importe `Book` de `@/types/book`.\n- Lista vazia → confira export/import do mock em `data/books.ts`.\n\n**Checkpoint:** grep por `bookService` — só aparece em pages/hooks, nunca em `BookCard`.',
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
}

export function updateQuantity(
  items: CartItem[],
  bookId: string,
  quantity: number,
): CartItem[] {
  if (quantity <= 0) return removeItem(items, bookId)
  return items.map((item) =>
    item.bookId === bookId ? { ...item, quantity } : item,
  )
}

export function removeItem(items: CartItem[], bookId: string): CartItem[] {
  return items.filter((item) => item.bookId !== bookId)
}`,
            },
            {
              language: 'typescript',
              caption: 'contentService.ts (espelho desta app)',
              code: `import { track } from "@/data/track"
import type { Lesson, Module, Track } from "@/types/content"

const delay = (ms = 120) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getTrack(): Promise<Track> {
  await delay()
  return track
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
      estimatedMinutes: 40,
      summary: 'Extrair lógica com estado — useBooks, useCart, useBookFilters.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'O que é um custom hook',
          content:
            'Um **custom hook** (*custom hook*) é uma função JavaScript cujo nome começa com `use` e que **pode chamar outros hooks** do React. Ele encapsula lógica com estado/efeitos e devolve um valor (objeto, array, primitivo) para componentes consumirem.\n\n**Por que existem?** Componentes devem ser legíveis; quando a mesma combinação de `useState` + `useEffect` + handlers se repete — ou quando uma página passa de 150 linhas — extraia para `useAlgo`.\n\n**Casos na Estante:**\n\n- `useBooks()` — carrega lista, expõe `books`, `loading`, `error`\n- `useBookFilters(books)` — `query` + `category` → `filtered`\n- `useCart()` — `items`, `add`, `remove`, `total`\n\n**Espelho desta app:** `useContentQueries.ts` define `useLessonQuery`, `useModuleQuery`, etc. Cada um encapsula `useQuery` + `contentService`. `LessonPage` só consome o hook — não monta `useQuery` inline.\n\n**Preparação M9:** hoje `useBooks` usa `useEffect` + `listBooks()`; amanhã vira `useQuery({ queryFn: listBooks })` — a **interface** exposta à página pode permanecer `{ books, loading, error }`.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Regras dos Hooks (obrigatório revisar)',
          content:
            'Custom hooks **herdam** as regras dos hooks built-in. Violação = bugs sutis.\n\n1. **Só no topo** — nunca dentro de `if`, `for`, `try` ou callback aninhado.\n2. **Só em React functions** — componentes ou outros custom hooks (nunca services, nunca `bookService.ts`).\n3. **Nome com `use`** — `useCart`, não `getCart` — para o linter e o DevTools reconhecerem.\n4. **Dependências honestas** — arrays de deps do `useEffect`/`useMemo` completos.\n\n```tsx\n// ❌ errado\nfunction useBad(flag: boolean) {\n  if (flag) {\n    const [x, setX] = useState(0) // quebra regras\n  }\n}\n\n// ✅ correto\nfunction useGood() {\n  const [x, setX] = useState(0)\n  return { x, setX }\n}\n```\n\n**Custom hook ≠ componente:** se retorna JSX, é componente (`function CartPanel()`), não hook.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Composição na Estante',
          content:
            'Hooks **compõem** — um hook pode chamar outro, mas mantenha **uma preocupação por hook**.\n\n| Hook | Entrada | Saída | Chama |\n| --- | --- | --- | --- |\n| `useBooks()` | — | `books`, `loading`, `error` | `bookService.list()` |\n| `useBookFilters(books)` | `Book[]` | `query`, `setQuery`, `category`, `setCategory`, `filtered` | `useMemo` interno |\n| `useCart()` | — | `items`, `add`, `remove`, `updateQuantity`, `total`, `count` | `cartService` |\n\n**CatalogPage enxuta (pseudo-código):**\n\n```tsx\nconst { books, loading, error } = useBooks()\nconst { filtered, query, setQuery, category, setCategory } = useBookFilters(books)\nconst cart = useCart()\n\nif (loading) return <Spinner />\nif (error) return <ErrorMessage />\n\nreturn (\n  <>\n    <FilterBar query={query} onQueryChange={setQuery} ... />\n    <BookList books={filtered} onAdd={cart.add} />\n  </>\n)\n```\n\n**Composição vs hook gordo:** não crie `useCatalogEverything` que mistura fetch + filtro + carrinho + tema. Três hooks pequenos > um hook de 200 linhas.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Hook fino vs gordo',
          content:
            'Se o hook mistura filtros + carrinho + tema + auth, quebre. Um hook por preocupação facilita o M9/M10 e o debug no DevTools (lição 7).',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: useCart, useBookFilters e useBooks',
          content:
            '**Cenário:** `CatalogPage` inchada após services (lição 3) — extrair hooks como `LessonPage` usa `useLessonQuery`.\n\n**Pré-requisitos:** `bookService` e `cartService` funcionando.\n\n**Passo a passo:**\n\n1. Crie `hooks/useCart.ts` — `useState<CartItem[]>`, wrappers `add`/`remove` chamando `cartService`, `total` com `useMemo`.\n2. Crie `hooks/useBookFilters.ts` — recebe `books`, estados `query` e `category`, `filtered` com `useMemo`.\n3. Crie `hooks/useBooks.ts` — `useEffect` + `listBooks()`, estados `loading`/`error` (temporário até M9).\n4. Refatore `CatalogPage`: importe os três hooks; remova lógica inline.\n5. Teste: filtrar, adicionar ao carrinho, limpar filtro — carrinho permanece.\n6. Abra `useContentQueries.ts` nesta app — note o paralelo com `useBooks`.\n7. Commit: `refactor: extract useBooks useCart useBookFilters`.\n\n**Se der errado:**\n\n- Loop infinito no `useEffect` → deps incorretas ou `setState` sem condição.\n- Filtro não atualiza → `filtered` não depende de `query`/`category` no `useMemo`.\n- Hook retorna JSX → renomeie para componente.\n\n**Checkpoint:** `CatalogPage` < 80 linhas; zero `useState` de carrinho na página.',
          code: [
            {
              language: 'tsx',
              caption: 'useCart.ts',
              code: `import { useMemo, useState } from "react"
import * as cartService from "@/services/cartService"
import type { Book, CartItem } from "@/types/book"

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([])

  function add(book: Book) {
    setItems((current) => cartService.addItem(current, book))
  }

  function remove(bookId: string) {
    setItems((current) => cartService.removeItem(current, bookId))
  }

  function updateQuantity(bookId: string, quantity: number) {
    setItems((current) =>
      cartService.updateQuantity(current, bookId, quantity),
    )
  }

  const total = useMemo(() => cartService.cartTotal(items), [items])
  const count = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  )

  return { items, add, remove, updateQuantity, total, count }
}`,
            },
            {
              language: 'tsx',
              caption: 'useBookFilters.ts',
              code: `import { useMemo, useState } from "react"
import type { Book } from "@/types/book"

export function useBookFilters(books: Book[]) {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<string | "all">("all")

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return books.filter((book) => {
      const matchesCategory =
        category === "all" || book.category === category
      const matchesQuery =
        !normalized ||
        book.title.toLowerCase().includes(normalized) ||
        book.author.toLowerCase().includes(normalized)
      return matchesCategory && matchesQuery
    })
  }, [books, query, category])

  return { query, setQuery, category, setCategory, filtered }
}`,
            },
            {
              language: 'tsx',
              caption: 'useBooks.ts (temporário — M9 migra para useQuery)',
              code: `import { useEffect, useState } from "react"
import { listBooks } from "@/services/bookService"
import type { Book } from "@/types/book"

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    listBooks()
      .then((data) => {
        if (!cancelled) setBooks(data)
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Erro")
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return { books, loading, error }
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
      estimatedMinutes: 45,
      summary: 'Rotas, Link, params, layouts, 404 — /livros/:id e /carrinho na Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'SPA e o papel do router',
          content:
            'Uma **SPA** (*Single Page Application*) carrega um único HTML e troca **views** via JavaScript — sem recarregar a página inteira a cada clique. O **React Router** (*react-router*) mapeia **URL → componente** no ecossistema React.\n\n**Por que URL importa?**\n\n- Links compartilháveis (`/livros/abc123`)\n- Botão voltar do browser funciona\n- Deep link — abrir direto no detalhe do livro\n- Uma **page por rota** — alinhado às camadas do M8\n\n**Conceitos essenciais:**\n\n| API | Papel |\n| --- | --- |\n| `BrowserRouter` | Provedor de contexto de rota |\n| `Routes` / `Route` | Declara path → elemento |\n| `Link` | Navegação declarativa sem reload |\n| `NavLink` | `Link` + estilo quando ativo |\n| `useParams()` | Lê segmentos dinâmicos (`:id`) |\n| `useNavigate()` | Navegação programática |\n| `Outlet` | Onde rotas filhas renderizam (layout) |\n| `path="*"` | Catch-all → 404 |\n\n**Esta app:** `App.tsx` usa rotas aninhadas em `AppShell` com `<Outlet />`. Lição: `/modulos/:moduleSlug/:lessonSlug` → `LessonPage`.',
        },
        {
          kind: SectionKind.Theory,
          title: '<a> vs <Link> — não recarregue a SPA',
          content:
            'Em HTML puro, `<a href="/livros">` pede ao **servidor** uma nova página — na SPA isso **desmonta** o React e recarrega tudo (perde estado, lento).\n\n`<Link to="/livros">` (react-router) muda a **history API** do browser e troca o componente renderizado — **sem** request de HTML.\n\n| | `<a href>` | `<Link to>` |\n| --- | --- | --- |\n| Recarrega HTML | Sim | Não |\n| Preserva state React | Não | Sim |\n| Uso | Links **externos** | Navegação **interna** |\n\n`NavLink` adiciona classe quando a rota está ativa — ideal para menu (Catálogo, Carrinho).\n\n**Espelho:** `AppShell.tsx` usa `<Link to={ROUTES.home}>` no logo; `SidebarNav` com links internos.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Rotas da Estante e layouts aninhados',
          content:
            '**Mapa de rotas sugerido:**\n\n| Path | Página | Params | Dados |\n| --- | --- | --- | --- |\n| `/` | `HomePage` | — | destaques |\n| `/livros` | `CatalogPage` | — | `useBooks` + filtros |\n| `/livros/:id` | `BookDetailPage` | `id` | `getBookById(id)` |\n| `/carrinho` | `CartPage` | — | `useCartContext` |\n| `/checkout` | `CheckoutPage` | — | `navigate` após pedido |\n| `*` | `NotFoundPage` | — | 404 amigável |\n\n**Params:** `const { id = "" } = useParams()` → `getBookById(id)`.\n\n**Layout aninhado (como esta app):**\n\n```tsx\n<Route element={<AppShell />}>\n  <Route path="livros" element={<CatalogPage />} />\n  <Route path="livros/:id" element={<BookDetailPage />} />\n</Route>\n```\n\n`AppShell` = header fixo + `<Outlet />` — só o miolo troca.',
        },
        {
          kind: SectionKind.Theory,
          title: 'useNavigate e rotas 404',
          content:
            '**Navegação programática** — quando o clique não vem de um `<Link>`:\n\n```tsx\nconst navigate = useNavigate()\n\nfunction handleCheckoutSuccess() {\n  navigate("/") // ou navigate(-1) para voltar\n}\n```\n\nCasos: após finalizar pedido, redirect pós-ação.\n\n**404 (`path="*"`):** rota catch-all. Mostre mensagem amigável + link home.\n\n**Espelho:** `NotFoundPage.tsx` nesta app; `Navigate to="/" replace` redireciona `/home` → `/`.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Anchor vs Link',
          content:
            '`<a href="/livros">` recarrega a app inteira. Prefira `<Link to="/livros">` ou `<NavLink>` na navegação interna. Use `<a href="https://...">` só para sites externos.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: rotas do catálogo',
          content:
            '**Cenário:** transformar a Estante em SPA com URLs — espelhando `App.tsx` + `AppShell` desta app.\n\n**Pré-requisitos:** `react-router-dom` instalado; pages criadas.\n\n**Passo a passo:**\n\n1. Envolva o app com `BrowserRouter` em `main.tsx` ou `App.tsx`.\n2. Crie `AppShell` com header (`NavLink` Catálogo/Carrinho) + `<Outlet />`.\n3. Defina rotas: `/`, `/livros`, `/livros/:id`, `/carrinho`, `*` → `NotFoundPage`.\n4. `BookCard`: `<Link to={`/livros/${book.id}`}>` no título ou botão "Ver".\n5. `BookDetailPage`: `useParams` + `getBookById(id)` + botão adicionar.\n6. Teste deep link: cole `/livros/<id>` na barra.\n7. Teste 404: `/rota-inexistente`.\n8. Commit: `feat: add Estante routes with react-router`.\n\n**Se der errado:**\n\n- `useParams` undefined → fora de `BrowserRouter` ou path sem `:id`.\n- Link recarrega tudo → usou `<a href>` em vez de `Link`.\n\n**Checkpoint:** fluxo Home → Catálogo → Detalhe → Carrinho; voltar do browser funciona.',
          code: [
            {
              language: 'tsx',
              caption: 'App.tsx — layout aninhado (espelho desta app)',
              code: `import { BrowserRouter, Route, Routes } from "react-router-dom"
import { AppShell } from "@/components/layout/AppShell"
import { BookDetailPage } from "@/pages/BookDetailPage"
import { CartPage } from "@/pages/CartPage"
import { CatalogPage } from "@/pages/CatalogPage"
import { HomePage } from "@/pages/HomePage"
import { NotFoundPage } from "@/pages/NotFoundPage"

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<HomePage />} />
          <Route path="livros" element={<CatalogPage />} />
          <Route path="livros/:id" element={<BookDetailPage />} />
          <Route path="carrinho" element={<CartPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}`,
            },
            {
              language: 'tsx',
              caption: 'BookDetailPage — useParams',
              code: `import { Link, useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import { getBookById } from "@/services/bookService"
import { useCartContext } from "@/hooks/useCartContext"
import type { Book } from "@/types/book"

export function BookDetailPage() {
  const { id = "" } = useParams()
  const { add } = useCartContext()
  const [book, setBook] = useState<Book | null>(null)

  useEffect(() => {
    getBookById(id).then(setBook)
  }, [id])

  if (!book) return <p>Livro não encontrado.</p>

  return (
    <article>
      <Link to="/livros">← Voltar ao catálogo</Link>
      <h1>{book.title}</h1>
      <button type="button" onClick={() => add(book)}>Adicionar</button>
    </article>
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
      estimatedMinutes: 40,
      summary: 'Prop drilling, Provider, useContext — CartProvider e ThemeProvider na Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Prop drilling e quando Context ajuda',
          content:
            '**Prop drilling** (*prop drilling*) acontece quando um componente intermediário recebe props **só para repassar** a um filho distante — sem usar esses dados.\n\n**Exemplo clássico na Estante:**\n\n```tsx\n// ❌ drilling: Layout e Header não usam itemCount\n<CatalogPage items={items} onAdd={add} />\n  → <AppShell itemCount={items.length}>\n    → <Header itemCount={itemCount}>\n      → <CartButton count={itemCount} />\n```\n\nCom rotas (`/livros`, `/carrinho`, `/livros/:id`) isso vira **frágil** — cada rota precisa receber carrinho de cima.\n\n**Context API** (`createContext`, `Provider`, `useContext`) cria um **canal** na árvore: qualquer descendente do Provider lê o valor sem props intermediárias.\n\n**Bom para (client state):** tema, carrinho entre rotas, locale.\n\n**Ruim para:** todo estado do app num Context gigante; catálogo de livros (→ react-query M9).',
        },
        {
          kind: SectionKind.Theory,
          title: 'Padrão Provider + hook customizado',
          content:
            'O padrão **Provider + hook** evita `useContext` espalhado e dá erro claro fora do Provider.\n\n**Passos:**\n\n1. `const CartContext = createContext<ReturnType<typeof useCart> | null>(null)`\n2. `CartProvider` chama `useCart()` e renderiza `<CartContext.Provider value={cart}>`\n3. `useCartContext()` valida: `if (!value) throw new Error(...)`\n4. Envolva **acima** das rotas:\n\n```tsx\n<ThemeProvider>\n  <CartProvider>\n    <BrowserRouter><App /></BrowserRouter>\n  </CartProvider>\n</ThemeProvider>\n```\n\n**Espelho desta app:** `main.tsx` → `ThemeProvider` → `App`. `AppShell` usa `useTheme()` no header.\n\n**Resultado:** `BookDetailPage` chama `add(book)`; Header mostra `count` — mesmo estado, zero drilling.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Quando NÃO usar Context',
          content:
            'Context resolve **estado de cliente na árvore**. Não substitui tudo.\n\n| Cenário | Ferramenta | Por quê |\n| --- | --- | --- |\n| Carrinho entre rotas | Context + `useCart` | Client state |\n| Tema dark/light | Context | Preferência local |\n| Lista de livros | **react-query** (M9) | Server state; cache |\n| Filtro na CatalogPage | `useBookFilters` local | Não precisa ser global |\n\n**Regra prática:** dados de **API** → service + react-query. Dados que **nascem no browser** (carrinho, tema) → Context ou estado local.\n\n**Anti-padrão:** `BooksProvider` com fetch no Context — no M9 vira `useBooksQuery` sem Provider manual.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Context vs react-query',
          content:
            'Context brilha em **client state** (carrinho, tema). Lista de livros é **server state** — no M9 vai para react-query consumindo o **mesmo** `bookService`. Não duplique fetch no Context.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: CartProvider',
          content:
            '**Cenário:** adicionar livro em `/livros/:id` e ver contador no header em `/livros` — sem prop drilling.\n\n**Pré-requisitos:** `useCart` (lição 4); rotas (lição 5).\n\n**Passo a passo:**\n\n1. Crie `hooks/CartProvider.tsx` com `CartContext`, `CartProvider`, `useCartContext`.\n2. Dentro do Provider, chame `useCart()` e passe no `value`.\n3. Em `main.tsx`, envolva `<App />` com `<CartProvider>` (e `<ThemeProvider>` opcional).\n4. Header: `const { count } = useCartContext()` no badge.\n5. `BookDetailPage`: `const { add } = useCartContext()`.\n6. `CartPage`: `const { items, total } = useCartContext()`.\n7. Teste: add no detalhe → navegar → contador atualizado.\n8. (Opcional) Espelhe `useTheme.tsx` desta app.\n9. Commit: `feat: share cart state with CartProvider`.\n\n**Se der errado:**\n\n- Erro "must be used within CartProvider" → Provider ausente.\n- Carrinho zera ao trocar rota → estado local na page, não no Provider.\n\n**Checkpoint:** itens persistem entre `/livros`, `/livros/:id` e `/carrinho`.',
          code: [
            {
              language: 'tsx',
              caption: 'CartProvider + useCartContext',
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
            {
              language: 'tsx',
              caption: 'useTheme.tsx (espelho — ThemeProvider desta app)',
              code: `const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
  }, [theme])
  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme: () =>
          setTheme((t) => (t === "dark" ? "light" : "dark")),
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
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
      estimatedMinutes: 30,
      summary: 'Inspecionar árvore, props e estado — investigar re-renders do BookCard ao filtrar.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'React DevTools e o workflow de inspeção',
          content:
            'Depuração profissional combina **React DevTools** + **DevTools do browser**. Não adivinhe — **observe** árvore, props e estado.\n\n**Instalação:** extensão React Developer Tools (Chrome, Firefox, Edge). F12 → abas **Components** e **Profiler**.\n\n| Painel | Mostra | Uso na Estante |\n| --- | --- | --- |\n| Árvore | Hierarquia de componentes | Achar `CartProvider`, `BookCard` |\n| Props | Valores recebidos | `book` undefined? → camada de dados |\n| Hooks | Estado de `useState`/`useEffect` | `items` após add |\n| Context | Valores de Providers | `CartContext` compartilhado |\n\n**Browser DevTools:** Console (erros, stack trace); Elements (DOM/Tailwind); Network (M9+).\n\n**Workflow:** reproduza bug → selecione componente → compare props/state antes/depois → trace camada (service → hook → page → component).',
        },
        {
          kind: SectionKind.Theory,
          title: 'Re-renders: normal vs sintoma de bug',
          content:
            '**Re-render** = React recalcula componente porque props, state ou context mudaram.\n\n**Fluxo normal ao filtrar:**\n\n1. `setQuery` em `useBookFilters` → 2. `filtered` recalcula → 3. `BookCard`s re-renderizam.\n\n**Esperado.**\n\n**Sinais de problema:**\n\n- Carrinho **zera** ao filtrar → estado na `CatalogPage`, não no `CartProvider`.\n- Contador **não muda** após add → componente não consome `useCartContext`.\n- **Toda** árvore pisca a cada tecla → Context value recriado inline (otimização futura).\n\n**Profiler:** grave sessão → filtre → veja quem re-renderizou. Use para **entender**, não otimizar cedo demais.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Workflow de debug em 5 passos',
          content:
            '1. **Reproduza** — passos exatos ("filtro ficção → add → contador parado").\n2. **Console** — erro completo; clique arquivo:linha.\n3. **Components** — selecione `CartProvider` ou `CartButton`.\n4. **Compare state** — `items` mudou no Provider mas UI não? → filho não subscreve contexto. `items` não mudou? → handler não chama `add`.\n5. **Fix mínimo** — uma causa, um commit.\n\n**Perguntas-guia:**\n\n- Dado existe no service? (log em `listBooks`)\n- Hook recebeu? (`useBooks` → `books.length`)\n- Page passou prop? (`BookList books={filtered}`)\n- Componente renderiza? (props no DevTools)',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Strict Mode',
          content:
            'No dev, React Strict Mode monta/desmonta efeitos **duas vezes** de propósito. Não é bug da Estante — ajuda a achar efeitos impuros. Compare com produção se na dúvida.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: sessão de debug',
          content:
            '**Cenário:** investigar contador parado ou carrinho que zera ao filtrar.\n\n**Pré-requisitos:** React DevTools; Estante com Provider + rotas + filtros.\n\n**Bug A — contador não atualiza:**\n\n1. DevTools → `CartProvider` → hooks → `items`.\n2. Add livro; `items` deve crescer.\n3. Se cresce mas badge não → `Header` sem `useCartContext`.\n\n**Bug B — carrinho zera ao filtrar:**\n\n1. Add 2 livros; confirme `items` no Provider.\n2. Filtre; se `items` zera → estado na page, não no Provider.\n3. Mova para `CartProvider` (lição 6).\n\n**Profiler (opcional):** Record → filtre → veja `BookCard` (ok) vs `AppShell` inteiro (investigar).\n\n**Documente:** README 2–3 linhas com causa + fix.\n\n**Commit:** `fix: keep cart state in CartProvider` ou `docs: debug session M8`.\n\n**Checkpoint:** explica bug citando **evidência** do DevTools.',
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
      estimatedMinutes: 40,
      summary:
        'Composição, presentational vs container, children — BookList + BookCard no milestone M8.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Composição em vez de configuração infinita',
          content:
            'Componentes escalam mal com **prop explosion** (`showBadge`, `isPromo`, `compact`…) ou **arquivo monstro**.\n\n**Composição** (*composition*) troca booleanas por **aninhamento** — padrão shadcn/ui do M7:\n\n```tsx\n<Card>\n  <CardHeader><CardTitle>{book.title}</CardTitle></CardHeader>\n  <CardContent>...</CardContent>\n</Card>\n```\n\n**`children`** — o pai injeta conteúdo; o filho define slot:\n\n```tsx\nfunction Panel({ children }: { children: React.ReactNode }) {\n  return <section className="rounded-lg border p-4">{children}</section>\n}\n```\n\n**Presentational vs Container:**\n\n| Tipo | Sabe de dados? | Exemplo |\n| --- | --- | --- |\n| Presentational | Não — só props | `BookCard`, `FilterBar` |\n| Container leve | Mapeia listas | `BookList` |\n| Page | Hooks, services | `CatalogPage` |\n\n**Espelho:** `LessonSections.tsx` renderiza por `section.kind`; `LessonPage` orquestra.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Controlados, limites e checklist do BookCard',
          content:
            '**Componentes controlados** (M6): `FilterBar` recebe `value={query}` e `onChange` da page — não guarda estado próprio se a page precisa sincronizar.\n\n**Quando extrair?** Segunda repetição real; bloco com responsabilidade única.\n\n**Quando NÃO?** YAGNI; wrapper de uma linha.\n\n**Checklist BookCard saudável (M8):**\n\n- [ ] Recebe `book` + callbacks por props\n- [ ] Zero import de `bookService`\n- [ ] Pode usar `Link` — ok\n- [ ] Tailwind/shadcn M7 preservado\n\nCom pages + components + hooks + services + router + context, você fecha o **milestone M8** — pronto para M9 (react-query).',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'A app de ensino como espelho',
          content:
            'Abra `LessonPage.tsx` + `LessonSections.tsx` + `Exercises.tsx`: page orquestra hooks; seções renderizam por `kind`; exercícios isolam interatividade. Replique na Estante: `CatalogPage` + `BookList` + `BookCard`.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: BookList presentational',
          content:
            '**Cenário:** fechar catálogo com composição clara — milestone M8.\n\n**Pré-requisitos:** lições 1–7 aplicadas.\n\n**Passo a passo:**\n\n1. Crie `components/books/BookList.tsx` — `books.map` → `BookCard`; empty state.\n2. `FilterBar` controlado: props `query`, `category`, handlers.\n3. `CatalogPage`: hooks + Context + composição apenas.\n4. Audit `BookCard`: sem `bookService`; no máximo `Link`.\n5. README: mapa de pastas + fluxo de rotas + `npm run dev`.\n6. `npm run build` verde.\n7. Commit milestone: `feat: Estante layered architecture pages hooks services`.\n\n**Se der errado:**\n\n- `BookList` fetcha → mova para `useBooks`.\n- Filtro desincronizado → `FilterBar` controlado pela page.\n\n**Checkpoint:** tour Home → Catálogo → Detalhe → Carrinho; carrinho persiste; `BookCard` presentational.',
          code: [
            {
              language: 'tsx',
              caption: 'BookList (presentational)',
              code: `import { BookCard } from "@/components/books/BookCard"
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
            {
              language: 'tsx',
              caption: 'CatalogPage — container magro',
              code: `export function CatalogPage() {
  const { books, loading, error } = useBooks()
  const { filtered, query, setQuery, category, setCategory } = useBookFilters(books)
  const { add } = useCartContext()

  if (loading) return <p>Carregando...</p>
  if (error) return <p>{error}</p>

  return (
    <div className="space-y-6">
      <FilterBar
        query={query}
        category={category}
        onQueryChange={setQuery}
        onCategoryChange={setCategory}
      />
      <BookList books={filtered} onAdd={add} />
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
            '**Integrando o M8 — milestone da Estante**\n\nA Estante passa a espelhar esta base de ensino em **camadas**:\n\n| Peça Estante | Peça desta app | Lição |\n| --- | --- | --- |\n| `CatalogPage` | `LessonPage` | orquestração |\n| `BookList` / `BookCard` | `LessonSections` | UI composta |\n| `useBooks` | `useLessonQuery` | hooks |\n| `bookService` | `contentService` | services |\n| `data/books.ts` | `data/module-*.ts` | dados |\n| `AppShell` + rotas | `AppShell` + `App.tsx` | router |\n| `CartProvider` | `ThemeProvider` | context |\n\n**Tour final (15 min):**\n\n1. `/` → `/livros` → `/livros/:id` → add → `/carrinho`.\n2. Filtre; carrinho intacto.\n3. DevTools → `CartProvider` → `items` coerente.\n4. Grep: `bookService` **fora** de `BookCard`.\n5. Compare README Estante vs mapa desta app.\n\n**Próximo (M9):** `useBooks` → `useQuery({ queryFn: listBooks })` — **mesmo** service.\n\n**Checkpoint milestone:** build verde; README com diagrama; fluxo navegável; UI M7 preservada.',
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
