import {
  CalloutVariant,
  ExerciseType,
  LessonLevel,
  ReferenceSource,
  SectionKind,
} from '@/enums/content'
import type { Module } from '@/types/content'

export const module07Ui: Module = {
  id: 'm7',
  slug: 'ui-profissional',
  order: 7,
  title: 'UI Profissional',
  description:
    'Tailwind, shadcn/ui e lucide — cara de produto na Estante sem reescrever a lógica do M6.',
  milestone:
    'UI da Estante redesenhada com Tailwind + shadcn/ui + lucide. [INT] React + Tailwind.',
  lessons: [
    {
      id: 'm7-l1',
      slug: 'tailwind-fundamentos',
      order: 1,
      title: 'Tailwind CSS: fundamentos',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 40,
      summary:
        'Utility-first, instalação no Vite, escala de espaçamento, cores, tipografia, bordas, estados interativos e composição — BookCard da Estante do zero ao polido.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Por que utility-first (depois do CSS “à mão”)',
          content:
            'No **M2** você escreveu CSS em arquivo: seletores, box model, Flex/Grid, pseudo-classes (`:hover`, `:focus`). Isso continua válido — você não “jogou fora” CSS, só mudou **onde** e **como** aplica.\n\nEm apps React grandes, o time costuma preferir **utility-first**: classes pequenas e compostas no JSX (`p-4`, `text-sm`, `hover:bg-slate-100`) em vez de inventar mil nomes como `.book-card__title--promo` ou manter um arquivo CSS que ninguém sabe se ainda está em uso.\n\n**Tailwind CSS** é um framework de *utilities* (utilitários). Cada classe mapeia para uma ou poucas declarações CSS. O bundler **gera só o que você usa** — não baixa 500 KB de estilos genéricos.\n\n**Por quê no mercado?**\n\n| Benefício | O que significa na prática |\n| --- | --- |\n| Velocidade | estilizar no mesmo arquivo do componente, sem alternar abas |\n| Consistência | escala de espaçamento/cor compartilhada (`p-4` sempre = 1rem) |\n| Manutenção | apagar uma utility remove o estilo; sem caçar seletor órfão |\n| React | `className` vira a “lista de intenções visuais” do componente |\n\n**Trade-off honesto:** `className` longo pode assustar no início. A curva é reconhecer padrões (`rounded-lg border p-4`) como blocos de LEGO — não decorar 400 nomes de uma vez.\n\nEsta base de ensino usa **Tailwind v4** com `@import "tailwindcss"` no CSS de entrada. A Estante deve seguir a doc oficial da versão que você instalou.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Instalação no Vite + mental model',
          content:
            'Com **Vite + React + TypeScript** (M6), o fluxo atual (Tailwind v4) é:\n\n**Passo a passo de instalação:**\n\n1. No projeto da Estante: `npm install tailwindcss @tailwindcss/vite`.\n2. Em `vite.config.ts`, adicione o plugin:\n\n```ts\nimport tailwindcss from "@tailwindcss/vite"\n\nexport default defineConfig({\n  plugins: [react(), tailwindcss()],\n})\n```\n\n3. No CSS de entrada (ex.: `src/index.css`):\n\n```css\n@import "tailwindcss";\n```\n\n4. Confirme que `main.tsx` importa esse CSS: `import "./index.css"`.\n5. Rode `npm run dev` e teste uma div com `className="p-8 bg-slate-100"`.\n\n**Mental model — 3 regras de ouro:**\n\n1. **Cada classe ≈ uma declaração CSS.** `p-4` → `padding: 1rem`. `text-sm` → `font-size` menor.\n2. **Prefixos de estado** aplicam a utility só naquele contexto: `hover:`, `focus:`, `active:`, `disabled:`.\n3. **Ordem no HTML não importa; conflito sim.** Duas classes que mudam a mesma propriedade — a que “ganha” depende da ordem gerada pelo Tailwind, não da ordem no `className`. Por isso evite `p-2 p-8` no mesmo elemento sem critério.\n\nNo JSX React use **`className`**, nunca `class` (M6). Expressões dinâmicas vão dentro de `{ }`, mas prefira strings completas quando possível — o purge/tree-shake precisa “ver” a classe inteira.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Escala de espaçamento, cores e tipografia',
          content:
            'Tailwind padroniza **escalas nomeadas** — você pensa em “tamanho 4” em vez de `17px` aleatório.\n\n**Espaçamento** (padding, margin, gap usam a mesma escala):\n\n| Classe | Valor aprox. | Uso típico na Estante |\n| --- | --- | --- |\n| `p-2` / `m-2` / `gap-2` | 0.5rem (8px) | espaço apertado entre badge e título |\n| `p-4` / `gap-4` | 1rem (16px) | padding interno do BookCard |\n| `p-6` | 1.5rem (24px) | card “premium” com mais respiro |\n| `mt-2`, `mb-6` | margem direcional | separar preço do autor |\n\nDireções: `t/r/b/l/x/y` — ex.: `px-3 py-2` no botão (horizontal vs vertical).\n\n**Cores** — paleta `slate`, `zinc`, `emerald` etc. + número (`50` claro → `950` escuro):\n\n| Família | Exemplos | Papel no BookCard |\n| --- | --- | --- |\n| Fundo | `bg-white`, `bg-slate-50` | superfície do card |\n| Texto | `text-slate-900`, `text-slate-600` | título vs meta (autor) |\n| Borda | `border-slate-200` | contorno sutil |\n| Acento | `bg-slate-900`, `text-emerald-600` | botão primário / preço promo |\n\n**Tipografia:**\n\n| Classe | Efeito | Onde na Estante |\n| --- | --- | --- |\n| `text-xs` / `text-sm` / `text-base` / `text-lg` | tamanho | autor < título < preço |\n| `font-medium` / `font-semibold` / `font-bold` | peso | hierarquia título > autor |\n| `tracking-tight` | letter-spacing | título de livro longo |\n| `leading-relaxed` | line-height | descrição curta (futuro) |\n| `truncate` | reticências | título que estoura o card |\n\n**Composição legível:** agrupe mentalmente `espaço → tipografia → cor → borda/sombra → estado`. Exemplo de botão: `mt-3 rounded-md bg-slate-900 px-3 py-2 text-sm text-white`.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Bordas, sombras e estados interativos',
          content:
            'Cards e botões da Estante ganham “cara de produto” com **contorno + profundidade + feedback** ao interagir.\n\n**Bordas e raios:**\n\n| Classe | Efeito |\n| --- | --- |\n| `border` | borda 1px (cor padrão do tema) |\n| `border-slate-200` | cor explícita |\n| `rounded-md` / `rounded-lg` / `rounded-xl` | cantos — card costuma `rounded-lg` |\n| `ring-2 ring-slate-400` | anel de foco (alternativa a outline) |\n\n**Sombras:**\n\n| Classe | Sensação |\n| --- | --- |\n| `shadow-sm` | card em repouso, discreto |\n| `shadow-md` | hover ou card destacado |\n| `shadow-none` | flat / dentro de lista densa |\n\n**Estados (variants):**\n\n| Prefixo | Quando aplica | Exemplo Estante |\n| --- | --- | --- |\n| `hover:` | mouse sobre o elemento | `hover:bg-slate-800` no botão |\n| `focus:` | foco por teclado/clique | `focus:ring-2 focus:ring-slate-400` |\n| `focus-visible:` | foco só via teclado (melhor a11y) | `focus-visible:outline-none focus-visible:ring-2` |\n| `active:` | momento do clique | `active:scale-[0.98]` micro feedback |\n| `disabled:` | elemento desabilitado | `disabled:opacity-50 disabled:cursor-not-allowed` |\n\n**Exemplo composto — botão “Adicionar” acessível:**\n\n`rounded-md bg-slate-900 px-3 py-2 text-sm text-white hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed`\n\n**Erro comum:** remover todo feedback de foco (`outline-none` sem `ring`) — usuários de teclado ficam perdidos. Sempre troque, nunca elimine.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Compondo classes — evolução do BookCard',
          content:
            'A melhor forma de aprender Tailwind é ver o **mesmo componente evoluir** — lógica React intacta (M6), só muda o visual.\n\n**Estágio 0 — sem estilo (protótipo M6):**\n\n`<article><h2>{title}</h2>…</article>` — funciona, parece wireframe.\n\n**Estágio 1 — caixa reconhecível:**\n\n`rounded-lg border border-slate-200 bg-white p-4` — já é um card.\n\n**Estágio 2 — hierarquia tipográfica:**\n\n- Título: `text-base font-semibold text-slate-900`\n- Autor: `text-sm text-slate-600`\n- Preço: `mt-2 text-lg font-bold text-slate-900`\n\n**Estágio 3 — profundidade e hover no card:**\n\n`shadow-sm transition-shadow hover:shadow-md` no `<article>`.\n\n**Estágio 4 — botão polido + estados:**\n\nBotão com hover, focus-visible e disabled quando `isAdding` (mock do M6).\n\n**Estágio 5 — detalhe de promo:**\n\nPreço riscado + preço novo com `text-emerald-600` e `line-through text-slate-400` no valor antigo.\n\nCada estágio **adiciona** utilities; você não reescreve CSS em arquivo. Quando um padrão se repetir em 5+ componentes, aí sim extraia componente React (`PrimaryButton`) ou token no tema — não no primeiro dia.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Utility ≠ “proibido escrever CSS”',
          content:
            'Tailwind acelera 90% da UI. Os 10% restantes podem precisar de `@layer`, variáveis CSS ou animação custom. Quando um padrão vira identidade da Estante (tipografia da marca, gradiente do header), documente no tema — não espalhe `style={{}}` por todo lado.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Erros comuns no primeiro contato',
          content:
            '1. **CSS global não importado** → nenhuma utility funciona.\n2. **`class` em vez de `className`** → React ignora.\n3. **Classes dinâmicas quebradas** → `` `text-${color}-500` `` não é detectada; use mapa objeto ou string completa.\n4. **Misturar CSS legado e utilities no mesmo elemento** sem plano de migração → especificidade imprevisível.\n5. **Valores arbitrários em excesso** (`p-[13px]`) → mata a consistência da escala.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Inspecionar no DevTools',
          content:
            'Clique com botão direito no BookCard → Inspecionar. Veja `<article class="rounded-lg border …">` e confira no painel Styles que `padding: 1rem` veio de `.p-4`. Isso conecta utility ao CSS que você já estudou no M2.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: BookCard em 5 estágios',
          content:
            '**Cenário:** o `BookCard` do M6 funciona (props, `onAdd`, preço formatado), mas parece protótipo. Vamos evoluir só com Tailwind — **sem alterar** a lógica de carrinho.\n\n**Pré-requisitos:** app Vite React-TS da Estante rodando; Tailwind v4 instalado; `index.css` com `@import "tailwindcss"`; import em `main.tsx`.\n\n**Passo a passo:**\n\n1. **Instalação:** siga a seção anterior; confirme com `<div className="p-8 text-red-500">Tailwind ok</div>` no `App`.\n2. **Estágio 1:** abra `BookCard.tsx`. No container, use `rounded-lg border border-slate-200 bg-white p-4`.\n3. **Estágio 2:** título `text-base font-semibold text-slate-900`; autor `text-sm text-slate-600`; preço `mt-2 text-lg font-bold`.\n4. **Estágio 3:** adicione `shadow-sm transition-shadow hover:shadow-md` ao `<article>`.\n5. **Estágio 4:** botão com classes de hover/focus/disabled (bloco de código abaixo).\n6. **Estágio 5 (opcional):** se o livro tiver `originalPrice`, mostre preço riscado + destaque verde.\n7. Salve após cada estágio — HMR do Vite mostra a diferença imediata.\n8. Commit: `style: evolve BookCard with Tailwind utilities`.\n\n**Se der errado:**\n\n- Nada muda visualmente → Tailwind não está no pipeline (plugin Vite ou import CSS).\n- Botão sem hover → typo no prefixo (`hover` sem `:`).\n- Preço “colado” no autor → falta margem (`mt-2`).\n\n**Checkpoint:** você explica em voz alta o que cada grupo de classes faz (espaço, tipo, cor, estado) e a lógica React permanece igual.',
          code: [
            {
              language: 'tsx',
              caption: 'Estágio 1–2 — card básico com hierarquia',
              code: `export function BookCard({ title, author, price, onAdd }: BookCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4">
      <h2 className="text-base font-semibold text-slate-900">{title}</h2>
      <p className="text-sm text-slate-600">{author}</p>
      <p className="mt-2 text-lg font-bold text-slate-900">
        {price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
      </p>
      <button type="button" onClick={onAdd} className="mt-3 rounded-md bg-slate-900 px-3 py-2 text-sm text-white">
        Adicionar
      </button>
    </article>
  )
}`,
            },
            {
              language: 'tsx',
              caption: 'Estágio 3–4 — sombra, hover e estados do botão',
              code: `export function BookCard({ title, author, price, onAdd, isAdding }: BookCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      <h2 className="truncate text-base font-semibold tracking-tight text-slate-900">{title}</h2>
      <p className="text-sm text-slate-600">{author}</p>
      <p className="mt-2 text-lg font-bold tabular-nums text-slate-900">
        {price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
      </p>
      <button
        type="button"
        onClick={onAdd}
        disabled={isAdding}
        className="mt-3 w-full rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isAdding ? "Adicionando…" : "Adicionar"}
      </button>
    </article>
  )
}`,
            },
            {
              language: 'tsx',
              caption: 'Estágio 5 — preço promocional',
              code: `{book.originalPrice ? (
  <div className="mt-2 flex items-baseline gap-2">
    <span className="text-sm text-slate-400 line-through tabular-nums">
      {book.originalPrice.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
    </span>
    <span className="text-lg font-bold text-emerald-600 tabular-nums">
      {book.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
    </span>
  </div>
) : (
  <p className="mt-2 text-lg font-bold tabular-nums">{/* preço normal */}</p>
)}`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm7-l1-q1',
          type: ExerciseType.Quiz,
          question: 'O que significa o prefixo hover: em uma classe Tailwind?',
          options: [
            { id: 'a', text: 'Aplica a regra só quando o mouse está sobre o elemento', correct: true },
            { id: 'b', text: 'Remove a classe em produção', correct: false },
            { id: 'c', text: 'Converte o CSS em TypeScript', correct: false },
            { id: 'd', text: 'Só funciona em SVG', correct: false },
          ],
          explanation: 'hover: é um variant de estado — a utility só vale no pseudo-classe :hover.',
        },
        {
          id: 'm7-l1-q2',
          type: ExerciseType.Quiz,
          question: 'Qual classe Tailwind corresponde aproximadamente a padding: 1rem em todos os lados?',
          options: [
            { id: 'a', text: 'p-1', correct: false },
            { id: 'b', text: 'p-4', correct: true },
            { id: 'c', text: 'p-16', correct: false },
            { id: 'd', text: 'padding-4', correct: false },
          ],
          explanation: 'Na escala padrão, p-4 = 1rem (16px). p-1 seria 0.25rem.',
        },
        {
          id: 'm7-l1-c1',
          type: ExerciseType.Code,
          statement:
            'No React, qual atributo JSX você usa para classes CSS/Tailwind? Digite só o nome do atributo.',
          expectedAnswer: 'className',
          hint: 'Mesmo do M6 — não é class.',
          solution: 'className\n\nclass é reservada em JS; JSX usa className.',
        },
        {
          id: 'm7-l1-c2',
          type: ExerciseType.Code,
          statement:
            'Qual prefixo Tailwind aplica estilos quando o botão está desabilitado? Digite o prefixo com dois-pontos (ex.: hover:).',
          expectedAnswer: 'disabled:',
          hint: 'Mesmo padrão de hover: e focus:.',
          solution: 'disabled:\n\nEx.: disabled:opacity-50 disabled:cursor-not-allowed.',
        },
        {
          id: 'm7-l1-p1',
          type: ExerciseType.Proposed,
          statement:
            'Instale o Tailwind no app da Estante (se ainda não) e evolua o BookCard pelos 4+ estágios desta lição. Não altere a lógica de carrinho. Commit.',
          checklist: [
            'Tailwind v4 ativo no Vite',
            'BookCard com hierarquia tipográfica clara',
            'Botão com hover, focus-visible e disabled',
            'Sombra/hover no card (estágio 3+)',
            'Lógica de estado intacta',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'Tailwind CSS — Installation',
          url: 'https://tailwindcss.com/docs/installation',
          source: ReferenceSource.Tailwind,
        },
        {
          label: 'Tailwind CSS — Utility-first fundamentals',
          url: 'https://tailwindcss.com/docs/styling-with-utility-classes',
          source: ReferenceSource.Tailwind,
        },
        {
          label: 'Tailwind CSS — Hover, focus and other states',
          url: 'https://tailwindcss.com/docs/hover-focus-and-other-states',
          source: ReferenceSource.Tailwind,
        },
      ],
    },
    {
      id: 'm7-l2',
      slug: 'tailwind-layout',
      order: 2,
      title: 'Tailwind: layout e responsividade',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 38,
      summary:
        'Flex vs Grid com exemplos progressivos, breakpoints mobile-first, dark mode, containers max-width, FilterBar + grade do catálogo e introdução ao cn().',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Flexbox com utilities — quando usar',
          content:
            'No M2 você alinhou barras de navegação e filtros com **Flexbox**. No Tailwind, o mesmo modelo vira classes no `className`.\n\n**Peças essenciais:**\n\n| Classe | Papel |\n| --- | --- |\n| `flex` | ativa flex container |\n| `flex-col` / `flex-row` | direção do eixo principal |\n| `items-center` / `items-end` | alinhamento no eixo cruzado |\n| `justify-between` / `justify-center` | distribuição no eixo principal |\n| `gap-3` / `gap-4` | espaço entre filhos (preferível a margin manual) |\n| `flex-1` / `flex-wrap` | crescer / quebrar linha |\n\n**Na Estante — FilterBar (busca + select + botão):**\n\nMobile: empilhar (`flex flex-col gap-3`). Desktop: linha (`sm:flex-row sm:items-end`). O input de busca pode crescer (`flex-1`) enquanto o select mantém largura fixa (`w-full sm:w-48`).\n\n**Exemplo — header da loja:**\n\n`flex items-center justify-between gap-4 px-4 py-3`\n\nLogo + título à esquerda; carrinho à direita — padrão clássico one-dimensional.\n\n**Quando Flex é a escolha certa:** alinhar itens **numa direção** (linha OU coluna): toolbar, linha de filtros, item de carrinho (thumbnail + textos + botão remover).',
        },
        {
          kind: SectionKind.Theory,
          title: 'Grid com utilities — catálogo de livros',
          content:
            '**CSS Grid** brilha quando você precisa de **linhas e colunas ao mesmo tempo** — ex.: grade de BookCards com gaps uniformes.\n\n| Classe | Papel |\n| --- | --- |\n| `grid` | ativa grid container |\n| `grid-cols-1` / `grid-cols-2` / `grid-cols-3` | número de colunas |\n| `gap-4` / `gap-x-6 gap-y-8` | espaçamento entre células |\n| `col-span-2` | item ocupa 2 colunas (banner futuro) |\n\n**Padrão da Estante — catálogo responsivo:**\n\n`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`\n\n- Celular: 1 coluna (leitura confortável).\n- Tablet: 2 colunas.\n- Desktop: 3–4 colunas conforme largura.\n\n**Flex vs Grid — regra prática:**\n\n| Situação | Preferência |\n| --- | --- |\n| Barra de filtros, navbar, linha de ações | Flex |\n| Grade de cards de mesma largura | Grid |\n| Alinhar 2–3 elementos numa linha simples | Flex |\n| Layout “planilha” com colunas fixas | Grid |\n\n**Composição na página:** wrapper com `mx-auto max-w-6xl px-4` → FilterBar em Flex → grade em Grid. Três camadas, cada uma com a ferramenta certa.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Breakpoints mobile-first e containers',
          content:
            'Tailwind segue **mobile-first** (como recomendado no M2): a classe **sem prefixo** vale para todas as telas; prefixos **`sm:` `md:` `lg:` `xl:` `2xl:`** aplicam a partir daquele *min-width*.\n\n| Prefixo | Min-width aprox. | Uso na Estante |\n| --- | --- | --- |\n| (nenhum) | 0px+ | layout base celular |\n| `sm:` | 640px | filtros em linha |\n| `md:` | 768px | sidebar futura |\n| `lg:` | 1024px | 3 colunas no catálogo |\n| `xl:` | 1280px | 4 colunas; mais respiro |\n\n**Leitura correta:** `grid-cols-1 lg:grid-cols-3` = 1 coluna no celular; **a partir de** 1024px, 3 colunas. Não é “só desktop”.\n\n**Containers e largura máxima:**\n\nLoja real não estica texto infinitamente. Padrão:\n\n`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-8`\n\n- `mx-auto` — centraliza.\n- `max-w-6xl` — ~1152px; ajuste para `max-w-7xl` se quiser catálogo mais largo.\n- `px-*` responsivo — padding lateral maior em telas grandes.\n\n**Testar:** DevTools → Toggle device toolbar → 375px, 768px, 1280px. Redimensione a janela real — HMR ajuda, mas o device toolbar simula DPI.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Dark mode e cn() para classes condicionais',
          content:
            '**Dark mode** no Tailwind usa o variant `dark:` — estilos aplicados quando um ancestral tem a classe `.dark` (estratégia *class*).\n\nExemplo no wrapper da Estante:\n\n`bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50`\n\nBookCard:\n\n`bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-700`\n\nInput de busca:\n\n`bg-white dark:bg-slate-800 dark:border-slate-600 dark:placeholder:text-slate-400`\n\nNo React, um toggle de tema adiciona/remove `document.documentElement.classList.toggle("dark")` — esta base de ensino já faz algo similar na shell.\n\n**cn() — clsx + tailwind-merge:**\n\nQuando classes dependem de props (`isActive`, `variant`), concatenar string quebra fácil:\n\n`` `${base} ${active ? "bg-slate-900" : "bg-white"}` ``\n\nSe `base` já tinha `bg-white`, você pode ficar com conflito. O helper **`cn()`** (usado pelo shadcn) mescla e resolve colisões:\n\n```ts\nimport { clsx, type ClassValue } from "clsx"\nimport { twMerge } from "tailwind-merge"\n\nexport function cn(...inputs: ClassValue[]) {\n  return twMerge(clsx(inputs))\n}\n```\n\nUso na FilterBar:\n\n`className={cn("rounded-md border px-3 py-2 text-sm", isFocused && "ring-2 ring-slate-400")}`\n\nVocê verá `cn()` de novo na lição shadcn — instale cedo se já tiver classes condicionais no catálogo.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Montando a página do catálogo — mapa mental',
          content:
            'Juntando tudo num **layout de produto** para a Estante:\n\n```\n┌────────────────────────────────────── max-w-6xl ──┐\n│ Header (flex justify-between)                      │\n│ FilterBar (flex-col → sm:flex-row)                 │\n│ Grid de BookCards (1 → 2 → 3 colunas)            │\n└────────────────────────────────────────────────────┘\n```\n\n**Ordem de implementação sugerida:**\n\n1. Wrapper página (`mx-auto max-w-6xl px-4 py-8`).\n2. FilterBar com Flex responsivo.\n3. Grid abaixo com `gap-4`.\n4. Pares light/dark no wrapper e nos cards.\n5. Teste breakpoints + contraste do preço no dark.\n\n**Checklist visual:**\n\n- [ ] Nada “cola” na borda da tela no mobile (`px-4`).\n- [ ] Filtros legíveis sem zoom.\n- [ ] Cards com altura coerente (Grid alinha células; conteúdo interno pode usar `flex flex-col` + `mt-auto` no botão).\n- [ ] Dark mode: preço e botão ainda passam no teste de contraste.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Botão no rodapé do card',
          content:
            'Para alinhar CTAs na mesma altura com títulos de tamanhos diferentes: no BookCard, `flex flex-col h-full` no card e `mt-auto` no botão “Adicionar”. Funciona com Flex dentro de cada célula do Grid.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Erros comuns de responsividade',
          content:
            '1. **`sm:` “não funciona”** — viewport do DevTools ainda abaixo do breakpoint.\n2. **Grid com largura fixa nos filhos** — `w-[400px]` quebra mobile; prefira `w-full`.\n3. **Dark sem `.dark` no html** — utilities `dark:` nunca disparam.\n4. **Esquecer `px-4`** — conteúdo colado na borda do celular.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: FilterBar + grade responsiva + dark',
          content:
            '**Cenário:** o catálogo da Estante precisa funcionar no celular e no desktop, com filtros usáveis e tema escuro opcional.\n\n**Pré-requisitos:** BookCard com utilities (7.1); lista `books` e estado de filtro do M6; Tailwind dark configurado (estratégia class).\n\n**Passo a passo:**\n\n1. Crie `src/components/FilterBar.tsx` com props `category`, `query`, handlers.\n2. Container: `flex flex-col gap-3 sm:flex-row sm:items-end`.\n3. Input busca: `flex-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800`.\n4. Select categoria: `w-full sm:w-48` + mesmas classes de borda/fundo.\n5. Em `CatalogPage` ou `App`, wrapper `mx-auto max-w-6xl px-4 py-8` com classes dark no fundo.\n6. Grade: `grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3`.\n7. (Opcional) Instale `clsx` + `tailwind-merge`, crie `lib/utils.ts` com `cn()` e use no FilterBar.\n8. Teste 375px, 768px, 1280px + toggle dark.\n9. Commit: `style: responsive catalog layout with FilterBar and dark mode`.\n\n**Se der errado:**\n\n- Cards de larguras diferentes — faltou `w-full` no card dentro da célula.\n- FilterBar cortado — pai com `overflow-hidden` indesejado.\n\n**Checkpoint:** em 375px há 1 coluna e filtros empilhados; em ≥1024px há 3 colunas; dark mode mantém preço legível.',
          code: [
            {
              language: 'tsx',
              caption: 'FilterBar — Flex responsivo',
              code: `type FilterBarProps = {
  query: string
  category: string
  categories: string[]
  onQueryChange: (value: string) => void
  onCategoryChange: (value: string) => void
}

export function FilterBar({ query, category, categories, onQueryChange, onCategoryChange }: FilterBarProps) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end">
      <label className="flex flex-1 flex-col gap-1 text-sm">
        <span className="font-medium text-slate-700 dark:text-slate-300">Buscar</span>
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Título ou autor"
          className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-50"
        />
      </label>
      <label className="flex w-full flex-col gap-1 text-sm sm:w-48">
        <span className="font-medium text-slate-700 dark:text-slate-300">Categoria</span>
        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-50"
        >
          <option value="">Todas</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </label>
    </div>
  )
}`,
            },
            {
              language: 'tsx',
              caption: 'CatalogPage — container + grid',
              code: `export function CatalogPage() {
  const filtered = /* estado M6 */

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <FilterBar /* props */ />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((book) => (
            <BookCard key={book.id} {...book} onAdd={() => addToCart(book.id)} />
          ))}
        </div>
      </div>
    </main>
  )
}`,
            },
            {
              language: 'tsx',
              caption: 'BookCard — flex interno para botão alinhado',
              code: `<article className="flex h-full flex-col rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
  {/* título, autor, preço */}
  <button type="button" className="mt-auto /* … */">Adicionar</button>
</article>`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm7-l2-q1',
          type: ExerciseType.Quiz,
          question: 'Em Tailwind mobile-first, o que faz `grid-cols-1 lg:grid-cols-3`?',
          options: [
            { id: 'a', text: 'Sempre 3 colunas em qualquer tela', correct: false },
            {
              id: 'b',
              text: '1 coluna no base; 3 colunas a partir do breakpoint lg',
              correct: true,
            },
            { id: 'c', text: 'Remove o grid no desktop', correct: false },
            { id: 'd', text: 'Só funciona com Flexbox', correct: false },
          ],
          explanation: 'Sem prefixo = mobile; lg: sobrescreve a partir de 1024px.',
        },
        {
          id: 'm7-l2-q2',
          type: ExerciseType.Quiz,
          question: 'Para uma grade uniforme de BookCards, qual display utility é mais adequada?',
          options: [
            { id: 'a', text: 'grid', correct: true },
            { id: 'b', text: 'inline', correct: false },
            { id: 'c', text: 'block', correct: false },
            { id: 'd', text: 'table', correct: false },
          ],
          explanation: 'Grid distribui colunas e gaps de forma previsível; Flex é melhor para barras unidimensionais.',
        },
        {
          id: 'm7-l2-c1',
          type: ExerciseType.Code,
          statement:
            'Qual prefixo Tailwind costuma corresponder a telas ≥768px? Digite só o prefixo com dois-pontos.',
          expectedAnswer: 'md:',
          hint: 'Entre sm: e lg:.',
          solution: 'md:\n\nmd ≈ 768px na escala padrão do Tailwind.',
        },
        {
          id: 'm7-l2-p1',
          type: ExerciseType.Proposed,
          statement:
            'Implemente FilterBar + grade responsiva do catálogo com dark mode. Documente no README como testar breakpoints. Commit.',
          checklist: [
            'FilterBar empilha no mobile, linha no sm+',
            '1/2/3+ colunas conforme breakpoint',
            'max-w-6xl centralizado',
            'Dark mode legível nos cards e inputs',
            'README com passo de teste',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'Tailwind — Flexbox',
          url: 'https://tailwindcss.com/docs/flex',
          source: ReferenceSource.Tailwind,
        },
        {
          label: 'Tailwind — Grid',
          url: 'https://tailwindcss.com/docs/grid-template-columns',
          source: ReferenceSource.Tailwind,
        },
        {
          label: 'Tailwind — Responsive design',
          url: 'https://tailwindcss.com/docs/responsive-design',
          source: ReferenceSource.Tailwind,
        },
        {
          label: 'Tailwind — Dark mode',
          url: 'https://tailwindcss.com/docs/dark-mode',
          source: ReferenceSource.Tailwind,
        },
      ],
    },
    {
      id: 'm7-l3',
      slug: 'shadcn-ui',
      order: 3,
      title: 'shadcn/ui',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 40,
      summary:
        'O que é e o que não é, CLI, leitura do button.tsx gerado, Button/Card/Dialog/Input/Badge, customização e integração React + Tailwind + shadcn na Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'O que é shadcn/ui — e o que definitivamente não é',
          content:
            '**shadcn/ui** é um dos assuntos mais mal entendidos em UI React. Vamos limpar:\n\n**NÃO é:**\n\n- Uma biblioteca npm “fechada” tipo Material UI onde você só importa e reza.\n- Um substituto do React ou do Tailwind.\n- Um pacote único `@shadcn/ui` com 40 componentes opacos dentro de `node_modules`.\n\n**É:**\n\n- Um **catálogo curado** de componentes que você **copia para o seu repositório** via CLI.\n- Código **seu** — versionado, editável, adaptável à marca da Estante.\n- Uma composição de **Radix UI** (comportamento + a11y) + **Tailwind** (visual) + **`cn()`** (merge de classes).\n\n**Por quê explodiu no mercado?**\n\n| Dor sem shadcn | Como shadcn ajuda |\n| --- | --- |\n| Modal que não prende foco | Dialog do Radix já vem certo |\n| Botões inconsistentes | variants (`default`, `outline`, `ghost`) padronizados |\n| Design system opaco | você lê e edita o fonte em `components/ui` |\n| Retrabalho de a11y | roles, keyboard, aria nos primitivos Radix |\n\n**Analogia:** shadcn é receita + ingredientes entregues na sua cozinha — você cozinha no seu repo, não pede delivery de caixa fechada.',
        },
        {
          kind: SectionKind.Theory,
          title: 'CLI, init e adicionar componentes',
          content:
            'Fluxo típico na Estante (Vite + React + TS + Tailwind já ok):\n\n**1. Init:**\n\n```bash\nnpx shadcn@latest init\n```\n\nPerguntas comuns: estilo (default/new-york), base color (slate/zinc), CSS variables (sim), alias `@/` → `src/`. Isso cria:\n\n- `components.json` — config do CLI\n- variáveis CSS em `index.css` (`--background`, `--primary`, …)\n- `lib/utils.ts` com `cn()`\n\n**2. Add componentes usados na Estante:**\n\n```bash\nnpx shadcn@latest add button card dialog input badge\n```\n\nArquivos aparecem em `src/components/ui/` — **no seu Git**, não escondidos.\n\n**3. Importar e usar:**\n\n`import { Button } from "@/components/ui/button"`\n\n| Componente | Papel na Estante |\n| --- | --- |\n| `Button` | Adicionar, checkout, trigger do carrinho |\n| `Card` | estrutura visual do BookCard |\n| `Input` | busca por título |\n| `Dialog` | painel lateral/modal do carrinho |\n| `Badge` | categoria do livro, contagem |\n\n**Tokens vs cores soltas:** depois do init, prefira `bg-background`, `text-muted-foreground`, `bg-primary` em vez de `bg-slate-900` — quando mudar o tema, tudo acompanha.\n\n**Pré-requisitos que o init exige:** Tailwind configurado, alias `@/` no `tsconfig` e no Vite (`resolve.alias`). Se o CLI reclamar, corrija antes de add.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Lendo o button.tsx gerado — o que importa',
          content:
            'Abrir `components/ui/button.tsx` é **obrigatório** — copiar ≠ não aprender.\n\n**Peças que você verá:**\n\n**1. `cva` (class-variance-authority)** — define variants:\n\n```ts\nconst buttonVariants = cva(\n  "inline-flex items-center justify-center rounded-md text-sm font-medium …",\n  {\n    variants: {\n      variant: { default: "bg-primary …", outline: "border …", ghost: "hover:bg-accent …" },\n      size: { default: "h-9 px-4", sm: "h-8 px-3", lg: "h-10 px-6" },\n    },\n    defaultVariants: { variant: "default", size: "default" },\n  }\n)\n```\n\n**2. `cn(buttonVariants({ variant, size }), className)`** — merge sem conflito; `className` prop ainda funciona para ajuste pontual.\n\n**3. `Slot` do `@radix-ui/react-slot`** — se `asChild`, o Button repassa props/styles para o filho (ex.: `<Button asChild><Link …>` no M8).\n\n**4. `forwardRef`** — ref chega no DOM node (focus programático, integração libs).\n\n**Customizar sem medo:**\n\n- Nova variant `variant="estante"` para botão da marca.\n- Ajustar `defaultVariants` se todo botão da loja for `size="sm"`.\n- Trocar tokens `--primary` no CSS global — todos os `bg-primary` mudam.\n\n**O que não fazer:** editar `node_modules`. Tudo que importa está em `components/ui`.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Card, Dialog, Input e Badge na prática',
          content:
            '**Card** — composição por subcomponentes:\n\n`Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`.\n\nBookCard vira layout semântico + utilities pontuais (`className="space-y-2"`).\n\n**Dialog** — carrinho da Estante:\n\n- `Dialog` — root controlado ou não\n- `DialogTrigger` — botão “Carrinho (n)”\n- `DialogContent` — painel com lista + total\n- `DialogHeader` / `DialogTitle` — título acessível\n- Radix cuida de foco preso, `Esc` fecha, scroll lock\n\n**Input** — substitui `<input>` cru da FilterBar; mesma lógica controlled (`value` + `onChange`).\n\n**Badge** — categorias e destaque:\n\n`<Badge variant="secondary">{book.category}</Badge>`\n\nVariants: `default`, `secondary`, `destructive`, `outline`.\n\n**Regra de ouro M6 → M7:** o array `cart`, `setCart`, filtros — **mesmos hooks e handlers**. Só troca JSX de `<button>` para `<Button>`, etc.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Copiar código é o modelo — não trapaça',
          content:
            'Em entrevista e no dia a dia, o que conta é entender o arquivo gerado e adaptá-lo. shadcn assume que você **lê** o componente antes de usar cegamente — igual ler código de colega em PR.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Erros comuns com shadcn',
          content:
            '1. **Alias `@/` quebrado** — imports vermelhos no VS Code.\n2. **CSS variables não importadas** — componentes “sem cor”.\n3. **Dialog sem trigger dentro da árvore** — modal não abre.\n4. **Dois estados de carrinho** — refatorou UI mas criou array paralelo; use o state do M6.\n5. **Editar componente e rodar `add` de novo** — CLI pode sobrescrever; versione no Git antes.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: Card + Dialog + Input + Badge',
          content:
            '**Cenário:** migrar a pele da Estante para shadcn mantendo 100% da lógica React do M6.\n\n**Pré-requisitos:** Tailwind ok (7.1–7.2); app React; terminal na raiz do projeto.\n\n**Passo a passo:**\n\n1. `npx shadcn@latest init` — anote alias e pasta `components/ui`.\n2. `npx shadcn@latest add button card dialog input badge`.\n3. Abra `button.tsx` e identifique `cva`, `cn`, variants — 5 min de leitura.\n4. Refatore `BookCard`: `Card` + `CardHeader` + `CardTitle` + `Badge` + `Button`.\n5. Troque input da FilterBar por `<Input />`.\n6. Crie `CartDialog.tsx`: trigger “Carrinho (n)”, lista de itens, total, botão “Finalizar” (mock).\n7. Conecte ao `cart` existente — mesma função `addToCart`.\n8. Teste teclado: Tab até o Dialog, Esc fecha, foco retorna ao trigger.\n9. Commit: `feat: Estante UI with shadcn Card Button Dialog Input Badge`.\n\n**Se der errado:**\n\n- Estilos crus → `@import "tailwindcss"` + bloco `@theme` / variables do shadcn no CSS.\n- Dialog transparente estranho → falta `DialogContent` ou overlay do tema.\n\n**Checkpoint:** busca, cards e carrinho usam shadcn; contador do carrinho ainda reflete `cart.length`.',
          code: [
            {
              language: 'tsx',
              caption: 'BookCard — Card + Badge + Button',
              code: `import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Book } from "@/types/book"

type BookCardProps = { book: Book; onAdd: () => void; isAdding?: boolean }

export function BookCard({ book, onAdd, isAdding }: BookCardProps) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader className="space-y-2 pb-2">
        <Badge variant="secondary">{book.category}</Badge>
        <CardTitle className="line-clamp-2 text-base">{book.title}</CardTitle>
      </CardHeader>
      <CardContent className="mt-auto space-y-3">
        <p className="text-sm text-muted-foreground">{book.author}</p>
        <p className="text-lg font-semibold tabular-nums">
          {book.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
        </p>
        <Button type="button" className="w-full" onClick={onAdd} disabled={isAdding}>
          {isAdding ? "Adicionando…" : "Adicionar"}
        </Button>
      </CardContent>
    </Card>
  )
}`,
            },
            {
              language: 'tsx',
              caption: 'CartDialog — carrinho controlado pelo state M6',
              code: `import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import type { CartItem } from "@/types/cart"

type CartDialogProps = { items: CartItem[]; total: number }

export function CartDialog({ items, total }: CartDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Carrinho ({items.length})</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Seu carrinho</DialogTitle>
        </DialogHeader>
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhum livro ainda.</p>
        ) : (
          <ul className="space-y-3">
            {items.map((item) => (
              <li key={item.bookId} className="flex justify-between text-sm">
                <span>{item.title} × {item.quantity}</span>
                <span className="tabular-nums font-medium">{item.subtotal.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="flex items-center justify-between border-t pt-4">
          <span className="font-semibold">Total</span>
          <span className="text-lg font-bold tabular-nums">
            {total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
          </span>
        </div>
      </DialogContent>
    </Dialog>
  )
}`,
            },
            {
              language: 'tsx',
              caption: 'Customizar variant no button.tsx (trecho)',
              code: `// Dentro de buttonVariants → variants → variant:
estante: "bg-emerald-600 text-white hover:bg-emerald-700",

// Uso:
<Button variant="estante">Comprar agora</Button>`,
            },
          ],
        },
        {
          kind: SectionKind.Integration,
          title: 'Integrando o que você já sabe — React + Tailwind + shadcn',
          integrates: ['React', 'TypeScript', 'Tailwind', 'shadcn/ui'],
          content:
            'Aqui as peças do M6 e do M7 se encontram de verdade na Estante:\n\n| Camada | Papel agora |\n| --- | --- |\n| **React** | componentes, `useState`, `useMemo`, eventos |\n| **TypeScript** | `Book`, `CartItem`, props tipadas |\n| **Tailwind** | utilities nos `className`, tokens `muted-foreground` |\n| **shadcn/ui** | primitivos acessíveis em `components/ui` |\n\n**O que NÃO muda:** `books.filter(...)`, `addToCart`, contagem — só a árvore JSX.\n\n**Passo a passo de verificação:**\n\n1. DevTools → inspecione `<Button>`: classes Tailwind + variants CVA.\n2. React DevTools → state do carrinho no mesmo componente pai de antes.\n3. Abra Dialog → Tab circula dentro; Esc fecha.\n4. Redimensione: grid 7.2 + Card shadcn.\n5. Aponte em voz alta: “isto é state React”, “isto é token Tailwind”, “isto veio do shadcn copiado”.\n\n**Checkpoint:** você integra as quatro camadas sem duplicar lógica.\n\n**Próximo:** lucide-react para ícones e polimento final.',
        },
      ],
      exercises: [
        {
          id: 'm7-l3-q1',
          type: ExerciseType.Quiz,
          question: 'O que diferencia o shadcn/ui de uma biblioteca de UI “fechada” típica?',
          options: [
            { id: 'a', text: 'Os componentes são copiados para o seu repositório e você os edita', correct: true },
            { id: 'b', text: 'Ele substitui o React', correct: false },
            { id: 'c', text: 'Ele só funciona sem TypeScript', correct: false },
            { id: 'd', text: 'Ele proíbe o uso de Tailwind', correct: false },
          ],
          explanation: 'shadcn gera código em src/components/ui — você é dono e versiona no Git.',
        },
        {
          id: 'm7-l3-q2',
          type: ExerciseType.Quiz,
          question: 'Para que serve o cva no button.tsx do shadcn?',
          options: [
            { id: 'a', text: 'Definir variants de estilo (default, outline, size) de forma tipada', correct: true },
            { id: 'b', text: 'Compilar TypeScript para CSS', correct: false },
            { id: 'c', text: 'Conectar ao Supabase', correct: false },
            { id: 'd', text: 'Substituir o React forwardRef', correct: false },
          ],
          explanation: 'CVA (class-variance-authority) agrupa classes Tailwind por variant e size.',
        },
        {
          id: 'm7-l3-c1',
          type: ExerciseType.Code,
          statement:
            'Qual pasta costuma receber os componentes gerados pelo CLI do shadcn? Digite o caminho relativo típico a partir de src.',
          expectedAnswer: 'components/ui',
          hint: 'ui dentro de components.',
          solution: 'components/ui\n\nConvenção padrão do init shadcn com alias @/components/ui.',
        },
        {
          id: 'm7-l3-p1',
          type: ExerciseType.Proposed,
          statement:
            'Init shadcn na Estante, adicione Button/Card/Dialog/Input/Badge, leia button.tsx, refatore BookCard e carrinho em Dialog. Commit + nota no README.',
          checklist: [
            'shadcn init com tokens CSS',
            'Componentes adicionados em components/ui',
            'button.tsx lido (cva, cn, Slot)',
            'BookCard com Card/Badge/Button',
            'Carrinho em Dialog ligado ao state M6',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'shadcn/ui — Docs',
          url: 'https://ui.shadcn.com/docs',
          source: ReferenceSource.Shadcn,
        },
        {
          label: 'shadcn/ui — Installation (Vite)',
          url: 'https://ui.shadcn.com/docs/installation/vite',
          source: ReferenceSource.Shadcn,
        },
        {
          label: 'Radix UI — Dialog',
          url: 'https://www.radix-ui.com/primitives/docs/components/dialog',
          source: ReferenceSource.Other,
        },
      ],
    },
    {
      id: 'm7-l4',
      slug: 'lucide-polimento',
      order: 4,
      title: 'lucide-icons e polimento',
      level: LessonLevel.Applied,
      estimatedMinutes: 35,
      summary:
        'Ícones como componentes React, a11y, empty states, checklist de polimento e milestone M7 — Integração React + Tailwind + shadcn + lucide.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'lucide-react — ícones como componentes',
          content:
            '**Lucide** é uma família de ícones SVG open source (fork evoluído do Feather). No React, o pacote **`lucide-react`** exporta cada ícone como **componente** — não sprite sheet, não font icon.\n\n**Instalação:**\n\n`npm install lucide-react`\n\n**Uso básico:**\n\n```tsx\nimport { ShoppingCart, BookOpen, Filter, BookMarked } from "lucide-react"\n\n<ShoppingCart className="size-4" />\n```\n\n**Props úteis:**\n\n| Prop / padrão | Função |\n| --- | --- |\n| `className="size-4"` | tamanho via Tailwind (16px) — prefira a `h-4 w-4` |\n| `className="text-muted-foreground"` | cor herdada / token shadcn |\n| `strokeWidth={1.5}` | traço mais fino ou grosso |\n| `aria-hidden` | decorativo — leitor ignora |\n\n**Tree-shaking:** importe **só** os ícones usados (`ShoppingCart`), nunca importe `*` de um barrel gigante — o Vite elimina o resto no build.\n\n**Onde na Estante:** logo header (`BookMarked`), filtro (`Filter`), carrinho (`ShoppingCart`), empty state (`BookOpen`), destaque (`Star`).',
        },
        {
          kind: SectionKind.Theory,
          title: 'Acessibilidade — ícone decorativo vs botão só-ícone',
          content:
            'Ícones melhoram escaneabilidade, mas mal usados **pioram** a11y.\n\n**Caso 1 — ícone ao lado de texto visível:**\n\n```tsx\n<Button variant="outline">\n  <Filter className="mr-2 size-4" aria-hidden />\n  Filtros\n</Button>\n```\n\nO texto “Filtros” já comunica; o ícone é **decorativo** → `aria-hidden="true"`.\n\n**Caso 2 — botão só com ícone:**\n\n```tsx\n<Button variant="ghost" size="icon" aria-label="Abrir carrinho">\n  <ShoppingCart className="size-4" aria-hidden />\n</Button>\n```\n\nSem texto visível → **`aria-label`** obrigatório (ou `<span className="sr-only">`).\n\n**Caso 3 — ícone com contador:**\n\n`aria-label={\\`Carrinho, ${count} itens\\`}` no botão; número visível para quem vê, label completo para leitor de tela.\n\n**Nunca:**\n\n- Depender só da cor do ícone para ação crítica (“vermelho = apagar” sem texto).\n- Remover foco visível do botão shadcn.\n- Usar ícone minúsculo (`size-3`) como único alvo de clique no mobile.\n\n**Teste rápido:** navegue só com Tab — todo controle interativo anuncia nome claro.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Empty states e microdetalhes de produto',
          content:
            'Apps reais **sempre** têm telas vazias — catálogo filtrado sem resultado, carrinho zerado. Protótipos de aula esquecem; produto não.\n\n**Empty state da grade Estante:**\n\n```tsx\n<div className="col-span-full flex flex-col items-center gap-3 py-16 text-center">\n  <BookOpen className="size-12 text-muted-foreground" aria-hidden />\n  <p className="font-medium">Nenhum livro nesta categoria</p>\n  <p className="text-sm text-muted-foreground">Tente outro filtro ou limpe a busca.</p>\n  <Button variant="outline" onClick={onClearFilters}>Limpar filtros</Button>\n</div>\n```\n\nUse `col-span-full` no Grid para ocupar a linha inteira.\n\n**Microdetalhes que elevam qualidade:**\n\n| Detalhe | Classe / padrão |\n| --- | --- |\n| Números alinhados | `tabular-nums` em preços e contadores |\n| Transições sutis | `transition-colors`, `transition-shadow` |\n| Loading | `disabled` + texto “Adicionando…” |\n| Truncar título longo | `line-clamp-2` ou `truncate` |\n| Badge no carrinho | `<Badge className="ml-1">3</Badge>` no header |\n\n**Carrinho vazio no Dialog:** mesma filosofia — ícone + mensagem + CTA “Ver catálogo”.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Checklist de polimento — antes de chamar “pronto”',
          content:
            'Use esta lista na Estante antes do commit de milestone:\n\n**Visual**\n\n- [ ] Hierarquia clara: título > meta > preço > CTA\n- [ ] Espaçamento só da escala Tailwind (`gap-2/3/4`, não valores aleatórios)\n- [ ] Cards alinhados na grade; botões na mesma altura (`mt-auto`)\n- [ ] Dark mode testado — preço, bordas, placeholders\n\n**Interação**\n\n- [ ] Hover/focus visíveis em todos os botões\n- [ ] Dialog abre/fecha com mouse e teclado\n- [ ] Disabled durante ação mock\n\n**A11y**\n\n- [ ] Botões só-ícone com `aria-label`\n- [ ] Ícones decorativos com `aria-hidden`\n- [ ] Contraste mínimo razoável (WCAG AA como meta)\n\n**Conteúdo**\n\n- [ ] Empty state na grade e no carrinho\n- [ ] README com screenshots light/dark\n- [ ] `npm run build` passa\n\nIsso fecha o **milestone M7**: mesma lógica do M6, apresentação de portfólio.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'size-* do Tailwind v4',
          content:
            'Prefira `size-4` (width + height juntos) para ícones quadrados — menos classes, mesmo resultado que `h-4 w-4`.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Erro clássico — ícone gigante',
          content:
            'SVG sem tamanho herda 24px ou mais. Sempre passe `className="size-4"` (ou `size-5` no empty state). Se o ícone “explodiu” na tela, 99% é isso.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: header, carrinho, filtros e empty state',
          content:
            '**Cenário:** última milha visual — ícones no header, carrinho polido, empty state na grade, checklist completo.\n\n**Pré-requisitos:** Tailwind + shadcn (7.1–7.3); `lucide-react` instalado.\n\n**Passo a passo:**\n\n1. `npm install lucide-react`.\n2. **Header:** `BookMarked` + texto “Estante” + `CartDialog` à direita.\n3. **CartTrigger:** ícone `ShoppingCart` + contador `tabular-nums`; `aria-label` dinâmico.\n4. **FilterBar:** ícone `Filter` ao lado do label (decorativo, `aria-hidden`).\n5. **Empty state:** quando `filtered.length === 0`, renderize bloco centralizado com `BookOpen`.\n6. **Destaque opcional:** livro `featured` com `Star` preenchido (`fill-amber-400 text-amber-400`).\n7. Percorra o checklist de polimento desta lição.\n8. Capture screenshots light/dark para o README.\n9. Commit: `feat: polish Estante UI with lucide icons and empty states`.\n\n**Se der errado:**\n\n- Leitor de tela não anuncia carrinho → falta `aria-label`.\n- Empty state espremido → faltou `col-span-full` ou `py-16`.\n\n**Checkpoint:** visitante externo diz “parece app de verdade”, não exercício.',
          code: [
            {
              language: 'tsx',
              caption: 'StoreHeader — logo + carrinho',
              code: `import { BookMarked } from "lucide-react"
import { CartDialog } from "./CartDialog"

export function StoreHeader({ cartItems, total }: HeaderProps) {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2">
          <BookMarked className="size-6 text-primary" aria-hidden />
          <span className="text-lg font-semibold tracking-tight">Estante</span>
        </div>
        <CartDialog items={cartItems} total={total} />
      </div>
    </header>
  )
}`,
            },
            {
              language: 'tsx',
              caption: 'CartTrigger — a11y + ícone',
              code: `import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CartTrigger({ count }: { count: number }) {
  return (
    <Button
      type="button"
      variant="outline"
      aria-label={\`Carrinho, \${count} \${count === 1 ? "item" : "itens"}\`}
    >
      <ShoppingCart className="size-4" aria-hidden />
      <span className="ml-2 tabular-nums">{count}</span>
    </Button>
  )
}`,
            },
            {
              language: 'tsx',
              caption: 'EmptyCatalog — empty state na grade',
              code: `import { BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"

export function EmptyCatalog({ onClear }: { onClear: () => void }) {
  return (
    <div className="col-span-full flex flex-col items-center gap-3 py-16 text-center">
      <BookOpen className="size-12 text-muted-foreground" aria-hidden />
      <p className="font-medium">Nenhum livro encontrado</p>
      <p className="max-w-sm text-sm text-muted-foreground">
        Ajuste a busca ou a categoria — ou limpe os filtros para ver todo o catálogo.
      </p>
      <Button variant="outline" onClick={onClear}>Limpar filtros</Button>
    </div>
  )
}`,
            },
          ],
        },
        {
          kind: SectionKind.Integration,
          title: 'Integrando o que você já sabe — milestone M7',
          integrates: ['React', 'Tailwind', 'shadcn/ui', 'lucide'],
          content:
            'Feche o módulo com um **tour de produto** da Estante:\n\n1. `npm run dev` — catálogo com grade responsiva (7.2).\n2. Filtre e busque — `Input` shadcn + estado React (M6).\n3. Veja empty state — lucide + mensagem + CTA.\n4. Adicione livros — `Button` shadcn; contador sobe.\n5. Abra Dialog do carrinho — lista + total + empty se vazio.\n6. Toggle dark — tokens e `dark:` aguentam.\n7. Tab só pelo teclado — foco visível, Dialog acessível.\n8. README: screenshots light/dark + “como rodar”.\n9. Commit/PR: `feat: Estante professional UI with Tailwind shadcn lucide`.\n\n**Mapa final M6 → M7:**\n\n| Antes (M6) | Depois (M7) |\n| --- | --- |\n| JSX + estilo mínimo | Tailwind utilities + tokens |\n| `<button>` / `<input>` crus | shadcn Button, Input, Dialog, Card |\n| Texto puro | lucide + empty states |\n| Lógica filtros/carrinho | **igual** — e esse é o ponto |\n\n**Checkpoint do milestone:** UI apresentável para portfólio; no **M8** você organiza camadas (services, hooks, router) **sem** jogar fora essa UI.\n\n**Pergunta de revisão:** aponte, no código, uma linha de state React, uma utility Tailwind, um componente shadcn e um ícone lucide — quatro camadas, um produto.',
        },
      ],
      exercises: [
        {
          id: 'm7-l4-q1',
          type: ExerciseType.Quiz,
          question: 'Em um botão que mostra só o ícone do carrinho, o que é obrigatório para acessibilidade básica?',
          options: [
            { id: 'a', text: 'Usar cor vermelha no SVG', correct: false },
            {
              id: 'b',
              text: 'Um nome acessível (aria-label ou texto equivalente)',
              correct: true,
            },
            { id: 'c', text: 'Remover o foco do teclado', correct: false },
            { id: 'd', text: 'Importar todos os ícones do lucide de uma vez', correct: false },
          ],
          explanation: 'Sem texto visível, aria-label (ou sr-only) comunica a ação ao leitor de tela.',
        },
        {
          id: 'm7-l4-q2',
          type: ExerciseType.Quiz,
          question: 'Quando um ícone aparece ao lado de um texto que já descreve a ação, o que fazer?',
          options: [
            { id: 'a', text: 'aria-hidden no ícone — ele é decorativo', correct: true },
            { id: 'b', text: 'Remover o texto e deixar só o ícone', correct: false },
            { id: 'c', text: 'Duplicar o texto dentro do SVG', correct: false },
            { id: 'd', text: 'Usar role="img" sem label', correct: false },
          ],
          explanation: 'Se o texto visível basta, o ícone não precisa ser anunciado de novo.',
        },
        {
          id: 'm7-l4-c1',
          type: ExerciseType.Code,
          statement:
            'Qual pacote npm importa ícones Lucide no React? Digite o nome do pacote.',
          expectedAnswer: 'lucide-react',
          hint: 'Tem “react” no nome.',
          solution: 'lucide-react\n\nPacote oficial dos ícones como componentes React.',
        },
        {
          id: 'm7-l4-p1',
          type: ExerciseType.Proposed,
          statement:
            'Entregue o milestone M7: ícones no header/carrinho/filtros, empty states, checklist de polimento, dark ok, README com prints. Commit ou PR de milestone.',
          checklist: [
            'lucide no header, filtros e carrinho',
            'Empty state na grade (e carrinho vazio)',
            'aria-label em botões só-ícone',
            'Checklist de polimento revisado',
            'README + screenshots light/dark',
            'npm run build ok',
            'Commit/PR de milestone',
          ],
        },
      ],
      references: [
        {
          label: 'Lucide — React',
          url: 'https://lucide.dev/guide/packages/lucide-react',
          source: ReferenceSource.Lucide,
        },
        {
          label: 'Lucide — Icons',
          url: 'https://lucide.dev/icons/',
          source: ReferenceSource.Lucide,
        },
        {
          label: 'WAI — Icon buttons',
          url: 'https://www.w3.org/WAI/tutorials/forms/labels/',
          source: ReferenceSource.MDN,
        },
      ],
    },
  ],
}
