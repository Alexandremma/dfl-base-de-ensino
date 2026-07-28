import {
  CalloutVariant,
  ExerciseType,
  LessonLevel,
  ReferenceSource,
  SectionKind,
} from '@/enums/content'
import type { Module } from '@/types/content'

export const module03Javascript: Module = {
  id: 'm3',
  slug: 'javascript',
  order: 3,
  title: 'JavaScript Moderno (ES6+)',
  description:
    'Variáveis, tipos primitivos, funções, desestruturação, arrays e async — a lógica do catálogo da Estante.',
  milestone:
    'Script JS que carrega e filtra uma lista de livros, plugado no HTML/CSS da Estante.',
  lessons: [
    {
      id: 'm3-l1',
      slug: 'variaveis-e-tipos-primitivos',
      order: 1,
      title: 'Variáveis e tipos primitivos',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 28,
      summary:
        'let/const, string, number, boolean, null, undefined (e noção de symbol/bigint) — os tijolos dos dados da Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Por que JavaScript agora?',
          content:
            'Com HTML e CSS, a Estante **existe visualmente**. JavaScript (JS) adiciona **comportamento**: filtrar livros, calcular total do carrinho, buscar dados, reagir a cliques.\n\nNo browser, o JS roda no motor do navegador (V8 no Chrome, por exemplo). No mercado moderno usamos sobretudo a sintaxe **ES6+** (ECMAScript 2015 em diante): `let`/`const`, arrow functions, módulos, `async/await`.\n\nAntes de funções e arrays, precisamos dominar **como guardar e tipar valores** — senão o total do carrinho vira `"1999"` (texto) em vez de `19.99` (número).',
        },
        {
          kind: SectionKind.Theory,
          title: 'let, const (e por que var saiu de cena)',
          content:
            '**Variável** é um nome que aponta para um valor.\n\n- **`const`:** a *referência* não pode ser reatribuída. Use por padrão. (Objetos/arrays em `const` ainda podem ter conteúdo interno alterado — veremos isso em objetos.)\n- **`let`:** permite reatribuir. Use quando o valor realmente muda (ex.: contador, quantidade no carrinho).\n- **`var`:** legado. Tem regras de escopo confusas (*hoisting*). Em código novo profissional: **não use `var`**.\n\n**Escopo de bloco:** `let` e `const` existem dentro de `{ ... }` (if, for, função). Isso evita “vazar” variáveis.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Tipos primitivos — o embasamento que falta em muitos cursos',
          content:
            'JavaScript tem tipos dinâmicos (o valor tem tipo; a variável pode mudar). Os **primitivos** são valores “simples”, comparados por valor:\n\n1. **`string`** — texto. Ex.: título `"O Nome do Vento"`. Aspas simples, duplas ou *template literal* com crase: `` `Livro: ${title}` ``.\n2. **`number`** — números inteiros ou decimais. Ex.: preço `49.9`. Não existe `int`/`float` separados como em outras linguagens.\n3. **`boolean`** — `true` ou `false`. Ex.: `inStock`, `isEbook`.\n4. **`null`** — ausência **intencional** de valor. Ex.: “ainda não há cupom”.\n5. **`undefined`** — valor ainda não definido (variável declarada sem valor, propriedade inexistente).\n6. **`symbol`** (noção) — identificador único; raro no dia a dia júnior.\n7. **`bigint`** (noção) — inteiros enormes; pouco comum em front de e-commerce.\n\n**Não-primitivos (próximas lições):** objetos e arrays — comparados/manipulados por referência.\n\n**Checagem:** `typeof "olá"` → `"string"`; `typeof 10` → `"number"`; `typeof null` → `"object"` (bug histórico da linguagem — memorize o caso especial).',
        },
        {
          kind: SectionKind.Theory,
          title: 'Comparação e coerção: onde nascem bugs de carrinho',
          content:
            '**`===` (estrito):** compara valor **e** tipo. Prefira sempre no código profissional.\n**`==` (frouxo):** tenta converter tipos antes de comparar — fonte clássica de bugs.\n\n**Coerção:** JS converte tipos sozinho em algumas operações. Ex.: `"10" + 5` → `"105"` (concatena); `"10" - 5` → `5` (vira número). No total do carrinho, misturar string com number é perigoso.\n\n**Boas práticas na Estante:**\n\n- Preço sempre `number`.\n- Texto de UI sempre `string`.\n- Flags sempre `boolean`.\n- Converter de input HTML com `Number(value)` ou `parseFloat`, e validar `Number.isNaN`.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Atenção',
          content:
            '`typeof null === "object"` é um erro histórico. Para testar null de verdade: `value === null`. Para “tem valor útil”: muitas vezes `value != null` (pega null e undefined) — com cuidado e consciência.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: modelar um livro com primitivos',
          content:
            '**Cenário:** vamos descrever um livro da Estante só com primitivos (ainda sem objeto completo).\n\n**Pré-requisitos:** abra o DevTools do navegador (F12) → aba Console; ou crie `web/js/playground.js` depois.\n\n**Passo a passo:**\n\n1. No Console, declare as constantes do bloco abaixo.\n2. Calcule um subtotal: `quantity * price`.\n3. Troque `price` por `"49.90"` (string) e some de novo — veja o resultado estranho com `+` se concatenar sem converter.\n4. Corrija com `Number(price)`.\n5. Compare `inStock === true` vs `inStock == 1` e observe a diferença de intenção.\n\n**Checkpoint:** você explica, para cada variável, qual primitivo é e por quê.\n\n**Erro comum:** ler preço do `<input>` (sempre string) e somar sem converter.',
          code: [
            {
              language: 'javascript',
              caption: 'Primitivos de um livro da Estante',
              code: `const title = "Clean Code"
const author = "Robert C. Martin"
const price = 49.9
const inStock = true
const coupon = null // ainda sem cupom

let quantity = 2
const subtotal = quantity * price

console.log(typeof title)   // "string"
console.log(typeof price)   // "number"
console.log(typeof inStock) // "boolean"
console.log(subtotal)       // 99.8`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm3-l1-q1',
          type: ExerciseType.Quiz,
          question: 'Qual declaração você deve preferir por padrão em código moderno?',
          options: [
            { id: 'a', text: 'var', correct: false },
            { id: 'b', text: 'const (e let quando precisar reatribuir)', correct: true },
            { id: 'c', text: 'Sempre let, nunca const', correct: false },
            { id: 'd', text: 'Só variáveis globais sem palavra-chave', correct: false },
          ],
          explanation:
            'const por padrão; let quando o valor muda. var é legado.',
        },
        {
          id: 'm3-l1-q2',
          type: ExerciseType.Quiz,
          question: 'Na Estante, o preço do livro deve ser armazenado preferencialmente como…',
          options: [
            { id: 'a', text: 'string com R$', correct: false },
            { id: 'b', text: 'number (e formatar para exibir na UI)', correct: true },
            { id: 'c', text: 'boolean', correct: false },
            { id: 'd', text: 'null sempre', correct: false },
          ],
          explanation:
            'Calcule com number; use string só na hora de mostrar (ex.: formatPrice).',
        },
        {
          id: 'm3-l1-c1',
          type: ExerciseType.Code,
          statement:
            'Qual operador de comparação estrita (valor e tipo) você deve preferir? Digite só o operador.',
          expectedAnswer: '===',
          hint: 'Três caracteres iguais.',
          solution: '===\n\nCompara valor e tipo, sem coerção frouxa.',
        },
        {
          id: 'm3-l1-p1',
          type: ExerciseType.Proposed,
          statement:
            'Crie `web/js/book-primitives.js` com 3 livros descritos via variáveis primitivas (title, price, inStock) e um `console.log` do subtotal de um deles. Commit: `feat: explore primitives for Estante books`.',
          checklist: [
            'Arquivo criado',
            'Pelo menos string, number e boolean usados',
            'Subtotal calculado com number',
            'Commit feito',
          ],
        },
      ],
      references: [
        {
          label: 'MDN — Gramática e tipos',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Grammar_and_types',
          source: ReferenceSource.MDN,
        },
        {
          label: 'MDN — typeof',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Operators/typeof',
          source: ReferenceSource.MDN,
        },
      ],
    },
    {
      id: 'm3-l2',
      slug: 'padroes-de-funcoes',
      order: 2,
      title: 'Padrões de funções',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 24,
      summary:
        'Declaração, expressão, arrow function e parâmetros — formatPrice e addToCart na Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Função = comportamento reutilizável',
          content:
            'Uma **função** agrupa instruções sob um nome (ou como valor). Evita copiar/colar a lógica de preço em 10 lugares.\n\nFormas comuns em ES6+:\n\n1. **Declaração:** `function formatPrice(price) { ... }`\n2. **Expressão / const:** `const formatPrice = function (price) { ... }`\n3. **Arrow function:** `const formatPrice = (price) => { ... }` — sintaxe curta, muito usada em callbacks (`.map`, handlers).\n\n**Parâmetros default:** `function addToCart(book, quantity = 1)`.\n**Retorno:** `return` devolve um valor para quem chamou. Sem `return`, o resultado é `undefined`.\n\n**Escopo:** variáveis criadas dentro da função não vazam para fora (salvo se você retornar ou mutar algo externo — cuidado).',
        },
        {
          kind: SectionKind.Theory,
          title: 'Arrow functions no dia a dia',
          content:
            'Arrow curta com retorno implícito: `const double = (n) => n * 2`.\n\nCom bloco `{ }`, o `return` precisa ser explícito.\n\n**Atenção com `this`:** arrows não têm `this` próprio (herdam do escopo). Em classes/métodos de objeto isso importa; em funções utilitárias da Estante (`formatPrice`) quase sempre arrows são ótimas.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Dica de mercado',
          content:
            'Nomeie funções com verbo + objetivo: `formatPrice`, `addToCart`, `filterByCategory`. Quem lê o código entende a intenção sem abrir o corpo.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: formatPrice e addToCart',
          content:
            '**Cenário:** utilitários que a UI vai chamar o tempo todo.\n\n**Passo a passo:**\n\n1. Crie `web/js/cart-utils.js`.\n2. Implemente `formatPrice` e `addToCart` como no bloco abaixo.\n3. No Console (ou num script temporário), chame `formatPrice(49.9)` e espere algo como `"R$ 49,90"` (locale pode variar).\n4. Simule um carrinho array e chame `addToCart` duas vezes com o mesmo título — a quantidade deve somar.\n5. Commit: `feat: add formatPrice and addToCart helpers`.\n\n**Checkpoint:** você explica a diferença entre “formatar para mostrar” e “calcular com number”.\n\n**Erro comum:** `formatPrice` devolver number — formatação é string de UI.',
          code: [
            {
              language: 'javascript',
              caption: 'web/js/cart-utils.js',
              code: `export function formatPrice(price) {
  return price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
}

export function addToCart(cart, bookTitle, price, quantity = 1) {
  const existing = cart.find((item) => item.title === bookTitle)
  if (existing) {
    existing.quantity += quantity
    return cart
  }
  cart.push({ title: bookTitle, price, quantity })
  return cart
}`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm3-l2-q1',
          type: ExerciseType.Quiz,
          question: 'Por que formatPrice deve receber number e devolver string?',
          options: [
            { id: 'a', text: 'Porque HTML não aceita number', correct: false },
            {
              id: 'b',
              text: 'Porque calculamos com number e só formatamos na hora de exibir',
              correct: true,
            },
            { id: 'c', text: 'Porque const não aceita number', correct: false },
            { id: 'd', text: 'Porque Git exige string', correct: false },
          ],
          explanation:
            'Separe dado (number) de apresentação (string formatada).',
        },
        {
          id: 'm3-l2-c1',
          type: ExerciseType.Code,
          statement:
            'Escreva uma arrow function de uma linha chamada double que recebe n e devolve n * 2. Use a forma com retorno implícito.',
          expectedAnswer: 'const double = (n) => n * 2',
          hint: 'const nome = (param) => expressão',
          solution: 'const double = (n) => n * 2',
        },
        {
          id: 'm3-l2-p1',
          type: ExerciseType.Proposed,
          statement:
            'Implemente `formatPrice` e `addToCart` na Estante e teste no Console. Documente 2 chamadas de exemplo em `docs/js-funcoes.md`.',
          checklist: [
            'Funções implementadas',
            'Teste manual feito',
            'Docs com exemplos',
            'Commit feito',
          ],
        },
      ],
      references: [
        {
          label: 'MDN — Funções',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Functions',
          source: ReferenceSource.MDN,
        },
        {
          label: 'MDN — Arrow functions',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Functions/Arrow_functions',
          source: ReferenceSource.MDN,
        },
      ],
    },
    {
      id: 'm3-l3',
      slug: 'objetos-e-desestruturacao',
      order: 3,
      title: 'Objetos e desestruturação',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 25,
      summary:
        'Objetos, spread/rest e desestruturação — o formato natural de um livro e da resposta `{ data, error }`.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Objetos: dados com nome',
          content:
            'Um **objeto** agrupa propriedades relacionadas: um livro tem `title`, `author`, `price`, `category`.\n\n```js\nconst book = { title: "Clean Code", price: 49.9, inStock: true }\n```\n\nAcesso: `book.title` ou `book["title"]`.\n\nObjetos são **referência**: duas variáveis podem apontar para o mesmo objeto. Mutar um afeta o outro — por isso imutabilidade (spread) é tão citada no React depois.\n\n**Shorthand:** se a variável já se chama `title`, `{ title }` é igual a `{ title: title }`.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Desestruturação, spread e rest',
          content:
            '**Desestruturação de objeto:** extrair propriedades para variáveis.\n`const { title, price } = book`\n\n**Desestruturação de array:** `const [first, second] = books`\n\n**Spread (`...`):** copiar/mesclar. `const updated = { ...book, price: 39.9 }` cria objeto novo.\n\n**Rest:** juntar o restante. `const { title, ...rest } = book`.\n\nNo Supabase (Módulo 10) você verá o padrão `const { data, error } = await ...` — é desestruturação pura.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Leve isto adiante',
          content:
            'Na Estante, pense “livro = objeto”. Lista de livros = array de objetos. Quase toda UI moderna gira em torno disso.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: objeto Book + desestruturar',
          content:
            '**Cenário:** padronizar o formato de um livro e extrair campos para a UI.\n\n**Passo a passo:**\n\n1. Em `web/js/books-data.js`, crie um array `books` com 3 objetos (title, author, price, category, inStock).\n2. Pegue o primeiro livro e desestruture `title` e `price`.\n3. Crie uma versão promocional com spread: preço 10% menor, sem mutar o original.\n4. `console.log` o original e o promocional — preços diferentes.\n5. Commit: `feat: model Estante books as objects`.\n\n**Checkpoint:** você não mutou o objeto original ao “aplicar promoção”.\n\n**Erro comum:** `book2 = book1` e achar que copiou — só copiou a referência.',
          code: [
            {
              language: 'javascript',
              caption: 'Objeto + desestruturação + spread',
              code: `const book = {
  title: "O Nome do Vento",
  author: "Patrick Rothfuss",
  price: 59.9,
  category: "Ficção",
  inStock: true,
}

const { title, price } = book
const promo = { ...book, price: Number((price * 0.9).toFixed(2)) }

console.log(title, price)
console.log(book.price)  // original intacto
console.log(promo.price) // preço promocional`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm3-l3-q1',
          type: ExerciseType.Quiz,
          question: 'O que faz `const { data, error } = response`?',
          options: [
            { id: 'a', text: 'Cria um array data/error', correct: false },
            {
              id: 'b',
              text: 'Extrai as propriedades data e error do objeto response',
              correct: true,
            },
            { id: 'c', text: 'Converte response em string', correct: false },
            { id: 'd', text: 'Apaga as outras propriedades', correct: false },
          ],
          explanation:
            'É desestruturação de objeto — padrão do client Supabase e de muitas APIs.',
        },
        {
          id: 'm3-l3-c1',
          type: ExerciseType.Code,
          statement:
            'Complete: criar cópia do objeto book mudando só category para "Técnica", sem mutar o original (use spread).',
          expectedAnswer: 'const copy = { ...book, category: "Técnica" }',
          hint: 'Spread primeiro, depois a propriedade que muda.',
          solution: 'const copy = { ...book, category: "Técnica" }',
        },
        {
          id: 'm3-l3-p1',
          type: ExerciseType.Proposed,
          statement:
            'Monte `books` com pelo menos 5 livros (objetos) cobrindo 3 categorias do seu `docs/ideias.md`. Commit.',
          checklist: [
            '5+ livros como objetos',
            'Campos title, author, price, category, inStock',
            'Commit feito',
          ],
        },
      ],
      references: [
        {
          label: 'MDN — Working with objects',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Working_with_objects',
          source: ReferenceSource.MDN,
        },
        {
          label: 'MDN — Destructuring',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Operators/Destructuring',
          source: ReferenceSource.MDN,
        },
      ],
    },
    {
      id: 'm3-l4',
      slug: 'arrays',
      order: 4,
      title: 'Arrays e funções de array',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 28,
      summary:
        '.map, .filter, .find, .reduce — transformar o catálogo e somar o carrinho da Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Array = lista ordenada',
          content:
            'Um **array** guarda uma sequência de valores: a lista de livros, os itens do carrinho.\n\n`const books = [book1, book2, book3]`\n\nÍndices começam em `0`. `books.length` é a quantidade.\n\nNo frontend moderno, preferimos **métodos que devolvem arrays novos** (imutabilidade) em vez de `push`/`splice` em todo lugar — especialmente quando formos para React.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Os métodos que o mercado usa todo dia',
          content:
            '- **`.map(fn)`** — transforma cada item → novo array do mesmo tamanho. Ex.: lista de títulos.\n- **`.filter(fn)`** — mantém quem passa no teste. Ex.: só categoria `"Ficção"`.\n- **`.find(fn)`** — primeiro que satisfaz (ou `undefined`). Ex.: achar livro por título.\n- **`.some` / `.every`** — existe algum? / todos?\n- **`.reduce(fn, inicial)`** — acumula um valor. Ex.: total do carrinho.\n\nA função que você passa recebe `(item, index, array)`. Na prática usamos muito `(book) => ...`.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Dica',
          content:
            'Encadeie com clareza: `books.filter(...).map(...)`. Se ficar ilegível, quebre em constantes intermediárias (`const fiction = ...`).',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: filtrar catálogo e totalizar carrinho',
          content:
            '**Cenário:** a partir do array `books`, gerar a lista filtrada e o total.\n\n**Passo a passo:**\n\n1. Use o `books` da lição anterior.\n2. Filtre por categoria `"Ficção"`.\n3. Mapeie para strings `"Título — R$ ..." ` usando `formatPrice` se já tiver.\n4. Crie um carrinho mock `[{ price, quantity }, ...]` e some com `reduce`.\n5. Commit: `feat: filter books and reduce cart total`.\n\n**Checkpoint:** filtro não altera o array original (`books` continua com todos).\n\n**Erro comum:** esquecer o valor inicial do `reduce` (`0`) — aí o primeiro item vira o acumulador errado.',
          code: [
            {
              language: 'javascript',
              caption: 'filter + map + reduce na Estante',
              code: `const fiction = books.filter((book) => book.category === "Ficção")

const labels = fiction.map(
  (book) => book.title + " — " + book.price
)

const cart = [
  { title: "Clean Code", price: 49.9, quantity: 1 },
  { title: "O Nome do Vento", price: 59.9, quantity: 2 },
]

const total = cart.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
)

console.log(labels)
console.log(total) // 169.7`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm3-l4-q1',
          type: ExerciseType.Quiz,
          question: 'Qual método usa para obter só os livros em estoque?',
          options: [
            { id: 'a', text: 'map', correct: false },
            { id: 'b', text: 'filter', correct: true },
            { id: 'c', text: 'reduce', correct: false },
            { id: 'd', text: 'typeof', correct: false },
          ],
          explanation:
            'filter mantém itens que passam no teste (ex.: inStock === true).',
        },
        {
          id: 'm3-l4-c1',
          type: ExerciseType.Code,
          statement:
            'Complete o reduce do total do carrinho (uma linha do callback): (sum, item) => ____',
          expectedAnswer: 'sum + item.price * item.quantity',
          hint: 'Some preço vezes quantidade ao acumulador.',
          solution: 'sum + item.price * item.quantity',
        },
        {
          id: 'm3-l4-p1',
          type: ExerciseType.Proposed,
          statement:
            'Implemente `filterByCategory(books, category)` e `getCartTotal(cart)` em `web/js/catalog-utils.js`. Teste no Console. Commit.',
          checklist: [
            'Duas funções utilitárias',
            'filter e reduce usados',
            'Teste manual',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'MDN — Array',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array',
          source: ReferenceSource.MDN,
        },
        {
          label: 'MDN — Array.prototype.map',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/map',
          source: ReferenceSource.MDN,
        },
      ],
    },
    {
      id: 'm3-l5',
      slug: 'classes-e-modulos',
      order: 5,
      title: 'Classes e módulos',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 24,
      summary:
        'class (noção), import/export — organizar books.js e cart.js como no mercado.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Módulos ES: parar de jogar tudo num arquivo só',
          content:
            '**ES Modules** (`import` / `export`) dividem o código em arquivos com responsabilidade clara — base do padrão **service** que virá depois.\n\n- `export function filterByCategory...` ou `export const books = [...]`\n- `import { books } from "./books-data.js"`\n\nNo browser, scripts de módulo precisam de `type="module"` no `<script>` (veremos na integração).\n\n**Por que importa:** times não compartilham um `app.js` de 3.000 linhas. Separar `books-data.js`, `catalog-utils.js`, `cart-utils.js` já é mentalidade profissional.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Classes — noção prática',
          content:
            '**`class`** é açúcar sintático para criar objetos com métodos compartilhados.\n\n```js\nclass Cart {\n  constructor() { this.items = [] }\n  add(book) { this.items.push(book) }\n}\n```\n\nNo React moderno usamos **funções** e hooks, não classes de componente (exceto legado). Mesmo assim, bibliotecas e backend ainda usam classes — vale reconhecer `constructor`, métodos e `this`.\n\nPara a Estante neste módulo, **módulos + funções** bastam; classes são vocabulário.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Leve isto adiante',
          content:
            'Arquivo de dados ≠ arquivo de regras. `books-data.js` exporta dados; `catalog-utils.js` exporta funções. Misturar os dois atrapalha teste e leitura.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: separar data e utils',
          content:
            '**Cenário:** deixar o projeto JS cheirando a código de time.\n\n**Passo a passo:**\n\n1. Garanta `web/js/books-data.js` com `export const books = [...]`.\n2. Em `catalog-utils.js`, `import { books } from "./books-data.js"` só se precisar — ou receba `books` por parâmetro (melhor para testar).\n3. Prefira: utils **recebem** dados (`filterByCategory(books, "Ficção")`) em vez de importar a lista global sempre.\n4. Crie `web/js/main.js` que importa utils + data e só orquestra `console.log` dos resultados.\n5. Commit: `refactor: split Estante js into data and utils modules`.\n\n**Checkpoint:** nenhum arquivo “faz tudo”.\n\n**Erro comum:** esquecer a extensão `.js` no import no browser (`./books-data` pode falhar conforme o ambiente).',
          code: [
            {
              language: 'javascript',
              caption: 'main.js orquestrando módulos',
              code: `import { books } from "./books-data.js"
import { filterByCategory } from "./catalog-utils.js"
import { formatPrice } from "./cart-utils.js"

const fiction = filterByCategory(books, "Ficção")
console.log(
  fiction.map((b) => b.title + " (" + formatPrice(b.price) + ")")
)`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm3-l5-q1',
          type: ExerciseType.Quiz,
          question: 'Para usar import/export no browser, o script precisa de…',
          options: [
            { id: 'a', text: 'type="module"', correct: true },
            { id: 'b', text: 'type="text/css"', correct: false },
            { id: 'c', text: 'defer="false" obrigatório sem module', correct: false },
            { id: 'd', text: 'Nada — import funciona em qualquer script', correct: false },
          ],
          explanation:
            'ES Modules no browser exigem <script type="module">.',
        },
        {
          id: 'm3-l5-p1',
          type: ExerciseType.Proposed,
          statement:
            'Separe data/utils/main na pasta `web/js/` com import/export. Rode via script module (próxima lição completa a ponte no HTML). Commit da estrutura.',
          checklist: [
            'Pelo menos 3 arquivos JS modulados',
            'export/import funcionando',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'MDN — JavaScript modules',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Modules',
          source: ReferenceSource.MDN,
        },
        {
          label: 'MDN — Classes',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Classes',
          source: ReferenceSource.MDN,
        },
      ],
    },
    {
      id: 'm3-l6',
      slug: 'assincronismo',
      order: 6,
      title: 'Assincronismo',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 30,
      summary:
        'Promises, async/await e fetch — buscar o catálogo e plugar o JS no HTML/CSS da Estante [INT].',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Por que assíncrono existe',
          content:
            'Buscar livros numa API demora (rede). Se o JS “parasse tudo” esperando, a página congelaria.\n\n**Assíncrono** permite iniciar uma operação e continuar, tratando o resultado depois.\n\nPilares:\n\n1. **Promise** — objeto que representa um valor futuro (`pending` → `fulfilled` / `rejected`).\n2. **`async/await`** — sintaxe que lê como código síncrono, por cima de Promises.\n3. **`try/catch`** — capturar falhas (rede, 404, JSON inválido).\n4. **`fetch`** — API do browser para HTTP. Devolve Promise.\n\nNoção de **event loop:** a fila de tarefas do JS; você não precisa implementar, só entender que callbacks/promises não bloqueiam a UI da mesma forma que um loop infinito.',
        },
        {
          kind: SectionKind.Theory,
          title: 'fetch + async/await na prática',
          content:
            '```js\nasync function loadBooks() {\n  try {\n    const response = await fetch("/api/books")\n    if (!response.ok) throw new Error("Falha ao carregar")\n    const data = await response.json()\n    return data\n  } catch (error) {\n    console.error(error)\n    return []\n  }\n}\n```\n\nPor enquanto a Estante pode usar um JSON local (`web/data/books.json`) ou o array em módulo — o padrão `async` já fica treinado para o Supabase.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Atenção',
          content:
            '`fetch` só rejeita a Promise em erro de rede. HTTP 404/500 não cai no catch automaticamente — por isso checamos `response.ok`.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: carregar books.json',
          content:
            '**Cenário:** catálogo vem de um arquivo JSON (mock de API).\n\n**Passo a passo:**\n\n1. Crie `web/data/books.json` com um array JSON de livros (mesmos campos).\n2. Em `web/js/books-api.js`, exporte `async function fetchBooks()` com `fetch("./data/books.json")` (ajuste o path conforme onde o HTML abre).\n3. Trate `!response.ok` e `try/catch`.\n4. No `main.js`, `const books = await fetchBooks()` e filtre uma categoria.\n5. Commit: `feat: load Estante catalog with fetch`.\n\n**Se der errado:**\n\n- CORS / falha ao abrir HTML via `file://` → use Live Server ou `npx serve web`.\n- JSON inválido → vírgula sobrando; valide o arquivo.\n\n**Checkpoint:** `fetchBooks()` devolve array; erro simulado (nome de arquivo errado) cai no catch.',
          code: [
            {
              language: 'javascript',
              caption: 'books-api.js',
              code: `export async function fetchBooks() {
  try {
    const response = await fetch("./data/books.json")
    if (!response.ok) {
      throw new Error("Falha HTTP " + response.status)
    }
    return await response.json()
  } catch (error) {
    console.error("Não foi possível carregar o catálogo", error)
    return []
  }
}`,
            },
          ],
        },
        {
          kind: SectionKind.Integration,
          title: 'Integrando o que você já sabe — HTML + CSS + JS',
          integrates: ['HTML', 'CSS', 'JavaScript'],
          content:
            'Chegou o momento em que as **três camadas clássicas** da web se encontram na Estante.\n\n**O que cada uma faz agora:**\n\n1. **HTML** — estrutura do catálogo (`catalogo.html`): filtros, grid, cards.\n2. **CSS** — aparência (`styles.css`): layout Grid/Flex já feito no M2.\n3. **JavaScript** — comportamento: ler categoria selecionada, filtrar array, atualizar a lista (por enquanto via `console` ou texto simples; no M4 você manipula o DOM de verdade).\n\n**A ponte mecânica:** no final do `<body>` do `catalogo.html`:\n\n`<script type="module" src="./js/main.js"></script>`\n\n**Passo a passo da integração:**\n\n1. Abra `web/catalogo.html` (o do M2).\n2. Confirme o `<link rel="stylesheet" href="styles.css" />` no head.\n3. Antes de `</body>`, adicione o `<script type="module" src="./js/main.js"></script>`.\n4. No `main.js`, importe `fetchBooks` / `books` e `filterByCategory`.\n5. Leia um `<select id="category-filter">` (crie no HTML se ainda não existir) e, ao mudar, filtre e dê `console.log` dos títulos — ou preencha um `<pre id="result">` com os nomes.\n6. Abra pelo Live Server, mude o filtro, veja o CSS continuar igual e o JS reagir.\n7. Commit: `feat: wire catalog filter script into Estante html`.\n\n**Checkpoint:** você aponta no DevTools: elemento HTML, regra CSS, arquivo JS no painel Sources — e explica a responsabilidade de cada um.\n\n**O que falta (M4):** em vez de só logar, **criar/remover elementos no DOM** e ligar o botão “Adicionar ao carrinho”. A integração tripla fica completa com eventos.',
          code: [
            {
              language: 'html',
              caption: 'Trecho final do catalogo.html',
              code: `<label for="category-filter">Categoria</label>
<select id="category-filter">
  <option value="">Todas</option>
  <option value="Ficção">Ficção</option>
  <option value="Técnica">Técnica</option>
</select>

<pre id="result"></pre>

<script type="module" src="./js/main.js"></script>`,
            },
            {
              language: 'javascript',
              caption: 'main.js — orquestração inicial',
              code: `import { books } from "./books-data.js"
import { filterByCategory } from "./catalog-utils.js"

const select = document.querySelector("#category-filter")
const result = document.querySelector("#result")

function render() {
  const category = select.value
  const list = category ? filterByCategory(books, category) : books
  result.textContent = list.map((b) => b.title).join("\\n")
}

select.addEventListener("change", render)
render()`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm3-l6-q1',
          type: ExerciseType.Quiz,
          question: 'Por que usamos `type="module"` ao plugar o main.js na Estante?',
          options: [
            { id: 'a', text: 'Para o CSS funcionar', correct: false },
            {
              id: 'b',
              text: 'Para permitir import/export (ES Modules) no browser',
              correct: true,
            },
            { id: 'c', text: 'Para desativar o JavaScript', correct: false },
            { id: 'd', text: 'Porque HTML5 proíbe script sem type', correct: false },
          ],
          explanation:
            'type="module" ativa o sistema de módulos ES no navegador.',
        },
        {
          id: 'm3-l6-c1',
          type: ExerciseType.Code,
          statement:
            'Qual palavra-chave usamos antes de uma função para poder usar await dentro dela?',
          expectedAnswer: 'async',
          hint: 'async function nome() { ... }',
          solution: 'async\n\nSó funções async podem usar await no corpo.',
        },
        {
          id: 'm3-l6-p1',
          type: ExerciseType.Proposed,
          statement:
            'Finalize o milestone M3: JSON ou módulo de livros + filter no catálogo + `<script type="module">` no HTML. Abra PR descrevendo a integração HTML+CSS+JS. Prints do filtro funcionando.',
          checklist: [
            'fetch ou módulo de dados ok',
            'Filtro por categoria funcionando',
            'Script module ligado no HTML',
            'PR com descrição da integração',
          ],
        },
      ],
      references: [
        {
          label: 'MDN — Using promises',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Using_promises',
          source: ReferenceSource.MDN,
        },
        {
          label: 'MDN — fetch',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API/Using_Fetch',
          source: ReferenceSource.MDN,
        },
        {
          label: 'MDN — async function',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/async_function',
          source: ReferenceSource.MDN,
        },
      ],
    },
  ],
}
