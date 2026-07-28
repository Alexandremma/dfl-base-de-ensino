# Planejamento do Projeto — DFL Base de Ensino

> Planejamento técnico da aplicação de ensino. Complementa o
> [resumo do pedido](./01-resumo-do-pedido.md) e a [trilha de conteúdo](./02-trilha-de-conteudo.md).

## 1. Visão geral

**DFL Base de Ensino** é uma aplicação web de estudo, moderna e local, que organiza uma trilha
progressiva de aprendizado — Git/GitHub, HTML/CSS, JavaScript, TypeScript, React e ecossistema
(Tailwind, shadcn/ui, lucide-icons, react-router, react-query) até backend com Supabase — em
**páginas de lição** (1 conteúdo por página), cada uma com **teoria baseada em documentação
oficial, exemplo de uso real e exercícios**.

Princípios:

- **Progressivo:** cada lição assume apenas o que já foi ensinado antes.
- **Teoria + prática:** toda lição tem exercício interativo (verificado na app) e/ou proposto
  (feito fora, no repositório do aluno).
- **Alinhado ao mercado:** conteúdo e exemplos refletem o dia a dia de um dev contratado.
- **A app é o exemplo:** o código da aplicação usa exatamente os padrões que ela ensina
  (camadas, services, hooks, types, constants, enums) e serve de estudo de caso no Módulo 8.
- **Aplicação-exemplo evolutiva:** os exemplos práticos das lições giram em torno da
  **Estante** (e-commerce de livros), que evolui módulo a módulo até o projeto integrador.
- **Conteúdo = aplicação:** o conteúdo refinado e a app de ensino têm a mesma prioridade;
  um não existe sem o outro.
- **Simples por decisão:** sem backend, sem login, sem banco — todo o conteúdo é estático no
  código. Supabase é matéria de estudo, não dependência da app.

### 1.1 Aplicação-exemplo: Estante

A **Estante** é o fio condutor didático (não é um segundo sistema rodando dentro da app de
ensino). Nos blocos *Exemplo de uso real* e nos exercícios, o aluno vê o mesmo produto crescer:

landing (M2) → catálogo/filtros/carrinho (M3–M4) → tipagem (M5) → React + UI (M6–M7) →
arquitetura e rotas (M8) → react-query (M9) → Supabase Auth/RLS/Realtime (M10) →
Estante completa no portfólio (M11).

Detalhamento da evolução por módulo: [`02-trilha-de-conteudo.md`](./02-trilha-de-conteudo.md).

## 2. Tecnologias

| Camada | Tecnologia | Papel |
|---|---|---|
| Build/dev | **Vite** | Dev server e build da SPA |
| Linguagem | **TypeScript** | Tipagem estática em todo o projeto |
| UI | **React 18+** | Componentização e renderização |
| Roteamento | **react-router** | Navegação entre módulos e lições |
| Dados/estado assíncrono | **TanStack Query (react-query)** | Carregamento do conteúdo das lições (didático: mesma API que se usa com backend real) |
| Estilo | **Tailwind CSS** | Estilização utility-first, dark mode |
| Componentes | **shadcn/ui** | Base de componentes acessíveis (Button, Card, Dialog, Tabs, etc.) |
| Ícones | **lucide-react** | Ícones da interface |
| Conteúdo | **Arquivos TS/TSX estáticos** | Lições, exemplos e exercícios versionados no próprio repo |
| Código nas lições | **Realce de sintaxe** (ex.: `shiki` ou `react-syntax-highlighter`) | Blocos de código bonitos e legíveis |
| Busca | **Filtro client-side** (ex.: índice simples ou `fuse.js`) | Busca por título/tema/conteúdo das lições |
| Qualidade | **ESLint + Prettier** | Padrão de código profissional |

Sem: backend próprio, banco de dados, autenticação, deploy (por ora, execução local com
`npm run dev`).

## 3. Detalhamento da aplicação

### 3.1 Páginas (rotas)

| Rota | Página | Descrição |
|---|---|---|
| `/` | Home | Apresentação da trilha, visão dos 12 módulos, acesso rápido |
| `/modulos` | Lista de módulos | Cards dos módulos com descrição e nº de lições |
| `/modulos/:moduleSlug` | Detalhe do módulo | Objetivo, milestone e lista sequencial de lições |
| `/modulos/:moduleSlug/:lessonSlug` | **Página de lição** (coração da app) | Teoria, exemplo real, exercícios, links oficiais, navegação anterior/próxima |
| `/busca` | Busca | Campo de busca + resultados (lições filtradas) |
| `*` | 404 | Página não encontrada com link de volta |

### 3.2 Anatomia da página de lição

1. **Cabeçalho:** módulo, título, tempo estimado de leitura, badges dos temas.
2. **Teoria:** texto em seções, blocos de código com realce, callouts (dica, atenção, conceito).
3. **Exemplo de uso real (Estante):** pedaço da aplicação-exemplo aplicando o conceito
   (código comentado no domínio de livros/carrinho/pedidos), sempre que o tema permitir.
   **Deve ser instrutivo e passo a passo** (ver seção 3.4).
4. **Integração (quando couber):** bloco que mostra conhecimentos anteriores **juntos** na
   Estante (`SectionKind.Integration` + badges `integrates`). Só com sinergia real.
5. **Exercícios:**
   - *Interativo (quiz):* múltipla escolha com correção e explicação imediatas.
   - *Interativo (código):* enunciado + área de resposta + verificação (comparação de saída
     esperada ou de resposta) + solução comentada revelável — preferencialmente no domínio
     da Estante.
   - *Proposto:* enunciado para praticar fora da app (no repo `estante` do aluno), com
     checklist do que entregar.
6. **Referências oficiais:** links para MDN, react.dev, supabase.com/docs etc.
7. **Navegação:** lição anterior / próxima lição, voltar ao módulo.

### 3.4 Padrão de qualidade do conteúdo (teoria + prática)

O conteúdo da trilha tem a **mesma prioridade** da aplicação. Cada lição deve formar
"diamante" didático:

**Teoria — embasamento sólido, sem ser superficial nem enciclopédia**

- Abrir com **contexto**: por que o assunto existe e onde aparece no dia a dia do mercado.
- Cobrir os **pontos principais** que um iniciante precisa para não ficar perdido na prática.
- Explicar com linguagem clara, analogias curtas quando ajudarem, e **definições precisas**
  dos termos técnicos (em português + termo em inglês quando for o padrão do mercado).
- Fechar a teoria com um **resumo mental** (o que levar adiante) ou callout de conceito.
- Preferir 2–4 seções teóricas curtas a um bloco único denso demais.

**Exemplo real (Estante) — o lugar das dúvidas: ser instrutivo de verdade**

- Sempre ancorar na Estante quando o tema permitir.
- Escrever como **passo a passo**: o que abrir, o que digitar, o que esperar ver na tela,
  o que fazer se der errado (erros comuns).
- Mostrar o **antes → comando/ação → depois** (resultado esperado).
- Incluir blocos de código executáveis/copiáveis com legenda do que cada trecho faz.
- Não assumir que o aluno "já sabe preencher as lacunas": narrar a intenção de cada passo.
- Quando houver fluxo maior (ex.: criar repo + push), numerar os passos de ponta a ponta.

**Integração — pontes entre conhecimentos (só com sinergia real)**

- Tipo: `SectionKind.Integration` + `integrates: ["HTML", "CSS", ...]`.
- Usar quando as peças já foram ensinadas isoladas e precisam aparecer **juntas**.
- Canônicos: HTML+CSS (M2); HTML+CSS+JS (M3/M4); React+Tailwind (M7); service+react-query
  (M9); React+Supabase (M10). Não forçar elos fracos.
- Guia completo: [`04-padrao-de-conteudo.md`](./04-padrao-de-conteudo.md).

**Exercícios**

- Quiz valida o embasamento teórico; código valida o passo a passo; proposto consolida no
  repo `estante` do aluno.
- Enunciados devem relembrar o contexto da Estante (não exercícios abstratos soltos).

### 3.5 Funcionalidades transversais

- **Sidebar de navegação** com módulos e lições (recolhível, com indicação da lição atual).
- **Busca global** (atalho `Ctrl+K`, padrão de mercado, via Dialog do shadcn/ui).
- **Dark mode** com ThemeProvider (que também é conteúdo da lição 8.6 — Context API).
- **Design responsivo** (desktop e mobile).

## 4. Fluxo da aplicação

```
                        ┌─────────┐
                        │  Home   │
                        └────┬────┘
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
       ┌────────────┐  ┌───────────┐  ┌──────────┐
       │ Lista de   │  │  Busca    │  │ Módulo   │
       │ módulos    │  │ (Ctrl+K)  │  │ em curso │
       └─────┬──────┘  └─────┬─────┘  └────┬─────┘
             ▼               │             │
       ┌────────────┐        │             │
       │ Detalhe do │◄───────┼─────────────┘
       │ módulo     │        │
       └─────┬──────┘        ▼
             ▼         ┌────────────────────────────┐
       ┌───────────────┤     Página de Lição        │
       │ Teoria → Exemplo real → Exercícios → Refs  │
       └─────┬──────────────────────────┬───────────┘
             ▼                          ▼
      [Lição anterior]           [Próxima lição]
```

Jornada típica: o aluno abre a Home → entra no módulo em que está → abre a próxima lição → lê a
teoria → estuda o exemplo real → resolve o quiz/desafio na própria página → faz o exercício
proposto no seu repositório → avança para a próxima lição. A busca permite revisitar qualquer
conceito a qualquer momento.

## 5. Fluxo dos dados e entidades

### 5.1 Entidades (modelo de dados estático, em TypeScript)

```ts
// enums.ts
enum ExerciseType { Quiz = "quiz", Code = "code", Proposed = "proposed" }
enum LessonLevel { Fundamentals = "fundamentals", Intermediate = "intermediate", Applied = "applied" }

// types.ts
type Track = {              // A trilha completa (1 só, mas modelada para extensão)
  id: string
  title: string
  description: string
  modules: Module[]
}

type Module = {              // Ex.: "Módulo 6 — React: Fundamentos"
  id: string
  slug: string
  order: number
  title: string
  description: string
  milestone: string          // O que o aluno entrega ao concluir
  lessons: Lesson[]
}

type Lesson = {              // 1 lição = 1 página
  id: string
  slug: string
  order: number
  title: string
  level: LessonLevel
  estimatedMinutes: number
  sections: LessonSection[]  // Blocos de teoria e exemplo real
  exercises: Exercise[]
  references: Reference[]    // Links de documentação oficial
}

type LessonSection = {
  kind: "theory" | "real-example" | "callout" | "integration"
  title?: string
  content: string            // Markdown/JSX
  integrates?: string[]      // ex.: ["HTML", "CSS"] — só em integration
  code?: CodeBlock[]
}

type CodeBlock = { language: string; code: string; caption?: string }

type Exercise =
  | { type: ExerciseType.Quiz; question: string; options: QuizOption[]; explanation: string }
  | { type: ExerciseType.Code; statement: string; expectedAnswer: string; solution: string; hint?: string }
  | { type: ExerciseType.Proposed; statement: string; checklist: string[] }

type QuizOption = { id: string; text: string; correct: boolean }

type Reference = { label: string; url: string; source: "MDN" | "react.dev" | "supabase" | "git-scm" | "github" | "typescript" | "tailwind" | "tanstack" | "shadcn" | "lucide" | "other" }
```

Relações: `Track 1—N Module 1—N Lesson 1—N (LessonSection, Exercise, Reference)`.

### 5.2 Fluxo dos dados (arquitetura em camadas)

```
┌──────────────────────────────────────────────────────────┐
│ data/            Conteúdo estático (módulos e lições TS) │
└───────────────┬──────────────────────────────────────────┘
                ▼
┌──────────────────────────────────────────────────────────┐
│ services/        contentService: getModules(),           │
│                  getLesson(slug), searchLessons(term)    │
└───────────────┬──────────────────────────────────────────┘
                ▼
┌──────────────────────────────────────────────────────────┐
│ hooks/           useModulesQuery(), useLessonQuery(),    │
│                  useSearch() — via react-query           │
└───────────────┬──────────────────────────────────────────┘
                ▼
┌──────────────────────────────────────────────────────────┐
│ pages/ + components/   Renderização (shadcn/ui +         │
│                        Tailwind + lucide-react)          │
└──────────────────────────────────────────────────────────┘
```

- Componentes **nunca** importam `data/` diretamente — sempre passam por hooks → services.
- Mesmo com dados estáticos, os services são assíncronos e consumidos via react-query, de
  propósito: é o mesmo desenho usado com uma API real, e a app vira o exemplo vivo dos Módulos
  8 e 9.
- Estado local de exercício (resposta selecionada, acerto/erro, solução revelada) vive no
  componente com `useState` — sem persistência, por decisão de escopo.

### 5.3 Estrutura de pastas prevista

```
dfl-base-de-ensino/
├── docs/                      # Estes documentos de planejamento
├── src/
│   ├── components/
│   │   ├── ui/                # shadcn/ui
│   │   ├── layout/            # AppShell, Sidebar, Header, ThemeToggle
│   │   └── lesson/            # TheorySection, CodeBlock, QuizExercise,
│   │                          #   CodeExercise, ProposedExercise, LessonNav
│   ├── pages/                 # HomePage, ModulesPage, ModulePage, LessonPage,
│   │                          #   SearchPage, NotFoundPage
│   ├── hooks/                 # useModulesQuery, useLessonQuery, useSearch, useTheme
│   ├── services/              # contentService.ts, searchService.ts
│   ├── data/                  # tracks.ts + 1 arquivo por módulo (module-00-ambiente.ts…)
│   ├── types/                 # content.ts (entidades da seção 5.1)
│   ├── constants/             # rotas, textos fixos, config da trilha
│   ├── enums/                 # ExerciseType, LessonLevel…
│   ├── lib/                   # utils (cn, formatadores), queryClient
│   ├── App.tsx                # Rotas (react-router)
│   └── main.tsx
├── package.json
└── ...configs (vite, tailwind, tsconfig, eslint)
```

## 6. Lista do conteúdo para aprendizado

Detalhamento completo em [`02-trilha-de-conteudo.md`](./02-trilha-de-conteudo.md). Resumo:

| Módulo | Tema | Lições |
|---|---|---|
| M0 | Preparação do ambiente (web, terminal, Node/npm, VS Code, nomenclatura/pastas) | 5 |
| M1 | Git & GitHub (commits, branches, merge/conflitos, PRs) | 7 |
| M2 | HTML & CSS (semântica, formulários, flexbox, grid, responsividade) | 6 |
| M3 | JavaScript ES6+ (variáveis, funções, desestruturação, arrays, classes, async) | 6 |
| M4 | DOM e eventos (+ projeto CRUD em JS puro) | 3 |
| M5 | TypeScript (tipos, type/interface, const/enum, generics) | 4 |
| M6 | React fundamentos (Vite, componentes, props, .map, eventos, useState, useEffect, forms) | 7 |
| M7 | UI profissional (Tailwind, shadcn/ui, lucide-icons) | 4 |
| M8 | Arquitetura (camadas, services, hooks, react-router, Context, DevTools, patterns) | 8 |
| M9 | react-query (queries, mutations, invalidação, integração com services) | 4 |
| M10 | Supabase (arquitetura, ER, SQL, client, CRUD, Auth, RLS, Realtime, Edge Functions, deploy) | 10 |
| M11 | Projeto integrador e portfólio | 3 |

Fio condutor dos exemplos práticos: **Estante** (e-commerce de livros) — a mesma aplicação
evolui do Módulo 0 ao 11 (landing → catálogo/filtros → carrinho → tipagem → React → UI →
camadas → react-query → Supabase → portfólio). Ver tabela de evolução em
[`02-trilha-de-conteudo.md`](./02-trilha-de-conteudo.md).

Dataset mock de livros (8–12 títulos fictícios + categorias) será definido na Fase 6 e
reutilizado em todas as lições para manter familiaridade.

## 7. Passo a passo detalhado para desenvolver a aplicação

### Fase 1 — Fundação do projeto

1. Criar o projeto: `npm create vite@latest` (template React + TypeScript) em `dfl-base-de-ensino`.
2. Configurar ESLint + Prettier e o `tsconfig` (strict).
3. Instalar e configurar Tailwind CSS (plugin do Vite).
4. Inicializar shadcn/ui (CLI) e adicionar componentes base: Button, Card, Badge, Dialog,
   Separator, Tabs, Input, ScrollArea, Sheet, Tooltip.
5. Instalar `lucide-react`, `react-router-dom`, `@tanstack/react-query` e a lib de realce de
   sintaxe.
6. Criar a estrutura de pastas da seção 5.3 (vazia, com arquivos-índice).

### Fase 2 — Modelo de dados e camadas

7. Escrever `enums/` e `types/content.ts` com as entidades da seção 5.1.
8. Criar `data/tracks.ts` com a trilha e os 12 módulos (metadados: título, descrição, milestone),
   inicialmente com lições apenas esqueletizadas (título/slug/ordem).
9. Implementar `services/contentService.ts` (`getModules`, `getModule`, `getLesson`) e
   `services/searchService.ts` (`searchLessons`).
10. Implementar os hooks com react-query: `useModulesQuery`, `useModuleQuery`, `useLessonQuery`,
    `useSearch`; configurar o `queryClient` em `lib/`.

### Fase 3 — Layout e navegação

11. Construir o `AppShell`: Header (logo, busca, toggle de tema) + Sidebar (módulos/lições) +
    área de conteúdo; responsivo (Sidebar vira Sheet no mobile).
12. Configurar as rotas no `App.tsx` (react-router, layout aninhado, 404).
13. Implementar dark mode com ThemeProvider (Context) + toggle.
14. Criar HomePage e ModulesPage/ModulePage consumindo os hooks.

### Fase 4 — Página de lição e exercícios

15. Construir os componentes da lição: `TheorySection`, `CodeBlock` (com realce e botão copiar),
    `Callout`, `RealExampleSection`, `ReferenceList`, `LessonNav` (anterior/próxima).
16. Construir os componentes de exercício:
    - `QuizExercise` (seleção, correção, explicação);
    - `CodeExercise` (enunciado, campo de resposta, verificação, hint, solução revelável);
    - `ProposedExercise` (enunciado + checklist).
17. Montar a `LessonPage` compondo tudo, com estados de carregamento e erro.

### Fase 5 — Busca

18. Implementar o índice de busca no `searchService` (título, temas e texto das lições).
19. Criar o Dialog de busca global (`Ctrl+K`) e a página `/busca`.

### Fase 6 — Produção de conteúdo (a maior fase, iterativa)

20. Definir o **dataset mock da Estante** (livros, categorias, preços) reutilizado em todas as
    lições.
21. Escrever as lições módulo a módulo, na ordem da trilha (M0 → M11), validando cada uma:
    teoria com fontes oficiais → exemplo real **ancorado na Estante** → exercícios
    interativos e propostos (preferencialmente no repo `estante` do aluno).
22. A cada módulo concluído: revisar progressão (a lição N só usa conceitos de lições < N),
    calibrar tamanho das lições, garantir continuidade da Estante e refinar exercícios.
23. Manter o [`02-trilha-de-conteudo.md`](./02-trilha-de-conteudo.md) sincronizado com ajustes
    feitos durante a escrita.

### Fase 7 — Polimento e fechamento

24. Revisão de UI/UX: espaçamentos, tipografia de leitura longa, contraste no dark mode,
    responsividade em todas as páginas.
25. Revisão de acessibilidade básica (semântica, foco, navegação por teclado na busca e nos
    quizzes).
26. Passar ESLint/TypeScript sem erros; revisar a arquitetura para que sirva de estudo de caso
    do Módulo 8.
27. Escrever o README do projeto (como rodar localmente, estrutura, como adicionar lições,
    menção à Estante como fio condutor didático).

### Ordem de execução sugerida

Fases 1–5 primeiro (aplicação funcional com 2–3 lições de amostra do M0/M1 para validar o
formato), depois a Fase 6 em ciclos por módulo, e a Fase 7 ao final. Assim validamos design,
formato de lição e exercícios cedo, antes de produzir as ~55 lições.

## 8. Fora de escopo (registrado para o futuro)

- Persistência de progresso do aluno (localStorage ou Supabase) e gamificação por pontos.
- Login/perfis de usuário.
- Editor de código embutido com execução real (ex.: Sandpack/StackBlitz).
- Deploy da aplicação (Vercel/Netlify).
- Migrar o conteúdo para o Supabase (a app "comer a própria ração") — evolução natural após o
  Módulo 10.
