# Resumo do Pedido — DFL Base de Ensino

> Documento de referência do objetivo completo do projeto. Serve como "fonte da verdade" para
> sabermos o que estamos construindo e por quê. Última atualização: 26/07/2026.

## 1. Objetivo final

Construir uma **aplicação de ensino** pronta e alimentada com conteúdo refinado, que ensine de forma
**progressiva, teórica e prática**, alinhada com o que o **mercado profissional de TI** exige para
contratação, cobrindo a trilha completa: **Git/GitHub → Frontend (HTML/CSS/JS/TS) → React e seu
ecossistema → Backend e banco de dados com Supabase**.

A aplicação em si também é parte do aprendizado: ela será construída com as mesmas tecnologias e
padrões que ensina (React, TypeScript, Tailwind, arquitetura em camadas), servindo de exemplo real
de projeto profissional.

## 2. O que foi pedido

1. **Não construir a aplicação ainda** — primeiro planejar.
2. Criar **3 arquivos `.md`** dentro de uma pasta `docs` em `dfl-base-de-ensino`:
   - **Resumo do pedido** (este arquivo) — para nunca perdermos o objetivo de vista.
   - **Lista sequencial de conteúdo** — todo o conteúdo detalhado, de frontend até Supabase, em
     ordem progressiva de aprendizado, para irmos refinando juntos.
   - **Planejamento do projeto** — com visão geral, tecnologias, detalhamento da aplicação, fluxo
     da aplicação, fluxo dos dados com as entidades, lista do conteúdo para aprendizado e passo a
     passo detalhado de desenvolvimento.
3. Planejar pensando **tanto na aplicação quanto no conteúdo completo** que ela vai hospedar.

## 3. Escopo de conteúdo citado no pedido

- **Versionamento e colaboração:** Git e GitHub — repositórios, commits, branching
  (feature/trunk-based), comandos essenciais, merge e conflitos, Pull Requests e boas práticas.
- **Frontend base:** HTML, CSS, JavaScript (ES6+ — variáveis, padrões de funções, classes,
  desestruturação de objetos, funções de array como `.map`, disparo de eventos), DOM e eventos.
- **Arquitetura frontend:** programação em camadas; padrões de arquivo `service`, `hook`,
  `component`, `type`, `const`, `enum`; estrutura de pastas; component patterns.
- **React:** ambiente (Node, Vite, root/render), componentização, props, eventos, `useState`,
  `useEffect`, listas com `.map()`, react-router, Context/Auth Provider, custom hooks, DevTools,
  CRUD.
- **Ecossistema React:** react-query, Tailwind CSS, shadcn/ui, lucide-icons, responsividade.
- **Backend e banco com Supabase:** arquitetura, conexão, modelagem ER básica, Auth e autorização,
  REST API, roles e RLS (Row-Level Security), Realtime, Edge Functions, Webhooks, Schemas, deploy.

A trilha de referência fornecida (com pontos e milestones) será **explorada, expandida e refinada**
no documento de conteúdo, sempre com progressão didática e exemplos de uso real.

## 4. Decisões de alinhamento (respondidas pelo usuário)

| Tema | Decisão |
|---|---|
| Público-alvo | Já conhece lógica de programação, mas pouco de desenvolvimento web |
| Onde vive o conteúdo | **Tudo estático no código** da aplicação (sem banco de dados); Supabase entra apenas como **matéria de estudo** |
| Funcionalidades | Exercícios **interativos** (quiz/código com verificação na própria app), exercícios **propostos** (aluno pratica fora, em repositório próprio) e **busca de conteúdo** |
| Sem | Login/autenticação, gamificação por pontos e persistência de progresso em banco |
| Linguagem da aplicação | **TypeScript** |
| UI | Tailwind CSS + **shadcn/ui** + lucide-icons, design moderno |
| Execução | Apenas **local** por enquanto (sem deploy da aplicação; deploy do Supabase é tema de estudo teórico/prático nos módulos) |
| Idioma do conteúdo | **Português**, mantendo termos técnicos em inglês |
| Quem constrói | A **IA constrói a aplicação**; o usuário estuda pelo conteúdo dela |
| Aplicação-exemplo dos exercícios | **Estante** — e-commerce de livros que evolui lição a lição (landing → catálogo/filtros → carrinho → auth/RLS → projeto final) |

## 5. Formato do ensino dentro da aplicação

- **1 conteúdo por página** — cada página é uma lição focada.
- Cada lição contém: **teoria com embasamento em documentação oficial** (MDN, git-scm, React,
  TypeScript, Tailwind, TanStack Query, Supabase), **exemplo de uso real** e **exercícios**
  (interativos e/ou propostos).
- Progressão em **módulos e milestones**, do fundamento à prática de mercado.

## 5.1 Aplicação-exemplo evolutiva: Estante

Sempre que possível, os exemplos práticos das lições usam a **mesma aplicação de referência**,
evoluindo módulo a módulo, para o aluno se familiarizar com o domínio e ver, na prática, como
cada tecnologia avança o mesmo produto — até o projeto integrador final.

**Estante** — e-commerce de livros fictício (catálogo, filtros, carrinho, pedidos e conta do
cliente). Combina landing page, lista de produtos, formulários e backend real, cobrindo toda a
trilha.

| Fase da trilha | O que a Estante ganha nos exemplos |
|---|---|
| M0–M1 | Ideia do produto, repositório Git/GitHub e fluxo de colaboração do time |
| M2 | Landing page HTML/CSS semântica e responsiva |
| M3 | Lógica JS: produtos, filtros (`.map`/`.filter`), desestruturação, `fetch` |
| M4 | Carrinho e catálogo manipulados via DOM e eventos (CRUD em memória) |
| M5 | Tipagem: `Book`, `CartItem`, `OrderStatus` (types, const, enums) |
| M6 | Catálogo React: cards, filtros com `useState`, formulário de checkout |
| M7 | UI profissional: Tailwind + shadcn/ui + lucide (cards, badges, ícones) |
| M8 | Arquitetura em camadas: `bookService`, hooks, rotas, Context (carrinho/tema) |
| M9 | react-query: listagem/cache de livros, mutations do carrinho/pedidos |
| M10 | Supabase: tabelas, Auth, RLS (pedidos do usuário), Realtime, Edge Functions |
| M11 | Projeto integrador = Estante completa como peça de portfólio |

Regra: em cada lição, o bloco **Exemplo de uso real** deve, sempre que o tema permitir, mostrar
um pedaço da Estante — não um exemplo genérico desconectado.

## 6. Critérios de sucesso

- [ ] Trilha de conteúdo completa, progressiva e refinada, cobrindo 100% dos temas citados.
- [ ] Aplicação React + TypeScript + Tailwind + shadcn/ui moderna, navegável por módulos e lições.
- [ ] Toda lição com teoria (fontes oficiais), exemplo real e exercício.
- [ ] Exemplos práticos ancorados na **Estante** (e-commerce de livros), evoluindo módulo a módulo.
- [ ] Exercícios interativos funcionando com verificação na própria aplicação.
- [ ] Busca de conteúdo funcional.
- [ ] O próprio código da aplicação servindo de exemplo dos padrões ensinados (camadas, services,
      hooks, types, enums, constants).
- [ ] Conteúdo e aplicação tratados com a mesma prioridade (ambos são o produto final).

## 7. Documentos relacionados

- [`02-trilha-de-conteudo.md`](./02-trilha-de-conteudo.md) — lista sequencial detalhada do conteúdo.
- [`03-planejamento-do-projeto.md`](./03-planejamento-do-projeto.md) — planejamento técnico da aplicação.
- [`04-padrao-de-conteudo.md`](./04-padrao-de-conteudo.md) — padrão de escrita: teoria embasada + exemplos passo a passo.
