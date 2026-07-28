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
      estimatedMinutes: 30,
      summary:
        'Utility-first, instalação no Vite, espaçamento, cores, tipografia e estados — BookCard da Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Por que Tailwind (depois do CSS “à mão”)',
          content:
            'No M2 você escreveu CSS em arquivo: seletores, box model, Flex/Grid. Isso continua válido. Em apps React grandes, porém, o time costuma preferir **utility-first**: classes pequenas e compostas no JSX (`p-4`, `text-sm`, `hover:bg-slate-100`) em vez de inventar mil nomes `.book-card__title--promo`.\n\n**Tailwind CSS** é um framework de utilities. Você não “aprende outra linguagem de estilo” — reusa o mesmo CSS (padding, display, cor), só que **nomeado e gerado sob demanda**.\n\n**Por quê no mercado?** velocidade de UI, consistência (escala de espaçamento), e encaixa bem com componentes React. Esta base de ensino usa Tailwind v4 + tokens no CSS — o mesmo espírito que a Estante deve seguir.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Instalação no Vite e o mental model',
          content:
            'Com **Vite + React + TS** (M6):\n\n1. Instale o Tailwind e o plugin Vite (versão atual da doc oficial).\n2. Importe no CSS de entrada: `@import "tailwindcss";` (padrão v4).\n3. Garanta que `main.tsx` importa esse CSS.\n\n**Mental model:** cada classe é uma declaração CSS. `p-4` ≈ `padding: 1rem`. Prefixo de estado: `hover:`, `focus:`, `disabled:` — só aplica naquele estado.\n\n**Famílias essenciais para o BookCard:**\n\n| Família | Exemplos | Uso na Estante |\n| --- | --- | --- |\n| Espaço | `p-4`, `gap-3`, `m-2` | padding do card, espaço entre título e preço |\n| Tipografia | `text-sm`, `font-semibold`, `tracking-tight` | título do livro vs preço |\n| Cor | `bg-white`, `text-slate-700`, `border-slate-200` | superfície e texto |\n| Borda/raio | `rounded-lg`, `border` | cara de card |\n| Estado | `hover:shadow-md`, `focus:ring-2` | botão “Adicionar” |\n\nNo JSX React use `className`, não `class` (M6).',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Utility ≠ “proibido escrever CSS”',
          content:
            'Quando um padrão se repete demais (ex.: tipografia da marca), extraia um componente React ou um `@layer` / token no tema. Tailwind não substitui design system — acelera a aplicação dele.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Erro comum',
          content:
            'Misturar CSS Modules/arquivo antigo `.book-card { }` com utilities **no mesmo elemento** sem critério. Prefira um caminho por componente na migração: ou utilities, ou CSS legado — depois unifique.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: estilizar o BookCard',
          content:
            '**Cenário:** o `BookCard` do M6 funciona, mas ainda parece “protótipo”. Vamos dar padding, tipografia e botão com utilities — **sem mudar** props nem `useState`.\n\n**Pré-requisitos:** app Vite React-TS da Estante rodando; Tailwind instalado; CSS de entrada importado.\n\n**Passo a passo:**\n\n1. Confirme `@import "tailwindcss";` no CSS global e o import no `main.tsx`.\n2. Abra `BookCard.tsx`. Substitua classes genéricas por utilities no container: `rounded-lg border border-slate-200 bg-white p-4 shadow-sm`.\n3. Título: `text-base font-semibold text-slate-900`; autor: `text-sm text-slate-600`; preço: `mt-2 text-lg font-bold`.\n4. Botão “Adicionar”: `mt-3 rounded-md bg-slate-900 px-3 py-2 text-sm text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400`.\n5. Salve e confira no browser (HMR).\n6. Commit: `style: BookCard with Tailwind utilities`.\n\n**Se der errado:**\n\n- Utilities “não fazem nada” → CSS global não importado ou plugin Vite ausente.\n- `class` em vez de `className` → React ignora / avisa.\n- Build limpa classes “não usadas” em caminhos estranhos → classes dinâmicas concatenadas errado; prefira strings completas ou safelist.\n\n**Checkpoint:** o card tem hierarquia visual clara (título > autor > preço > botão) só com utilities.',
          code: [
            {
              language: 'tsx',
              caption: 'BookCard — essência com Tailwind',
              code: `type BookCardProps = {
  title: string
  author: string
  price: number
  onAdd: () => void
}

export function BookCard({ title, author, price, onAdd }: BookCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-base font-semibold text-slate-900">{title}</h2>
      <p className="text-sm text-slate-600">{author}</p>
      <p className="mt-2 text-lg font-bold">
        {price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
      </p>
      <button
        type="button"
        onClick={onAdd}
        className="mt-3 rounded-md bg-slate-900 px-3 py-2 text-sm text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
      >
        Adicionar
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
          id: 'm7-l1-q1',
          type: ExerciseType.Quiz,
          question: 'O que significa o prefixo hover: em uma classe Tailwind?',
          options: [
            { id: 'a', text: 'Aplica a regra só quando o mouse está sobre o elemento', correct: true },
            { id: 'b', text: 'Remove a classe em produção', correct: false },
            { id: 'c', text: 'Converte o CSS em TypeScript', correct: false },
            { id: 'd', text: 'Só funciona em SVG', correct: false },
          ],
          explanation: 'hover: é um variant de estado — a utility só vale no :hover.',
        },
        {
          id: 'm7-l1-c1',
          type: ExerciseType.Code,
          statement:
            'No React, qual atributo JSX você usa para classes CSS/Tailwind? Digite só o nome do atributo.',
          expectedAnswer: 'className',
          hint: 'Mesmo do M6.',
          solution: 'className\n\nclass é reservada em JS; JSX usa className.',
        },
        {
          id: 'm7-l1-p1',
          type: ExerciseType.Proposed,
          statement:
            'Instale o Tailwind no app da Estante (se ainda não) e redesenhe o BookCard só com utilities. Não altere a lógica de carrinho. Commit.',
          checklist: [
            'Tailwind ativo no Vite',
            'BookCard com tipografia/espaçamento claros',
            'Botão com hover e focus',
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
      ],
    },
    {
      id: 'm7-l2',
      slug: 'tailwind-layout',
      order: 2,
      title: 'Tailwind: layout e responsividade',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 30,
      summary:
        'Flex/grid com utilities, breakpoints, dark mode e composição — grade do catálogo da Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Layout com utilities (Flex e Grid)',
          content:
            'No M2 você usou Flexbox e Grid em CSS. No Tailwind, as mesmas ideias viram classes:\n\n- **Flex:** `flex`, `items-center`, `justify-between`, `gap-4`\n- **Grid:** `grid`, `grid-cols-1`, `gap-4`\n\n**Composição:** várias utilities no mesmo `className` descrevem o layout. Ordem legível ajuda: display → eixo → gap → espaçamento → visual.\n\nPara o catálogo da Estante: um **grid de cards** + uma **barra de filtros** em flex (select + input + botão).',
        },
        {
          kind: SectionKind.Theory,
          title: 'Breakpoints e dark mode',
          content:
            '**Mobile-first** (como no M2): classes base = celular; prefixos enriquecem telas maiores.\n\n| Prefixo | Ideia aproximada |\n| --- | --- |\n| (nenhum) | mobile |\n| `sm:` | ≥ 640px |\n| `md:` | ≥ 768px |\n| `lg:` | ≥ 1024px |\n\nExemplo: `grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3` — 1 → 2 → 3 colunas.\n\n**Dark mode:** em muitos setups (incluindo esta app de ensino) a classe `.dark` no ancestral ativa variantes `dark:`. Ex.: `bg-white dark:bg-slate-900`. No React, um toggle (já visto na shell desta base) adiciona/remove `.dark` no `html` ou wrapper.\n\n**Tokens:** produtos maduros mapeiam cores para variáveis (`bg-background`, `text-foreground`) em vez de `slate-900` solto — shadcn faz isso; você chega lá na próxima lição.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Legibilidade de className longos',
          content:
            'Se a string ficar gigante, extraia subcomponentes (`FilterBar`, `BookGrid`) ou use `cn()` (clsx + tailwind-merge) para mesclar classes condicionais sem conflito.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: grade responsiva + dark',
          content:
            '**Cenário:** o catálogo deve funcionar no celular e no desktop; opcionalmente respeitar tema escuro da loja.\n\n**Pré-requisitos:** BookCard já com utilities (7.1); lista de livros no estado do M6.\n\n**Passo a passo:**\n\n1. No container da grade: `className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"`.\n2. Na barra de filtros: `flex flex-col gap-3 sm:flex-row sm:items-end`.\n3. No layout da página: `mx-auto max-w-6xl px-4 py-8`.\n4. Adicione pares light/dark nos fundos: `bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50` no wrapper; cards `dark:border-slate-700 dark:bg-slate-900`.\n5. Teste DevTools → modo responsivo (375px e 1280px) e toggle dark se já existir.\n6. Commit: `style: responsive catalog grid and dark mode`.\n\n**Se der errado:**\n\n- `sm:` não muda nada → viewport do DevTools não está abaixo/acima do breakpoint, ou zoom estranho.\n- Dark não aplica → classe `.dark` não está no ancestral certo.\n\n**Checkpoint:** em 375px há 1 coluna; em desktop ≥3; dark mode não “quebra” contraste do preço.',
          code: [
            {
              language: 'tsx',
              caption: 'Grade + filtros',
              code: `<div className="mx-auto max-w-6xl px-4 py-8">
  <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end">
    <select className="rounded-md border px-3 py-2 text-sm">...</select>
    <input className="rounded-md border px-3 py-2 text-sm" placeholder="Buscar título" />
  </div>
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {books.map((book) => (
      <BookCard key={book.id} {...book} onAdd={() => addToCart(book.id)} />
    ))}
  </div>
</div>`,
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
          explanation: 'Sem prefixo = mobile; lg: sobrescreve a partir daquele breakpoint.',
        },
        {
          id: 'm7-l2-c1',
          type: ExerciseType.Code,
          statement:
            'Qual prefixo Tailwind costuma corresponder a telas ≥768px? Digite só o prefixo com dois-pontos (ex.: sm:).',
          expectedAnswer: 'md:',
          hint: 'Entre sm e lg.',
          solution: 'md:\n\nmd ≈ 768px na escala padrão do Tailwind.',
        },
        {
          id: 'm7-l2-p1',
          type: ExerciseType.Proposed,
          statement:
            'Implemente grade responsiva do catálogo e suporte dark nos cards/fundo. Documente no README como testar breakpoints. Commit.',
          checklist: [
            '1/2/3 colunas conforme breakpoint',
            'Filtros empilham no mobile',
            'Dark mode legível',
            'README com passo de teste',
            'Commit',
          ],
        },
      ],
      references: [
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
      estimatedMinutes: 35,
      summary:
        'Componentes copiáveis, CLI, Button/Card/Dialog/Input — carrinho e card da Estante. [INT] React + Tailwind.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'O que é shadcn/ui (e o que não é)',
          content:
            '**shadcn/ui** não é uma lib npm “fechada” que você só importa de `node_modules` sem ver o código. É um **catálogo de componentes** que você **copia para o seu repo** (via CLI). Você vira dono do código: customiza, versiona, adapta à marca da Estante.\n\nPor baixo: **Radix UI** (acessibilidade/comportamento) + **Tailwind** (visual) + utilitário `cn()` para mesclar classes.\n\n**Por quê no mercado?** velocidade com qualidade de a11y, sem lutar contra API opaca de design system de terceiros.',
        },
        {
          kind: SectionKind.Theory,
          title: 'CLI, tokens e peças úteis na Estante',
          content:
            'Fluxo típico:\n\n1. `npx shadcn@latest init` — escolhe estilo, cores, paths (`components/ui`).\n2. `npx shadcn@latest add button card dialog input badge` — gera arquivos no projeto.\n3. Use: `import { Button } from "@/components/ui/button"`.\n\n**Tokens:** o init costuma criar variáveis CSS (`--primary`, `--background`) e mapear no tema Tailwind. Prefira `bg-primary` / `text-muted-foreground` em vez de cores soltas quando o design system já existe.\n\n**Peças da Estante nesta lição:**\n\n| Componente | Uso |\n| --- | --- |\n| `Card` | BookCard visual |\n| `Button` | Adicionar / checkout |\n| `Input` | busca por título |\n| `Dialog` | painel do carrinho |\n| `Badge` | categoria |\n\nA lógica (`useState` do carrinho) **permanece** — só a pele muda.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Copiar ≠ “não aprender”',
          content:
            'Abra `components/ui/button.tsx` e leia: variants com CVA, `Slot` do Radix, `cn()`. Entender o arquivo é parte do ofício — você vai precisar customizar.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: Card + Dialog do carrinho',
          content:
            '**Cenário:** o aluno abre o carrinho num Dialog; cada livro vira um Card com Badge de categoria.\n\n**Pré-requisitos:** Tailwind ok; app React do M6; shadcn init feito.\n\n**Passo a passo:**\n\n1. `npx shadcn@latest add button card dialog input badge`.\n2. Refatore `BookCard` para usar `<Card>`, `<CardHeader>`, `<CardTitle>`, `<CardContent>`, `<Button>`, `<Badge>`.\n3. Troque o input de busca nativo por `<Input>`.\n4. Crie `CartDialog`: `Dialog` + `DialogTrigger` (botão “Carrinho (n)”) + lista de itens + total.\n5. Ligue ao estado existente do carrinho — sem inventar outro array paralelo.\n6. Commit: `feat: Estante UI with shadcn Card Button Dialog`.\n\n**Se der errado:**\n\n- Alias `@/` não resolve → ajuste `tsconfig` / Vite `resolve.alias`.\n- Dialog não abre → esqueceu o Provider/portal ou trigger fora do `Dialog`.\n- Estilos “crus” → CSS de tema/shadcn não importado.\n\n**Checkpoint:** busca, card e dialog do carrinho usam shadcn; adicionar ao carrinho ainda atualiza o contador.',
          code: [
            {
              language: 'tsx',
              caption: 'BookCard com Card + Badge + Button',
              code: `import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function BookCard({ book, onAdd }: { book: Book; onAdd: () => void }) {
  return (
    <Card>
      <CardHeader className="space-y-2">
        <Badge variant="secondary">{book.category}</Badge>
        <CardTitle className="text-base">{book.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">{book.author}</p>
        <p className="font-semibold">
          {book.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
        </p>
        <Button type="button" className="w-full" onClick={onAdd}>
          Adicionar
        </Button>
      </CardContent>
    </Card>
  )
}`,
            },
          ],
        },
        {
          kind: SectionKind.Integration,
          title: 'Integrando o que você já sabe — React + Tailwind + shadcn',
          integrates: ['React', 'TypeScript', 'Tailwind', 'shadcn/ui'],
          content:
            'Aqui as peças do M6 e do M7 se encontram de verdade na Estante:\n\n| Camada | Papel agora |\n| --- | --- |\n| **React** | componentes, `useState`, eventos (`onClick`) |\n| **TypeScript** | props tipadas (`Book`, `CartItem`) |\n| **Tailwind** | utilities e tokens (`text-muted-foreground`, `gap-4`) |\n| **shadcn/ui** | Button/Card/Dialog acessíveis e consistentes |\n\n**O que NÃO muda:** filtros, carrinho, mapeamento `books.map` — só a UI.\n\n**Passo a passo de verificação:**\n\n1. No DevTools, inspecione um botão “Adicionar”: veja classes Tailwind geradas pelo `Button`.\n2. No React DevTools, confira que o state do carrinho ainda vive no mesmo pai de antes.\n3. Abra o Dialog: foque com Tab — o foco deve ficar preso no modal (Radix).\n4. Redimensione a janela: grid responsivo (7.2) + cards shadcn.\n\n**Checkpoint:** você aponta, em voz alta, o que é estado React, o que é utility Tailwind e o que veio do arquivo em `components/ui`.\n\n**Próximo:** lucide-icons para completar a cara de produto.',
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
          explanation: 'shadcn gera código no seu projeto — você é dono do componente.',
        },
        {
          id: 'm7-l3-c1',
          type: ExerciseType.Code,
          statement:
            'Qual pasta costuma receber os componentes gerados pelo CLI do shadcn? Digite o caminho relativo típico a partir de src (ex.: components/ui).',
          expectedAnswer: 'components/ui',
          hint: 'ui dentro de components.',
          solution: 'components/ui\n\nConvenção padrão do init shadcn com alias @/components/ui.',
        },
        {
          id: 'm7-l3-p1',
          type: ExerciseType.Proposed,
          statement:
            'Init shadcn na Estante, adicione Button/Card/Dialog/Input/Badge, refatore BookCard e o carrinho em Dialog. Commit + nota no README.',
          checklist: [
            'shadcn init',
            'Componentes adicionados',
            'BookCard com Card/Badge/Button',
            'Carrinho em Dialog',
            'Estado do M6 preservado',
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
      ],
    },
    {
      id: 'm7-l4',
      slug: 'lucide-polimento',
      order: 4,
      title: 'lucide-icons e polimento',
      level: LessonLevel.Applied,
      estimatedMinutes: 25,
      summary:
        'Ícones como componentes, tamanho/cor, a11y e microdetalhes — cara de produto da Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Ícones como componentes React',
          content:
            '**lucide-react** exporta ícones como componentes SVG. Uso típico:\n\n`import { ShoppingCart, BookOpen, Filter } from "lucide-react"`\n\nProps comuns: `className` (tamanho/cor via Tailwind: `size-4`, `text-muted-foreground`), `strokeWidth`, `aria-hidden`.\n\n**Acessibilidade:**\n\n- Ícone **decorativo** ao lado de texto visível → `aria-hidden="true"`.\n- Botão **só ícone** → `aria-label="Abrir carrinho"` (ou texto sr-only).\n\nNunca dependa só da cor do ícone para significado crítico.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Polimento que recruta olho',
          content:
            'Depois de Tailwind + shadcn + lucide, o salto de qualidade vem de detalhes:\n\n1. **Hierarquia** — título > meta > preço > CTA.\n2. **Estados vazios** — “Nenhum livro nesta categoria” com ícone `BookOpen`.\n3. **Loading/disabled** — botão desabilitado enquanto “processa” (mesmo que mock).\n4. **Foco visível** — não remova `ring` sem alternativa.\n5. **Espaço consistente** — escala `gap-2/3/4`, não valores aleatórios.\n\nIsso fecha o **milestone M7**: mesma lógica do M6, UI de produto.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Tree-shaking',
          content:
            'Importe ícones nomeados (`ShoppingCart`), não um barrel gigante genérico, para o bundler eliminar o que não usa.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: ícones no header e no card',
          content:
            '**Cenário:** header com logo-livro, botão de filtro e carrinho com badge numérico; card com estrela opcional de “destaque”.\n\n**Passo a passo:**\n\n1. `npm install lucide-react` (se ainda não).\n2. Header: `<BookMarked className="size-5" aria-hidden />` + texto “Estante”.\n3. Trigger do Dialog: `<ShoppingCart className="size-4" aria-hidden />` + `Carrinho ({count})` ou só ícone com `aria-label`.\n4. Filtros: ícone `Filter` ao lado do label.\n5. Empty state da grade: `BookOpen` + mensagem.\n6. Revise contraste no dark mode.\n7. Commit: `feat: polish Estante UI with lucide icons`.\n\n**Se der errado:**\n\n- Ícone enorme → falta `size-4` / `h-4 w-4`.\n- Botão só ícone sem label → leitor de tela não anuncia.\n\n**Checkpoint:** alguém de fora acha que “parece app de verdade”, não exercício de aula.',
          code: [
            {
              language: 'tsx',
              caption: 'Botão do carrinho com lucide',
              code: `import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CartTrigger({ count, onClick }: { count: number; onClick: () => void }) {
  return (
    <Button type="button" variant="outline" onClick={onClick} aria-label={\`Carrinho, \${count} itens\`}>
      <ShoppingCart className="size-4" aria-hidden />
      <span className="ml-2 tabular-nums">{count}</span>
    </Button>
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
            'Feche o módulo com um **tour de produto** da Estante:\n\n1. `npm run dev` — catálogo com grade responsiva.\n2. Filtre e busque — Input shadcn + estado React.\n3. Adicione livros — Button + ícone; contador sobe.\n4. Abra o Dialog do carrinho — lista + total.\n5. Toggle dark — tokens/utilities aguentam.\n6. README: screenshots light/dark + “como rodar”.\n7. PR/commit de milestone: `feat: Estante professional UI with Tailwind shadcn lucide`.\n\n**Mapa final M6 → M7:**\n\n| Antes (M6) | Depois (M7) |\n| --- | --- |\n| JSX + CSS ad-hoc | Tailwind utilities + tokens |\n| `<button>` cru | `Button` / `Dialog` shadcn |\n| texto só | lucide + empty states |\n| lógica de filtros/carrinho | **igual** (e isso é o ponto) |\n\n**Checkpoint do milestone:** a Estante está apresentável para portfólio *visual*; no M8 você organiza camadas (services/hooks/router) sem jogar fora essa UI.\n\n**Próximo (M8):** arquitetura frontend — `BookCard` deixa de “saber demais”.',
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
            'Entregue o milestone M7: ícones no header/carrinho/filtros, empty state, dark ok, README com prints. Abra PR ou commit único de milestone.',
          checklist: [
            'lucide no header e carrinho',
            'Empty state',
            'a11y em botões só-ícone',
            'README + screenshots',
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
      ],
    },
  ],
}
