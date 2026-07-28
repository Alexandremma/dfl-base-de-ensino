# Trilha de Conteúdo — Sequência Completa de Aprendizado

> Lista sequencial e detalhada de todo o conteúdo da aplicação, do Git ao Supabase, em ordem
> progressiva. Cada lição corresponde a **1 página da aplicação** e segue o formato:
> **Teoria (fonte oficial) → Exemplo de uso real (Estante) → [Integração quando couber] → Exercícios**.
>
> Este documento é vivo: vamos refinar lições, dividir ou juntar tópicos conforme avançamos.
>
> **Conteúdo e aplicação têm a mesma prioridade** — a trilha alimenta a app, e a app ensina
> com o conteúdo refinado.

## Convenções

- **[I]** = terá exercício **interativo** na aplicação (quiz ou desafio com verificação).
- **[P]** = terá exercício **proposto** (aluno pratica fora da app, no seu próprio repositório).
- **[INT]** = terá bloco **Integração** (conhecimentos anteriores conversando na Estante).
- **Fontes oficiais por módulo:** git-scm.com, docs.github.com, MDN Web Docs, developer.mozilla.org,
  typescriptlang.org, react.dev, reactrouter.com, tanstack.com/query, tailwindcss.com,
  ui.shadcn.com, lucide.dev, supabase.com/docs.

**Regra de integração:** só juntar assuntos com sinergia real (HTML+CSS, HTML+CSS+JS, React+Tailwind,
service+react-query, React+Supabase). Detalhes em [`04-padrao-de-conteudo.md`](./04-padrao-de-conteudo.md).

---

## Aplicação-exemplo evolutiva: Estante

Os exemplos práticos (e a maioria dos exercícios propostos) giram em torno de **um único produto
fictício** que o aluno vê crescer do zero ao deploy:

**Estante** — e-commerce de livros (landing, catálogo com filtros, detalhe do livro, carrinho,
checkout, conta do cliente e pedidos).

Por que Estante (e não to-do list genérica)?

- Cobre **landing page** (HTML/CSS), **lista de produtos com filtros** (JS/React), **carrinho
  CRUD** (DOM → React → Supabase), **formulários** (cadastro/checkout) e **auth + RLS** (pedidos
  por usuário) — exatamente o que a trilha ensina.
- Domínio fácil de entender (todo mundo já comprou um livro online).
- No Módulo 11, o aluno entrega a **Estante completa** como portfólio.

| Módulo | Evolução da Estante nos exemplos |
|---|---|
| M0 | O que é a Estante no ecossistema web (frontend/backend/API) |
| M1 | Repositório `estante`, branches de feature (`feature/landing`, `feature/cart`) |
| M2 | Landing page HTML/CSS semântica e responsiva |
| M3 | Array de livros, `.map`/`.filter`, desestruturação, `fetch` do catálogo |
| M4 | Catálogo + carrinho em memória via DOM e eventos |
| M5 | Types `Book`, `CartItem`, enum `OrderStatus`, constants de categorias |
| M6 | Catálogo React: `BookCard`, filtros com `useState`, formulário de busca |
| M7 | UI da Estante com Tailwind + shadcn/ui + lucide |
| M8 | Camadas: `bookService`, `useBooks`, rotas `/livros/:id`, Context do carrinho |
| M9 | react-query no catálogo e mutations do carrinho/pedidos |
| M10 | Supabase: tabelas `books`/`orders`, Auth, RLS, Realtime de estoque, Edge Function de e-mail |
| M11 | Estante completa = projeto integrador / portfólio |

**Regra de conteúdo:** o bloco *Exemplo de uso real* de cada lição deve, sempre que o tema
permitir, mostrar um pedaço da Estante — não um exemplo genérico desconectado.

---

## Módulo 0 — Preparação do Ambiente (fundação)

| # | Lição | O que aprende | Exemplo real (Estante) |
|---|---|---|---|
| 0.1 | O ecossistema do dev web [I] | Como navegador, servidor, HTML/CSS/JS e APIs se relacionam; o que é frontend/backend; papel de cada tecnologia da trilha | O que acontece quando o cliente abre a Estante: HTML/CSS/JS no browser, API/banco no backend |
| 0.2 | Terminal essencial [I][P] | Navegação (`cd`, `ls`/`dir`), criação de pastas/arquivos, executar comandos, PATH | Criar a pasta do projeto `estante` e navegar até ela |
| 0.3 | Node.js e npm [I][P] | O que é Node, versões (LTS), `npm init`, `package.json`, `node_modules`, scripts, dependências vs devDependencies | O `package.json` futuro da Estante (e desta app de ensino) |
| 0.4 | VS Code produtivo [P] | Extensões essenciais (ESLint, Prettier, Tailwind IntelliSense), atalhos, formatação automática | Setup que o time da Estante usaria para padronizar código |
| 0.5 | Nomenclatura, case sensitivity e pastas [I][P] | Case sensitive; camelCase / PascalCase / kebab-case / snake_case / SCREAMING_SNAKE; mapa de pastas/arquivos (`src/`, `package.json`, `components/`, `services/`…) | `docs/convencoes.md` da Estante + pasta `web/` planejada |

## Módulo 1 — Git & GitHub (versionamento e colaboração)

| # | Lição | O que aprende | Exemplo real (Estante) |
|---|---|---|---|
| 1.1 | O que é Git e por que existe [I] | Controle de versão, snapshot vs diff, repositório local, área de staging, histórico | Recuperar a landing da Estante depois de uma alteração que quebrou o layout |
| 1.2 | Primeiros comandos [I][P] | `git init`, `git status`, `git add`, `git commit`, `git log`, `.gitignore`, mensagens de commit (Conventional Commits) | Inicializar o repo `estante` e fazer o primeiro commit |
| 1.3 | GitHub: repositório remoto [I][P] | Criar repo, `git remote`, `git push`, `git pull`, `git clone`, SSH vs HTTPS, README | Publicar o repo da Estante e clonar no notebook |
| 1.4 | Branching [I][P] | `git branch`, `git checkout`/`switch`, fluxo feature branch vs trunk-based, quando usar cada um | Branches `feature/landing` e `feature/cart` sem travar a `main` |
| 1.5 | Merge e conflitos [I][P] | `git merge`, fast-forward vs merge commit, anatomia de um conflito, como resolver com calma | Dois devs editaram o mesmo card de livro — resolver o conflito |
| 1.6 | Pull Requests e boas práticas [I][P] | Abrir PR, descrição boa, PRs pequenos, code review (dar e receber), aprovação e merge | PR da feature de filtros do catálogo da Estante |
| 1.7 | Comandos do dia a dia [I] | `git stash`, `git diff`, `git restore`, `git reset` (soft/mixed/hard, com cuidado), `git rebase` (noção), tags | Guardar o carrinho pela metade, desfazer commit errado no `bookService` |

**Milestone M1:** repositório `estante` no GitHub com branches, ao menos 1 PR aberto e mergeado.

## Módulo 2 — HTML & CSS (a base visível da web)

| # | Lição | O que aprende | Exemplo real (Estante) |
|---|---|---|---|
| 2.1 | HTML semântico [I][P] | Estrutura do documento, tags semânticas (`header`, `main`, `section`, `article`, `nav`, `footer`), acessibilidade básica, SEO | Estrutura da **landing page** da Estante + esqueleto da página de produto |
| 2.2 | Formulários e mídia [I][P] | `form`, `input` e tipos, `label`, `button`, `select`, validação nativa, `img`, `video` | Formulário de newsletter / busca de livros e capa do livro (`img`) |
| 2.3 | CSS: seletores e box model [I][P][INT] | Seletores, especificidade, box model; **integração HTML+CSS** (`<link>`, classes) | Cards estilizados + ponte explícita HTML↔CSS |
| 2.4 | Layout com Flexbox [I][P] | `display: flex`, eixos, alinhamento, `gap`, casos clássicos (navbar, card, centralização) | Navbar da Estante + linha de cards de livros em destaque |
| 2.5 | Layout com Grid [I][P] | `display: grid`, colunas/linhas, áreas, quando usar Grid vs Flexbox | Grade do catálogo (sidebar de filtros + grid de livros) |
| 2.6 | Responsividade [I][P][INT] | Media queries, mobile-first; **integração** de todo o HTML+CSS do módulo | Tour da landing/catálogo responsivos como site estático completo |

**Milestone M2:** landing page responsiva da Estante publicada no GitHub.

## Módulo 3 — JavaScript Moderno (ES6+)

| # | Lição | O que aprende | Exemplo real (Estante) |
|---|---|---|---|
| 3.1 | Variáveis e tipos primitivos [I] | `let`/`const`; **tipos primitivos** (`string`, `number`, `boolean`, `null`, `undefined`, noção de `symbol`/`bigint`); template literals; `===` e coerção | Preço (`number`), título (`string`), esgotado (`boolean`) — bugs de coerção no total do carrinho |
| 3.2 | Padrões de funções [I][P] | Declaração vs expressão vs arrow function, parâmetros default, escopo, closures (noção prática) | Funções `formatPrice(book)` e `addToCart(book)` |
| 3.3 | Objetos e desestruturação [I][P] | Objetos literais, acesso, **desestruturação de objeto e array**, spread/rest, shorthand | Extrair `{ title, price, author }` de um livro; `{ data, error }` (prévia do Supabase) |
| 3.4 | Arrays e funções de array [I][P] | `.map`, `.filter`, `.find`, `.some`, `.every`, `.reduce`, imutabilidade | Filtrar livros por categoria, mapear para cards, somar total do carrinho com `.reduce` |
| 3.5 | Classes e módulos [I][P] | `class`, constructor, métodos, `this` (noção), `import`/`export` (ES Modules) | Separar `books.js` e `cart.js` em módulos ES |
| 3.6 | Assincronismo [I][P][INT] | Event loop (noção), Promises, `async/await`, `try/catch`, `fetch`; **como plugar o JS no HTML** (`<script>`) | Buscar catálogo + primeira ponte HTML+CSS+JS |

**Milestone M3:** script JS que carrega e filtra uma lista de livros (mock ou API).

## Módulo 4 — DOM e Eventos

| # | Lição | O que aprende | Exemplo real (Estante) |
|---|---|---|---|
| 4.1 | O DOM [I][P] | Árvore de nós, `querySelector`, criar/alterar/remover elementos, `classList`, atributos | Renderizar a grade de livros no HTML via JS |
| 4.2 | Eventos e disparo de eventos [I][P][INT] | `addEventListener`, `preventDefault`, delegação; reforço de **HTML+CSS+JS** juntos | Clique em "Adicionar ao carrinho" / filtro com script ligado à página |
| 4.3 | Projeto DOM: CRUD em memória [P][INT] | CRUD do carrinho; **integração plena** HTML + CSS + JS na Estante | Carrinho completo em memória, UI já estilizada reagindo ao JS |

**Milestone M4:** catálogo + carrinho da Estante em HTML/CSS/JS puro, versionados com PRs.

## Módulo 5 — TypeScript Essencial

| # | Lição | O que aprende | Exemplo real (Estante) |
|---|---|---|---|
| 5.1 | Por que TypeScript [I] | Tipagem estática, erros em tempo de compilação, relação com o mercado | Refatorar o carrinho sem medo: o compilador aponta o que quebrou |
| 5.2 | Tipos fundamentais [I][P] | Anotações, `string/number/boolean`, arrays, `union types`, `type` vs `interface`, opcionais | Tipar `Book`, `CartItem` e `User` da Estante |
| 5.3 | `const`, `enum` e literais [I][P] | `as const`, `enum` vs union de literais, objetos de constantes, quando usar cada padrão | `CATEGORIES`, enum `OrderStatus` (`pending` \| `paid` \| `shipped`) |
| 5.4 | Funções e generics (noção) [I] | Tipar parâmetros/retorno, generics básicos (`Array<T>`, funções genéricas) | `formatPrice(book: Book)`, `Array<Book>`, prévia de `useState<Book[]>` |

**Milestone M5:** migrar catálogo + carrinho da Estante (M4) para TypeScript.

## Módulo 6 — React: Fundamentos

| # | Lição | O que aprende | Exemplo real (Estante) |
|---|---|---|---|
| 6.1 | Ambiente e render [I][P] | Vite, `main.tsx`, JSX; **tour das pastas/arquivos** do projeto (`package.json`, `src/`, `public/`, `App.tsx`) | Bootstrap React da Estante + mapa do que cada arquivo faz |
| 6.2 | Componentização e props [I][P] | Componentes de função, props tipadas, `children`, composição, quebrar UI em componentes | `BookCard`, `Navbar`, `PriceTag` a partir do layout da Estante |
| 6.3 | Listas com `.map()` e renderização condicional [I][P] | Renderizar arrays, `key`, `&&`, ternário, early return | Lista de livros, estado vazio ("Nenhum livro encontrado"), badge "Esgotado" |
| 6.4 | Eventos no React [I][P] | `onClick`, `onChange`, `onSubmit`, tipagem de eventos, passar handlers via props | Botão "Adicionar ao carrinho", input de busca, select de categoria |
| 6.5 | `useState` [I][P] | Estado, imutabilidade, estado com objetos/arrays, lifting state up | Filtros do catálogo, estado do carrinho, quantidade no checkout |
| 6.6 | `useEffect` [I][P] | Efeitos, array de dependências, cleanup, buscar dados ao montar, erros comuns | Carregar livros ao abrir o catálogo; sincronizar título da aba com a busca |
| 6.7 | Formulários controlados [I][P] | Inputs controlados, validação, estado de envio, feedback ao usuário | Formulário de busca avançada / checkout simplificado |

**Milestone M6:** catálogo da Estante em React + TypeScript (com filtros e carrinho básico).

## Módulo 7 — UI Profissional: Tailwind, shadcn/ui e lucide-icons

| # | Lição | O que aprende | Exemplo real (Estante) |
|---|---|---|---|
| 7.1 | Tailwind CSS: fundamentos [I][P] | Utility-first, instalação com Vite, espaçamento, cores, tipografia, estados (`hover:`, `focus:`) | Estilizar `BookCard` e botões da Estante com utilities |
| 7.2 | Tailwind: layout e responsividade [I][P] | Flex/grid com utilities, breakpoints (`sm: md: lg:`), dark mode, composição de classes | Grade responsiva do catálogo + dark mode da loja |
| 7.3 | shadcn/ui [I][P] | O que é (componentes copiáveis, não lib fechada), CLI, Button, Card, Dialog, Input, customização | Dialog do carrinho, Input de busca, Card de livro, Badge de categoria |
| 7.4 | lucide-icons e polimento [I][P] | Ícones como componentes, tamanho/cor, acessibilidade, microdetalhes de UI | Ícones de carrinho, livro, filtro, estrela — cara de produto |

**Milestone M7:** UI da Estante redesenhada com Tailwind + shadcn/ui + lucide.

## Módulo 8 — Arquitetura Frontend e React Aplicado

| # | Lição | O que aprende | Exemplo real (Estante) |
|---|---|---|---|
| 8.1 | Programação em camadas [I] | Separação de responsabilidades: UI → hooks → services → API; por que não misturar tudo no componente | Por que o `BookCard` não deve falar com a API |
| 8.2 | Estrutura de pastas e padrões de arquivo [I][P] | Camadas `components/hooks/services/types/...`; reforço de nomenclatura (aprofundamento do M0.5) | Estrutura da Estante + esta app de ensino como estudo de caso |
| 8.3 | Padrão service [I][P] | Isolar acesso a dados em funções puras, contratos tipados, tratamento de erro no lugar certo | `bookService.ts` e `cartService.ts` |
| 8.4 | Custom hooks [I][P] | Extrair lógica com estado para hooks reutilizáveis, regras de hooks, composição | `useBooks()`, `useCart()`, `useBookFilters()` |
| 8.5 | react-router [I][P] | Rotas, `Link`/`NavLink`, parâmetros de rota, layouts aninhados, página 404, navegação programática | `/`, `/livros`, `/livros/:id`, `/carrinho`, `/checkout` |
| 8.6 | Context API [I][P] | Prop drilling, `createContext`, Provider, `useContext`, quando usar (tema, auth) | `CartProvider` + `ThemeProvider` da Estante |
| 8.7 | React DevTools e depuração [I] | Inspecionar árvore, props e estado, identificar re-renders, ler erros com calma | Investigar re-renders do `BookCard` ao filtrar |
| 8.8 | Component patterns [I] | Composição vs configuração, presentational vs container, componentes controlados, render de children | `BookList` (container) + `BookCard` (presentational) |

**Milestone M8:** Estante refatorada em camadas completas (pages/components/hooks/services/types/constants/enums).

## Módulo 9 — react-query (TanStack Query)

| # | Lição | O que aprende | Exemplo real (Estante) |
|---|---|---|---|
| 9.1 | Por que react-query [I] | Server state vs client state, cache, o que ele substitui (`useEffect` + `useState` para fetch) | Livros vêm do servidor; carrinho local fica no Context |
| 9.2 | Queries [I][P] | `useQuery`, query keys, `isLoading`/`isError`/`data`, refetch, stale time | `useBooksQuery` / `useBookQuery(id)` com cache |
| 9.3 | Mutations e invalidação [I][P] | `useMutation`, `invalidateQueries`, optimistic updates (noção), estados de envio | Criar pedido e invalidar listagem; atualizar estoque |
| 9.4 | Padrão service + react-query [I][P] | Hooks de query consumindo services, organização por feature, chaves centralizadas | `useBooksQuery()` → `bookService.list()` |

**Milestone M9:** catálogo da Estante com react-query (listagem + detalhe + mutation de pedido mock).

## Módulo 10 — Backend e Banco com Supabase

| # | Lição | O que aprende | Exemplo real (Estante) |
|---|---|---|---|
| 10.1 | Arquitetura do Supabase [I] | O que é (Postgres + Auth + APIs + Storage + Realtime), quando usar, dashboard, projeto e ambientes | Por que a Estante pode sair do mock para produção em semanas |
| 10.2 | Modelagem ER básica [I][P] | Tabelas, colunas, tipos, chaves primárias/estrangeiras, relacionamentos 1-N e N-N, diagrama ER | Modelar `books`, `categories`, `orders`, `order_items`, `profiles` |
| 10.3 | SQL essencial [I][P] | `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `WHERE`, `JOIN`, SQL Editor do Supabase | Queries do catálogo e dos pedidos da Estante |
| 10.4 | Conexão e client JS [I][P] | Instalar `@supabase/supabase-js`, variáveis de ambiente, `createClient`, `{ data, error }` | Conectar o React da Estante ao projeto Supabase |
| 10.5 | CRUD com o client + REST API [I][P] | `select/insert/update/delete`, filtros, ordenação, paginação; a REST API gerada (PostgREST) | Substituir o mock do M9 por livros reais |
| 10.6 | Auth: autenticação [I][P] | Sign up/sign in (e-mail/senha), sessão, `onAuthStateChange`, Auth Provider no React, rotas protegidas | Conta do cliente: login para ver pedidos e finalizar compra |
| 10.7 | Autorização, roles e RLS [I][P] | Row-Level Security: por que é essencial, policies (`select/insert/update/delete`), `auth.uid()`, roles | Cada cliente só vê **os próprios pedidos**; catálogo público de leitura |
| 10.8 | Realtime [I][P] | Subscrever mudanças de tabela, canais, atualizar UI ao vivo, integração com react-query | Estoque do livro atualizando ao vivo em duas abas |
| 10.9 | Edge Functions e Webhooks [I][P] | O que rodam no servidor, criar/deployar uma function, secrets, database webhooks | E-mail de confirmação quando um pedido é criado |
| 10.10 | Schemas, migrações e deploy [I][P] | Schemas do Postgres, migrações com CLI do Supabase, ambientes, checklist de deploy (frontend + Supabase) | Checklist de deploy da Estante |

**Milestone M10:** Estante com login, RLS em pedidos, catálogo real e realtime de estoque.

## Módulo 11 — Projeto Integrador e Preparação para o Mercado

| # | Lição | O que aprende | Exemplo real (Estante) |
|---|---|---|---|
| 11.1 | Projeto final: especificação [P] | Ler requisitos como uma tarefa de empresa, quebrar em issues, planejar branches | Spec completa da Estante (escopo MVP + nice-to-have) |
| 11.2 | Projeto final: construção [P] | App completo: React + TS + Tailwind + shadcn + react-query + react-router + Supabase (auth + RLS + realtime), arquitetura em camadas | **Construir a Estante completa** — o mesmo produto visto desde o M2 |
| 11.3 | Qualidade e portfólio [P] | README profissional, prints/demo, código limpo, revisão final via PR | Repositório da Estante pronto para o recrutador avaliar em 5 minutos |

**Milestone M11 (final):** Estante completa no GitHub como peça central do portfólio.

---

## Visão geral da progressão

```
M0 Ambiente → M1 Git/GitHub → M2 HTML/CSS (landing Estante)
   → M3 JS ES6+ (catálogo/filtros) → M4 DOM (carrinho)
   → M5 TypeScript (Book, CartItem, OrderStatus)
   → M6 React (catálogo + filtros) → M7 Tailwind/shadcn/lucide
   → M8 Arquitetura (bookService, useCart, rotas)
   → M9 react-query → M10 Supabase (auth, RLS, realtime, functions)
   → M11 Estante completa (portfólio)
```

Total: **12 módulos, ~56 lições** (com M0.5 de nomenclatura/pastas). Pontes **[INT]** marcadas na trilha.

## Pontos a refinar juntos (backlog do conteúdo)

- [ ] Definir os enunciados exatos dos exercícios interativos de cada lição restante (M2+).
- [x] Definir o fio condutor dos exemplos: **Estante** (e-commerce de livros), evoluindo M0→M11.
- [x] Padrão de qualidade: teoria com embasamento + exemplos passo a passo (`docs/04-padrao-de-conteudo.md`).
- [x] M0 (incl. nomenclatura/pastas), M1, M2 e M3 escritos no novo padrão (com [INT] no M2 e M3).
- [x] Infra de Integração (`SectionKind.Integration`) na app + docs.
- [ ] M4+ com blocos [INT] restantes (DOM completo, React+Tailwind, service+query, React+Supabase).
- [ ] Definir o dataset mock inicial de livros (8–12 livros fictícios com categorias) para reusar em todas as lições.
- [ ] Validar profundidade de `git rebase`, `reduce` e generics (mantidos como "noção" por ora).
- [ ] Revisar carga de cada módulo após as primeiras lições escritas (dividir lições longas).
- [ ] Selecionar os links oficiais específicos de cada lição na hora de escrever o conteúdo (M2+).
