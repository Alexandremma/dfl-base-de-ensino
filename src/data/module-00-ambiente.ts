import {
  CalloutVariant,
  ExerciseType,
  LessonLevel,
  ReferenceSource,
  SectionKind,
} from '@/enums/content'
import type { Module } from '@/types/content'

export const module00Ambiente: Module = {
  id: 'm0',
  slug: 'ambiente',
  order: 0,
  title: 'Preparação do Ambiente',
  description:
    'Entenda o ecossistema web, o terminal, Node/npm, o VS Code e as convenções de nomes/pastas — a base para construir a Estante.',
  milestone:
    'Ambiente pronto: Node LTS, terminal confortável, VS Code configurado e convenções de nomenclatura documentadas na Estante.',
  lessons: [
    {
      id: 'm0-l1',
      slug: 'ecossistema-web',
      order: 1,
      title: 'O ecossistema do dev web',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 18,
      summary:
        'Como HTML, CSS, JavaScript, frontend, backend e APIs se encaixam — mapa mental completo usando a Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Por que isso existe (contexto de mercado)',
          content:
            'Quando alguém abre um site de compras, a experiência parece “só uma página”. Por baixo, há várias peças trabalhando juntas: o navegador monta a interface, o JavaScript reage a cliques e filtros, e um servidor entrega dados (lista de livros, preço, estoque).\n\nEmpresas de TI contratam pessoas que entendem **onde cada peça mora**. Sem esse mapa, fica difícil debuggar, conversar com o time ou saber o que estudar em seguida.\n\nNesta trilha você constrói esse mapa na prática: Git → HTML/CSS/JS → TypeScript → React → Tailwind/shadcn → react-query → Supabase — sempre com a **Estante** (e-commerce de livros) como fio condutor.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Frontend, backend e API — definições que você vai usar o tempo todo',
          content:
            '**Frontend (front-end):** tudo que roda no navegador do usuário — estrutura (HTML), aparência (CSS) e comportamento (JavaScript/React). É a vitrine e o caixa da loja: cards de livros, filtros, carrinho, botões.\n\n**Backend (back-end):** tudo que roda no servidor — regras de negócio, autenticação (login), autorização (quem pode ver o quê) e persistência (banco de dados). É o estoque, o cadastro de clientes e o registro de pedidos.\n\n**API (Application Programming Interface):** o “contrato” de comunicação entre frontend e backend. Na prática, o frontend pede “me dê os livros da categoria ficção” e a API responde em JSON (dados estruturados).\n\n**Banco de dados:** onde os dados ficam guardados de forma durável (livros, pedidos, usuários). No final da trilha usaremos o Postgres via Supabase.',
        },
        {
          kind: SectionKind.Theory,
          title: 'O que o navegador faz, passo a passo (visão geral)',
          content:
            '1. Você digita o endereço (ou clica num link).\n2. O navegador pede os arquivos da página ao servidor (HTML, CSS, JS, imagens).\n3. Ele **parseia** o HTML (lê e monta a árvore de elementos — o DOM, que veremos no Módulo 4).\n4. Aplica o CSS (cores, espaçamentos, layout).\n5. Executa o JavaScript (filtros, carrinho, chamadas à API).\n6. Se o JS pedir dados, faz uma nova requisição à API e atualiza a tela sem recarregar tudo (padrão das SPAs — Single Page Applications — como React).\n\nVocê não precisa memorizar cada detalhe agora. Precisa reconhecer: **tela = frontend; dados e regras sensíveis = backend; ponte = API**.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Leve isto adiante',
          content:
            'Frontend não é “só tela”: ele consome APIs, gerencia estado (filtros, carrinho) e entrega a experiência. Backend não é “só banco”: autentica, autoriza e aplica regras. Na Estante, o card do livro é frontend; “este pedido só pode ser visto pelo dono” é backend (RLS no Supabase, mais à frente).',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: acompanhe o fluxo como um cliente',
          content:
            'Vamos “passar o filme” do que acontece quando alguém usa a Estante. Não precisa codificar ainda — o objetivo é fixar o mapa.\n\n**Cenário:** Maria abre a Estante para comprar um livro de ficção.\n\n**Passo a passo do sistema:**\n\n1. Maria acessa o endereço da Estante no Chrome.\n2. O navegador baixa o frontend (hoje seria HTML/CSS/JS; depois será o app React).\n3. A landing page aparece: logo, destaque da semana, botão “Ver catálogo”.\n4. Maria clica em “Ver catálogo”. O frontend pede à API: “liste os livros”.\n5. O backend consulta a tabela `books` no banco e devolve um JSON com título, autor, preço e categoria.\n6. O frontend usa esses dados para montar os cards e o filtro por categoria.\n7. Maria filtra por “Ficção” (isso pode ser só no frontend, filtrando o array) e clica em “Adicionar ao carrinho”.\n8. Mais tarde, no checkout com login, o backend grava um pedido na tabela `orders` — e só Maria poderá ver esse pedido (autorização).\n\n**Checkpoint:** você consegue apontar, em voz alta, o que foi frontend e o que foi backend nos passos 4–8?\n\n**Erro comum:** achar que “o banco mostra o card”. O banco guarda dados; quem desenha o card é o frontend.',
          code: [
            {
              language: 'text',
              caption: 'Mapa da Estante (guarde este desenho mental)',
              code: `Maria (browser)
  └─ Frontend Estante
       ├─ Landing / Catálogo / Carrinho (HTML+CSS+JS → React)
       └─ chama a API ──► Backend / Supabase
                            ├─ Auth (login)
                            ├─ books (catálogo)
                            └─ orders (pedidos + RLS)`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm0-l1-q1',
          type: ExerciseType.Quiz,
          question:
            'Na Estante, quem é responsável por exibir o card do livro e o filtro por categoria?',
          options: [
            { id: 'a', text: 'O banco de dados Postgres', correct: false },
            { id: 'b', text: 'O frontend (interface no navegador)', correct: true },
            { id: 'c', text: 'O DNS do domínio', correct: false },
            { id: 'd', text: 'Somente o CSS, sem JavaScript', correct: false },
          ],
          explanation:
            'O frontend renderiza cards e aplica filtros na interface. O banco guarda os dados; a API entrega JSON. CSS estiliza, mas a lógica de filtro vive no JavaScript/React.',
        },
        {
          id: 'm0-l1-q2',
          type: ExerciseType.Quiz,
          question: 'O que é uma API, no contexto da Estante?',
          options: [
            { id: 'a', text: 'O arquivo CSS da landing page', correct: false },
            {
              id: 'b',
              text: 'O contrato de comunicação entre frontend e backend (ex.: pedir a lista de livros)',
              correct: true,
            },
            { id: 'c', text: 'O nome do repositório no GitHub', correct: false },
            { id: 'd', text: 'A pasta node_modules', correct: false },
          ],
          explanation:
            'API é a ponte: o frontend pede dados/ações; o backend responde. Não é estilo, nem pasta de dependências.',
        },
        {
          id: 'm0-l1-p1',
          type: ExerciseType.Proposed,
          statement:
            'Crie a pasta do seu repositório futuro `estante`. Dentro dela, crie um `README.md` e escreva: (1) o que é a Estante em 2–3 frases; (2) quem é o usuário; (3) pelo menos 4 telas (landing, catálogo, carrinho, login/pedidos); (4) uma frase dizendo o que você imagina que será frontend e o que será backend.',
          checklist: [
            'Pasta `estante` criada',
            'README.md com descrição do produto e do usuário',
            'Lista de pelo menos 4 telas',
            'Uma frase separando frontend vs backend',
          ],
        },
      ],
      references: [
        {
          label: 'MDN — Visão geral: seu primeiro site',
          url: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Getting_started/Your_first_website',
          source: ReferenceSource.MDN,
        },
        {
          label: 'MDN — Como a Web funciona',
          url: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works',
          source: ReferenceSource.MDN,
        },
      ],
    },
    {
      id: 'm0-l2',
      slug: 'terminal-essencial',
      order: 2,
      title: 'Terminal essencial',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 20,
      summary:
        'Navegar pastas, criar arquivos e rodar comandos — a rotina diária para trabalhar na Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'O terminal no dia a dia de um dev',
          content:
            'O **terminal** (também chamado de linha de comando, shell ou console) é uma janela onde você digita comandos em texto em vez de clicar em pastas. No mercado, quase tudo passa por ele: criar projeto, instalar pacotes (`npm`), subir o servidor (`npm run dev`), usar Git (`git commit`), rodar testes.\n\nNo Windows você pode usar **PowerShell** ou **Prompt de Comando**. No macOS/Linux, o Terminal com bash/zsh. Os nomes dos comandos mudam um pouco (`ls` vs `dir`), mas a ideia é a mesma: você está sempre “dentro” de uma pasta (o **diretório atual**, *current working directory*) e os comandos agem a partir dela.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Comandos essenciais (mapa mental)',
          content:
            '**Ver onde você está:** `pwd` (mac/Linux) ou `Get-Location` / `pwd` no PowerShell moderno.\n\n**Listar o conteúdo da pasta:** `ls` (mac/Linux/PowerShell) ou `dir` (CMD).\n\n**Entrar numa pasta:** `cd nome-da-pasta` (change directory).\n\n**Voltar uma pasta:** `cd ..`\n\n**Criar pasta:** `mkdir nome`\n\n**Criar arquivo vazio (PowerShell):** `New-Item -ItemType File -Name README.md` — ou crie pelo editor depois de estar na pasta certa.\n\n**Dica de mercado:** se um comando “não funciona”, 80% das vezes você está na pasta errada. Confirme o diretório atual antes de qualquer outra hipótese.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Dica',
          content:
            'Use Tab para autocompletar nomes de pastas. Use a seta para cima para repetir o último comando. Isso economiza tempo todos os dias.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: criar a pasta do projeto no terminal',
          content:
            '**Cenário:** você vai começar o repositório local da Estante. Ainda sem Git — só organização de pastas.\n\n**Pré-requisitos:** abra o terminal (PowerShell no Windows) e escolha um lugar fácil, por exemplo `C:\\www` ou sua pasta de projetos.\n\n**Passo a passo:**\n\n1. Confirme onde você está (`pwd` ou `Get-Location`).\n2. Crie a pasta do produto: `mkdir estante`\n3. Entre nela: `cd estante`\n4. Crie a pasta de anotações do produto: `mkdir docs`\n5. Liste o conteúdo: `ls` (ou `dir`) — você deve ver a pasta `docs`.\n6. Abra essa pasta no VS Code (próxima lição) ou já crie um arquivo `docs/ideias.md` pelo editor.\n\n**Resultado esperado:** caminho algo como `.../estante` como diretório atual, com `docs` dentro.\n\n**Se der errado:**\n\n- `mkdir` diz que a pasta já existe → tudo bem, só faça `cd estante`.\n- `cd estante` não acha a pasta → você não está no diretório pai; liste com `ls` e confira o nome (maiúsculas importam em alguns sistemas).\n\n**Checkpoint:** digitando `pwd` / `Get-Location`, o caminho termina em `estante`.',
          code: [
            {
              language: 'powershell',
              caption: 'Sequência no PowerShell (Windows)',
              code: `Get-Location
mkdir estante
cd estante
mkdir docs
ls`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm0-l2-q1',
          type: ExerciseType.Quiz,
          question: 'Qual comando muda o diretório atual para a pasta `estante`?',
          options: [
            { id: 'a', text: 'mkdir estante', correct: false },
            { id: 'b', text: 'cd estante', correct: true },
            { id: 'c', text: 'ls estante', correct: false },
            { id: 'd', text: 'npm estante', correct: false },
          ],
          explanation:
            '`cd` (change directory) entra na pasta. `mkdir` cria; `ls`/`dir` lista o conteúdo.',
        },
        {
          id: 'm0-l2-c1',
          type: ExerciseType.Code,
          statement:
            'Qual comando (curto) lista os arquivos e pastas do diretório atual no PowerShell ou no mac/Linux?',
          expectedAnswer: 'ls',
          hint: 'No CMD do Windows o equivalente clássico é `dir`.',
          solution: 'ls\n\nLista o conteúdo do diretório atual. No CMD: `dir`.',
        },
        {
          id: 'm0-l2-p1',
          type: ExerciseType.Proposed,
          statement:
            'No terminal, dentro de `estante/docs`, crie o arquivo `ideias.md` listando 5 categorias de livros que a loja vai vender (ex.: Ficção, Técnica, Infantil…).',
          checklist: [
            'Pastas criadas via terminal',
            'Arquivo ideias.md com 5 categorias',
          ],
        },
      ],
      references: [
        {
          label: 'MDN — Linha de comando',
          url: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Getting_started/Environment_setup/Command_line',
          source: ReferenceSource.MDN,
        },
      ],
    },
    {
      id: 'm0-l3',
      slug: 'node-e-npm',
      order: 3,
      title: 'Node.js e npm',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 20,
      summary:
        'package.json, scripts e dependências — o DNA de todo projeto React moderno (incluindo a Estante).',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'O que é Node.js (e por que o frontend precisa dele)',
          content:
            '**Node.js** é um ambiente que executa JavaScript **fora do navegador**. Com ele rodamos ferramentas de desenvolvimento: o servidor local do Vite, o compilador TypeScript, o bundler que empacota seu código React.\n\nOu seja: mesmo sendo “dev frontend”, você usa Node todos os dias. Sem Node, não sobe o `npm run dev` da Estante.\n\nPrefira sempre a versão **LTS** (*Long Term Support*) — é a linha estável recomendada para trabalho profissional. Confira com `node -v`.',
        },
        {
          kind: SectionKind.Theory,
          title: 'npm, package.json e node_modules',
          content:
            '**npm** (*Node Package Manager*) vem com o Node e gerencia bibliotecas (pacotes) do ecossistema JavaScript.\n\n**package.json:** arquivo-manifesto do projeto. Diz o nome, os scripts (`dev`, `build`) e as dependências (`react`, `react-router-dom`…). É o “documento de identidade” do repositório.\n\n**dependencies vs devDependencies:**\n\n- `dependencies`: pacotes necessários para o app rodar (React, por exemplo).\n- `devDependencies`: pacotes só para desenvolver/buildar (TypeScript, Vite, ESLint).\n\n**node_modules:** pasta onde os pacotes baixados ficam instalados. Em geral **não** se versiona no Git (entra no `.gitignore`) — cada pessoa (ou o CI) roda `npm install` para recriar.\n\n**Comando mais comum:** `npm install` (ou `npm i`) — lê o `package.json` / lockfile e instala tudo.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Atenção',
          content:
            'Se o `npm run dev` falhar com “command not found” ou erro de módulo, primeiro confirme: (1) Node LTS instalado; (2) você está na pasta que tem o `package.json`; (3) já rodou `npm install` pelo menos uma vez.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: ler um package.json como um profissional',
          content:
            '**Cenário:** no futuro a Estante será um app Vite + React. Antes de criar o projeto de verdade (Módulo 6), você precisa saber **ler** um `package.json`.\n\n**Pré-requisitos:** Node instalado. Rode no terminal:\n\n1. `node -v` — anote a versão (ex.: v22.x).\n2. `npm -v` — anote a versão do npm.\n\n**Passo a passo de leitura** (olhe o bloco de código abaixo):\n\n1. Campo `name`: identidade do projeto (`estante`).\n2. Campo `scripts.dev`: o comando que sobe o ambiente local (`vite`).\n3. Campo `dependencies`: bibliotecas de runtime (React).\n4. No dia a dia, na pasta do projeto, você rodaria `npm install` e depois `npm run dev`.\n\n**Resultado esperado:** você explica, em uma frase, o que `npm run dev` faz nesse arquivo.\n\n**Checkpoint:** `node -v` e `npm -v` respondem sem erro. Versões anotadas no README da Estante.',
          code: [
            {
              language: 'json',
              caption: 'Trecho ilustrativo — package.json futuro da Estante',
              code: `{
  "name": "estante",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "vite": "^6.0.0",
    "typescript": "^5.0.0"
  }
}`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm0-l3-c1',
          type: ExerciseType.Code,
          statement:
            'Qual comando instala as dependências listadas no package.json? Digite o comando curto mais comum.',
          expectedAnswer: 'npm install',
          hint: 'Também existe o alias `npm i`.',
          solution: 'npm install\n\n(ou `npm i`) — baixa os pacotes para node_modules.',
        },
        {
          id: 'm0-l3-q1',
          type: ExerciseType.Quiz,
          question: 'Para que serve a pasta node_modules?',
          options: [
            { id: 'a', text: 'Guardar as imagens dos livros da Estante', correct: false },
            {
              id: 'b',
              text: 'Armazenar os pacotes npm instalados do projeto',
              correct: true,
            },
            { id: 'c', text: 'Ser o banco de dados do Supabase', correct: false },
            { id: 'd', text: 'Substituir o Git', correct: false },
          ],
          explanation:
            'node_modules contém as dependências baixadas. Não versionamos essa pasta no Git; recriamos com npm install.',
        },
        {
          id: 'm0-l3-p1',
          type: ExerciseType.Proposed,
          statement:
            'Confirme `node -v` e `npm -v`. No README da Estante, adicione uma seção “Ambiente” com essas versões e a frase: “Usar Node LTS”.',
          checklist: [
            'Node LTS instalado',
            'Versões anotadas no README',
            'Menção explícita a LTS',
          ],
        },
      ],
      references: [
        {
          label: 'Node.js — Download LTS',
          url: 'https://nodejs.org/',
          source: ReferenceSource.Other,
        },
        {
          label: 'npm Docs — package.json',
          url: 'https://docs.npmjs.com/cli/v10/configuring-npm/package-json',
          source: ReferenceSource.Other,
        },
      ],
    },
    {
      id: 'm0-l4',
      slug: 'vs-code-produtivo',
      order: 4,
      title: 'VS Code produtivo',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 15,
      summary:
        'Extensões e formatação para padronizar o código da Estante como em um time profissional.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Por que o editor faz parte do “nível profissional”',
          content:
            'Em empresas, o código passa por **code review** (revisão de colegas). Discussões do tipo “tab vs espaço” ou “aspas simples vs duplas” atrapalham o que importa: a lógica do carrinho, a segurança do pedido, a clareza do componente.\n\nPor isso times usam:\n\n- **Prettier** — formata o código automaticamente (estilo consistente).\n- **ESLint** — aponta problemas e cheiros ruins no código (*code smells*).\n- **Extensões de linguagem/framework** — autocomplete de Tailwind, React, etc.\n\nO VS Code (Visual Studio Code) é o editor mais comum nesse stack. Cursor (que você pode estar usando) é baseado nele — as mesmas ideias se aplicam.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Configurações que valem ouro',
          content:
            '**Format on Save:** ao salvar o arquivo, o Prettier formata sozinho. Ative nas configurações do editor.\n\n**Abrir pasta, não arquivo solto:** use “Open Folder” na pasta `estante`. Assim o terminal integrado, a busca e as extensões enxergam o projeto inteiro.\n\n**Extensões recomendadas no início:**\n\n1. Prettier – Code formatter\n2. ESLint\n3. Tailwind CSS IntelliSense (quando chegarmos no Módulo 7)\n4. Error Lens (opcional — mostra erros inline)\n\nVocê não precisa decorar atalhos agora; com o tempo, `Ctrl+P` (abrir arquivo) e `Ctrl+\`` (terminal) viram reflexo.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: preparar o workspace',
          content:
            '**Cenário:** o time da Estante (hoje: só você) padroniza o ambiente para não brigar com formatação depois.\n\n**Passo a passo:**\n\n1. Abra o VS Code / Cursor.\n2. File → Open Folder → selecione a pasta `estante` que você criou.\n3. Abra a aba de Extensões e instale **Prettier** e **ESLint**.\n4. Abra Settings e busque `format on save` → marque a opção.\n5. Em Settings, busque `default formatter` → escolha Prettier.\n6. Abra o terminal integrado na pasta do projeto e rode `node -v` para confirmar que o terminal “vê” o Node.\n7. Abra o `README.md` da Estante, mude uma linha, salve e observe se a formatação se aplica (em Markdown o efeito é sutil; o hábito já está criado).\n\n**Checkpoint:** a pasta raiz do Explorer é `estante`, Prettier está como formatador padrão, format on save ativo.\n\n**Erro comum:** abrir só o arquivo `README.md` solto. Aí extensões e terminal não ficam no contexto do projeto.',
        },
      ],
      exercises: [
        {
          id: 'm0-l4-q1',
          type: ExerciseType.Quiz,
          question: 'Qual a principal função do Prettier em um time que desenvolve a Estante?',
          options: [
            { id: 'a', text: 'Hospedar o site em produção', correct: false },
            {
              id: 'b',
              text: 'Padronizar a formatação do código automaticamente',
              correct: true,
            },
            { id: 'c', text: 'Criar o banco de dados de livros', correct: false },
            { id: 'd', text: 'Substituir o npm', correct: false },
          ],
          explanation:
            'Prettier formata estilo (aspas, indentação, quebras). Não faz deploy nem banco.',
        },
        {
          id: 'm0-l4-p1',
          type: ExerciseType.Proposed,
          statement:
            'Instale Prettier e ESLint, ative format on save e abra a pasta `estante` como workspace. No README, adicione a seção “Editor” listando as extensões instaladas.',
          checklist: [
            'Extensões instaladas',
            'Format on save ativo',
            'Workspace da Estante aberto como pasta',
            'README atualizado com a seção Editor',
          ],
        },
      ],
      references: [
        {
          label: 'VS Code — Documentação',
          url: 'https://code.visualstudio.com/docs',
          source: ReferenceSource.Other,
        },
        {
          label: 'Prettier — Docs',
          url: 'https://prettier.io/docs/en/',
          source: ReferenceSource.Other,
        },
      ],
    },
    {
      id: 'm0-l5',
      slug: 'nomenclatura-e-pastas',
      order: 5,
      title: 'Nomenclatura, case sensitivity e pastas de projeto',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 22,
      summary:
        'Case sensitive, formatos de nome (camelCase, PascalCase, kebab-case…) e o mapa das pastas/arquivos que você vai ver na Estante e em todo projeto profissional.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Case sensitivity: por que “Livro.js” ≠ “livro.js”',
          content:
            '**Case sensitivity** (*sensibilidade a maiúsculas/minúsculas*) significa que o sistema trata letras maiúsculas e minúsculas como **diferentes**.\n\n- No **código JavaScript/TypeScript** e na maioria dos **Linux/macOS** (e no Git em times mistos): `BookCard.tsx` e `bookCard.tsx` são arquivos diferentes.\n- No **Windows**, o disco costuma ser *case-insensitive*: você pode se confundir localmente e só descobrir o erro no CI (Linux) ou na máquina do colega.\n\n**Regra de ouro:** escolha um nome e **repita exatamente** igual em imports, links e commits. Nunca renomeie só mudando maiúscula sem um commit claro (`git mv`).',
        },
        {
          kind: SectionKind.Theory,
          title: 'Formatos comuns de nomenclatura (e onde usar)',
          content:
            'No mercado frontend/React você vai ver estes padrões o tempo todo:\n\n1. **camelCase** — `getBooks`, `formatPrice`, `useCart`. Uso típico: **variáveis e funções** em JS/TS.\n2. **PascalCase** — `BookCard`, `CartProvider`, `HomePage`. Uso típico: **componentes React** e tipos/interfaces (`type Book`, muitos times também usam PascalCase em types).\n3. **kebab-case** — `book-card.css`, `landing-notes.md`, URLs `/livros/o-nome-do-vento`. Uso típico: **arquivos CSS**, alguns markdowns, rotas/slugs.\n4. **snake_case** — `order_items`, `created_at`. Uso típico: **colunas/tabelas SQL** (Supabase/Postgres) e às vezes APIs.\n5. **SCREAMING_SNAKE_CASE** — `API_URL`, `MAX_CART_ITEMS`. Uso típico: **constantes** verdadeiramente fixas.\n\n**Pastas:** em projetos React modernos, pastas costumam ser **kebab-case** ou **minúsculas simples**: `components/`, `hooks/`, `services/`, `book-card/` (se for pasta por feature). Evite espaços e acentos em nomes de arquivo/pasta.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Principais pastas e arquivos de um projeto web',
          content:
            'Você ainda vai aprofundar isso no React (M6) e na arquitetura (M8). Por agora, memorize o mapa mental:\n\n**Na raiz do projeto (quase sempre):**\n\n- `package.json` — nome, scripts (`dev`, `build`) e dependências.\n- `README.md` — como rodar e o que é o produto.\n- `.gitignore` — o que o Git não versiona.\n- `node_modules/` — pacotes instalados (não commitamos).\n\n**Em apps Vite/React (futuro da Estante):**\n\n- `index.html` — ponto HTML do app.\n- `src/` — **código-fonte** (onde você vive no dia a dia).\n- `src/main.tsx` — entrada do React.\n- `src/App.tsx` — rotas/layout raiz.\n- `src/components/` — UI reutilizável.\n- `src/pages/` — páginas/telas.\n- `src/hooks/` — custom hooks.\n- `src/services/` — acesso a dados/API.\n- `src/types/`, `src/constants/`, `src/enums/` — contratos e valores fixos.\n- `public/` — arquivos estáticos crus (favicon, imagens públicas).\n\n**Agora, na fase HTML da Estante:** `web/index.html`, `web/styles.css`, `web/catalogo.html`, `docs/` para anotações — organização simples que já treina o hábito.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Leve isto adiante',
          content:
            'Nome bom reduz atrito no time. Se todo mundo sabe que componente é PascalCase e service fica em `services/`, o code review fica sobre lógica — não sobre “onde você salvou o arquivo?”.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: organizar nomes desde já',
          content:
            '**Cenário:** antes do HTML caprichado, alinhamos a nomenclatura do repo `estante`.\n\n**Passo a passo:**\n\n1. Na pasta `estante`, garanta: `README.md`, `docs/`, `.gitignore`.\n2. Crie `docs/convencoes.md` e copie a tabela do bloco de código abaixo (ou escreva com suas palavras).\n3. Renomeie arquivos se necessário para **kebab-case** em docs (`ideias.md` ok; evite `Minhas Ideias.MD`).\n4. Planeje a pasta `web/` (minúscula) para o HTML do Módulo 2 — não `Web/` nem `WEB/`.\n5. Commit: `docs: add naming conventions for Estante repo`.\n\n**Checkpoint:** outro dev olha `docs/convencoes.md` e sabe como nomear o próximo componente/arquivo.\n\n**Erro comum:** misturar `BookCard.tsx` com import `./bookcard` — quebra em CI Linux.',
          code: [
            {
              language: 'markdown',
              caption: 'Trecho sugerido para docs/convencoes.md',
              code: `# Convenções — Estante

| O quê | Formato | Exemplo |
| --- | --- | --- |
| Pasta | minúscula / kebab-case | web/, docs/, src/services/ |
| HTML/CSS (fase atual) | kebab-case | index.html, styles.css |
| Componente React (futuro) | PascalCase | BookCard.tsx |
| Função / variável | camelCase | formatPrice, cartItems |
| Constante global | SCREAMING_SNAKE | MAX_CART_ITEMS |
| Tabela SQL (futuro) | snake_case | order_items |`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm0-l5-q1',
          type: ExerciseType.Quiz,
          question: 'Qual formato é o mais comum para nomear um componente React?',
          options: [
            { id: 'a', text: 'kebab-case (book-card.tsx)', correct: false },
            { id: 'b', text: 'PascalCase (BookCard.tsx)', correct: true },
            { id: 'c', text: 'snake_case (book_card.tsx)', correct: false },
            { id: 'd', text: 'SCREAMING_SNAKE (BOOK_CARD.tsx)', correct: false },
          ],
          explanation:
            'Componentes React usam PascalCase. kebab-case é mais comum em CSS/arquivos estáticos; snake_case em SQL.',
        },
        {
          id: 'm0-l5-q2',
          type: ExerciseType.Quiz,
          question: 'Por que case sensitivity importa ao trabalhar em time?',
          options: [
            { id: 'a', text: 'Porque o Prettier exige maiúsculas', correct: false },
            {
              id: 'b',
              text: 'Porque imports/caminhos podem funcionar no Windows e quebrar no Linux/CI se a capitalização divergir',
              correct: true,
            },
            { id: 'c', text: 'Porque GitHub apaga arquivos minúsculos', correct: false },
            { id: 'd', text: 'Porque npm não instala pastas PascalCase', correct: false },
          ],
          explanation:
            'Ambientes case-sensitive (Linux/CI) falham se o caminho não bater exatamente com o nome do arquivo.',
        },
        {
          id: 'm0-l5-c1',
          type: ExerciseType.Code,
          statement:
            'Qual pasta, em um app Vite/React, concentra o código-fonte do dia a dia? Digite só o nome da pasta.',
          expectedAnswer: 'src',
          hint: 'Três letras: source.',
          solution: 'src\n\nÉ a pasta do código-fonte (components, pages, hooks, services…).',
        },
        {
          id: 'm0-l5-p1',
          type: ExerciseType.Proposed,
          statement:
            'Crie `docs/convencoes.md` na Estante com a tabela de nomenclatura e uma lista das pastas que você pretende ter até o Módulo 2 (`web/`, `docs/`). Commit e push.',
          checklist: [
            'docs/convencoes.md criado',
            'Tabela de formatos preenchida',
            'Pastas planejadas listadas',
            'Commit feito',
          ],
        },
      ],
      references: [
        {
          label: 'Wikipedia — Naming convention (programming)',
          url: 'https://en.wikipedia.org/wiki/Naming_convention_(programming)',
          source: ReferenceSource.Other,
        },
        {
          label: 'Google JS Style Guide — Naming',
          url: 'https://google.github.io/styleguide/jsguide.html#naming',
          source: ReferenceSource.Other,
        },
      ],
    },
  ],
}
