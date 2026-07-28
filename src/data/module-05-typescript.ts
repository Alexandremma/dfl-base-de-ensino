import {
  CalloutVariant,
  ExerciseType,
  LessonLevel,
  ReferenceSource,
  SectionKind,
} from '@/enums/content'
import type { Module } from '@/types/content'

export const module05Typescript: Module = {
  id: 'm5',
  slug: 'typescript',
  order: 5,
  title: 'TypeScript Essencial',
  description:
    'Tipagem estática, types, const/enum e generics — tipando Book, CartItem e OrderStatus da Estante.',
  milestone:
    'Migrar catálogo + carrinho da Estante (M4) para TypeScript, com tipos claros e build sem erros.',
  lessons: [
    {
      id: 'm5-l1',
      slug: 'por-que-typescript',
      order: 1,
      title: 'Por que TypeScript',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 22,
      summary:
        'Tipagem estática, erros em tempo de compilação e por que o mercado pede TS — refatorar o carrinho da Estante com rede de segurança.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'JavaScript escala; TypeScript reduz o medo de quebrar',
          content:
            'No M3/M4 a Estante funciona em JS puro. Em projetos reais, o código cresce: mais arquivos, mais gente, mais refatorações. Um `price` que vira string sem querer só aparece em runtime — às vezes em produção.\n\n**TypeScript (TS)** é JavaScript + um sistema de **tipos estáticos**. Você anota (ou deixa inferir) os tipos; o **compilador** (`tsc`) aponta inconsistências **antes** de rodar no browser.\n\nFluxo mental:\n\n1. Você escreve `.ts` / `.tsx`.\n2. O TypeScript verifica os tipos.\n3. Emite (ou o bundler transpila) para JavaScript que o browser entende.\n\nNo mercado React/Vite, TS é o padrão de vagas sérias. Aprender agora evita “jeito errado” que depois precisa desaprender.',
        },
        {
          kind: SectionKind.Theory,
          title: 'O que TS faz (e o que não faz)',
          content:
            '**Faz:**\n\n- Avisar se você passa `string` onde espera `number`.\n- Autocomplete melhor no editor (propriedades de `Book`).\n- Documentar o contrato dos dados (o tipo *é* a documentação viva).\n- Facilitar refatoração: renomeou um campo? O compilador lista os usos quebrados.\n\n**Não faz:**\n\n- Não substitui testes.\n- Não magica performance sozinho.\n- Tipos são apagados em runtime (não existem no JS final) — validação de API ainda precisa de checagem em runtime quando a origem é externa.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Leve isto adiante',
          content:
            'TS não é “JS complicado”. É JS com um colega chato (o compilador) que te salva no code review e no deploy.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: o bug que o TS pegaria',
          content:
            '**Cenário:** no carrinho JS, alguém faz `addToCart(cart, book.title, book.price + "0", 1)` por acidente — preço vira string concatenada.\n\n**Passo a passo (raciocínio):**\n\n1. Em JS, o erro pode só aparecer no total (`"49.90" * 2` até “funciona” por coerção, ou `"49.9" + 10` vira `"49.910"`).\n2. Em TS, se `price: number`, passar string **não compila**.\n3. Abra o playground TypeScript (typescriptlang.org/play) e cole o bloco abaixo.\n4. Veja o erro vermelho na chamada errada; corrija para `number`.\n5. Anote no `docs/` da Estante: “TS pega preço string antes do browser”.\n\n**Checkpoint:** você explica a diferença entre erro de runtime e erro de compilação.\n\n**Erro comum:** achar que TS “roda no browser”. Quem roda é o JS gerado.',
          code: [
            {
              language: 'typescript',
              caption: 'No Playground: a segunda chamada quebra',
              code: `function addToCart(
  cart: { title: string; price: number; quantity: number }[],
  title: string,
  price: number,
  quantity: number
) {
  cart.push({ title, price, quantity })
  return cart
}

const cart: { title: string; price: number; quantity: number }[] = []
addToCart(cart, "Clean Code", 49.9, 1)
// addToCart(cart, "Clean Code", "49.9", 1) // Erro de tipo`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm5-l1-q1',
          type: ExerciseType.Quiz,
          question: 'Quando o TypeScript costuma apontar o erro de tipo?',
          options: [
            { id: 'a', text: 'Só depois do deploy em produção', correct: false },
            {
              id: 'b',
              text: 'Em tempo de compilação / no editor, antes de rodar no browser',
              correct: true,
            },
            { id: 'c', text: 'Somente no CSS', correct: false },
            { id: 'd', text: 'Nunca — tipos são só comentários', correct: false },
          ],
          explanation:
            'O grande ganho é feedback cedo: editor e tsc. Tipos não existem no JS emitido.',
        },
        {
          id: 'm5-l1-c1',
          type: ExerciseType.Code,
          statement:
            'Qual é a extensão usual de um arquivo TypeScript com React/JSX? Digite a extensão com o ponto.',
          expectedAnswer: '.tsx',
          hint: 'TS + XML/JSX.',
          solution: '.tsx\n\nArquivos React com JSX usam .tsx; lógica sem JSX pode ser .ts.',
        },
        {
          id: 'm5-l1-p1',
          type: ExerciseType.Proposed,
          statement:
            'No README da Estante, adicione a seção “Por que TypeScript” em 5–8 linhas com suas palavras, citando o exemplo do preço. Commit: `docs: explain why Estante adopts TypeScript`.',
          checklist: [
            'Seção no README',
            'Exemplo de bug de tipo citado',
            'Commit feito',
          ],
        },
      ],
      references: [
        {
          label: 'TypeScript — Why TypeScript',
          url: 'https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html',
          source: ReferenceSource.TypeScript,
        },
        {
          label: 'TypeScript Playground',
          url: 'https://www.typescriptlang.org/play',
          source: ReferenceSource.TypeScript,
        },
      ],
    },
    {
      id: 'm5-l2',
      slug: 'tipos-fundamentais',
      order: 2,
      title: 'Tipos fundamentais',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 28,
      summary:
        'Anotações, unions, type vs interface, opcionais — tipar Book, CartItem e User da Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Anotar e inferir',
          content:
            'Você pode **anotar** o tipo: `const price: number = 49.9`.\nOu deixar o TS **inferir**: `const price = 49.9` // number.\n\nAnote quando:\n\n- a inferência fica vaga (`any` escondido),\n- define contrato público (props, retorno de função, dados de API),\n- quer documentar intenção.\n\n**Arrays:** `Book[]` ou `Array<Book>`.\n**Opcionais:** `subtitle?: string` — pode ser `undefined`.\n**Union:** `status: "pending" | "paid"` — um de um conjunto.\n**`any`:** fuga de emergência. Evite; prefira `unknown` + checagem se precisar.',
        },
        {
          kind: SectionKind.Theory,
          title: 'type vs interface (visão prática)',
          content:
            'Ambos descrevem formatos de objeto.\n\n- **`type`** — unions, interseções, aliases de qualquer forma. Muito flexível.\n- **`interface`** — foco em formato de objeto; pode ser “aberta” (declaration merging) — mais raro no app do dia a dia.\n\n**Regra simples para a Estante:** use `type` para `Book`, `CartItem`, unions de status. Se o time preferir `interface` para objetos, seja consistente. O mercado aceita os dois; inconsistência é o problema.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Dica',
          content:
            'Nomeie tipos de domínio em PascalCase: `Book`, `CartItem`, `Order`. Igual à convenção de componentes React — o cérebro agradece.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: types/book.ts',
          content:
            '**Cenário:** extrair o contrato dos dados que o M4 já usava em JS.\n\n**Passo a passo:**\n\n1. Na Estante, crie pasta `web/ts/` (ou inicie um mini projeto Vite TS — milestone completo na última lição).\n2. Crie `types.ts` com `Book`, `CartItem` e `User` como no bloco.\n3. Tipar um array: `const books: Book[] = [...]`.\n4. Propositalmente omita `price` em um objeto e veja o erro.\n5. Commit: `feat: add Book and CartItem types`.\n\n**Checkpoint:** o editor completa `.title`, `.price` ao digitar `book.`.\n\n**Erro comum:** tipar `books: object[]` — perde todo o valor do TS.',
          code: [
            {
              language: 'typescript',
              caption: 'Tipos da Estante',
              code: `type Book = {
  title: string
  author: string
  price: number
  category: string
  inStock: boolean
  subtitle?: string
}

type CartItem = {
  title: string
  price: number
  quantity: number
}

type User = {
  id: string
  name: string
  email: string
}

const books: Book[] = [
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    price: 49.9,
    category: "Técnica",
    inStock: true,
  },
]`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm5-l2-q1',
          type: ExerciseType.Quiz,
          question: 'O que significa `subtitle?: string` em Book?',
          options: [
            { id: 'a', text: 'subtitle é obrigatório e sempre number', correct: false },
            {
              id: 'b',
              text: 'subtitle é opcional (pode ser undefined)',
              correct: true,
            },
            { id: 'c', text: 'subtitle é um array de strings', correct: false },
            { id: 'd', text: 'subtitle só existe em runtime', correct: false },
          ],
          explanation:
            'O ? marca propriedade opcional.',
        },
        {
          id: 'm5-l2-c1',
          type: ExerciseType.Code,
          statement:
            'Como se declara um array de Book em TypeScript? Digite a anotação de tipo completa para a variável books (sem o valor).',
          expectedAnswer: 'const books: Book[]',
          hint: 'Nome + : + Tipo[]',
          solution: 'const books: Book[]\n\nTambém vale Array<Book>.',
        },
        {
          id: 'm5-l2-p1',
          type: ExerciseType.Proposed,
          statement:
            'Crie `Book`, `CartItem` e `User` na Estante e migre o array de livros para `Book[]`. Commit.',
          checklist: [
            'Três types criados',
            'books tipado como Book[]',
            'Erro proposital testado e revertido',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'TypeScript Handbook — Everyday Types',
          url: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html',
          source: ReferenceSource.TypeScript,
        },
        {
          label: 'TypeScript — Object Types',
          url: 'https://www.typescriptlang.org/docs/handbook/2/objects.html',
          source: ReferenceSource.TypeScript,
        },
      ],
    },
    {
      id: 'm5-l3',
      slug: 'const-e-enum',
      order: 3,
      title: 'const, enum e literais',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 26,
      summary:
        'as const, union de literais e enum — CATEGORIES e OrderStatus da Estante (padrão que esta app de ensino também usa).',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Union de literais vs enum',
          content:
            'Muitas vezes você não quer “qualquer string” — quer um conjunto fechado.\n\n**Union de literais:**\n`type OrderStatus = "pending" | "paid" | "shipped"`\n\n**`as const`:** congela um array/objeto para o TS inferir literais exatos.\n`const CATEGORIES = ["Ficção", "Técnica", "Infantil"] as const`\n\n**`enum`:** existe no TS, gera objeto em runtime. Útil em alguns códigos legados; em apps modernos muitos times preferem **union + as const** (mais simples no bundle, alinhado a JSON/APIs).\n\nNesta própria base de ensino usamos o padrão `as const` + type derivado (veja `ExerciseType`) — é o que você vai ver bastante no mercado React.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Objetos de constantes (mapa nome → valor)',
          content:
            '```ts\nexport const OrderStatus = {\n  Pending: "pending",\n  Paid: "paid",\n  Shipped: "shipped",\n} as const\n\nexport type OrderStatus =\n  (typeof OrderStatus)[keyof typeof OrderStatus]\n```\n\nVocê ganha: autocomplete `OrderStatus.Paid`, tipo `"pending" | "paid" | "shipped"`, e valor real em runtime — sem `enum` clássico.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Conexão com M0.5',
          content:
            'Constantes em SCREAMING_SNAKE ou objeto PascalCase (`OrderStatus`) — o time define; o importante é consistência. Categorias de livro: array `as const` em kebab/texto humano.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: CATEGORIES e OrderStatus',
          content:
            '**Cenário:** o filtro de categoria e o futuro pedido precisam de valores fechados.\n\n**Passo a passo:**\n\n1. Crie `constants.ts` com `CATEGORIES` e `OrderStatus` como no bloco.\n2. Tipar `category` em `Book` como `(typeof CATEGORIES)[number]` (ou union explícita).\n3. Criar `type Order = { id: string; status: OrderStatus; items: CartItem[] }`.\n4. Tente `status: "cancelled"` sem estar na union — deve falhar.\n5. Commit: `feat: add categories and order status constants`.\n\n**Checkpoint:** o select de categorias no futuro React pode mapear `CATEGORIES` sem strings mágicas soltas.\n\n**Erro comum:** `category: string` amplo demais — qualquer typo passa.',
          code: [
            {
              language: 'typescript',
              caption: 'constants.ts da Estante',
              code: `export const CATEGORIES = ["Ficção", "Técnica", "Infantil"] as const
export type Category = (typeof CATEGORIES)[number]

export const OrderStatus = {
  Pending: "pending",
  Paid: "paid",
  Shipped: "shipped",
} as const

export type OrderStatus =
  (typeof OrderStatus)[keyof typeof OrderStatus]

export type Book = {
  title: string
  author: string
  price: number
  category: Category
  inStock: boolean
}`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm5-l3-q1',
          type: ExerciseType.Quiz,
          question: 'Para que serve `as const` em um array de categorias?',
          options: [
            { id: 'a', text: 'Apagar o array em runtime', correct: false },
            {
              id: 'b',
              text: 'Fazer o TypeScript inferir literais exatos (não só string[])',
              correct: true,
            },
            { id: 'c', text: 'Converter para enum automaticamente no browser', correct: false },
            { id: 'd', text: 'Desativar o ESLint', correct: false },
          ],
          explanation:
            'as const estreita os tipos para os literais do array.',
        },
        {
          id: 'm5-l3-c1',
          type: ExerciseType.Code,
          statement:
            'Complete a union de literais: type OrderStatus = "pending" | "paid" | ____',
          expectedAnswer: '"shipped"',
          hint: 'O terceiro status da Estante na trilha.',
          solution: '"shipped"\n\ntype OrderStatus = "pending" | "paid" | "shipped"',
        },
        {
          id: 'm5-l3-p1',
          type: ExerciseType.Proposed,
          statement:
            'Implemente CATEGORIES + OrderStatus na Estante e restrinja Book.category. Commit.',
          checklist: [
            'CATEGORIES com as const',
            'OrderStatus objeto + type',
            'Book.category restrito',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'TypeScript — Literal Types',
          url: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types',
          source: ReferenceSource.TypeScript,
        },
        {
          label: 'TypeScript — const assertions',
          url: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-4.html#const-assertions',
          source: ReferenceSource.TypeScript,
        },
      ],
    },
    {
      id: 'm5-l4',
      slug: 'funcoes-e-generics',
      order: 4,
      title: 'Funções e generics (noção)',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 30,
      summary:
        'Tipar parâmetros/retorno e generics básicos — formatPrice, filterByCategory e prévia de useState<Book[]> [INT].',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Funções tipadas',
          content:
            '```ts\nfunction formatPrice(price: number): string {\n  return price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })\n}\n```\n\n- Parâmetros anotados.\n- Retorno anotado (ou inferido).\n- Opcionais: `quantity?: number` ou default `quantity = 1`.\n\nSe esquecer o `return`, o TS reclama quando o retorno declarado não é `void`.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Generics — noção que destrava React e Supabase',
          content:
            '**Generic** = tipo parâmetro. Em vez de duplicar funções para `Book[]` e `CartItem[]`, você diz “array de T”.\n\n`function first<T>(items: T[]): T | undefined {\n  return items[0]\n}`\n\n`Array<Book>` é o mesmo espírito.\n\nNo React: `useState<Book[]>([])` — o estado é array de Book.\nNo Supabase: o client tipa tabelas com generics.\n\nPor agora: reconheça `<T>`, use `Book[]`, e tipar bem as funções da Estante. Aprofundamos no uso real nos módulos React.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Atenção',
          content:
            'Não force generic em tudo. Se a função só lida com Book, `Book[]` explícito é mais claro que `<T>` abstrato.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: utils tipados',
          content:
            '**Cenário:** migrar `formatPrice`, `filterByCategory` e `addToCart` para TS.\n\n**Passo a passo:**\n\n1. Renomeie/crie `catalog-utils.ts` e `cart-utils.ts`.\n2. Aplique as assinaturas do bloco abaixo.\n3. Ajuste imports; rode o check do TypeScript (`npx tsc --noEmit` se já tiver tsconfig, ou Vite).\n4. Corrija cada erro até zerar.\n5. Commit: `feat: type Estante cart and catalog utils`.\n\n**Checkpoint:** chamar `filterByCategory(books, "Romance")` falha se "Romance" não está em `Category`.\n\n**Erro comum:** `books: any[]` para “calar” o compilador — derrota o propósito.',
          code: [
            {
              language: 'typescript',
              caption: 'Assinaturas tipadas',
              code: `import type { Book, CartItem, Category } from "./types"

export function formatPrice(price: number): string {
  return price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
}

export function filterByCategory(
  books: Book[],
  category: Category
): Book[] {
  return books.filter((book) => book.category === category)
}

export function addToCart(
  cart: CartItem[],
  book: Book,
  quantity = 1
): CartItem[] {
  const existing = cart.find((item) => item.title === book.title)
  if (existing) {
    existing.quantity += quantity
    return cart
  }
  return [...cart, { title: book.title, price: book.price, quantity }]
}`,
            },
          ],
        },
        {
          kind: SectionKind.Integration,
          title: 'Integrando o que você já sabe — JS da Estante ganha tipos',
          integrates: ['JavaScript', 'DOM', 'TypeScript'],
          content:
            'O M5 não inventa outro app: **tipa o que o M3/M4 já fizeram**.\n\n| Antes (JS) | Agora (TS) |\n| --- | --- |\n| Objeto livro “na confiança” | `type Book` |\n| `filterByCategory(books, cat)` | `cat: Category` |\n| Carrinho array solto | `CartItem[]` |\n| Erro de preço string em runtime | Erro no compilador |\n\n**Passo a passo do milestone M5:**\n\n1. Suba um Vite + TS **ou** adicione `tsconfig` e compile os `.ts` da pasta `web/` (escolha um caminho e documente no README).\n2. Migre `types`, `constants`, utils e o `main` que orquestra catálogo/carrinho.\n3. Mantenha o HTML/CSS; o script vira o bundle JS gerado (ou use Vite desde já — preparação para o M6).\n4. `tsc` / build limpo.\n5. PR: `feat: migrate Estante cart catalog to TypeScript` com “como rodar” atualizado.\n\n**Checkpoint:** o mesmo fluxo do M4 (filtrar, adicionar, CRUD do carrinho) funciona tipado.\n\n**Ponte para o M6:** no React você reutilizará `Book`, `CartItem` e `Category` quase sem mudança — só entrarão props e `useState<Book[]>`.',
        },
      ],
      exercises: [
        {
          id: 'm5-l4-q1',
          type: ExerciseType.Quiz,
          question: 'O que significa useState<Book[]>([]) no futuro React da Estante?',
          options: [
            { id: 'a', text: 'Estado inicial é um Book único', correct: false },
            {
              id: 'b',
              text: 'O estado é um array de Book, começando vazio',
              correct: true,
            },
            { id: 'c', text: 'Desativa o TypeScript', correct: false },
            { id: 'd', text: 'Cria uma tabela SQL', correct: false },
          ],
          explanation:
            'O generic de useState define o tipo do estado. Book[] + [] = lista vazia de livros.',
        },
        {
          id: 'm5-l4-c1',
          type: ExerciseType.Code,
          statement:
            'Complete a assinatura: function formatPrice(price: ____): string',
          expectedAnswer: 'number',
          hint: 'Tipo primitivo do preço.',
          solution: 'number\n\nfunction formatPrice(price: number): string',
        },
        {
          id: 'm5-l4-p1',
          type: ExerciseType.Proposed,
          statement:
            'Finalize o milestone M5: Estante tipada (Book, CartItem, Category, utils, build/tsc limpo), README com como rodar, PR mergeado.',
          checklist: [
            'Tipos e constants no repo',
            'Utils tipados',
            'Build ou tsc sem erro',
            'Fluxo catálogo+carrinho ok',
            'PR mergeado',
          ],
        },
      ],
      references: [
        {
          label: 'TypeScript — More on Functions',
          url: 'https://www.typescriptlang.org/docs/handbook/2/functions.html',
          source: ReferenceSource.TypeScript,
        },
        {
          label: 'TypeScript — Generics',
          url: 'https://www.typescriptlang.org/docs/handbook/2/generics.html',
          source: ReferenceSource.TypeScript,
        },
      ],
    },
  ],
}
