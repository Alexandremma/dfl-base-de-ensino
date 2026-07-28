import {
  CalloutVariant,
  ExerciseType,
  LessonLevel,
  ReferenceSource,
  SectionKind,
} from '@/enums/content'
import type { Module } from '@/types/content'

export const module11Integrator: Module = {
  id: 'm11',
  slug: 'projeto-integrador',
  order: 11,
  title: 'Projeto Integrador',
  description:
    'A Estante completa como peça de portfólio — especificação, construção e README para o mercado.',
  milestone: 'Estante completa no GitHub como peça central do portfólio.',
  lessons: [
    {
      id: 'm11-l1',
      slug: 'especificacao',
      order: 1,
      title: 'Projeto final: especificação',
      level: LessonLevel.Applied,
      estimatedMinutes: 30,
      summary:
        'Ler requisitos como tarefa de empresa, quebrar em issues e planejar branches — spec MVP da Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Do pedido à especificação',
          content:
            'No mercado, ninguém te entrega “faz um e-commerce”. Entregam **objetivo**, **restrições** e **critérios de aceite**. Seu trabalho é transformar isso em escopo executável.\n\n**Spec boa** responde:\n\n1. Quem usa? (cliente comprando livros)\n2. O que é MVP vs nice-to-have?\n3. O que está **fora** (ex.: pagamento real, app mobile)?\n4. Como saber que terminou? (checklist testável)\n\nSem isso, o M11 vira retrabalho infinito.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Quebrar em issues e branches',
          content:
            'Do M1 você já sabe feature branch + PR. Agora aplique em escala:\n\n| Epic | Issues exemplo |\n| --- | --- |\n| Catálogo | listar, filtrar, detalhe |\n| Carrinho | add/update/remove, Context |\n| Conta | signup/login, rotas protegidas |\n| Pedidos | create + RLS + listar meus |\n| Polish | empty states, README, seed |\n\nUma issue = um PR pequeno quando possível. Milestone GitHub (ou checklist no README) amarra o MVP.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'MVP da Estante (proposta)',
          content:
            '**Deve ter:** catálogo real (Supabase), filtros, detalhe, carrinho, auth, checkout criando pedido com RLS, meus pedidos, UI Tailwind/shadcn, camadas + react-query.\n\n**Nice-to-have:** realtime estoque, Edge Function e-mail, dark mode, paginação, busca full-text.\n\n**Fora:** gateway de pagamento, admin completo, app nativo.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: escrever a SPEC.md',
          content:
            '**Cenário:** congelar o contrato do projeto integrador antes de codar mais features.\n\n**Passo a passo:**\n\n1. Crie `docs/SPEC.md` (ou `SPEC.md` na raiz do `estante`).\n2. Seções: Visão, Personas, MVP, Fora de escopo, Critérios de aceite, Stack, Diagrama de pastas, Riscos.\n3. Liste 8–15 issues no GitHub (ou checklist) cobrindo o MVP.\n4. Defina a branch base (`main`) e o padrão `feat/…`.\n5. Commit: `docs: Estante final project specification`.\n\n**Checkpoint:** um colega lê a SPEC e sabe o que será demoado — sem perguntar “e pagamento?”.\n\n**Erro comum:** SPEC de 20 páginas sem aceite testável — prefira curto e verificável.',
        },
      ],
      exercises: [
        {
          id: 'm11-l1-q1',
          type: ExerciseType.Quiz,
          question: 'O que uma boa especificação de MVP deve deixar explícito?',
          options: [
            {
              id: 'a',
              text: 'O que entra, o que fica de fora e como validar que terminou',
              correct: true,
            },
            { id: 'b', text: 'Só a cor dos botões', correct: false },
            { id: 'c', text: 'Todos os algoritmos do Postgres', correct: false },
            { id: 'd', text: 'Que não haverá README', correct: false },
          ],
          explanation: 'Escopo + exclusões + aceite evitam deriva.',
        },
        {
          id: 'm11-l1-p1',
          type: ExerciseType.Proposed,
          statement:
            'Escreva a SPEC.md da Estante, liste issues do MVP e faça commit. Não implemente features novas ainda.',
          checklist: [
            'SPEC com MVP e fora de escopo',
            'Critérios de aceite',
            'Issues ou checklist',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'GitHub — About issues',
          url: 'https://docs.github.com/en/issues/tracking-your-work-with-issues/about-issues',
          source: ReferenceSource.GitHub,
        },
      ],
    },
    {
      id: 'm11-l2',
      slug: 'construcao',
      order: 2,
      title: 'Projeto final: construção',
      level: LessonLevel.Applied,
      estimatedMinutes: 45,
      summary:
        'Fechar gaps do MVP — React + TS + Tailwind + shadcn + router + query + Supabase em camadas.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Construir com disciplina',
          content:
            'Você já tem as peças (M0–M10). O integrador é **costura + buracos**:\n\n1. Abra a SPEC e marque o que já existe na Estante.\n2. Priorize gaps que quebram o aceite (ex.: pedido sem RLS).\n3. Um PR por issue; rode build antes de merge.\n4. Não comece nice-to-have antes do MVP verde.\n\n**Stack alvo:** Vite + React + TS + Tailwind + shadcn + lucide + react-router + TanStack Query + Supabase (Auth + DB + RLS; realtime/functions se der tempo).',
        },
        {
          kind: SectionKind.Theory,
          title: 'Ordem sugerida de fechamento',
          content:
            '1. Seed + `bookService` estável + catálogo/detalhe\n2. Carrinho (Context) + UI\n3. Auth + rotas protegidas\n4. `createOrder` + `order_items` + policies\n5. Página “Meus pedidos”\n6. Polish: loading, empty, erros, a11y básica\n7. (Opcional) realtime / edge function\n\nSe travar, volte à camada: o bug é UI, hook, service ou policy?',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Use esta app de ensino como espelho',
          content:
            'Quando duvidar de pastas/hooks/services, compare com `dfl-base-de-ensino` — mesma filosofia, outro domínio.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Escopo creep',
          content:
            '“Só mais um admin de livros” mata o prazo. Registre na SPEC como v2 e siga o MVP.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: sprint de fechamento',
          content:
            '**Cenário:** duas janelas de estudo focadas só no aceite.\n\n**Passo a passo:**\n\n1. Imprima/marque a checklist de aceite da SPEC.\n2. Para cada item vermelho, abra issue → branch → implementação → PR.\n3. Após cada merge: smoke test (login → comprar → meus pedidos).\n4. Mantenha `npm run build` verde.\n5. Atualize o README “como rodar” se o setup mudou.\n6. Commit de marco: `feat: Estante MVP complete per SPEC`.\n\n**Checkpoint:** todos os itens MVP da SPEC estão verdes sem mentir.\n\n**Erro comum:** UI linda com pedido que qualquer um lê no Supabase — volte ao RLS.',
        },
        {
          kind: SectionKind.Integration,
          title: 'Integrando o que você já sabe — a trilha inteira na Estante',
          integrates: [
            'Git',
            'HTML/CSS',
            'JS/TS',
            'React',
            'Tailwind/shadcn',
            'Arquitetura',
            'react-query',
            'Supabase',
          ],
          content:
            'A Estante é o **portfólio vivo** da trilha:\n\n| Módulo | O que sobrevive no produto |\n| --- | --- |\n| M1 | branches, PRs, histórico limpo |\n| M2–M4 | modelo mental web (mesmo sob React) |\n| M5 | types de domínio |\n| M6–M7 | UI de produto |\n| M8 | camadas |\n| M9 | server state |\n| M10 | dados reais + auth + RLS |\n\n**Tour de integração:** rode o app e narre em voz alta cada camada enquanto clica.\n\n**Checkpoint:** você explica o fluxo ponta a ponta sem abrir tutorial externo.',
        },
      ],
      exercises: [
        {
          id: 'm11-l2-q1',
          type: ExerciseType.Quiz,
          question: 'Qual estratégia reduz risco no projeto integrador?',
          options: [
            {
              id: 'a',
              text: 'Fechar o MVP da SPEC em PRs pequenos com smoke test a cada merge',
              correct: true,
            },
            { id: 'b', text: 'Começar só pelos nice-to-have', correct: false },
            { id: 'c', text: 'Ignorar RLS até o final do portfólio', correct: false },
            { id: 'd', text: 'Misturar tudo de novo no App.tsx', correct: false },
          ],
          explanation: 'MVP primeiro, incrementos revisáveis, segurança cedo.',
        },
        {
          id: 'm11-l2-p1',
          type: ExerciseType.Proposed,
          statement:
            'Implemente todos os critérios de aceite do MVP. Build verde + smoke test documentado. Commit de marco.',
          checklist: [
            'Checklist MVP 100%',
            'Build ok',
            'Smoke test no README',
            'Commit/PRs',
          ],
        },
      ],
      references: [
        {
          label: 'React — Learn',
          url: 'https://react.dev/learn',
          source: ReferenceSource.React,
        },
        {
          label: 'Supabase — Docs',
          url: 'https://supabase.com/docs',
          source: ReferenceSource.Supabase,
        },
      ],
    },
    {
      id: 'm11-l3',
      slug: 'portfolio',
      order: 3,
      title: 'Qualidade e portfólio',
      level: LessonLevel.Applied,
      estimatedMinutes: 35,
      summary:
        'README profissional, demo e revisão final — Estante pronta para o recrutador em 5 minutos.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'O recrutador não vai clonar no escuro',
          content:
            'Em ~5 minutos alguém decide se aprofunda. Seu repo precisa gritar:\n\n1. **O que é** (Estante — e-commerce de livros)\n2. **Stack** (lista curta)\n3. **Como rodar** (env, supabase, `npm i` / `npm run dev`)\n4. **Prints ou GIF** do fluxo\n5. **Decisões** (camadas, RLS, query) em 1 parágrafo\n6. **Link** do deploy (se houver)\n\nCódigo limpo importa — mas **descoberta** importa primeiro.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Revisão final via PR',
          content:
            'Abra um PR “Portfolio polish” mesmo solo:\n\n- README completo\n- `.env.example` atualizado\n- Sem secrets\n- Lint/build\n- Remover `console.log` de debug\n- Issues MVP fechadas ou marcadas\n\nPeça review de um colega se puder — olhar externo acha buraco de setup.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Estrutura de README que funciona',
          content:
            'Hero (nome + tagline) → Demo → Features → Stack → Getting started → Architecture → License. Espelhe o tom profissional da trilha — sem enrolação.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: pacote de portfólio',
          content:
            '**Passo a passo:**\n\n1. Reescreva o README com as seções acima.\n2. Tire 3–5 screenshots (catálogo, carrinho, login, pedidos) em `docs/screenshots/`.\n3. Grave um GIF curto do fluxo de compra (opcional mas poderoso).\n4. Confira `.gitignore` (`.env.local`, etc.).\n5. Tag ou release `v1.0.0-mvp`.\n6. Publique o repo (público) e cole o link no LinkedIn/currículo.\n7. Commit: `docs: portfolio-ready README and screenshots for Estante`.\n\n**Checkpoint:** peça a alguém fora da área seguir só o README até ver o catálogo.\n\n**Erro comum:** README genérico “React app” sem contar a história da Estante e das decisões de arquitetura.',
        },
        {
          kind: SectionKind.Integration,
          title: 'Integrando o que você já sabe — milestone final',
          integrates: ['GitHub', 'README', 'Estante', 'Trilha completa'],
          content:
            'Parabéns: a trilha fecha com um **artefato empregável**.\n\n**Checklist do milestone M11:**\n\n1. SPEC cumprida (MVP)\n2. Repo público limpo\n3. README de 5 minutos\n4. Screenshots/demo\n5. Segurança básica (RLS + sem service_role no front)\n6. Você consegue explicar cada pasta em voz alta\n\n**O que estudar depois (fora desta base):** testes automatizados, CI, pagamento, performance, Design System maior — com a Estante como playground.\n\n**Checkpoint final:** o link do GitHub da Estante é a peça central do seu portfólio júnior/pleno inicial.',
        },
      ],
      exercises: [
        {
          id: 'm11-l3-q1',
          type: ExerciseType.Quiz,
          question: 'O que um README de portfólio precisa permitir em poucos minutos?',
          options: [
            {
              id: 'a',
              text: 'Entender o produto, a stack e conseguir rodar ou ver uma demo',
              correct: true,
            },
            { id: 'b', text: 'Só listar todas as deps do node_modules', correct: false },
            { id: 'c', text: 'Esconder como configurar o Supabase', correct: false },
            { id: 'd', text: 'Omitir prints porque “o código fala”', correct: false },
          ],
          explanation: 'Descoberta rápida: o quê, com o quê, como ver.',
        },
        {
          id: 'm11-l3-p1',
          type: ExerciseType.Proposed,
          statement:
            'Entregue o milestone M11: README profissional, screenshots, repo público sem secrets, smoke test ok. Tag v1.0.0-mvp.',
          checklist: [
            'README completo',
            'Screenshots/GIF',
            'Sem secrets',
            'Repo público',
            'Tag MVP',
          ],
        },
      ],
      references: [
        {
          label: 'GitHub — About READMEs',
          url: 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes',
          source: ReferenceSource.GitHub,
        },
        {
          label: 'GitHub — Managing releases',
          url: 'https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository',
          source: ReferenceSource.GitHub,
        },
      ],
    },
  ],
}
