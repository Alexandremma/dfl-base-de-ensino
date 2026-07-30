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
      estimatedMinutes: 35,
      summary:
        'Vite, main.tsx, JSX e o mapa das pastas/arquivos — bootstrap do app React da Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Por que React (depois do DOM manual)',
          content:
            'No M4 você montou a Estante com `createElement`, `innerHTML` e `renderCart` à mão. Funciona — e ensina o modelo mental de que **existe um estado** (array `cart`, lista de livros) e **a UI é uma função desse estado**. O problema aparece quando o app cresce: cada mudança exige re-sincronizar o DOM manualmente — buscar elementos, atualizar texto, recriar nós, evitar listeners duplicados.\n\n**React** é uma biblioteca para construir **UI (User Interface — interface do usuário)** com **componentes** reutilizáveis e um modelo **declarativo**: você descreve *como a tela deve parecer* para um dado estado; o React compara com a versão anterior e atualiza só o que mudou no DOM real.\n\n| M4 (imperativo) | M6 (declarativo) |\n| --- | --- |\n| `cart.push(...)` depois chama `renderCart()` | `setCart(...)` e o JSX re-renderiza sozinho |\n| Você diz *como* mudar cada nó | Você diz *como deve ficar* |\n| Escala mal com muitas peças | Composição de componentes escala melhor |\n\nNo mercado, o combo padrão é **Vite + React + TypeScript** — exatamente o que esta base de ensino usa. Você não precisa memorizar a implementação interna do React agora; precisa entender o contrato: **estado muda → componente re-renderiza → DOM reflete o novo estado**.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Vite e a estrutura do projeto',
          content:
            '**Vite** — ferramenta de build e dev server extremamente rápida. Em dev, serve módulos ES nativos; em produção, empacota com Rollup. O comando `npm create vite@latest` gera um projeto pronto com hot reload (**HMR — Hot Module Replacement**).\n\n**Mapa mental das pastas (template React + TS):**\n\n| Pasta/arquivo | Papel |\n| --- | --- |\n| `index.html` | HTML mínimo na raiz; contém `<div id="root">` |\n| `src/main.tsx` | Ponto de entrada JS — monta o React no DOM |\n| `src/App.tsx` | Componente raiz da aplicação |\n| `src/components/` | Peças reutilizáveis (BookCard, Navbar…) |\n| `src/types/` | Tipos TypeScript (Book, CartItem do M5) |\n| `public/` | Arquivos estáticos servidos sem processamento |\n| `package.json` | Scripts (`dev`, `build`) e dependências |\n\nIsso conecta ao M0.5: você já viu `npm install`, `npm run dev` e a ideia de `src/` vs `public/`. Agora o `src/` abriga componentes React em vez de um único `script.js`.',
        },
        {
          kind: SectionKind.Theory,
          title: 'JSX: HTML dentro do JavaScript',
          content:
            '**JSX** — extensão de sintaxe que parece HTML dentro de JS/TS. Não roda direto no browser: o Vite (via esbuild/SWC) **compila** JSX em chamadas `React.createElement(...)`.\n\n```tsx\n// O que você escreve:\n<h1>Estante</h1>\n\n// O que vira (simplificado):\nReact.createElement("h1", null, "Estante")\n```\n\n**Regras que evitam 90% dos erros de iniciante:**\n\n1. **Um elemento pai por retorno** — ou use fragment `<>...</>` sem criar div extra.\n2. **`className`** em vez de `class` (palavra reservada em JS).\n3. **Expressões JS** dentro de `{ chaves }` — variáveis, chamadas, ternários.\n4. **Tags fechadas** — `<input />`, `<img />` (self-closing).\n5. **Atributos em camelCase** — `onClick`, `htmlFor`, `tabIndex`.\n\n```tsx\nconst title = "Estante — catálogo"\n\nexport function App() {\n  return (\n    <main className="app">\n      <h1>{title}</h1>\n      <p>{2 + 2} livros em promoção</p>\n    </main>\n  )\n}\n```\n\nJSX não é template engine separado — é açúcar sintático sobre JavaScript. Por isso você pode usar `.map`, condicionais e funções normalmente dentro das chaves.',
        },
        {
          kind: SectionKind.Theory,
          title: 'main.tsx e o primeiro render',
          content:
            'O fluxo de bootstrap do app React segue três passos claros:\n\n1. **`index.html`** — o browser carrega a página; existe `<div id="root"></div>` vazio.\n2. **`main.tsx`** — importa React, importa `App`, chama `createRoot(elemento).render(<App />)`.\n3. **`App.tsx`** — retorna JSX; React pinta essa árvore dentro de `#root`.\n\n**`createRoot`** (React 18+) substitui o antigo `ReactDOM.render`. **`StrictMode`** em dev monta componentes duas vezes de propósito para expor efeitos colaterais — não é bug, é ferramenta de diagnóstico.\n\nQuando você salva um arquivo durante `npm run dev`, o Vite recarrega o módulo alterado (**HMR**). Mudar texto no `App` atualiza a tela em milissegundos, sem refresh manual — produtividade real no dia a dia.\n\n**O que levar:** saiba localizar `index.html` → `main.tsx` → `App.tsx`. Todo feature novo da Estante eventualmente aparece nessa cadeia ou em componentes importados pelo `App`.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Mapa das pastas (tour rápido)',
          content:
            '- `package.json` — scripts `dev`/`build` e dependências (`react`, `react-dom`)\n- `src/main.tsx` — entrada; único lugar que chama `createRoot`\n- `src/App.tsx` — raiz da UI (layout/rotas depois)\n- `src/components/` — peças reutilizáveis da Estante\n- `src/types/` — Book, CartItem (herdados/adaptados do M5)\n- `public/` — favicon, imagens estáticas\n\nAprofunde arquitetura no M8; agora basta saber onde cada tipo de arquivo mora.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: criar o app Vite',
          content:
            '**Cenário:** a Estante sai do HTML estático + JS vanilla (M4) e vira uma **SPA (Single Page Application — aplicação de página única)** em React. Você pode criar pasta nova `estante-app/` ao lado de `web/`, ou migrar gradualmente — documente a escolha no README.\n\n**Pré-requisitos:** Node.js instalado (M0.5); terminal aberto na pasta do monorepo ou onde guardará o projeto; editor com suporte a TSX.\n\n**Passo a passo:**\n\n1. `npm create vite@latest estante-app -- --template react-ts`\n2. `cd estante-app` → `npm install` → `npm run dev`\n3. Abra a URL exibida no terminal (geralmente `http://localhost:5173`); confirme a tela padrão do Vite.\n4. Abra `index.html`, `src/main.tsx` e `src/App.tsx`; trace o caminho root → createRoot → App.\n5. Troque o conteúdo do `App` para exibir `"Estante — catálogo"` e salve — observe o HMR atualizar sem F5.\n6. Crie `src/types/book.ts` e copie/adapte os tipos `Book` e `CartItem` do M5.\n7. Commit: `chore: bootstrap Estante React Vite TypeScript`.\n\n**Se der errado:**\n\n- **Tela em branco + erro no console sobre root** — confirme que `index.html` tem `<div id="root">` e que `getElementById("root")` não retorna null.\n- **Abrir `index.html` direto no browser (file://)** — não funciona; use sempre `npm run dev`.\n- **Confundir pasta `web/` antiga com `estante-app/`** — são pipelines diferentes; o React vive no projeto Vite.\n\n**Checkpoint:** `npm run dev` sobe sem erro; você aponta no código onde estão root, main e App; o título "Estante — catálogo" aparece na tela.',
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
            {
              language: 'tsx',
              caption: 'App.tsx mínimo da Estante',
              code: `export default function App() {
  return (
    <main className="app">
      <header>
        <h1>Estante — catálogo</h1>
        <p>Sua livraria online em React</p>
      </header>
    </main>
  )
}`,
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
          id: 'm6-l1-q2',
          type: ExerciseType.Quiz,
          question: 'Por que usamos className em vez de class no JSX?',
          options: [
            { id: 'a', text: 'Porque class é palavra reservada em JavaScript', correct: true },
            { id: 'b', text: 'Porque o React não suporta CSS', correct: false },
            { id: 'c', text: 'Porque HTML mudou o nome do atributo', correct: false },
            { id: 'd', text: 'Porque o Vite exige camelCase em tudo', correct: false },
          ],
          explanation: 'class é reservada em JS; JSX usa className para mapear ao atributo class do DOM.',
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
        {
          label: 'React — Writing Markup with JSX',
          url: 'https://react.dev/learn/writing-markup-with-jsx',
          source: ReferenceSource.React,
        },
      ],
    },
    {
      id: 'm6-l2',
      slug: 'componentizacao',
      order: 2,
      title: 'Componentização e props',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 42,
      summary:
        'O que é componente, criar do zero, props tipadas, children e composição — BookCard, Navbar e PriceTag da Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'O que é um componente (modelo mental)',
          content:
            'Um **componente** React é uma **peça de UI reutilizável** — um bloco de interface com responsabilidade clara. Pense nele como uma função de programação, mas em vez de devolver um número ou string, devolve **JSX** (a descrição visual).\n\n```tsx\nfunction Saudacao() {\n  return <p>Olá, leitor!</p>\n}\n```\n\nQuando você usa `<Saudacao />` em outro lugar, está **instanciando** essa peça — como chamar uma função que pinta aquela parte da tela. A Estante inteira pode ser vista como uma árvore de componentes:\n\n```\nApp\n├── Navbar\n├── SearchBar\n├── BookList\n│   ├── BookCard\n│   │   └── PriceTag\n│   └── BookCard\n└── Footer\n```\n\n**Por que componentizar?**\n\n- **Reutilização** — um `BookCard` serve para qualquer livro.\n- **Manutenção** — mudar o layout do preço afeta só o `PriceTag`.\n- **Testabilidade** — peças pequenas são mais fáceis de revisar.\n- **Colaboração** — times dividem arquivos por componente.\n\nComponentes React modernos são quase sempre **function components** — funções JavaScript/TypeScript que retornam JSX. (Classes existem, mas o mercado usa funções + hooks.)',
        },
        {
          kind: SectionKind.Theory,
          title: 'Criar um componente do zero (passo a passo)',
          content:
            'Vamos criar `PriceTag` — exibe o preço formatado de um livro — do zero, como você faria no projeto real.\n\n**Passo 1 — Arquivo e nome:** crie `src/components/PriceTag.tsx`. O nome do arquivo e da função usam **PascalCase** (`PriceTag`, não `priceTag`). React distingue componentes de tags HTML nativas pelo case: `<div>` é HTML; `<PriceTag>` é componente.\n\n**Passo 2 — Exportar a função:**\n\n```tsx\nexport function PriceTag() {\n  return <span className="price-tag">R$ 49,90</span>\n}\n```\n\n**Passo 3 — Importar e usar no App:**\n\n```tsx\nimport { PriceTag } from "./components/PriceTag"\n\nexport default function App() {\n  return (\n    <main>\n      <PriceTag />\n    </main>\n  )\n}\n```\n\n**Passo 4 — Tornar dinâmico com props** (próxima seção).\n\n**Convenção de mercado: um componente por arquivo.** Arquivo `BookCard.tsx` exporta `BookCard`. Facilita busca, code review e lazy loading. Exceções raramente necessárias: componentes auxiliares minúsculos e privados no mesmo arquivo.\n\n**Regra de ouro:** se um trecho de JSX se repete ou tem responsabilidade própria, extraia para componente. Se o `App.tsx` passa de ~80 linhas só de markup, provavelmente está na hora de quebrar.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Props: a entrada do componente',
          content:
            '**Props** (*properties — propriedades*) são os **argumentos** do componente — dados que o pai passa para o filho. O filho **lê** props; não as altera (fluxo unidirecional).\n\n```tsx\ntype PriceTagProps = {\n  price: number\n}\n\nexport function PriceTag({ price }: PriceTagProps) {\n  const label = price.toLocaleString("pt-BR", {\n    style: "currency",\n    currency: "BRL",\n  })\n  return <span className="price-tag">{label}</span>\n}\n\n// Uso:\n<PriceTag price={49.9} />\n```\n\n**Desestruturação** no parâmetro (`{ price }`) é o padrão — evita `props.price` repetido.\n\n**Tipagem com TypeScript:** defina um `type` ou `interface` para as props. O compilador avisa se você esquece uma prop obrigatória ou passa tipo errado.\n\n| Prop | Tipo comum | Exemplo Estante |\n| --- | --- | --- |\n| Dado simples | `string`, `number`, `boolean` | `title`, `price`, `inStock` |\n| Objeto | `Book` | `book={livro}` |\n| Função | `(book: Book) => void` | `onAdd={handleAdd}` (lição 4) |\n| Conteúdo filho | `React.ReactNode` | `children` |\n\nProps tornam o componente **genérico**: o mesmo `BookCard` renderiza qualquer livro; quem decide *qual* livro é o componente pai.',
        },
        {
          kind: SectionKind.Theory,
          title: 'children e composição',
          content:
            '**`children`** — prop especial: tudo que você coloca **entre** as tags de abertura e fechamento do componente.\n\n```tsx\ntype PanelProps = {\n  title: string\n  children: React.ReactNode\n}\n\nexport function Panel({ title, children }: PanelProps) {\n  return (\n    <section className="panel">\n      <h2>{title}</h2>\n      <div className="panel-body">{children}</div>\n    </section>\n  )\n}\n\n// Uso:\n<Panel title="Destaques">\n  <BookCard book={book} />\n  <BookCard book={book2} />\n</Panel>\n```\n\n**Composição** — montar telas combinando peças menores, em vez de um componente monolítico com dezenas de props. Exemplo na Estante:\n\n```tsx\nexport function BookCard({ book }: BookCardProps) {\n  return (\n    <article className="book-card">\n      <h3>{book.title}</h3>\n      <p>{book.author}</p>\n      <PriceTag price={book.price} />\n    </article>\n  )\n}\n```\n\n`BookCard` **compõe** `PriceTag` — não duplica lógica de formatação. Se amanhã o preço ganhar badge "Promoção", você muda só `PriceTag`.\n\n**Navbar** pode compor logo + links + contador do carrinho (estado virá na lição 5). Cada peça faz uma coisa; o `App` orquestra.',
        },
        {
          kind: SectionKind.Theory,
          title: 'PascalCase, exports e organização',
          content:
            '**Nomenclatura:**\n\n| Elemento | Convenção | Exemplo |\n| --- | --- | --- |\n| Componente | PascalCase | `BookCard`, `PriceTag` |\n| Arquivo | PascalCase (mesmo nome) | `BookCard.tsx` |\n| Props type | Componente + Props | `BookCardProps` |\n| Função handler | camelCase | `handleAdd`, `onCategoryChange` |\n| Pasta components | plural, minúsculo | `src/components/` |\n\n**Exports:** prefira `export function BookCard` (named export). O App importa com `{ BookCard }`. Default export (`export default`) fica reservado em geral para `App` e páginas de rota.\n\n**Erro clássico:** nomear função `bookCard` (camelCase) e usar `<bookCard />` — React trata como tag HTML desconhecida ou simplesmente não funciona como esperado. Sempre **PascalCase** para componentes.\n\n**Estrutura sugerida da Estante neste módulo:**\n\n```\nsrc/\n  components/\n    Navbar.tsx\n    BookCard.tsx\n    BookList.tsx\n    PriceTag.tsx\n  types/\n    book.ts\n  App.tsx\n  main.tsx\n```\n\n**O que levar:** componente = função PascalCase + props tipadas + JSX; componha peças pequenas; um arquivo por componente.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Dica de mercado',
          content:
            'Um componente, uma responsabilidade. `BookCard` **mostra** um livro; não busca API, não gerencia o carrinho inteiro, não valida formulário. Quando o componente acumula demais, quebre — ou mova lógica para hook/custom hook (M8+).',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Componente burro vs inteligente (preview)',
          content:
            '**Burro (presentational):** recebe props, renderiza UI — ex.: `BookCard`, `PriceTag`.\n**Inteligente (container):** guarda estado, chama fetch, passa dados/handlers aos filhos — ex.: `CatalogPage`.\n\nVocê aprofunda isso com `useState` (L5) e handlers via props (L4). Por ora: props desacoplam visual de dados.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: BookCard, PriceTag e Navbar',
          content:
            '**Cenário:** quebrar o card monolítico do M4 em componentes tipados reutilizáveis — base visual do catálogo React.\n\n**Pré-requisitos:** projeto Vite da L1 rodando; tipo `Book` em `src/types/book.ts` (title, author, price, category, inStock, id opcional).\n\n**Passo a passo:**\n\n1. Crie `src/components/PriceTag.tsx` com prop `price: number` e formatação `pt-BR`.\n2. Crie `src/components/BookCard.tsx` — recebe `book: Book`, renderiza título, autor e `<PriceTag price={book.price} />`.\n3. Crie `src/components/Navbar.tsx` — logo "Estante" e placeholder para contador do carrinho (texto fixo "0" por enquanto).\n4. Em `App.tsx`, importe os três; monte layout: Navbar no topo, um ou dois `BookCard` com livros mock.\n5. Confirme visualmente título, autor e preço formatado.\n6. Altere só `PriceTag` (ex.: adicionar prefixo "Por ") — todos os cards atualizam.\n7. Commit: `feat: add BookCard, PriceTag and Navbar components`.\n\n**Se der errado:**\n\n- **"PriceTag is not defined"** — faltou import `{ PriceTag } from "./PriceTag"` (ajuste o path relativo).\n- **Preço sem formatação** — confira `toLocaleString("pt-BR", { style: "currency", currency: "BRL" })`.\n- **Componente não aparece / tag estranha no DOM** — nome em camelCase; renomeie para PascalCase.\n\n**Checkpoint:** três arquivos em `components/`; App renderiza Navbar + cards; mudar PriceTag reflete em todos os cards; props tipadas sem erro no `tsc`.',
          code: [
            {
              language: 'tsx',
              caption: 'PriceTag + BookCard completos',
              code: `import type { Book } from "../types/book"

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
      <p className="book-author">{book.author}</p>
      <PriceTag price={book.price} />
    </article>
  )
}`,
            },
            {
              language: 'tsx',
              caption: 'Navbar + uso no App',
              code: `type NavbarProps = { cartCount?: number }

export function Navbar({ cartCount = 0 }: NavbarProps) {
  return (
    <header className="navbar">
      <strong>Estante</strong>
      <span>Carrinho ({cartCount})</span>
    </header>
  )
}

// App.tsx (trecho)
import { Navbar } from "./components/Navbar"
import { BookCard } from "./components/BookCard"

const mockBook: Book = {
  id: "1",
  title: "Clean Code",
  author: "Robert C. Martin",
  price: 89.9,
  category: "tech",
  inStock: true,
}

export default function App() {
  return (
    <>
      <Navbar cartCount={0} />
      <main>
        <BookCard book={mockBook} />
      </main>
    </>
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
          id: 'm6-l2-q2',
          type: ExerciseType.Quiz,
          question: 'O que são props em um componente React?',
          options: [
            { id: 'a', text: 'Estado interno que só o componente altera', correct: false },
            {
              id: 'b',
              text: 'Dados passados pelo componente pai para configurar o filho',
              correct: true,
            },
            { id: 'c', text: 'Estilos CSS globais', correct: false },
            { id: 'd', text: 'Arquivos na pasta public/', correct: false },
          ],
          explanation: 'Props fluem pai → filho; o filho as lê, não as muta.',
        },
        {
          id: 'm6-l2-c1',
          type: ExerciseType.Code,
          statement:
            'Complete o type das props: type BookCardProps = { book: ____ }',
          expectedAnswer: 'Book',
          hint: 'Tipo definido no M5 para um livro da Estante.',
          solution: 'Book\n\ntype BookCardProps = { book: Book }',
        },
        {
          id: 'm6-l2-p1',
          type: ExerciseType.Proposed,
          statement:
            'Crie Navbar, BookCard e PriceTag tipados. Renderize 2 cards com livros mock no App. Commit.',
          checklist: [
            'Três componentes em arquivos separados',
            'Props tipadas com Book / number',
            'PascalCase em nomes',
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
        {
          label: 'React — Passing JSX as children',
          url: 'https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children',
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
      estimatedMinutes: 40,
      summary:
        'key, &&, ternário, early return, null e empty states — lista de livros, vazio e badge Esgotado na Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Listas: .map() no JSX',
          content:
            'No M3 você já usou `.map()` em arrays JavaScript. No JSX, a ideia é idêntica: transformar cada item do array em um elemento React.\n\n```tsx\nconst books: Book[] = [/* ... */]\n\nreturn (\n  <section className="book-grid">\n    {books.map((book) => (\n      <BookCard key={book.id} book={book} />\n    ))}\n  </section>\n)\n```\n\n**Por que chaves `{ }`?** JSX só aceita **expressões** JavaScript dentro das chaves — `.map()` é uma expressão que retorna array de elementos.\n\n**Fluxo mental:**\n\n1. Você tem `books: Book[]` (prop ou estado).\n2. `.map()` percorre cada livro.\n3. Para cada um, retorna `<BookCard ... />`.\n4. React renderiza a lista completa.\n\nQuando o array muda (filtro, fetch), o React re-renderiza a lista. Você **não** remove/adiciona nós manualmente — declara o resultado desejado.\n\n**Componente dedicado:** extraia `BookList` que recebe `books` e encapsula o `.map()` — o `App` fica mais legível.',
        },
        {
          kind: SectionKind.Theory,
          title: 'key: identidade estável na lista',
          content:
            'Cada item em uma lista precisa de prop **`key`** — identificador estável para o algoritmo de **reconciliação** do React decidir qual item mudou, entrou ou saiu.\n\n```tsx\n{books.map((book) => (\n  <BookCard key={book.id} book={book} />\n))}\n```\n\n| Escolha de key | Quando usar |\n| --- | --- |\n| `book.id` (único) | **Ideal** — dados com id de banco/API |\n| String única no dataset | Título, se garantidamente único |\n| Índice do array | Só listas estáticas que nunca reordenam/filtram |\n\n**Por que índice é perigoso?** Se você filtra ou reordena, o índice 0 pode passar a ser outro livro — React reutiliza o DOM errado e **estado interno** (input, animação) pode "grudar" no item errado.\n\n**key não aparece no DOM** — é metadado só para o React. Não confunda com `id` HTML (`id="book-1"` para acessibilidade/labels).\n\nNa Estante: adicione `id: string` ao tipo `Book` se ainda não tiver — use como key em todo `.map()`.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Renderização condicional com &&',
          content:
            'Muitas vezes você só quer mostrar algo **se** uma condição for verdadeira. O operador **`&&`** (AND lógico) é o padrão mais comum no JSX:\n\n```tsx\n{book.inStock && <span className="badge">Disponível</span>}\n{!book.inStock && <span className="badge badge-sold-out">Esgotado</span>}\n```\n\n**Como funciona:** em JS, `condição && elemento` — se `condição` é falsy (`false`, `null`, `undefined`, `0`, `""`), retorna esse valor e **nada é renderizado**; se truthy, retorna `elemento`.\n\n**Cuidado com o número 0:**\n\n```tsx\n{cart.length && <span>Itens: {cart.length}</span>}\n// Se length === 0, renderiza "0" na tela (não esconde)!\n\n{cart.length > 0 && <span>Itens: {cart.length}</span>}\n// Correto — comparação booleana explícita\n```\n\n**Múltiplas condições independentes:** cada bloco `&&` separado — ex.: badge Esgotado + badge Novo + badge Promoção podem coexistir em regras diferentes.\n\n```tsx\n{book.isNew && <span className="badge badge-new">Novo</span>}\n{!book.inStock && <span className="badge badge-sold-out">Esgotado</span>}\n```',
        },
        {
          kind: SectionKind.Theory,
          title: 'Ternário: escolher entre duas opções',
          content:
            'Quando você precisa renderizar **A ou B** (não "A ou nada"), use o **operador ternário** `condição ? A : B`:\n\n```tsx\n{book.inStock ? (\n  <button type="button">Adicionar ao carrinho</button>\n) : (\n  <button type="button" disabled>Esgotado</button>\n)}\n```\n\n**Aninhamento:** evite ternários dentro de ternários — viram ilegíveis. Prefira:\n\n- variável calculada antes do return,\n- early return no componente,\n- ou função auxiliar pequena.\n\n```tsx\nfunction stockLabel(inStock: boolean) {\n  return inStock ? "Em estoque" : "Indisponível"\n}\n\n// No JSX:\n<span>{stockLabel(book.inStock)}</span>\n```\n\n**&& vs ternário — quando usar qual?**\n\n| Situação | Padrão |\n| --- | --- |\n| Mostrar ou esconder um elemento | `condition && <X />` |\n| Escolher entre dois elementos | `condition ? <A /> : <B />` |\n| Escolher entre três+ variantes | `if/else` antes do return ou objeto map |\n\nNa Estante: botão ativo vs desabilitado = ternário; badge Esgotado só quando esgotado = `&&`.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Early return, null e empty states',
          content:
            '**Early return** — sair cedo da função do componente quando não há o que renderizar (ou render alternativo):\n\n```tsx\nexport function BookList({ books }: BookListProps) {\n  if (books.length === 0) {\n    return (\n      <div className="empty-state">\n        <p>Nenhum livro encontrado.</p>\n        <p>Tente outro filtro ou busca.</p>\n      </div>\n    )\n  }\n\n  return (\n    <section className="book-grid">\n      {books.map((book) => (\n        <BookCard key={book.id} book={book} />\n      ))}\n    </section>\n  )\n}\n```\n\n**`return null`** — componente renderiza nada (útil quando dado obrigatório ausente):\n\n```tsx\nexport function BookDetail({ book }: { book: Book | null }) {\n  if (!book) return null\n  return <article>...</article>\n}\n```\n\n**Empty state** — UX importante: lista filtrada vazia não é erro; é estado válido. Mostre mensagem clara + sugestão de ação ("Limpar filtros").\n\n**Múltiplas condições combinadas:**\n\n```tsx\nconst hasFilters = category !== "" || query !== ""\nconst isEmpty = visibleBooks.length === 0\n\nif (isEmpty && hasFilters) {\n  return <p>Nenhum livro para esses filtros.</p>\n}\nif (isEmpty) {\n  return <p>Catálogo vazio. Volte em breve!</p>\n}\n```\n\nSepare **"sem dados no servidor"** de **"filtro não encontrou nada"** — mensagens diferentes, mesma empatia com o usuário.\n\n**O que levar:** listas = `.map()` + `key` estável; condicional = `&&`, ternário ou early return; empty state sempre explícito na Estante.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Atenção — key e condicional',
          content:
            'Nunca use índice como `key` se a lista reordena ou filtra — bugs sutis de estado. E nunca coloque `key` no componente filho *dentro* do map errado: `key` vai no elemento retornado pelo `.map()`, tipicamente no componente raiz da iteração (`<BookCard key={...} />`).',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Dica — legibilidade',
          content:
            'Condições complexas? Calcule booleanos nomeados antes do JSX: `const isSoldOut = !book.inStock`. O JSX fica declarativo: `{isSoldOut && <Badge />}` — você lê como frase em português.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: BookList com vazio e badge Esgotado',
          content:
            '**Cenário:** grade de livros completa; mensagem amigável quando filtro zera resultados; badge "Esgotado" em cards sem estoque.\n\n**Pré-requisitos:** `BookCard` e tipo `Book` com `inStock: boolean` e `id: string`; array mock de 3–4 livros (pelo menos um com `inStock: false`).\n\n**Passo a passo:**\n\n1. Crie `src/components/BookList.tsx` recebendo `books: Book[]`.\n2. Early return: se `books.length === 0`, renderize empty state com título e subtítulo.\n3. Senão, `.map()` com `key={book.id}` renderizando `BookCard`.\n4. Em `BookCard`, adicione `{!book.inStock && <span className="badge badge-sold-out">Esgotado</span>}`.\n5. Opcional: ternário no botão — desabilitado se esgotado (prepara L4).\n6. No `App`, passe array completo e teste com `books={[]}` para ver empty state.\n7. Teste com um livro `inStock: false` — badge visível.\n8. Commit: `feat: render book list with empty and sold-out states`.\n\n**Se der errado:**\n\n- **Warning "Each child should have a unique key"** — falta `key` no map ou key duplicada.\n- **Badge não aparece** — confira se `inStock` é `false` (não string `"false"`).\n- **Tela mostra "0" sozinho** — provável `count &&` com count zero; use `count > 0 &&`.\n\n**Checkpoint:** três estados visuais distintos — lista populada, lista vazia (empty state), card com badge Esgotado.',
          code: [
            {
              language: 'tsx',
              caption: 'BookList com early return',
              code: `import type { Book } from "../types/book"
import { BookCard } from "./BookCard"

type BookListProps = { books: Book[] }

export function BookList({ books }: BookListProps) {
  if (books.length === 0) {
    return (
      <div className="empty-state" role="status">
        <p>Nenhum livro encontrado.</p>
        <p className="empty-hint">Tente outro filtro ou limpe a busca.</p>
      </div>
    )
  }

  return (
    <section className="book-grid" aria-label="Lista de livros">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </section>
  )
}`,
            },
            {
              language: 'tsx',
              caption: 'BookCard — badge e botão condicional',
              code: `export function BookCard({ book }: BookCardProps) {
  const isSoldOut = !book.inStock

  return (
    <article className="book-card">
      <header>
        <h3>{book.title}</h3>
        {isSoldOut && (
          <span className="badge badge-sold-out">Esgotado</span>
        )}
      </header>
      <p>{book.author}</p>
      <PriceTag price={book.price} />
      {isSoldOut ? (
        <button type="button" disabled>Esgotado</button>
      ) : (
        <button type="button">Adicionar ao carrinho</button>
      )}
    </article>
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
          id: 'm6-l3-q2',
          type: ExerciseType.Quiz,
          question: 'Quando preferir early return em vez de ternário no JSX?',
          options: [
            { id: 'a', text: 'Quando a condição é simples demais', correct: false },
            {
              id: 'b',
              text: 'Quando um estado inteiro da UI muda (ex.: lista vazia vs grade)',
              correct: true,
            },
            { id: 'c', text: 'Nunca — early return é proibido em React', correct: false },
            { id: 'd', text: 'Só em arquivos CSS', correct: false },
          ],
          explanation: 'Early return deixa o caminho feliz legível e evita JSX aninhado demais.',
        },
        {
          id: 'm6-l3-c1',
          type: ExerciseType.Code,
          statement:
            'Escreva a expressão JSX para mostrar <span>Esgotado</span> só quando inStock for false. Use &&. Formato: {!inStock && <span>...</span>}',
          expectedAnswer: '{!inStock && <span>Esgotado</span>}',
          hint: 'Negue inStock com !',
          solution: '{!inStock && <span>Esgotado</span>}\n\n!inStock é true quando o livro está esgotado.',
        },
        {
          id: 'm6-l3-p1',
          type: ExerciseType.Proposed,
          statement:
            'Implemente BookList com empty state e badge Esgotado no BookCard. Teste array vazio e livro esgotado. Commit.',
          checklist: [
            'map com key={book.id}',
            'Empty state com mensagem clara',
            'Badge condicional Esgotado',
            'Testado vazio e esgotado',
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
      estimatedMinutes: 38,
      summary:
        'onClick, onChange, onSubmit, synthetic events, tipagem e handlers via props — busca, categoria e carrinho na Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Eventos no DOM vs eventos no React',
          content:
            'No M4 você usou `addEventListener("click", handler)` e `element.onclick = ...`. No React, eventos são declarados **no JSX** com props em **camelCase**:\n\n| DOM / HTML | React JSX |\n| --- | --- |\n| `onclick` | `onClick` |\n| `onchange` | `onChange` |\n| `onsubmit` | `onSubmit` |\n| `addEventListener` | prop `onEvento={handler}` |\n\n```tsx\n<button type="button" onClick={handleClick}>\n  Adicionar\n</button>\n```\n\n**Handler** — função chamada quando o evento dispara. Pode ser referência ou arrow inline:\n\n```tsx\nonClick={handleClick}\nonClick={() => onAdd(book)}\n```\n\n**Por que no JSX?** React centraliza registro e delegação de eventos — você descreve comportamento junto da UI declarativa. Quando o componente desmonta, React limpa os listeners associados.',
        },
        {
          kind: SectionKind.Theory,
          title: 'SyntheticEvent: o que React entrega',
          content:
            'React envolve o evento DOM em **SyntheticEvent** — mesma API familiar: `preventDefault()`, `stopPropagation()`, `target`.\n\n```tsx\nfunction handleChange(event: React.ChangeEvent<HTMLInputElement>) {\n  console.log(event.target.value)\n}\n\nfunction handleSubmit(event: React.FormEvent<HTMLFormElement>) {\n  event.preventDefault()\n}\n```\n\n| Evento | Tipo comum |\n| --- | --- |\n| `onClick` em button | `React.MouseEvent<HTMLButtonElement>` |\n| `onChange` em input | `React.ChangeEvent<HTMLInputElement>` |\n| `onChange` em select | `React.ChangeEvent<HTMLSelectElement>` |\n| `onSubmit` em form | `React.FormEvent<HTMLFormElement>` |\n\nExtraia `event.target.value` na hora — não guarde o objeto event inteiro para uso assíncrono tardio.',
        },
        {
          kind: SectionKind.Theory,
          title: 'onClick, onChange e onSubmit na prática',
          content:
            '**onClick** — botões e ações:\n\n```tsx\n<button type="button" onClick={() => onAdd(book)}>\n  Adicionar ao carrinho\n</button>\n```\n\nUse `type="button"` fora de submit explícito.\n\n**onChange** — inputs e selects:\n\n```tsx\n<select value={category} onChange={(e) => setCategory(e.target.value)}>\n  <option value="">Todas</option>\n  <option value="tech">Tecnologia</option>\n</select>\n\n<input\n  type="search"\n  value={query}\n  onChange={(e) => setQuery(e.target.value)}\n/>\n```\n\n**onSubmit** — formulários:\n\n```tsx\n<form onSubmit={handleNewsletterSubmit}>\n  <input type="email" value={email} onChange={...} />\n  <button type="submit">Assinar</button>\n</form>\n```\n\n**preventDefault()** no submit evita reload — obrigatório em SPA.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Handlers via props: UI burra, pai inteligente',
          content:
            'O filho **avisa**; o pai **decide**:\n\n```tsx\ntype BookCardProps = {\n  book: Book\n  onAdd: (book: Book) => void\n}\n\nexport function BookCard({ book, onAdd }: BookCardProps) {\n  return (\n    <button type="button" onClick={() => onAdd(book)}>\n      Adicionar\n    </button>\n  )\n}\n\nfunction handleAdd(book: Book) {\n  console.log("Adicionar", book.title)\n}\n\n<BookCard book={book} onAdd={handleAdd} />\n```\n\nProps callback: `onAdd`, `onCategoryChange`. Implementação no pai: `handleAdd`, `handleCategoryChange`. Mesmo BookCard em catálogo e admin — props diferentes.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Padrões e erros comuns com eventos',
          content:
            '**Não chame o handler na renderização:**\n\n```tsx\n// ERRADO\n<button onClick={onAdd(book)}>\n\n// CERTO\n<button onClick={() => onAdd(book)}>\n```\n\n**Desabilitar durante ação:** `disabled={isSoldOut}`.\n\n**Acessibilidade:** use `<button>` para ações; evite `div onClick` sem teclado.\n\n**O que levar:** eventos no JSX; tipar com `React.*Event`; submit com `preventDefault`; lógica no pai via props callback.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Dica — type="button"',
          content:
            'Dentro de `<form>`, `<button>` sem type vira submit. Use `type="button"` para ações que não enviam o form.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Atenção — onClick={fn()}',
          content:
            'Parênteses executam a função na render, não no clique. Carrinho enche sozinho? Procure `onClick={addToCart(book)}`.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: busca, categoria e Adicionar',
          content:
            '**Cenário:** conectar interações do catálogo — categoria, busca e botão Adicionar via props.\n\n**Pré-requisitos:** BookList, BookCard, Navbar; array mock com categorias variadas.\n\n**Passo a passo:**\n\n1. Estenda `BookCardProps` com `onAdd: (book: Book) => void`.\n2. Botão chama `onClick={() => onAdd(book)}`; desabilitado se esgotado.\n3. `<select onChange>` logando categoria no console.\n4. `<input type="search" onChange>` logando query.\n5. Passe `onAdd` do pai para cada card.\n6. Verifique logs no DevTools.\n7. Commit: `feat: wire onClick onAdd and onChange for category and search`.\n\n**Se der errado:** reload ao buscar = falta `preventDefault` ou botão sem `type="button"`; log ao carregar = `onClick={fn()}`; erro TS = generic de ChangeEvent errado.\n\n**Checkpoint:** clique, select e input logam corretamente; BookCard não conhece o array cart.',
          code: [
            {
              language: 'tsx',
              caption: 'BookCard com onAdd tipado',
              code: `type BookCardProps = {
  book: Book
  onAdd: (book: Book) => void
}

export function BookCard({ book, onAdd }: BookCardProps) {
  const isSoldOut = !book.inStock
  return (
    <article className="book-card">
      <h3>{book.title}</h3>
      <button type="button" disabled={isSoldOut} onClick={() => onAdd(book)}>
        {isSoldOut ? "Esgotado" : "Adicionar ao carrinho"}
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
          question: 'Onde deve viver a lógica de "adicionar ao carrinho", em geral?',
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
            'UI burra + pai inteligente com estado é o padrão que escala.',
        },
        {
          id: 'm6-l4-q2',
          type: ExerciseType.Quiz,
          question: 'Por que chamar event.preventDefault() no onSubmit?',
          options: [
            { id: 'a', text: 'Para o TypeScript compilar', correct: false },
            {
              id: 'b',
              text: 'Para evitar reload/navegação padrão do browser',
              correct: true,
            },
            { id: 'c', text: 'Para disparar useEffect', correct: false },
            { id: 'd', text: 'Para converter JSX em HTML', correct: false },
          ],
          explanation: 'Sem preventDefault, o browser recarrega a página.',
        },
        {
          id: 'm6-l4-c1',
          type: ExerciseType.Code,
          statement: 'Qual prop JSX corresponde ao evento submit? Digite só o nome.',
          expectedAnswer: 'onSubmit',
          hint: 'camelCase, prefixo on.',
          solution: 'onSubmit',
        },
        {
          id: 'm6-l4-p1',
          type: ExerciseType.Proposed,
          statement:
            'Ligue onClick de adicionar e onChange de select + input de busca. Tipagem dos eventos. Commit.',
          checklist: [
            'onAdd no BookCard via props',
            'onChange no select e input',
            'Tipagem React.ChangeEvent',
            'type="button" nos botões',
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
      estimatedMinutes: 38,
      summary:
        'Estado, imutabilidade, objetos/arrays e lifting state — filtros e carrinho da Estante em React.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Estado: a fonte da verdade (de novo)',
          content:
            'No M4 o array `cart` era a verdade e `renderCart()` pintava o DOM. No React, **`useState`** guarda essa verdade **dentro do componente**; quando muda, React **re-renderiza** o componente automaticamente.\n\n```tsx\nconst [cart, setCart] = useState<CartItem[]>([])\n```\n\nRetorno do hook: par `[valor, funçãoAtualizadora]`. Leia `cart`; nunca atribua `cart = ...` diretamente — use `setCart`.\n\n**Contrato mental (igual ao M4):**\n\n1. Algo acontece (clique, digitação).\n2. Handler chama `setCart(novoValor)`.\n3. React re-renderiza com o novo estado.\n4. JSX reflete o estado — sem `querySelector`.\n\nEstado é **memória privada** do componente entre renders. Cada instância de componente tem seu próprio estado.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Sintaxe e múltiplos estados',
          content:
            '**Valor inicial:** passado uma vez na montagem.\n\n```tsx\nconst [category, setCategory] = useState<Category | "">("")\nconst [query, setQuery] = useState("")\nconst [cart, setCart] = useState<CartItem[]>([])\n```\n\n**Preferir estados separados** quando mudam independentemente (categoria vs query vs cart). **Objeto único** (`useState({ category, query })`) só quando sempre atualiza junto — senão spreads ficam chatos.\n\n**Atualizador funcional** — quando o novo valor depende do anterior:\n\n```tsx\nsetCart((current) => addToCart([...current], book, 1))\n```\n\nEvita stale closure em handlers batched ou callbacks encadeados.\n\n**Estado derivado:** `visibleBooks` calculado na renderização a partir de `books`, `category` e `query` — **não** precisa de `useState` separado:\n\n```tsx\nconst visibleBooks = books.filter((book) => {\n  const matchCategory = category === "" || book.category === category\n  const matchQuery = book.title.toLowerCase().includes(query.toLowerCase())\n  return matchCategory && matchQuery\n})\n```',
        },
        {
          kind: SectionKind.Theory,
          title: 'Imutabilidade: por que não mutar',
          content:
            'React detecta mudança comparando referências (shallow). **Mutação in-place** do mesmo array/objeto pode não disparar re-render confiável:\n\n```tsx\n// ERRADO\ncart.push(newItem)\nsetCart(cart) // mesma referência!\n\n// CERTO\nsetCart([...cart, newItem])\n\n// CERTO — updater\nsetCart((current) => [...current, newItem])\n```\n\n**Spread operator** (`...`) cria cópia rasa — suficiente para arrays e objetos simples da Estante.\n\n| Operação | Padrão imutável |\n| --- | --- |\n| Adicionar item | `[...arr, item]` |\n| Remover por id | `arr.filter((x) => x.id !== id)` |\n| Atualizar item | `arr.map((x) => x.id === id ? { ...x, qty: x.qty + 1 } : x)` |\n| Atualizar campo objeto | `setForm({ ...form, email: value })` |\n\nReaproveite `addToCart` tipado do M5 — ele já retorna novo array.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Estado com objetos e arrays',
          content:
            '**Objeto de formulário (preview L7):**\n\n```tsx\nconst [form, setForm] = useState({ email: "", name: "" })\n\nfunction handleEmailChange(event: React.ChangeEvent<HTMLInputElement>) {\n  setForm({ ...form, email: event.target.value })\n}\n```\n\nSempre copie o objeto anterior antes de alterar um campo — senão perde os outros campos.\n\n**Array no carrinho:**\n\n```tsx\nfunction handleAdd(book: Book) {\n  setCart((current) => addToCart([...current], book, 1))\n}\n```\n\n**Contador no Navbar:** passe `cartCount={cart.length}` ou `cart.reduce(...)` como prop — estado sobe, visual desce.\n\n**Arrays aninhados** (raro no M6): imutabilidade exige map em cada nível — por isso estados flat são mais simples para iniciantes.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Lifting state up (elevar estado)',
          content:
            'Quando **dois irmãos** precisam do mesmo estado (filtro + lista, lista + contador do carrinho), o estado **sobe** para o ancestral comum.\n\n```\nApp (category, cart, query)\n├── Navbar (cartCount prop)\n├── Filters (category, query + setters via props ou handlers)\n└── BookList (visibleBooks derivado)\n    └── BookCard (onAdd prop)\n```\n\n**Regra:** quem **possui** o estado atualiza; quem **usa** recebe props.\n\nNa Estante:\n\n- `category` e `query` no `CatalogPage` ou `App`.\n- `handleCategoryChange` chama `setCategory`.\n- `BookList` recebe `books={visibleBooks}` já filtrados.\n- `Navbar` recebe `cartCount={cart.length}`.\n\nIsso prepara Context (M8+) — mas primeiro domine lifting; é a base.\n\n**O que levar:** useState para memória da UI; set imutável; derive o que puder; compartilhe subindo para o pai.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Leve isto adiante',
          content:
            'Se você entendeu "mudou o array → chama render" no M4, useState é o mesmo contrato com ergonomia. A diferença: React chama o render por você.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Atenção — mutação silenciosa',
          content:
            'Sintoma: cliquei, handler rodou (console.log ok), mas a tela não mudou. Suspeite de `push`/`splice` + `setCart(cart)`. Corrija com novo array.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: categoria + carrinho',
          content:
            '**Cenário:** select filtra por categoria; botão adiciona ao carrinho; contador no Navbar — tudo com estado.\n\n**Pré-requisitos:** BookCard com onAdd; Navbar com cartCount; mock de livros; função addToCart do M5.\n\n**Passo a passo:**\n\n1. No catálogo: `useState` para `category`, `query` (opcional) e `cart`.\n2. Derive `visibleBooks` filtrando por category (e query se já tiver input).\n3. `onChange` do select → `setCategory(event.target.value)`.\n4. `handleAdd` → `setCart((c) => addToCart([...c], book, 1))`.\n5. Passe `cartCount={cart.length}` ao Navbar.\n6. Teste: filtrar muda a lista; adicionar incrementa contador.\n7. Commit: `feat: catalog filters and cart state with useState`.\n\n**Se der errado:** contador não muda = mutação; filtro não reage = esqueceu ligar value+onChange no select controlado.\n\n**Checkpoint:** filtrar e adicionar atualizam UI sem querySelector.',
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
}

return (
  <>
    <Navbar cartCount={cart.length} />
    <select value={category} onChange={(e) => setCategory(e.target.value as Category | "")}>
      <option value="">Todas</option>
      <option value="tech">Tecnologia</option>
    </select>
    <BookList books={visibleBooks} onAdd={handleAdd} />
  </>
)`,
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
          explanation: 'Mutação in-place não cria nova referência confiável para re-render.',
        },
        {
          id: 'm6-l5-q2',
          type: ExerciseType.Quiz,
          question: 'O que é lifting state up?',
          options: [
            { id: 'a', text: 'Deletar estado do app', correct: false },
            {
              id: 'b',
              text: 'Mover estado compartilhado para o componente ancestral comum',
              correct: true,
            },
            { id: 'c', text: 'Usar apenas CSS', correct: false },
            { id: 'd', text: 'Converter JSX em HTML', correct: false },
          ],
          explanation: 'Irmãos compartilham estado via pai — padrão fundamental antes de Context.',
        },
        {
          id: 'm6-l5-c1',
          type: ExerciseType.Code,
          statement: 'Complete: const [cart, setCart] = useState<____>([])',
          expectedAnswer: 'CartItem[]',
          hint: 'Tipo do array do carrinho.',
          solution: 'CartItem[]',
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
            'Navbar com cartCount',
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
      estimatedMinutes: 38,
      summary:
        'Efeitos, dependências, cleanup e fetch on mount — carregar livros e sincronizar título da aba na Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Efeitos colaterais: o que não cabe no render',
          content:
            'A função do componente deve ser **pura** na renderização: props + estado → JSX. Operações que **atingem o mundo externo** são **efeitos colaterais (side effects)**:\n\n- Fetch de API ou JSON\n- `document.title = ...`\n- Timers (`setInterval`)\n- Subscriptions (WebSocket, listeners manuais)\n\n**`useEffect`** agenda código para rodar **depois** do React pintar na tela.\n\n```tsx\nuseEffect(() => {\n  // efeito\n  return () => {\n    // cleanup opcional\n  }\n}, [deps])\n```\n\nSeparação clara: render descreve UI; effect sincroniza com sistemas externos.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Anatomia do useEffect',
          content:
            '**Callback do effect** — função executada após commit no DOM.\n\n**Cleanup (return)** — função opcional rodada antes do próximo effect e no unmount. Use para cancelar fetch, limpar timer, remover listener.\n\n**Array de dependências `[deps]`** — lista de valores que, ao mudar, **re-executam** o effect.\n\n| Deps | Comportamento |\n| --- | --- |\n| omitido (sem array) | Roda **todo render** — raro, perigoso |\n| `[]` | Roda **uma vez** após montagem (+ cleanup no unmount) |\n| `[category]` | Roda na montagem e quando `category` muda |\n| `[a, b]` | Quando `a` ou `b` mudam |\n\nReact compara deps com `Object.is` (similar a `===` para primitivos).',
        },
        {
          kind: SectionKind.Theory,
          title: 'Fetch on mount com loading e erro',
          content:
            'Padrão clássico na Estante — carregar livros ao abrir o catálogo:\n\n```tsx\nconst [books, setBooks] = useState<Book[]>([])\nconst [loading, setLoading] = useState(true)\nconst [error, setError] = useState<string | null>(null)\n\nuseEffect(() => {\n  let cancelled = false\n\n  async function load() {\n    try {\n      setLoading(true)\n      setError(null)\n      const data = await fetchBooks()\n      if (!cancelled) setBooks(data)\n    } catch (err) {\n      if (!cancelled) setError("Falha ao carregar livros")\n    } finally {\n      if (!cancelled) setLoading(false)\n    }\n  }\n\n  load()\n  return () => { cancelled = true }\n}, [])\n```\n\n**Flag `cancelled`** evita setState após unmount ou re-fetch rápido (Strict Mode monta 2x em dev — esperado).\n\n**UI condicional:** `loading && <p>Carregando...</p>`; `error && <p>{error}</p>`; senão `BookList`.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Cleanup e sincronizar document.title',
          content:
            '**Cleanup** — essencial para timers e subscriptions:\n\n```tsx\nuseEffect(() => {\n  const id = setInterval(() => console.log("tick"), 1000)\n  return () => clearInterval(id)\n}, [])\n```\n\n**Sincronizar título da aba** com filtro:\n\n```tsx\nuseEffect(() => {\n  document.title = category\n    ? "Estante — " + category\n    : "Estante — catálogo"\n}, [category])\n```\n\nSem `[category]` nas deps, o title fica desatualizado. Com deps erradas demais, effect roda em excesso.\n\n**Dois effects separados** (fetch vs title) costumam ser mais legíveis que um effect fazendo tudo.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Erros comuns — e quando NÃO usar effect',
          content:
            '**Erros comuns:**\n\n1. **Effect para calcular derivado** — `visibleBooks` filtrado pertence ao render, não ao effect.\n2. **Deps faltando** — ESLint `react-hooks/exhaustive-deps` avisa; corrija ou documente exceção.\n3. **Deps instáveis** — `[ { id: 1 } ]` recria objeto todo render → loop. Use primitivos ou memo (M8+).\n4. **Loop infinito** — effect chama setState que muda dep → effect roda de novo. Revise deps e condições.\n5. **Esquecer cleanup em fetch** — race condition: resposta antiga sobrescreve nova.\n\n**Quando NÃO usar useEffect:**\n\n- Transformar props/estado em outro valor → calcule na render.\n- Handler de evento → coloque no onClick/onChange.\n- Cache derivado simples → variável const no corpo do componente.\n\nLeia "You Might Not Need an Effect" (react.dev) — economiza bugs de iniciante.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Atenção',
          content:
            'Se o valor pode ser calculado a partir de estado/props durante o render, não precisa de useEffect. Effect é para sincronizar com sistemas externos.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Strict Mode em dev',
          content:
            'React 18 Strict Mode monta → desmonta → remonta componentes em dev para testar cleanup. Seu fetch pode rodar duas vezes — normal. Use flag cancelled; não desabilite Strict Mode.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: carregar books e título da aba',
          content:
            '**Cenário:** ao abrir catálogo, buscar JSON/mock; título da aba reflete categoria selecionada.\n\n**Pré-requisitos:** fetchBooks do M3/M5; CatalogPage com category em useState.\n\n**Passo a passo:**\n\n1. `useState` para books, loading, error.\n2. `useEffect` com `[]` chama fetchBooks com cancelled flag.\n3. Segundo effect atualiza document.title quando category muda.\n4. Render: loading spinner, mensagem de erro, ou BookList.\n5. Refresh da página dispara load; mudar filtro atualiza title.\n6. Commit: `feat: load books with useEffect`.\n\n**Se der errado:** title desatualizado = falta category nas deps; loop infinito = setState no effect sem condição; dados piscando = falta loading state.\n\n**Checkpoint:** refresh carrega livros; filtro muda title; unmount não gera warning de setState.',
          code: [
            {
              language: 'tsx',
              caption: 'Effects do catálogo',
              code: `useEffect(() => {
  let cancelled = false
  async function load() {
    setLoading(true)
    try {
      const data = await fetchBooks()
      if (!cancelled) setBooks(data)
    } finally {
      if (!cancelled) setLoading(false)
    }
  }
  load()
  return () => { cancelled = true }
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
          explanation: '[] = montar uma vez; Strict Mode pode montar 2x em dev.',
        },
        {
          id: 'm6-l6-q2',
          type: ExerciseType.Quiz,
          question: 'Filtrar visibleBooks a partir de category deve usar useEffect?',
          options: [
            { id: 'a', text: 'Sim, sempre', correct: false },
            {
              id: 'b',
              text: 'Não — calcule na renderização a partir do estado',
              correct: true,
            },
            { id: 'c', text: 'Só com useRef', correct: false },
            { id: 'd', text: 'Só no backend', correct: false },
          ],
          explanation: 'Valores derivados de state/props não precisam de effect.',
        },
        {
          id: 'm6-l6-p1',
          type: ExerciseType.Proposed,
          statement:
            'Carregue livros com useEffect e sincronize document.title com o filtro. Commit.',
          checklist: [
            'Fetch no mount com cancelled flag',
            'Loading/erro tratados na UI',
            'Title sincronizado com category',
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
      estimatedMinutes: 42,
      summary:
        'Inputs controlados, validação, errors object, submitting state e feedback — busca, newsletter e checkout simplificado da Estante [INT].',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Controlado vs não controlado — por quê controlar',
          content:
            'Em HTML puro, o input guarda o valor no DOM. React prefere **input controlado**: o **estado React é a fonte da verdade** do valor; o DOM só exibe.\n\n```tsx\nconst [query, setQuery] = useState("")\n\n<input\n  value={query}\n  onChange={(e) => setQuery(e.target.value)}\n/>\n```\n\n**Por que controlar?**\n\n| Benefício | Na Estante |\n| --- | --- |\n| Valor sempre disponível no JS | Filtrar livros a cada tecla |\n| Validação síncrona | E-mail da newsletter |\n| Reset programático | `setQuery("")` limpa busca |\n| UI consistente com estado | Desabilitar submit enquanto envia |\n\n**Não controlado:** `ref` + ler valor só no submit — ok para casos pontuais (file input, integração legada). No M6, prefira controlado para entender o fluxo completo.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Padrão controlado: value + onChange',
          content:
            'Todo campo controlado segue o par **value/onChange** (select/checkbox têm nuances, mas a ideia é a mesma):\n\n```tsx\n// Texto\n<input value={name} onChange={(e) => setName(e.target.value)} />\n\n// Select\n<select value={category} onChange={(e) => setCategory(e.target.value)}>\n  ...\n</select>\n\n// Checkbox\n<input\n  type="checkbox"\n  checked={acceptTerms}\n  onChange={(e) => setAcceptTerms(e.target.checked)}\n/>\n```\n\n**Erro clássico:** esquecer `value` e só ter `onChange` — input fica semi-controlado, cursor pula, comportamento estranho.\n\n**Objeto único para vários campos (checkout):**\n\n```tsx\nconst [checkout, setCheckout] = useState({\n  name: "",\n  email: "",\n  cep: "",\n})\n\nfunction updateField(field: keyof typeof checkout, value: string) {\n  setCheckout((prev) => ({ ...prev, [field]: value }))\n}\n```\n\nUm handler genérico reduz repetição — ainda imutável.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Validação e objeto errors',
          content:
            'Valide **antes** de "enviar" — no handler de submit ou onBlur para feedback antecipado.\n\n```tsx\ntype FormErrors = {\n  email?: string\n  name?: string\n}\n\nconst [email, setEmail] = useState("")\nconst [errors, setErrors] = useState<FormErrors>({})\n\nfunction validateEmail(value: string): string | undefined {\n  if (!value.trim()) return "E-mail é obrigatório"\n  if (!value.includes("@")) return "E-mail inválido"\n  return undefined\n}\n\nfunction handleSubmit(event: React.FormEvent) {\n  event.preventDefault()\n  const emailError = validateEmail(email)\n  const nextErrors = { email: emailError }\n  setErrors(nextErrors)\n  if (emailError) return\n  // prosseguir envio...\n}\n```\n\n**Objeto `errors`** — chaves batem com campos; valor é mensagem ou undefined. Na UI:\n\n```tsx\n<input aria-invalid={!!errors.email} ... />\n{errors.email && <p className="field-error">{errors.email}</p>}\n```\n\n**Regras simples da Estante:** e-mail com @; nome não vazio; CEP 8 dígitos (opcional). Sem biblioteca externa no M6 — você vê a mecânica.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Submitting state e feedback ao usuário',
          content:
            'Formulários reais têm **ciclo de vida** — modele com union ou flags:\n\n```tsx\ntype SubmitStatus = "idle" | "submitting" | "success" | "error"\n\nconst [status, setStatus] = useState<SubmitStatus>("idle")\n```\n\n**Durante envio:**\n\n```tsx\nasync function handleNewsletterSubmit(event: React.FormEvent) {\n  event.preventDefault()\n  if (!validate()) return\n\n  setStatus("submitting")\n  try {\n    await fakeSubscribe(email) // API futura\n    setStatus("success")\n    setEmail("")\n  } catch {\n    setStatus("error")\n  }\n}\n```\n\n**UI reage:**\n\n```tsx\n<button type="submit" disabled={status === "submitting"}>\n  {status === "submitting" ? "Enviando..." : "Assinar newsletter"}\n</button>\n{status === "success" && <p role="status">Inscrito com sucesso!</p>}\n{status === "error" && <p role="alert">Falha ao inscrever. Tente de novo.</p>}\n```\n\nBusca controlada não precisa de submitting — filtra em tempo real. Newsletter e checkout sim — evite double submit desabilitando o botão.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Três forms da Estante: busca, newsletter, checkout',
          content:
            '**1. Busca (search)** — filtro live no catálogo:\n\n- Estado `query` no pai do BookList.\n- Input controlado; `visibleBooks` filtra por título.\n- Sem submit necessário; Enter opcional.\n\n**2. Newsletter** — captura e-mail no rodapé:\n\n- Form com `onSubmit` + `preventDefault`.\n- Validação de e-mail; feedback success/error.\n- Após sucesso, limpa campo.\n\n**3. Checkout simplificado** — preview do fluxo de pedido:\n\n- Campos: nome, e-mail, CEP (sem pagamento real no M6).\n- Objeto `checkout` ou campos separados.\n- Validação mínima; botão "Finalizar pedido" com submitting.\n- Pode `console.log` o payload tipado como `OrderDraft`.\n\n| Form | Estado principal | Evento chave |\n| --- | --- | --- |\n| Busca | query | onChange |\n| Newsletter | email, status | onSubmit |\n| Checkout | name, email, cep | onSubmit |\n\n**O que levar:** controlado = value + setState; valide antes de enviar; mostre erros por campo; desabilite submit durante envio.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Dica',
          content:
            'Comece com um estado por campo (query, email). Quando checkout crescer, migre para objeto único ou considere React Hook Form (M8+) — mas só depois de dominar o padrão manual.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Atenção — input sem value',
          content:
            'Input com onChange mas sem value lê valor do DOM — React avisa "uncontrolled to controlled". Sempre ligue value ao state, mesmo que seja `""`.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: busca + newsletter + checkout mínimo',
          content:
            '**Cenário:** busca filtra catálogo; newsletter no footer; form de checkout com 3 campos — milestone M6 quase completo.\n\n**Pré-requisitos:** catálogo com useState (L5); BookList; Navbar.\n\n**Passo a passo:**\n\n1. `useState("")` para query; input controlado acima da BookList.\n2. Derive visibleBooks filtrando por title.includes(query) + category.\n3. Crie NewsletterForm: email, errors, status idle/submitting/success.\n4. onSubmit valida @; simula await 1s; mostra sucesso.\n5. Crie CheckoutForm simplificado: name, email, cep — objeto errors; submit loga payload.\n6. Integre os três no App/layout da Estante.\n7. Commit: `feat: controlled search, newsletter and checkout forms`.\n\n**Se der errado:** cursor piscando = value faltando; form recarrega = preventDefault; botão clicável 2x = falta disabled em submitting.\n\n**Checkpoint:** busca filtra ao digitar; e-mail inválido mostra erro; checkout não envia vazio; success limpa newsletter.',
          code: [
            {
              language: 'tsx',
              caption: 'Busca controlada',
              code: `const [query, setQuery] = useState("")

const visibleBooks = books.filter((book) => {
  const matchQuery = book.title.toLowerCase().includes(query.toLowerCase())
  const matchCategory = category === "" || book.category === category
  return matchQuery && matchCategory
})

<label htmlFor="search">Buscar</label>
<input
  id="search"
  type="search"
  value={query}
  onChange={(event) => setQuery(event.target.value)}
  placeholder="Título do livro"
/>`,
            },
            {
              language: 'tsx',
              caption: 'Newsletter com validation + submitting',
              code: `type FormErrors = { email?: string }
type SubmitStatus = "idle" | "submitting" | "success" | "error"

const [email, setEmail] = useState("")
const [errors, setErrors] = useState<FormErrors>({})
const [status, setStatus] = useState<SubmitStatus>("idle")

async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault()
  const emailError = !email.includes("@") ? "E-mail inválido" : undefined
  setErrors({ email: emailError })
  if (emailError) return

  setStatus("submitting")
  try {
    await new Promise((r) => setTimeout(r, 800))
    setStatus("success")
    setEmail("")
  } catch {
    setStatus("error")
  }
}

return (
  <form onSubmit={handleSubmit}>
    <input value={email} onChange={(e) => setEmail(e.target.value)} />
    {errors.email && <p>{errors.email}</p>}
    <button type="submit" disabled={status === "submitting"}>
      {status === "submitting" ? "Enviando..." : "Assinar"}
    </button>
    {status === "success" && <p>Inscrito!</p>}
  </form>
)`,
            },
          ],
        },
        {
          kind: SectionKind.Integration,
          title: 'Integrando o que você já sabe — do DOM manual ao React',
          integrates: ['DOM', 'JavaScript', 'TypeScript', 'React'],
          content:
            'O milestone M6 é a **mesma Estante do M4**, reescrita com o modelo React:\n\n| M4 (DOM) | M6 (React) |\n| --- | --- |\n| `cart` + `renderCart()` | `useState` + JSX |\n| `addEventListener` | `onClick` / `onChange` / `onSubmit` |\n| `createElement` | `<BookCard />` composição |\n| tipos soltos no M5 | props e state tipados |\n| innerHTML perigoso | renderização condicional segura |\n| fetch + callback | `useEffect` + loading state |\n\n**Passo a passo do milestone:**\n\n1. Catálogo lista livros (mock ou fetch via useEffect).\n2. Filtro por categoria + busca controlada por título.\n3. Adicionar ao carrinho com contador no Navbar.\n4. Newsletter controlada com validação.\n5. (Opcional) checkout simplificado com 3 campos.\n6. README: como rodar `npm run dev`.\n7. PR: `feat: Estante catalog in React with filters and cart`.\n\n**Checkpoint:** um colega compara M4 vs M6 e reconhece o mesmo fluxo de negócio — só mudou o *como* renderizar.\n\n**Próximo (M7):** mesma UI ganha Tailwind + shadcn + lucide — sem mudar a lógica de estado.',
        },
      ],
      exercises: [
        {
          id: 'm6-l7-q1',
          type: ExerciseType.Quiz,
          question: 'O que torna um input "controlado" no React?',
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
          id: 'm6-l7-q2',
          type: ExerciseType.Quiz,
          question: 'Por que desabilitar o botão durante status "submitting"?',
          options: [
            { id: 'a', text: 'Para economizar bateria', correct: false },
            {
              id: 'b',
              text: 'Para evitar envio duplicado e dar feedback claro ao usuário',
              correct: true,
            },
            { id: 'c', text: 'Porque o React exige', correct: false },
            { id: 'd', text: 'Para compilar TypeScript', correct: false },
          ],
          explanation: 'Double submit é bug comum; disabled + texto "Enviando..." resolve.',
        },
        {
          id: 'm6-l7-c1',
          type: ExerciseType.Code,
          statement:
            'Complete o par controlado: value={query} onChange={(e) => ______(e.target.value)}',
          expectedAnswer: 'setQuery',
          hint: 'Função do useState para query.',
          solution: 'setQuery',
        },
        {
          id: 'm6-l7-p1',
          type: ExerciseType.Proposed,
          statement:
            'Finalize o milestone M6: catálogo React+TS com filtros, busca, carrinho, form controlado, README e PR mergeado.',
          checklist: [
            'Filtro + busca controlada',
            'Carrinho com useState',
            'Newsletter ou checkout com validação',
            'Submitting state e feedback',
            'README com npm run dev',
            'PR mergeado',
          ],
        },
      ],
      references: [
        {
          label: 'React — Reacting to Input with State',
          url: 'https://react.dev/learn/reacting-to-input-with-state',
          source: ReferenceSource.React,
        },
        {
          label: 'React — `<input>`',
          url: 'https://react.dev/reference/react-dom/components/input',
          source: ReferenceSource.React,
        },
        {
          label: 'React — `<form>`',
          url: 'https://react.dev/reference/react-dom/components/form',
          source: ReferenceSource.React,
        },
      ],
    },
  ],
}
