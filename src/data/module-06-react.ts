import {
  CalloutVariant,
  ExerciseType,
  LessonLevel,
  ReferenceSource,
  SectionKind,
} from '@/enums/content'
import type { Module } from '@/types/content'

export const module06React: Module = {
  id: 'm6',
  slug: 'react-fundamentos',
  order: 6,
  title: 'React: Fundamentos',
  description:
    'Componentes, props, estado e efeitos — catálogo da Estante em React + TypeScript.',
  milestone:
    'Catálogo da Estante em React + TypeScript com filtros e carrinho básico (mesma ideia do M4, agora declarativa).',
  lessons: [
    {
      id: 'm6-l1',
      slug: 'ambiente-e-render',
      order: 1,
      title: 'Ambiente e render',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 25,
      summary:
        'Vite, main.tsx, JSX e o mapa das pastas/arquivos — bootstrap do app React da Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Por que React (depois do DOM manual)',
          content:
            'No M4 você montou a Estante com `createElement`, `innerHTML` e `renderCart` à mão. Funciona — e ensina o modelo mental. Em produtos reais, isso escala mal: cada mudança de estado exige re-sincronizar o DOM.\n\n**React** é uma biblioteca para construir UI com **componentes** e um modelo **declarativo**: você descreve *como a tela deve parecer* para um dado estado; o React atualiza o DOM por você.\n\nNo mercado, o combo padrão é **Vite + React + TypeScript** — exatamente o que esta base de ensino usa.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Vite, main.tsx e o primeiro render',
          content:
            '**Vite** — ferramenta de build/dev server rápida. `npm create vite@latest` com template React+TS gera o projeto.\n\n**Ponto de entrada:**\n\n1. `index.html` na raiz tem `<div id="root"></div>` e carrega `/src/main.tsx`.\n2. `main.tsx` chama `createRoot(...).render(<App />)`.\n3. `App.tsx` é o componente raiz (rotas/layout depois).\n\n**JSX** — sintaxe que parece HTML dentro do JS/TS. Compila para chamadas React. Regras rápidas: um retorno com um “pai” (ou fragment `<>...</>`); `className` em vez de `class`; expressões em `{ }`.\n\nIsso conecta ao M0.5: pastas `src/`, `public/`, `package.json`, etc.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Mapa das pastas (tour rápido)',
          content:
            '- `package.json` — scripts `dev`/`build` e dependências\n- `src/main.tsx` — entrada\n- `src/App.tsx` — raiz da UI\n- `src/components/` — peças reutilizáveis\n- `src/types/` — Book, CartItem (do M5)\n- `public/` — estáticos crus\n\nAprofunde no M8; agora basta achar o caminho.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: criar o app Vite',
          content:
            '**Cenário:** a Estante sai do HTML estático+JS e vira SPA React (pode ser pasta nova `estante-app/` ao lado de `web/`, ou migração — documente a escolha).\n\n**Passo a passo:**\n\n1. `npm create vite@latest estante-app -- --template react-ts`\n2. `cd estante-app` → `npm install` → `npm run dev`\n3. Abra a URL do terminal; confirme a tela padrão do Vite.\n4. Abra `src/main.tsx` e `src/App.tsx`; localize `createRoot` e o JSX.\n5. Troque o texto do `App` para `"Estante — catálogo"` e salve — HMR atualiza.\n6. Copie/adapte `types` do M5 para `src/types/`.\n7. Commit: `chore: bootstrap Estante React Vite TypeScript`.\n\n**Checkpoint:** `npm run dev` sobe; você aponta root, main e App.\n\n**Erro comum:** abrir o `index.html` antigo da pasta `web/` achando que é o React — são pipelines diferentes.',
          code: [
            {
              language: 'tsx',
              caption: 'main.tsx (essência)',
              code: `import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App"
import "./index.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
)`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm6-l1-q1',
          type: ExerciseType.Quiz,
          question: 'Qual arquivo normalmente chama createRoot e renderiza o App?',
          options: [
            { id: 'a', text: 'package.json', correct: false },
            { id: 'b', text: 'src/main.tsx', correct: true },
            { id: 'c', text: '.gitignore', correct: false },
            { id: 'd', text: 'README.md', correct: false },
          ],
          explanation: 'main.tsx é o entry point do React no template Vite.',
        },
        {
          id: 'm6-l1-c1',
          type: ExerciseType.Code,
          statement:
            'No JSX, qual atributo substitui a palavra class do HTML? Digite só o nome do atributo.',
          expectedAnswer: 'className',
          hint: 'camelCase.',
          solution: 'className\n\nPorque class é palavra reservada em JS.',
        },
        {
          id: 'm6-l1-p1',
          type: ExerciseType.Proposed,
          statement:
            'Crie o Vite React-TS da Estante, rode o dev server, atualize o App com o nome Estante e documente no README a estrutura de pastas. Commit.',
          checklist: [
            'Projeto Vite criado',
            'npm run dev ok',
            'App com título Estante',
            'README com mapa de pastas',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'React — Quick Start',
          url: 'https://react.dev/learn',
          source: ReferenceSource.React,
        },
        {
          label: 'Vite — Getting Started',
          url: 'https://vite.dev/guide/',
          source: ReferenceSource.Other,
        },
      ],
    },
    {
      id: 'm6-l2',
      slug: 'componentizacao',
      order: 2,
      title: 'Componentização e props',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 26,
      summary:
        'Componentes de função, props tipadas e composição — BookCard, Navbar e PriceTag da Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Componente = função que devolve UI',
          content:
            'Um **componente** React é uma função (PascalCase) que retorna JSX.\n\n**Props** (*properties*) são a entrada do componente — como parâmetros. Em TS, tipamos com um type/interface.\n\n**Composição:** montar telas com peças menores (`Navbar` + `BookCard` + `PriceTag`) em vez de um `App` monstro.\n\n**`children`:** conteúdo entre as tags de abertura/fechamento — útil para layouts.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Dica de mercado',
          content:
            'Um componente, uma responsabilidade. `BookCard` mostra um livro; não busca API e não gerencia o carrinho inteiro.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: BookCard e PriceTag',
          content:
            '**Cenário:** quebrar o card do M4 em componentes tipados.\n\n**Passo a passo:**\n\n1. Crie `src/components/PriceTag.tsx` e `BookCard.tsx`.\n2. Use os tipos do bloco abaixo.\n3. Em `App.tsx`, renderize um `BookCard` com um livro mock.\n4. Confirme visualmente título, autor e preço.\n5. Commit: `feat: add BookCard and PriceTag components`.\n\n**Checkpoint:** mudar só `PriceTag` afeta todos os cards que o usam.\n\n**Erro comum:** componente em camelCase (`bookCard`) — React exige PascalCase para componentes.',
          code: [
            {
              language: 'tsx',
              caption: 'PriceTag + BookCard',
              code: `import type { Book } from "../types"

type PriceTagProps = { price: number }

export function PriceTag({ price }: PriceTagProps) {
  const label = price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
  return <span className="price-tag">{label}</span>
}

type BookCardProps = { book: Book }

export function BookCard({ book }: BookCardProps) {
  return (
    <article className="book-card">
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <PriceTag price={book.price} />
    </article>
  )
}`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm6-l2-q1',
          type: ExerciseType.Quiz,
          question: 'Como devem se chamar os componentes React?',
          options: [
            { id: 'a', text: 'camelCase (bookCard)', correct: false },
            { id: 'b', text: 'PascalCase (BookCard)', correct: true },
            { id: 'c', text: 'snake_case (book_card)', correct: false },
            { id: 'd', text: 'kebab-case (book-card)', correct: false },
          ],
          explanation: 'Componentes usam PascalCase — convenção do React e do mercado.',
        },
        {
          id: 'm6-l2-p1',
          type: ExerciseType.Proposed,
          statement:
            'Crie Navbar, BookCard e PriceTag tipados. Renderize 1–2 cards no App. Commit.',
          checklist: [
            'Três componentes',
            'Props tipadas com Book',
            'Visíveis no App',
            'Commit',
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
          label: 'React — Passing Props',
          url: 'https://react.dev/learn/passing-props-to-a-component',
          source: ReferenceSource.React,
        },
      ],
    },
    {
      id: 'm6-l3',
      slug: 'listas-e-condicional',
      order: 3,
      title: 'Listas com .map() e renderização condicional',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 24,
      summary:
        'key, &&, ternário e early return — lista de livros, vazio e badge Esgotado na Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Listas: o .map que você já conhece',
          content:
            'No JSX, listas vêm de `.map` sobre arrays — igual ao M3, agora devolvendo elementos:\n\n`{books.map((book) => <BookCard key={book.title} book={book} />)}`\n\n**`key`:** identidade estável para o React reconciliar a lista. Prefira id único; título só se for único no dataset.\n\n**Condicional:**\n\n- `condition && <X />` — renderiza X se condition for verdadeira\n- `condition ? <A /> : <B />` — escolha entre dois\n- **early return** no componente: `if (!book) return null`',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Atenção',
          content:
            'Nunca use índice do array como `key` se a lista reordena/filtra — bugs sutis de estado. Na Estante, use um `id` no Book se puder.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: BookList com vazio e esgotado',
          content:
            '**Cenário:** grade completa + mensagem se filtro zerar + badge se `!inStock`.\n\n**Passo a passo:**\n\n1. Crie `BookList` que recebe `books: Book[]`.\n2. Early return / condicional para lista vazia.\n3. No `BookCard`, mostre badge “Esgotado” com `!book.inStock && ...`.\n4. Teste com um livro `inStock: false` e com array filtrado vazio.\n5. Commit: `feat: render book list with empty and sold-out states`.\n\n**Checkpoint:** três estados visuais distintos — lista, vazio, esgotado.',
          code: [
            {
              language: 'tsx',
              caption: 'BookList',
              code: `import type { Book } from "../types"
import { BookCard } from "./BookCard"

type BookListProps = { books: Book[] }

export function BookList({ books }: BookListProps) {
  if (books.length === 0) {
    return <p className="empty-state">Nenhum livro encontrado.</p>
  }

  return (
    <section className="book-grid">
      {books.map((book) => (
        <BookCard key={book.title} book={book} />
      ))}
    </section>
  )
}`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm6-l3-q1',
          type: ExerciseType.Quiz,
          question: 'Para que serve a prop key em listas?',
          options: [
            { id: 'a', text: 'Estilizar o CSS', correct: false },
            {
              id: 'b',
              text: 'Ajudar o React a identificar cada item ao atualizar a lista',
              correct: true,
            },
            { id: 'c', text: 'Substituir o TypeScript', correct: false },
            { id: 'd', text: 'Fazer fetch na API', correct: false },
          ],
          explanation: 'key é identidade de reconciliação, não estilo.',
        },
        {
          id: 'm6-l3-p1',
          type: ExerciseType.Proposed,
          statement:
            'Implemente BookList com empty state e badge Esgotado no BookCard. Commit.',
          checklist: [
            'map com key',
            'Estado vazio',
            'Badge condicional',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'React — Rendering Lists',
          url: 'https://react.dev/learn/rendering-lists',
          source: ReferenceSource.React,
        },
        {
          label: 'React — Conditional Rendering',
          url: 'https://react.dev/learn/conditional-rendering',
          source: ReferenceSource.React,
        },
      ],
    },
    {
      id: 'm6-l4',
      slug: 'eventos-react',
      order: 4,
      title: 'Eventos no React',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 24,
      summary:
        'onClick, onChange, onSubmit e handlers tipados — busca, categoria e adicionar ao carrinho.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Eventos sintéticos (parecidos com o DOM)',
          content:
            'No React você usa `onClick`, `onChange`, `onSubmit` em camelCase — não `addEventListener` direto no JSX.\n\nHandlers recebem o evento tipado, ex.: `React.ChangeEvent<HTMLSelectElement>`.\n\n**Passar handlers via props:** o pai define `onAdd(book)` e o `BookCard` só chama no clique — o card continua “burro” (só UI), o pai manda na regra. Isso ecoa a separação do M4 (render vs estado).',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Dica',
          content:
            'Em forms, `onSubmit` + `event.preventDefault()` evita reload — igual ao M4.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: botão Adicionar',
          content:
            '**Cenário:** BookCard recebe `onAdd` e dispara ao clicar.\n\n**Passo a passo:**\n\n1. Estenda `BookCardProps` com `onAdd: (book: Book) => void`.\n2. Botão chama `onAdd(book)`.\n3. No App (por enquanto), `onAdd` pode só `console.log`.\n4. Na próxima lição, liga no `useState` do carrinho.\n5. Commit: `feat: add onAdd handler to BookCard`.\n\n**Checkpoint:** clique loga o livro sem o card conhecer o array `cart`.',
          code: [
            {
              language: 'tsx',
              caption: 'Handler via props',
              code: `type BookCardProps = {
  book: Book
  onAdd: (book: Book) => void
}

export function BookCard({ book, onAdd }: BookCardProps) {
  return (
    <article className="book-card">
      <h3>{book.title}</h3>
      <button type="button" onClick={() => onAdd(book)}>
        Adicionar ao carrinho
      </button>
    </article>
  )
}`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm6-l4-q1',
          type: ExerciseType.Quiz,
          question: 'Onde deve viver a lógica de “adicionar ao carrinho”, em geral?',
          options: [
            { id: 'a', text: 'Só dentro do CSS', correct: false },
            {
              id: 'b',
              text: 'No componente pai que guarda o estado (via handler passado por props)',
              correct: true,
            },
            { id: 'c', text: 'Obrigatoriamente no PriceTag', correct: false },
            { id: 'd', text: 'No package.json', correct: false },
          ],
          explanation:
            'UI burra + pai inteligente com estado é o padrão que escala (e prepara Context depois).',
        },
        {
          id: 'm6-l4-p1',
          type: ExerciseType.Proposed,
          statement:
            'Ligue onClick de adicionar e onChange de um select de categoria (mesmo que só console.log). Commit.',
          checklist: [
            'onAdd no BookCard',
            'onChange no select',
            'Tipagem dos eventos',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'React — Responding to Events',
          url: 'https://react.dev/learn/responding-to-events',
          source: ReferenceSource.React,
        },
      ],
    },
    {
      id: 'm6-l5',
      slug: 'usestate',
      order: 5,
      title: 'useState',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 28,
      summary:
        'Estado, imutabilidade e lifting state — filtros e carrinho da Estante em React.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Estado: a fonte da verdade (de novo)',
          content:
            'No M4 o array `cart` era a verdade e `renderCart` pintava o DOM. No React, **`useState`** guarda essa verdade e o React re-renderiza o componente quando ela muda.\n\n`const [cart, setCart] = useState<CartItem[]>([])`\n\n**Imutabilidade:** não faça `cart.push(...)`. Crie novo array: `setCart([...cart, item])` ou use função updater `setCart((current) => ...)`.\n\n**Lifting state up:** estado compartilhado sobe para o ancestral comum (ex.: categoria + lista no `CatalogPage`).',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Leve isto adiante',
          content:
            'Se você entendeu “mudou o array → chama render” no M4, `useState` é o mesmo contrato com ergonomia.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: categoria + carrinho',
          content:
            '**Cenário:** select filtra a lista; botão adiciona ao carrinho — tudo com estado.\n\n**Passo a passo:**\n\n1. No componente de catálogo, `useState` para `category` e `cart`.\n2. Derive `visibleBooks` com filter (pode ser na renderização).\n3. `onChange` do select → `setCategory`.\n4. `onAdd` → `setCart` imutável (reaproveite a lógica do `addToCart` tipado do M5).\n5. Mostre `cart.length` no header.\n6. Commit: `feat: catalog filters and cart state with useState`.\n\n**Checkpoint:** filtrar e adicionar atualizam a UI sem `querySelector`.\n\n**Erro comum:** mutar o array e chamar `setCart(cart)` — React pode não re-renderizar.',
          code: [
            {
              language: 'tsx',
              caption: 'Estado do catálogo (essência)',
              code: `const [category, setCategory] = useState<Category | "">("")
const [cart, setCart] = useState<CartItem[]>([])

const visibleBooks =
  category === ""
    ? books
    : books.filter((book) => book.category === category)

function handleAdd(book: Book) {
  setCart((current) => addToCart([...current], book, 1))
}`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm6-l5-q1',
          type: ExerciseType.Quiz,
          question: 'Por que evitamos cart.push ao atualizar estado?',
          options: [
            { id: 'a', text: 'Porque push é ilegal em JavaScript', correct: false },
            {
              id: 'b',
              text: 'Porque precisamos de um novo valor (imutabilidade) para o React detectar a mudança',
              correct: true,
            },
            { id: 'c', text: 'Porque TypeScript proíbe arrays', correct: false },
            { id: 'd', text: 'Porque o Vite não aceita push', correct: false },
          ],
          explanation: 'Mutação in-place não cria novo reference/value confiável para re-render.',
        },
        {
          id: 'm6-l5-c1',
          type: ExerciseType.Code,
          statement:
            'Complete: const [cart, setCart] = useState<____>([])',
          expectedAnswer: 'CartItem[]',
          hint: 'Tipo do array do carrinho.',
          solution: 'CartItem[]\n\nconst [cart, setCart] = useState<CartItem[]>([])',
        },
        {
          id: 'm6-l5-p1',
          type: ExerciseType.Proposed,
          statement:
            'Implemente filtro por categoria e carrinho com useState. Contador no header. Commit.',
          checklist: [
            'category e cart em useState',
            'Filtro funcional',
            'Add imutável',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'React — State: A Component Memory',
          url: 'https://react.dev/learn/state-a-components-memory',
          source: ReferenceSource.React,
        },
        {
          label: 'React — Sharing State Between Components',
          url: 'https://react.dev/learn/sharing-state-between-components',
          source: ReferenceSource.React,
        },
      ],
    },
    {
      id: 'm6-l6',
      slug: 'useeffect',
      order: 6,
      title: 'useEffect',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 26,
      summary:
        'Efeitos, dependências e cleanup — carregar livros ao montar e sincronizar o título da aba.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Efeitos: sincronizar com o mundo externo',
          content:
            '**`useEffect`** roda *depois* do paint, para efeitos colaterais: fetch, subscriptions, alterar `document.title`.\n\n```ts\nuseEffect(() => {\n  // efeito\n  return () => {\n    // cleanup opcional\n  }\n}, [deps])\n```\n\n**Array de dependências:**\n\n- `[]` — montou (e cleanup no unmount)\n- `[category]` — quando category muda\n- omitir (evitar) — roda todo render\n\n**Erros comuns:** fetch sem cancelar/ignorar resposta antiga; colocar objeto novo nas deps a cada render; usar effect para “calcular” algo que poderia ser derivado na renderização.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Atenção',
          content:
            'Se o valor pode ser calculado a partir do estado/props durante o render, não precisa de useEffect. Effect é para sincronizar com sistemas externos.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: carregar books e título da aba',
          content:
            '**Cenário:** ao abrir o catálogo, buscar JSON/mock; título da aba mostra a categoria.\n\n**Passo a passo:**\n\n1. `useState` para `books` e `loading`/`error`.\n2. `useEffect` com `[]` chama `fetchBooks` (do M3/M5 adaptado).\n3. Outro effect (ou o mesmo, separado por clareza) atualiza `document.title` quando `category` muda.\n4. Trate loading e erro na UI.\n5. Commit: `feat: load books with useEffect`.\n\n**Checkpoint:** refresh da página dispara o load; mudar filtro atualiza o title.\n\n**Erro comum:** esquecer deps e ficar com title desatualizado — ou incluir deps demais e loop infinito.',
          code: [
            {
              language: 'tsx',
              caption: 'Effects do catálogo',
              code: `useEffect(() => {
  let cancelled = false

  async function load() {
    setLoading(true)
    const data = await fetchBooks()
    if (!cancelled) {
      setBooks(data)
      setLoading(false)
    }
  }

  load()
  return () => {
    cancelled = true
  }
}, [])

useEffect(() => {
  document.title = category
    ? "Estante — " + category
    : "Estante — catálogo"
}, [category])`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm6-l6-q1',
          type: ExerciseType.Quiz,
          question: 'useEffect com array de dependências vazio ([]) roda quando?',
          options: [
            { id: 'a', text: 'A cada tecla digitada sempre', correct: false },
            {
              id: 'b',
              text: 'Após a montagem (e cleanup no unmount)',
              correct: true,
            },
            { id: 'c', text: 'Nunca', correct: false },
            { id: 'd', text: 'Só no CSS', correct: false },
          ],
          explanation: '[] = montar uma vez (modo Strict pode montar 2x em dev — conhecido).',
        },
        {
          id: 'm6-l6-p1',
          type: ExerciseType.Proposed,
          statement:
            'Carregue livros com useEffect e sincronize document.title com o filtro. Commit.',
          checklist: [
            'Fetch no mount',
            'Loading/erro tratados',
            'Title sincronizado',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'React — Synchronizing with Effects',
          url: 'https://react.dev/learn/synchronizing-with-effects',
          source: ReferenceSource.React,
        },
        {
          label: 'React — You Might Not Need an Effect',
          url: 'https://react.dev/learn/you-might-not-need-an-effect',
          source: ReferenceSource.React,
        },
      ],
    },
    {
      id: 'm6-l7',
      slug: 'formularios',
      order: 7,
      title: 'Formulários controlados',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 28,
      summary:
        'Inputs controlados, validação e feedback — busca avançada / checkout simplificado da Estante [INT].',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Controlado = React é a fonte do valor',
          content:
            'Input **controlado:** `value={query}` + `onChange` que faz `setQuery`.\nO estado React manda; o DOM só exibe.\n\n**Não controlado:** `ref` + ler o valor no submit — útil às vezes; no início prefira controlado para entender o fluxo.\n\n**Validação:** derive erros do estado (`if (!email.includes("@"))`); mostre mensagem; desabilite o submit.\n**Feedback:** estados `idle | submitting | success | error`.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Dica',
          content:
            'Um estado por campo, ou um objeto `form` — comece simples (query + email separados) antes de bibliotecas (React Hook Form etc.).',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: busca + newsletter',
          content:
            '**Cenário:** campo de busca filtra por título; form de newsletter valida e-mail.\n\n**Passo a passo:**\n\n1. `useState` para `query`.\n2. Filtre `visibleBooks` também por `title` (além da categoria).\n3. Form newsletter: `email`, `status`; `preventDefault` no submit.\n4. Validação simples; mensagem de sucesso.\n5. Commit: `feat: controlled search and newsletter forms`.\n\n**Checkpoint:** digitar na busca atualiza a lista a cada tecla; e-mail inválido não “envia”.',
          code: [
            {
              language: 'tsx',
              caption: 'Busca controlada',
              code: `const [query, setQuery] = useState("")

// ... dentro do JSX:
<label htmlFor="search">Buscar</label>
<input
  id="search"
  value={query}
  onChange={(event) => setQuery(event.target.value)}
  placeholder="Título do livro"
/>`,
            },
          ],
        },
        {
          kind: SectionKind.Integration,
          title: 'Integrando o que você já sabe — do DOM manual ao React',
          integrates: ['DOM', 'JavaScript', 'TypeScript', 'React'],
          content:
            'O milestone M6 é a **mesma Estante do M4**, reescrita com o modelo React:\n\n| M4 (DOM) | M6 (React) |\n| --- | --- |\n| `cart` + `renderCart()` | `useState` + JSX |\n| `addEventListener` | `onClick` / `onChange` |\n| `createElement` | `<BookCard />` |\n| tipos no M5 soltos | props e state tipados |\n\n**Passo a passo do milestone:**\n\n1. Catálogo lista livros (mock ou fetch).\n2. Filtro por categoria + busca por título.\n3. Adicionar ao carrinho com contador.\n4. (Opcional) mini form de newsletter controlado.\n5. README: como rodar `npm run dev`.\n6. PR: `feat: Estante catalog in React with filters and cart`.\n\n**Checkpoint:** um colega compara mentalmente M4 vs M6 e reconhece o mesmo fluxo de negócio.\n\n**Próximo (M7):** a mesma UI ganha Tailwind + shadcn + lucide — sem mudar a lógica de estado.',
        },
      ],
      exercises: [
        {
          id: 'm6-l7-q1',
          type: ExerciseType.Quiz,
          question: 'O que torna um input “controlado” no React?',
          options: [
            { id: 'a', text: 'Estar dentro de um arquivo CSS', correct: false },
            {
              id: 'b',
              text: 'Ter value ligado ao state e onChange atualizando esse state',
              correct: true,
            },
            { id: 'c', text: 'Não ter label', correct: false },
            { id: 'd', text: 'Usar apenas innerHTML', correct: false },
          ],
          explanation: 'Controlado = React manda no value via estado.',
        },
        {
          id: 'm6-l7-p1',
          type: ExerciseType.Proposed,
          statement:
            'Finalize o milestone M6: catálogo React+TS com filtros, busca, carrinho básico, README e PR mergeado.',
          checklist: [
            'Filtro + busca',
            'Carrinho com useState',
            'Form controlado (busca ou newsletter)',
            'README com npm run dev',
            'PR mergeado',
          ],
        },
      ],
      references: [
        {
          label: 'React — Sharing State (forms patterns)',
          url: 'https://react.dev/learn/sharing-state-between-components',
          source: ReferenceSource.React,
        },
        {
          label: 'React — `<input>`',
          url: 'https://react.dev/reference/react-dom/components/input',
          source: ReferenceSource.React,
        },
      ],
    },
  ],
}
