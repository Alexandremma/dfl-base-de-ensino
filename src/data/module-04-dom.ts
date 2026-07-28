import {
  CalloutVariant,
  ExerciseType,
  LessonLevel,
  ReferenceSource,
  SectionKind,
} from '@/enums/content'
import type { Module } from '@/types/content'

export const module04Dom: Module = {
  id: 'm4',
  slug: 'dom-eventos',
  order: 4,
  title: 'DOM e Eventos',
  description:
    'Manipular a página e reagir a cliques — catálogo e carrinho da Estante em HTML/CSS/JS puro.',
  milestone:
    'Catálogo + carrinho da Estante em memória (CRUD), com HTML+CSS+JS integrados e versionados com PR.',
  lessons: [
    {
      id: 'm4-l1',
      slug: 'o-dom',
      order: 1,
      title: 'O DOM',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 28,
      summary:
        'Árvore de nós, querySelector, criar/alterar/remover elementos e classList — renderizar a grade de livros da Estante via JS.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'O que é o DOM (e por que o React existe depois)',
          content:
            'O **DOM** (*Document Object Model*) é a representação em árvore do HTML que o navegador monta na memória. Cada tag vira um **nó** (elemento); JS pode ler e alterar essa árvore — e a tela atualiza.\n\nNo M3 você já usou `document.querySelector` de forma leve. Agora vamos **construir e atualizar** a UI do catálogo com o DOM.\n\nIsso é trabalhoso em apps grandes (por isso o React automatiza). Dominar o DOM faz você entender o que o React abstrai — e debugar melhor.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Selecionar, criar, alterar e remover',
          content:
            '**Selecionar:**\n\n- `document.querySelector(".book-grid")` — primeiro que combina (CSS selector).\n- `document.querySelectorAll(".book-card")` — lista (NodeList).\n- `document.getElementById("cart")` — por id.\n\n**Criar:**\n\n- `document.createElement("article")`\n- `element.textContent = "..."` (texto seguro)\n- `element.innerHTML = "..."` (HTML — cuidado com XSS se a origem for usuário)\n- `parent.appendChild(child)` ou `parent.append(...)`\n\n**Alterar:**\n\n- Atributos: `img.setAttribute("alt", "...")` ou `img.alt = "..."`\n- Classes: `el.classList.add("is-empty")`, `.remove()`, `.toggle()`\n\n**Remover:**\n\n- `element.remove()`\n- Ou `parent.innerHTML = ""` para limpar filhos (simples, mas recria tudo).\n\n**Boa prática na Estante:** limpar o container e re-renderizar a lista a partir do array `books` / `cart` — uma fonte da verdade (o array). A UI só reflete os dados.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Leve isto adiante',
          content:
            'Dados (array) → função `render()` → DOM. Se o DOM e o array divergirem, o bug nasce. No React, o “estado” é essa fonte da verdade; aqui você treina o mesmo hábito à mão.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Atenção',
          content:
            'O script só encontra elementos que **já existem** no HTML. Coloque `<script type="module">` no final do `body`, ou use `DOMContentLoaded` se o script estiver no head.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: renderizar cards no book-grid',
          content:
            '**Cenário:** em vez de cards fixos no HTML, o JS monta os cards a partir do array `books`.\n\n**Pré-requisitos:** `catalogo.html` do M2/M3, `books-data.js`, CSS com `.book-grid` e `.book-card`.\n\n**Passo a passo:**\n\n1. No HTML, deixe o container vazio: `<section class="book-grid" id="book-grid"></section>`.\n2. Em `web/js/render-books.js`, exporte `renderBooks(books, container)` como no bloco abaixo.\n3. No `main.js`, importe `books` e chame `renderBooks(books, document.querySelector("#book-grid"))`.\n4. Abra no Live Server: os cards devem aparecer com o visual do CSS.\n5. Filtre no Console (`renderBooks(fiction, ...)`) e veja a grade mudar.\n6. Commit: `feat: render Estante book cards from DOM`.\n\n**Checkpoint:** inspecionar um card no DevTools mostra `article.book-card` criado pelo JS.\n\n**Erro comum:** `querySelector` retorna `null` → id/classe errados ou script rodou cedo demais.',
          code: [
            {
              language: 'javascript',
              caption: 'render-books.js',
              code: `export function renderBooks(books, container) {
  container.innerHTML = ""

  if (books.length === 0) {
    const empty = document.createElement("p")
    empty.className = "empty-state"
    empty.textContent = "Nenhum livro encontrado."
    container.append(empty)
    return
  }

  for (const book of books) {
    const card = document.createElement("article")
    card.className = "book-card"

    const title = document.createElement("h3")
    title.textContent = book.title

    const meta = document.createElement("p")
    meta.textContent = book.author + " · " + book.category

    const price = document.createElement("p")
    price.textContent = "R$ " + book.price.toFixed(2).replace(".", ",")

    card.append(title, meta, price)
    container.append(card)
  }
}`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm4-l1-q1',
          type: ExerciseType.Quiz,
          question: 'O que é o DOM?',
          options: [
            { id: 'a', text: 'Um banco de dados do Supabase', correct: false },
            {
              id: 'b',
              text: 'A árvore de elementos HTML que o navegador expõe para o JavaScript manipular',
              correct: true,
            },
            { id: 'c', text: 'Um arquivo CSS', correct: false },
            { id: 'd', text: 'O package.json', correct: false },
          ],
          explanation:
            'DOM é o modelo do documento no browser. JS lê/altera essa árvore para mudar a tela.',
        },
        {
          id: 'm4-l1-c1',
          type: ExerciseType.Code,
          statement:
            'Qual método do document seleciona o primeiro elemento que combina com um seletor CSS? Digite só o nome do método.',
          expectedAnswer: 'querySelector',
          hint: 'Começa com query…',
          solution: 'querySelector\n\nEx.: document.querySelector("#book-grid")',
        },
        {
          id: 'm4-l1-p1',
          type: ExerciseType.Proposed,
          statement:
            'Implemente `renderBooks` na Estante e remova os cards estáticos do HTML. A grade deve nascer só do array. Commit.',
          checklist: [
            'Container #book-grid vazio no HTML',
            'renderBooks implementado',
            'Cards aparecem via JS + CSS',
            'Commit feito',
          ],
        },
      ],
      references: [
        {
          label: 'MDN — Introdução ao DOM',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/API/Document_Object_Model/Introduction',
          source: ReferenceSource.MDN,
        },
        {
          label: 'MDN — Document.querySelector',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/API/Document/querySelector',
          source: ReferenceSource.MDN,
        },
      ],
    },
    {
      id: 'm4-l2',
      slug: 'eventos',
      order: 2,
      title: 'Eventos e disparo de eventos',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 28,
      summary:
        'addEventListener, preventDefault, bubbling e delegação — filtro e “Adicionar ao carrinho” na Estante [INT].',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Eventos: a página reagindo ao usuário',
          content:
            'Um **evento** é algo que acontece: clique, digitação, submit, mudança de select, carregamento.\n\n**Escutar:**\n`element.addEventListener("click", handler)`\n\nO **handler** recebe o objeto `event`:\n\n- `event.target` — quem originou o evento\n- `event.preventDefault()` — cancela o comportamento padrão (ex.: submit que recarrega a página)\n- `event.stopPropagation()` — impede o evento de subir na árvore (*bubbling*)\n\n**Bubbling (propagação):** o evento sobe dos filhos para os pais. Por isso um clique no botão dentro do card também “passa” pelo card e pelo document — útil para **delegação**.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Delegação de eventos (padrão de mercado)',
          content:
            'Em vez de colocar `addEventListener` em **cada** botão “Adicionar” (e ter que refazer isso a cada `render`), você escuta o **container pai**:\n\n```js\ngrid.addEventListener("click", (event) => {\n  const button = event.target.closest("[data-add]")\n  if (!button) return\n  // ...\n})\n```\n\n**Vantagens:** um listener só; funciona com cards criados depois pelo `renderBooks`.\n\nAtributos `data-*` (`data-title`, `data-price`) são ótimos para carregar dados no HTML gerado.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Dica',
          content:
            'Forms: sempre `event.preventDefault()` no submit se você for tratar com JS. Sem isso, a página recarrega e o estado em memória some.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: filtro + botão adicionar',
          content:
            '**Cenário:** o select de categoria re-renderiza a grade; cada card tem botão que adiciona ao carrinho (array em memória).\n\n**Passo a passo:**\n\n1. Em `renderBooks`, acrescente um botão com `data-add` e dados do livro (`data-title`, `data-price`).\n2. No `main.js`, escute `change` no `#category-filter` e chame `renderBooks` com a lista filtrada.\n3. Escute `click` no `#book-grid` com delegação; se houver `[data-add]`, chame `addToCart`.\n4. Atualize um `<span id="cart-count">` com a quantidade total de itens.\n5. Teste: filtrar, adicionar, ver o contador subir; recarregar a página zera (ainda sem persistência — ok).\n6. Commit: `feat: wire catalog filter and add-to-cart events`.\n\n**Checkpoint:** novos cards renderizados após filtrar ainda têm o botão funcionando (delegação).\n\n**Erro comum:** listener no botão dentro do `render` sem remover os antigos — memória e bugs; prefira delegação no pai.',
          code: [
            {
              language: 'javascript',
              caption: 'Trechos de main.js (eventos)',
              code: `const grid = document.querySelector("#book-grid")
const select = document.querySelector("#category-filter")
const cartCount = document.querySelector("#cart-count")
let cart = []

function refreshCatalog() {
  const category = select.value
  const list = category ? filterByCategory(books, category) : books
  renderBooks(list, grid)
}

select.addEventListener("change", refreshCatalog)

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]")
  if (!button) return
  cart = addToCart(
    cart,
    button.dataset.title,
    Number(button.dataset.price),
    1
  )
  cartCount.textContent = String(
    cart.reduce((sum, item) => sum + item.quantity, 0)
  )
})

refreshCatalog()`,
            },
          ],
        },
        {
          kind: SectionKind.Integration,
          title: 'Integrando o que você já sabe — eventos unem as três camadas',
          integrates: ['HTML', 'CSS', 'JavaScript', 'DOM'],
          content:
            'No M3 a ponte HTML+CSS+JS mostrou o script no HTML. Agora o ciclo fecha com **interação**:\n\n1. **HTML** — `#book-grid`, `#category-filter`, `#cart-count`, botões com `data-*`.\n2. **CSS** — `.book-card` continua estilizando o que o JS cria.\n3. **JS + DOM** — `renderBooks` monta nós; `addEventListener` reage; o array `cart` é a verdade.\n\n**Passo de verificação:**\n\n1. Abra o catálogo no browser.\n2. No DevTools → Elements, veja os cards gerados.\n3. Em Sources, coloque um breakpoint no handler do click.\n4. Clique em “Adicionar” — o debugger para; inspecione `event.target` e o `cart`.\n\n**Checkpoint:** você narra o fluxo “clique → evento → atualiza array → (na próxima lição) re-render do carrinho”.',
        },
      ],
      exercises: [
        {
          id: 'm4-l2-q1',
          type: ExerciseType.Quiz,
          question: 'Por que a delegação de eventos ajuda no catálogo da Estante?',
          options: [
            { id: 'a', text: 'Porque remove a necessidade de CSS', correct: false },
            {
              id: 'b',
              text: 'Porque um listener no pai funciona mesmo com cards recriados pelo render',
              correct: true,
            },
            { id: 'c', text: 'Porque impede o uso de módulos', correct: false },
            { id: 'd', text: 'Porque substitui o HTML', correct: false },
          ],
          explanation:
            'Com render frequente, listeners nos filhos somem. O pai permanece e captura cliques dos novos botões.',
        },
        {
          id: 'm4-l2-c1',
          type: ExerciseType.Code,
          statement:
            'Qual método do event cancela o comportamento padrão (ex.: submit recarregar a página)? Digite nomeMétodo com parênteses vazios como no uso típico.',
          expectedAnswer: 'preventDefault()',
          hint: 'prevent…',
          solution: 'preventDefault()\n\nevent.preventDefault()',
        },
        {
          id: 'm4-l2-p1',
          type: ExerciseType.Proposed,
          statement:
            'Implemente filtro por categoria + add to cart com delegação e contador no header. Commit e descreva o fluxo no PR/docs.',
          checklist: [
            'Filtro re-renderiza a grade',
            'Delegação no grid',
            'Contador do carrinho atualiza',
            'Commit feito',
          ],
        },
      ],
      references: [
        {
          label: 'MDN — Introdução a eventos',
          url: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/Scripting/Events',
          source: ReferenceSource.MDN,
        },
        {
          label: 'MDN — Event.preventDefault',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/API/Event/preventDefault',
          source: ReferenceSource.MDN,
        },
      ],
    },
    {
      id: 'm4-l3',
      slug: 'crud-dom',
      order: 3,
      title: 'Projeto DOM: CRUD em memória',
      level: LessonLevel.Applied,
      estimatedMinutes: 35,
      summary:
        'Carrinho completo da Estante: criar, listar, editar quantidade, remover e limpar — integração plena HTML+CSS+JS [INT].',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'CRUD aplicado ao carrinho',
          content:
            '**CRUD** = Create, Read, Update, Delete. No carrinho da Estante:\n\n1. **Create** — adicionar item (já feito com `addToCart`).\n2. **Read** — listar itens na UI (`renderCart`).\n3. **Update** — mudar quantidade (+ / − ou input).\n4. **Delete** — remover linha ou limpar tudo.\n\nTudo em **memória** (array `cart`). Recarregar a página perde o estado — isso é intencional agora. Persistência virá depois (localStorage noção / Supabase no M10).\n\n**Arquitetura simples deste projeto:**\n\n- `cart` = fonte da verdade\n- `renderCart(cart)` = pinta o DOM\n- handlers de evento = alteram `cart` e chamam `renderCart` de novo',
        },
        {
          kind: SectionKind.Theory,
          title: 'Checklist de qualidade antes do PR',
          content:
            '1. Funções pequenas e nomeadas (`renderCart`, `updateQuantity`, `removeFromCart`).\n2. Totais com `number` + `formatPrice` só na exibição.\n3. Estado vazio tratado (“Seu carrinho está vazio”).\n4. Quantidade mínima 1 (ou remove se chegar a 0 — escolha e documente).\n5. HTML semântico na seção do carrinho (`aside` / `section` com heading).\n6. Commits Conventional Commits + PR com “como testar”.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Por que isso importa no mercado',
          content:
            'Esse padrão “estado → render → eventos” é o coração do React. Quem treina aqui chega no Módulo 6 entendendo *por que* `useState` existe.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: painel do carrinho',
          content:
            '**Cenário:** além da grade, um painel `#cart` lista itens, permite +/− e remover, mostra total.\n\n**Passo a passo:**\n\n1. No `catalogo.html`, adicione a estrutura do carrinho (aside com `#cart-items`, `#cart-total`, botão limpar).\n2. Implemente `renderCart` como no bloco (adapte ao seu CSS).\n3. Use delegação em `#cart-items` para botões `[data-inc]`, `[data-dec]`, `[data-remove]`.\n4. Ao adicionar do catálogo, chame `renderCart(cart)` também.\n5. Botão “Limpar” → `cart = []` → `renderCart`.\n6. Teste o fluxo completo: filtrar → adicionar → alterar qty → remover → limpar.\n7. Abra PR: `feat: Estante cart CRUD in memory` com checklist de testes.\n8. Merge na `main` do repo `estante` — milestone M4.\n\n**Checkpoint:** outro colega segue o README e opera o carrinho sem olhar o código.\n\n**Erro comum:** atualizar o DOM na mão item a item sem re-render — fácil divergir do array. Prefira `renderCart` completo a cada mudança (ok para listas pequenas).',
          code: [
            {
              language: 'javascript',
              caption: 'renderCart (esqueleto)',
              code: `export function renderCart(cart, itemsEl, totalEl) {
  itemsEl.innerHTML = ""

  if (cart.length === 0) {
    itemsEl.textContent = "Seu carrinho está vazio."
    totalEl.textContent = "R$ 0,00"
    return
  }

  for (const item of cart) {
    const row = document.createElement("div")
    row.className = "cart-row"
    row.innerHTML =
      "<span>" + item.title + "</span>" +
      "<button type=\\"button\\" data-dec data-title=\\"" + item.title + "\\">-</button>" +
      "<span>" + item.quantity + "</span>" +
      "<button type=\\"button\\" data-inc data-title=\\"" + item.title + "\\">+</button>" +
      "<button type=\\"button\\" data-remove data-title=\\"" + item.title + "\\">Remover</button>"
    itemsEl.append(row)
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
  totalEl.textContent = "R$ " + total.toFixed(2).replace(".", ",")
}`,
            },
          ],
        },
        {
          kind: SectionKind.Integration,
          title: 'Integrando o que você já sabe — a Estante estática “viva”',
          integrates: ['HTML', 'CSS', 'JavaScript', 'DOM', 'Eventos', 'Git'],
          content:
            'No fim do M4, a Estante já é um **mini e-commerce front-only**:\n\n| Camada | Papel na Estante agora |\n| --- | --- |\n| HTML | Estrutura do catálogo e do carrinho |\n| CSS | Layout e visual (M2) |\n| JS (dados/funções) | books, filter, addToCart, totais (M3) |\n| DOM + eventos | Render e interação (M4) |\n| Git/GitHub | Feature branch + PR do carrinho (M1) |\n\n**Tour final (faça e grave mentalmente):**\n\n1. Abra `catalogo.html` via Live Server.\n2. Filtre uma categoria — grade muda (DOM).\n3. Adicione livros — carrinho lista e totaliza.\n4. Altere quantidades e remova itens.\n5. Inspecione: HTML gerado, CSS aplicado, breakpoints no handler.\n6. Confira o PR mergeado no GitHub do `estante`.\n\n**O que vem a seguir:** TypeScript tipando `Book` e `CartItem` (M5), depois React reescrevendo essa mesma ideia com componentes e estado. Você não está “jogando fora” o M4 — está **levando o modelo mental** adiante.\n\n**Checkpoint do milestone:** README da Estante explica como abrir e testar catálogo + carrinho em 5 passos.',
        },
      ],
      exercises: [
        {
          id: 'm4-l3-q1',
          type: ExerciseType.Quiz,
          question: 'No padrão estado → render, o que deve ser a fonte da verdade do carrinho?',
          options: [
            { id: 'a', text: 'Só o HTML fixo no arquivo', correct: false },
            { id: 'b', text: 'O array cart em memória (e a UI só reflete ele)', correct: true },
            { id: 'c', text: 'O arquivo CSS', correct: false },
            { id: 'd', text: 'O título da aba do navegador', correct: false },
          ],
          explanation:
            'O array cart guarda o estado; renderCart apenas desenha. Evita divergência DOM vs dados.',
        },
        {
          id: 'm4-l3-p1',
          type: ExerciseType.Proposed,
          statement:
            'Entregue o milestone M4: carrinho CRUD completo, README atualizado, PR mergeado. Inclua prints ou um GIF curto do fluxo em docs/.',
          checklist: [
            'Create/Read/Update/Delete no carrinho',
            'Total correto',
            'Estado vazio tratado',
            'PR mergeado + evidência visual',
            'README com como testar',
          ],
        },
      ],
      references: [
        {
          label: 'MDN — Manipulating documents',
          url: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/Scripting/DOM_scripting',
          source: ReferenceSource.MDN,
        },
        {
          label: 'MDN — Event delegation (closest)',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/API/Element/closest',
          source: ReferenceSource.MDN,
        },
      ],
    },
  ],
}
