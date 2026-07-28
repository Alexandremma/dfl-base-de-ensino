import {
  CalloutVariant,
  ExerciseType,
  LessonLevel,
  ReferenceSource,
  SectionKind,
} from '@/enums/content'
import type { Module } from '@/types/content'

export const module10Supabase: Module = {
  id: 'm10',
  slug: 'supabase',
  order: 10,
  title: 'Backend com Supabase',
  description:
    'Auth, RLS, Realtime e Edge Functions — Estante com dados reais sobre Postgres gerenciado.',
  milestone:
    'Estante com login, RLS em pedidos, catálogo real e realtime de estoque. [INT] React + Supabase.',
  lessons: [
    {
      id: 'm10-l1',
      slug: 'arquitetura-supabase',
      order: 1,
      title: 'Arquitetura do Supabase',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 25,
      summary:
        'Postgres + Auth + APIs + Storage + Realtime — por que a Estante sai do mock em semanas.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'O que é o Supabase',
          content:
            '**Supabase** é uma plataforma *Backend as a Service* centrada em **PostgreSQL**. Em cima do banco vêm peças que o front consome direto:\n\n| Peça | Papel na Estante |\n| --- | --- |\n| **Database** | tabelas `books`, `orders`, … |\n| **Auth** | conta do cliente |\n| **API auto** (PostgREST) | CRUD HTTP gerado das tabelas |\n| **Realtime** | estoque ao vivo |\n| **Storage** | capas de livros (opcional) |\n| **Edge Functions** | e-mail / lógica de servidor |\n\nVocê não abandona SQL — ganha dashboard, client JS e segurança por **RLS** (Row Level Security).',
        },
        {
          kind: SectionKind.Theory,
          title: 'Quando usar (e o mapa mental)',
          content:
            'Bom fit: MVPs, produtos com auth + CRUD + realtime sem time de infra grande.\n\n**Ambientes:** projeto free no dashboard; depois separe dev/prod (projetos ou branches de schema).\n\n**Chaves:** `anon` (pública no front, limitada por RLS) vs `service_role` (**nunca** no browser).\n\nO `bookService` do M9 continua: só o miolo muda de mock para `supabase.from("books")`.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Supabase ≠ “sem backend”',
          content:
            'Há backend de verdade (Postgres). O que some é a dor de hospedar API CRUD do zero — a responsabilidade de modelar e proteger dados **aumenta**.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: criar o projeto',
          content:
            '**Cenário:** provisionar o backend da loja.\n\n**Passo a passo:**\n\n1. Crie conta em supabase.com e um projeto “estante”.\n2. No dashboard, localize URL do projeto e a chave `anon`.\n3. Anote (ainda sem colar no git) — na lição 10.4 vão para `.env`.\n4. Explore Table Editor, SQL Editor, Authentication — só tour.\n5. No README da Estante: seção “Backend: Supabase” com link do projeto (sem secrets).\n6. Commit: `docs: note Supabase project for Estante`.\n\n**Checkpoint:** você aponta Database, Auth e API Settings no dashboard.\n\n**Erro comum:** commitar `service_role` no GitHub — trate como senha de root.',
        },
      ],
      exercises: [
        {
          id: 'm10-l1-q1',
          type: ExerciseType.Quiz,
          question: 'Qual chave NÃO deve ir no frontend React da Estante?',
          options: [
            { id: 'a', text: 'A chave anon (pública, limitada por RLS)', correct: false },
            { id: 'b', text: 'A service_role (acesso administrativo)', correct: true },
            { id: 'c', text: 'A URL do projeto', correct: false },
            { id: 'd', text: 'O nome da tabela books', correct: false },
          ],
          explanation: 'service_role bypassa RLS — só servidor/CI seguro.',
        },
        {
          id: 'm10-l1-p1',
          type: ExerciseType.Proposed,
          statement:
            'Crie o projeto Supabase da Estante e documente no README (sem secrets). Commit.',
          checklist: ['Projeto criado', 'Tour no dashboard', 'README sem secrets', 'Commit'],
        },
      ],
      references: [
        {
          label: 'Supabase — Architecture',
          url: 'https://supabase.com/docs/guides/getting-started/architecture',
          source: ReferenceSource.Supabase,
        },
      ],
    },
    {
      id: 'm10-l2',
      slug: 'modelagem-er',
      order: 2,
      title: 'Modelagem ER básica',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 30,
      summary: 'Tabelas, PKs/FKs, 1-N e N-N — books, orders, order_items, profiles.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Entidades e relacionamentos',
          content:
            '**Modelo ER** (Entity-Relationship) descreve o domínio antes do SQL fino.\n\n- **PK** (primary key) — identidade da linha (`id uuid`).\n- **FK** (foreign key) — aponta para outra tabela.\n- **1-N** — um pedido tem muitos itens.\n- **N-N** — costuma virar tabela intermediária (ex.: livros ↔ tags).\n\nTipos comuns: `uuid`, `text`, `numeric`, `int`, `timestamptz`, `boolean`.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Esquema MVP da Estante',
          content:
            '| Tabela | Ideia |\n| --- | --- |\n| `profiles` | 1-1 com `auth.users` (nome, etc.) |\n| `books` | catálogo (`title`, `author`, `price`, `stock`, `category`) |\n| `orders` | pedido (`user_id`, `status`, `created_at`) |\n| `order_items` | N itens (`order_id`, `book_id`, `quantity`, `unit_price`) |\n\nCategoria pode ser `text` no MVP ou tabela `categories` (1-N) se quiser normalizar.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Preço no item',
          content:
            'Guarde `unit_price` em `order_items` no momento da compra — o preço do livro pode mudar depois.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: diagramar e criar tabelas',
          content:
            '**Cenário:** sair do tipo `Book` do TS para tabelas reais.\n\n**Passo a passo:**\n\n1. Desenhe no papel/README o ER (boxes + setas 1-N).\n2. Table Editor: crie `books` com colunas alinhadas ao type TS.\n3. Crie `orders` com `user_id uuid` referenciando `auth.users`.\n4. Crie `order_items` com FKs para `orders` e `books`.\n5. (Opcional) trigger/profile depois — anote como TODO.\n6. Commit: `docs: Estante ER model books orders order_items`.\n\n**Checkpoint:** o diagrama bate com as tabelas no dashboard.\n\n**Erro comum:** só `books` sem pensar em `user_id` nos pedidos — Auth/RLS ficam órfãos.',
        },
      ],
      exercises: [
        {
          id: 'm10-l2-q1',
          type: ExerciseType.Quiz,
          question: 'Qual relacionamento descreve order → order_items?',
          options: [
            { id: 'a', text: '1-N (um pedido, muitos itens)', correct: true },
            { id: 'b', text: 'Sempre 1-1', correct: false },
            { id: 'c', text: 'Só N-N sem tabela intermediária', correct: false },
            { id: 'd', text: 'Não usa FK', correct: false },
          ],
          explanation: 'Um pedido possui vários order_items; cada item aponta para um order_id.',
        },
        {
          id: 'm10-l2-p1',
          type: ExerciseType.Proposed,
          statement:
            'Modele e crie books, orders e order_items no Supabase. Documente o ER. Commit no repo da Estante.',
          checklist: ['ER no README', 'Tabelas criadas', 'FKs ok', 'Commit'],
        },
      ],
      references: [
        {
          label: 'Supabase — Database',
          url: 'https://supabase.com/docs/guides/database',
          source: ReferenceSource.Supabase,
        },
      ],
    },
    {
      id: 'm10-l3',
      slug: 'sql-essencial',
      order: 3,
      title: 'SQL essencial',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 30,
      summary: 'SELECT/INSERT/UPDATE/DELETE, WHERE, JOIN — queries do catálogo e pedidos.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'CRUD em SQL',
          content:
            'No **SQL Editor** do Supabase:\n\n```sql\nSELECT id, title, price, stock FROM books WHERE stock > 0 ORDER BY title;\nINSERT INTO books (title, author, price, stock, category) VALUES (...);\nUPDATE books SET stock = stock - 1 WHERE id = \'...\';\nDELETE FROM books WHERE id = \'...\'; -- raro no catálogo; prefira soft-delete depois\n```\n\n**JOIN** para pedidos:\n\n```sql\nSELECT o.id, oi.quantity, b.title\nFROM orders o\nJOIN order_items oi ON oi.order_id = o.id\nJOIN books b ON b.id = oi.book_id\nWHERE o.user_id = \'...\';\n```',
        },
        {
          kind: SectionKind.Theory,
          title: 'Por que SQL ainda importa com o client JS',
          content:
            'O client gera SQL/PostgREST por baixo. Saber SQL ajuda a: debugar no Editor, escrever policies RLS, criar views e entender planos. Não terceirize o cérebro só para o `.select()`.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Dados de seed',
          content:
            'Insira 8–12 livros fictícios agora — o front do M9 precisa de payload real na troca do mock.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: seed e consulta',
          content:
            '**Passo a passo:**\n\n1. No SQL Editor, rode vários `INSERT` de livros (ou Table Editor).\n2. `SELECT * FROM books WHERE category = \'Técnica\';`.\n3. Crie um pedido de teste (se já tiver user) + itens — ou deixe para depois do Auth.\n4. Salve as queries úteis em `supabase/seed.sql` no repo.\n5. Commit: `chore: add Estante SQL seed for books`.\n\n**Checkpoint:** o Table Editor mostra o catálogo populado.\n\n**Erro comum:** aspas/UUID malformados — copie ids do dashboard.',
        },
      ],
      exercises: [
        {
          id: 'm10-l3-q1',
          type: ExerciseType.Quiz,
          question: 'Qual cláusula filtra linhas no SELECT?',
          options: [
            { id: 'a', text: 'WHERE', correct: true },
            { id: 'b', text: 'HTML', correct: false },
            { id: 'c', text: 'useQuery', correct: false },
            { id: 'd', text: 'flex', correct: false },
          ],
          explanation: 'WHERE restringe o conjunto retornado.',
        },
        {
          id: 'm10-l3-c1',
          type: ExerciseType.Code,
          statement:
            'Qual palavra-chave SQL combina linhas de duas tabelas relacionadas? Digite em maiúsculas.',
          expectedAnswer: 'JOIN',
          hint: 'orders JOIN order_items…',
          solution: 'JOIN',
        },
        {
          id: 'm10-l3-p1',
          type: ExerciseType.Proposed,
          statement: 'Popule books e versionar seed.sql no repo. Commit.',
          checklist: ['8+ livros', 'seed.sql', 'SELECT de verificação', 'Commit'],
        },
      ],
      references: [
        {
          label: 'Supabase — SQL Editor',
          url: 'https://supabase.com/docs/guides/database/overview#the-sql-editor',
          source: ReferenceSource.Supabase,
        },
      ],
    },
    {
      id: 'm10-l4',
      slug: 'conexao-client',
      order: 4,
      title: 'Conexão e client JS',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 30,
      summary:
        'createClient, env vars, { data, error } — [INT] React + Supabase na Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Cliente oficial',
          content:
            '`@supabase/supabase-js` é o SDK. Padrão:\n\n```ts\nimport { createClient } from "@supabase/supabase-js"\n\nexport const supabase = createClient(\n  import.meta.env.VITE_SUPABASE_URL,\n  import.meta.env.VITE_SUPABASE_ANON_KEY,\n)\n```\n\nNo Vite, só variáveis `VITE_*` vão ao bundle. Coloque URL + anon em `.env.local` (gitignored); use `.env.example` sem valores secretos.\n\nToda chamada devolve **`{ data, error }`** — sempre cheque `error`.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Onde o client mora na arquitetura',
          content:
            '`lib/supabaseClient.ts` (ou `lib/supabase.ts`) — **um** singleton.\n\nServices importam o client; componentes **não** deveriam espalhar `createClient` em todo arquivo.\n\nTipagem: gere types com CLI depois (`supabase gen types`) — por ora types manuais alinhados às tabelas bastam.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'CORS e URL',
          content:
            'Use a URL do projeto exibida em Settings → API. Typo na env = erro de rede opaco no browser.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: plugar o client',
          content:
            '**Passo a passo:**\n\n1. `npm install @supabase/supabase-js`\n2. `.env.local` com `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`\n3. `.env.example` com as chaves vazias/documentadas\n4. `src/lib/supabaseClient.ts` com `createClient`\n5. Teste rápido num service: `supabase.from("books").select("id").limit(1)` e logue `{ data, error }`\n6. Commit: `feat: add Supabase client for Estante` (sem `.env.local`).\n\n**Checkpoint:** o select de teste retorna data sem error.\n\n**Erro comum:** commitar `.env.local` — confira `.gitignore`.',
          code: [
            {
              language: 'typescript',
              caption: 'supabaseClient.ts',
              code: `import { createClient } from "@supabase/supabase-js"

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!url || !anonKey) {
  throw new Error("Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY")
}

export const supabase = createClient(url, anonKey)`,
            },
          ],
        },
        {
          kind: SectionKind.Integration,
          title: 'Integrando o que você já sabe — React + Supabase client',
          integrates: ['React', 'Vite', 'Services', 'TypeScript', 'Supabase'],
          content:
            'A ponte M8/M9 → M10:\n\n| Peça | Papel |\n| --- | --- |\n| Vite `import.meta.env` | injeta URL/anon |\n| `supabaseClient` | SDK |\n| `bookService` | usa o client (próxima lição) |\n| `useBooksQuery` | **igual** — só muda o service |\n| UI React | loading/erro como no M9 |\n\n**Verificação:** DevTools → Network ao chamar `from("books")` — request REST ao host Supabase.\n\n**Checkpoint:** você aponta env → client → (futuro) service → hook → página.',
        },
      ],
      exercises: [
        {
          id: 'm10-l4-q1',
          type: ExerciseType.Quiz,
          question: 'Por que o prefixo VITE_ nas variáveis de ambiente?',
          options: [
            {
              id: 'a',
              text: 'Só variáveis VITE_* são expostas ao código do browser pelo Vite',
              correct: true,
            },
            { id: 'b', text: 'O Postgres exige esse prefixo', correct: false },
            { id: 'c', text: 'O React Router bloqueia outros nomes', correct: false },
            { id: 'd', text: 'Desativa o TypeScript', correct: false },
          ],
          explanation: 'Convenção de segurança/build do Vite para env no client.',
        },
        {
          id: 'm10-l4-p1',
          type: ExerciseType.Proposed,
          statement:
            'Instale o SDK, configure env + client, teste select de 1 livro. Commit sem secrets.',
          checklist: [
            'Pacote instalado',
            '.env.example',
            'supabaseClient',
            'Select de teste ok',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'Supabase — JavaScript client',
          url: 'https://supabase.com/docs/reference/javascript/start',
          source: ReferenceSource.Supabase,
        },
      ],
    },
    {
      id: 'm10-l5',
      slug: 'crud-rest',
      order: 5,
      title: 'CRUD com o client + REST API',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 30,
      summary: 'select/insert/update/delete — substituir o mock do M9 por livros reais.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'API do client = PostgREST',
          content:
            'Cada tabela vira endpoint REST. No JS:\n\n```ts\nconst { data, error } = await supabase\n  .from("books")\n  .select("*")\n  .order("title")\n\nawait supabase.from("books").insert({ title, author, price, stock, category })\nawait supabase.from("books").update({ stock }).eq("id", id)\nawait supabase.from("books").delete().eq("id", id)\n```\n\nFiltros: `.eq`, `.gt`, `.ilike`, `.range` (paginação). Sempre trate `error`.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Trocar o miolo do bookService',
          content:
            '`listBooks` deixa de retornar o array mock e passa a:\n\n```ts\nconst { data, error } = await supabase.from("books").select("*")\nif (error) throw error\nreturn data as Book[]\n```\n\n`useBooksQuery` permanece. Esse é o payoff da arquitetura.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'RLS ainda não configurado',
          content:
            'Se selects falharem com erro de policy, relaxe temporariamente só em dev **ou** adicione policy de leitura pública em `books` (lição 10.7 aprofunda). Sem policy, tabelas novas costumam bloquear tudo.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: catálogo real',
          content:
            '**Passo a passo:**\n\n1. Policy temporária: `SELECT` público em `books` (ou desabilite RLS só em dev consciente).\n2. Reescreva `listBooks` / `getBookById` com o client.\n3. Remova o import do mock (ou mantenha fallback atrás de flag).\n4. Rode o app — catálogo lista livros do Supabase.\n5. Commit: `feat: bookService reads books from Supabase`.\n\n**Checkpoint:** apagar um livro no dashboard some no refetch da UI.\n\n**Erro comum:** mapear colunas diferentes dos types TS (`author` vs `autor`) — alinhe nomes.',
        },
      ],
      exercises: [
        {
          id: 'm10-l5-q1',
          type: ExerciseType.Quiz,
          question: 'O que deve acontecer com useBooksQuery ao trocar o mock pelo Supabase no service?',
          options: [
            {
              id: 'a',
              text: 'Em geral permanece igual — só a queryFn/service muda por baixo',
              correct: true,
            },
            { id: 'b', text: 'Obrigatório apagar o react-query', correct: false },
            { id: 'c', text: 'Trocar todos os Button por <a>', correct: false },
            { id: 'd', text: 'Mover o SQL para o CSS', correct: false },
          ],
          explanation: 'A arquitetura service + query isola a fonte de dados.',
        },
        {
          id: 'm10-l5-p1',
          type: ExerciseType.Proposed,
          statement:
            'Migre listBooks/getBookById para Supabase; catálogo e detalhe funcionando. Commit.',
          checklist: ['Service no Supabase', 'UI ok', 'Mock removido ou flag', 'Commit'],
        },
      ],
      references: [
        {
          label: 'Supabase — Selecting data',
          url: 'https://supabase.com/docs/reference/javascript/select',
          source: ReferenceSource.Supabase,
        },
      ],
    },
    {
      id: 'm10-l6',
      slug: 'auth',
      order: 6,
      title: 'Auth: autenticação',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 35,
      summary:
        'Sign up/in, sessão, onAuthStateChange, Provider e rotas protegidas — login do cliente.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Fluxo de autenticação',
          content:
            'Supabase Auth gerencia usuários (`auth.users`). No client:\n\n- `signUp({ email, password })`\n- `signInWithPassword({ email, password })`\n- `signOut()`\n- `getSession()` / `getUser()`\n- `onAuthStateChange` — escuta login/logout\n\nNo React: `AuthProvider` guarda `session`/`user` e expõe `useAuth()`. Rotas `/checkout` e `/pedidos` redirecionam se não houver sessão.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Onde encaixa na Estante',
          content:
            '- Catálogo: público\n- Finalizar pedido: exige login\n- “Meus pedidos”: exige login\n\nCarrinho pode continuar no Context; ao confirmar, `user.id` vai para `orders.user_id`.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'E-mail de confirmação',
          content:
            'Em dev, desative “Confirm email” no dashboard Auth se quiser fluidez — documente a escolha. Em produção, confirme e-mail.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: AuthProvider + login',
          content:
            '**Passo a passo:**\n\n1. Páginas `/login` e `/cadastro` com forms controlados.\n2. `AuthProvider` com `onAuthStateChange` + estado `user`.\n3. Header: nome/email ou botão Entrar; Sair chama `signOut`.\n4. `ProtectedRoute`: se !user → `<Navigate to="/login" />`.\n5. Envolva `/checkout` e `/pedidos`.\n6. Commit: `feat: Estante auth with Supabase session`.\n\n**Checkpoint:** login → checkout liberado; logout → bloqueado.\n\n**Erro comum:** não limpar queries sensíveis no logout — invalide `["orders"]` ao sair.',
          code: [
            {
              language: 'tsx',
              caption: 'signIn (essência)',
              code: `const { error } = await supabase.auth.signInWithPassword({\n  email,\n  password,\n})\nif (error) throw error`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm10-l6-q1',
          type: ExerciseType.Quiz,
          question: 'Para que serve onAuthStateChange?',
          options: [
            {
              id: 'a',
              text: 'Reagir a login/logout/refresh de sessão e atualizar o estado React',
              correct: true,
            },
            { id: 'b', text: 'Compilar Tailwind', correct: false },
            { id: 'c', text: 'Criar tabelas SQL', correct: false },
            { id: 'd', text: 'Substituir o react-router', correct: false },
          ],
          explanation: 'Mantém a UI sincronizada com a sessão Auth.',
        },
        {
          id: 'm10-l6-p1',
          type: ExerciseType.Proposed,
          statement:
            'Implemente cadastro/login/logout, AuthProvider e proteja checkout/pedidos. Commit.',
          checklist: [
            'Forms auth',
            'Provider',
            'Rotas protegidas',
            'Header com sessão',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'Supabase — Auth',
          url: 'https://supabase.com/docs/guides/auth',
          source: ReferenceSource.Supabase,
        },
      ],
    },
    {
      id: 'm10-l7',
      slug: 'rls',
      order: 7,
      title: 'Autorização, roles e RLS',
      level: LessonLevel.Applied,
      estimatedMinutes: 35,
      summary:
        'Row Level Security e policies — cada cliente só vê os próprios pedidos; catálogo público.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Por que RLS é inegociável',
          content:
            'Com a chave `anon` no browser, **qualquer um** poderia chamar a API. **RLS** faz o Postgres filtrar linhas conforme policies.\n\nSem RLS (ou com policy aberta demais), sua Estante vaza pedidos de outros clientes.\n\nPolicies tipicas:\n\n- `books`: `SELECT` para `anon`/`authenticated`\n- `orders`: `SELECT/INSERT` onde `user_id = auth.uid()`\n- `order_items`: via ownership do pedido (join/exists)',
        },
        {
          kind: SectionKind.Theory,
          title: 'auth.uid() e papéis',
          content:
            '`auth.uid()` retorna o uuid do usuário da sessão JWT. Roles: `anon` (não logado), `authenticated`, `service_role`.\n\nExemplo:\n\n```sql\nCREATE POLICY "own orders select" ON orders\nFOR SELECT TO authenticated\nUSING (user_id = auth.uid());\n```\n\nTeste sempre: logado A não lê pedido de B.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Deny by default',
          content:
            'Com RLS habilitado e zero policies, nada passa. Isso é feature — adicione policies explícitas.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: policies de pedidos',
          content:
            '**Passo a passo:**\n\n1. Enable RLS em `books`, `orders`, `order_items`.\n2. Policy leitura pública (ou authenticated) em `books`.\n3. Policies de `orders` com `auth.uid()`.\n4. Policies de `order_items` ligadas ao dono do `order_id`.\n5. Dois usuários de teste: criar pedido em cada; confirmar isolamento.\n6. Commit: `security: add RLS policies for Estante orders` (SQL em `supabase/policies.sql`).\n\n**Checkpoint:** usuário B recebe lista vazia/erro ao tentar ler order de A.\n\n**Erro comum:** insert de order sem setar `user_id` = auth.uid() — policy bloqueia ou grava errado.',
        },
      ],
      exercises: [
        {
          id: 'm10-l7-q1',
          type: ExerciseType.Quiz,
          question: 'O que RLS protege principalmente?',
          options: [
            {
              id: 'a',
              text: 'Quais linhas cada role/usuário pode ler ou escrever no Postgres',
              correct: true,
            },
            { id: 'b', text: 'A tipografia do Tailwind', correct: false },
            { id: 'c', text: 'O tamanho do bundle Vite', correct: false },
            { id: 'd', text: 'O nome dos componentes React', correct: false },
          ],
          explanation: 'Row Level Security filtra linhas por policy.',
        },
        {
          id: 'm10-l7-p1',
          type: ExerciseType.Proposed,
          statement:
            'Ative RLS e policies books (read) + orders/items (own). Teste com 2 users. Commit SQL.',
          checklist: [
            'RLS on',
            'Policies',
            'Teste isolamento',
            'SQL no repo',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'Supabase — Row Level Security',
          url: 'https://supabase.com/docs/guides/database/postgres/row-level-security',
          source: ReferenceSource.Supabase,
        },
      ],
    },
    {
      id: 'm10-l8',
      slug: 'realtime',
      order: 8,
      title: 'Realtime',
      level: LessonLevel.Applied,
      estimatedMinutes: 30,
      summary: 'Subscrições de tabela — estoque ao vivo em duas abas da Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Canais e mudanças',
          content:
            'Supabase Realtime empurra eventos `INSERT`/`UPDATE`/`DELETE`.\n\n```ts\nconst channel = supabase\n  .channel("books-stock")\n  .on(\n    "postgres_changes",\n    { event: "UPDATE", schema: "public", table: "books" },\n    (payload) => { /* atualizar cache/UI */ },\n  )\n  .subscribe()\n```\n\nLembre de `channel.unsubscribe()` no cleanup do `useEffect`.\n\nHabilite a publicação realtime da tabela no dashboard.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Integração com react-query',
          content:
            'No evento: `queryClient.invalidateQueries({ queryKey: queryKeys.books })` ou `setQueryData` pontual no livro.\n\nInvalidar é mais simples e suficiente para o MVP da Estante.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Não substitua mutations',
          content:
            'Realtime sincroniza leitores. Quem escreve estoque ainda passa por update/service/RLS.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: duas abas',
          content:
            '**Passo a passo:**\n\n1. Habilite realtime em `books`.\n2. Hook `useBooksRealtime()` que invalidates `books` em UPDATE.\n3. Monte o hook no layout do catálogo.\n4. Aba A: catálogo aberto. Aba B (ou SQL Editor): `UPDATE books SET stock = …`.\n5. Aba A atualiza sem F5.\n6. Commit: `feat: realtime stock updates for Estante books`.\n\n**Checkpoint:** mudança de stock aparece na outra aba.\n\n**Erro comum:** esquecer cleanup — múltiplas subscriptions empilhadas.',
        },
      ],
      exercises: [
        {
          id: 'm10-l8-q1',
          type: ExerciseType.Quiz,
          question: 'Como o realtime costuma se combinar com react-query na Estante?',
          options: [
            {
              id: 'a',
              text: 'No evento, invalidar ou atualizar a queryKey dos books',
              correct: true,
            },
            { id: 'b', text: 'Apagar o QueryClient', correct: false },
            { id: 'c', text: 'Trocar SQL por CSS', correct: false },
            { id: 'd', text: 'Desabilitar o Auth', correct: false },
          ],
          explanation: 'O evento avisa o cache para refetch/patch.',
        },
        {
          id: 'm10-l8-p1',
          type: ExerciseType.Proposed,
          statement:
            'Implemente subscription de books + invalidação; demonstre em duas abas. Commit.',
          checklist: [
            'Realtime enabled',
            'Hook com cleanup',
            'Invalidação',
            'Teste 2 abas',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'Supabase — Realtime',
          url: 'https://supabase.com/docs/guides/realtime',
          source: ReferenceSource.Supabase,
        },
      ],
    },
    {
      id: 'm10-l9',
      slug: 'edge-functions',
      order: 9,
      title: 'Edge Functions e Webhooks',
      level: LessonLevel.Applied,
      estimatedMinutes: 30,
      summary: 'Funções no servidor e webhooks — e-mail de confirmação do pedido.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Por que Edge Functions',
          content:
            'Há lógica que **não** deve rodar no browser: segredos de e-mail, validação forte, cobrança.\n\n**Edge Functions** (Deno) no Supabase recebem HTTP, usam secrets no servidor e podem chamar o Postgres com service role *com cuidado*.\n\n**Database Webhooks** / triggers: ao `INSERT` em `orders`, disparam a function.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Escopo MVP',
          content:
            'Para a Estante: function `order-confirmation` que recebe o `order_id`, busca dados e “envia e-mail” (mesmo que só `console.log` + integração Resend/SendGrid depois).\n\nSecrets: `RESEND_API_KEY` no dashboard — nunca no Vite.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Front chama function?',
          content:
            'Pode: `supabase.functions.invoke("order-confirmation", { body })`. Ou só webhook no insert — menos superfície no client.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: function de confirmação',
          content:
            '**Passo a passo:**\n\n1. Instale Supabase CLI e faça login/link do projeto.\n2. `supabase functions new order-confirmation`.\n3. Implemente handler que valida JWT (se invocação do client) e loga payload do pedido.\n4. `supabase secrets set …` conforme doc.\n5. Deploy da function; teste invoke após criar pedido.\n6. (Opcional) webhook no insert de `orders`.\n7. Commit do código da function: `feat: order confirmation edge function`.\n\n**Checkpoint:** criar pedido gera log/execução da function.\n\n**Erro comum:** usar service_role no front “só para a function” — continue com invoke autenticado + secrets no server.',
        },
      ],
      exercises: [
        {
          id: 'm10-l9-q1',
          type: ExerciseType.Quiz,
          question: 'Onde devem ficar API keys de e-mail?',
          options: [
            { id: 'a', text: 'Nos secrets da Edge Function / servidor', correct: true },
            { id: 'b', text: 'No .env.local commitado', correct: false },
            { id: 'c', text: 'Dentro do BookCard.tsx', correct: false },
            { id: 'd', text: 'Na queryKey do react-query', correct: false },
          ],
          explanation: 'Segredos ficam no servidor; anon key no client é outra história.',
        },
        {
          id: 'm10-l9-p1',
          type: ExerciseType.Proposed,
          statement:
            'Crie e faça deploy de uma Edge Function de confirmação (mesmo que só logue). Documente invoke. Commit.',
          checklist: [
            'Function criada',
            'Deploy',
            'Teste após pedido',
            'README',
            'Commit',
          ],
        },
      ],
      references: [
        {
          label: 'Supabase — Edge Functions',
          url: 'https://supabase.com/docs/guides/functions',
          source: ReferenceSource.Supabase,
        },
      ],
    },
    {
      id: 'm10-l10',
      slug: 'schemas-deploy',
      order: 10,
      title: 'Schemas, migrações e deploy',
      level: LessonLevel.Applied,
      estimatedMinutes: 30,
      summary:
        'Migrações CLI, ambientes e checklist — fechar o milestone M10 da Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Schema as code',
          content:
            'Clicar só no dashboard não escala. Com **Supabase CLI**:\n\n- `supabase migration new …` — arquivos SQL versionados\n- `supabase db push` / CI — aplica no remoto\n\n**Schemas:** `public` é o padrão; organize views/functions com disciplina.\n\nAmbientes: projeto staging vs production; frontend com envs diferentes no host (Vercel/Netlify/etc.).',
        },
        {
          kind: SectionKind.Theory,
          title: 'Checklist de deploy da Estante',
          content:
            '1. Migrations aplicadas (tabelas + RLS + seed mínimo)\n2. Auth URLs/redirects configurados para o domínio\n3. Realtime habilitado onde precisa\n4. Edge Functions deployed + secrets\n5. Frontend build com `VITE_SUPABASE_*` de **produção** (anon)\n6. Teste smoke: signup → catálogo → pedido → “meus pedidos”\n7. README: como rodar local + arquitetura',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Nunca service_role no front de produção',
          content:
            'Revise o bundle e o repo: só anon + policies. Auditoria rápida antes do go-live.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: migração e checklist',
          content:
            '**Passo a passo:**\n\n1. Exporte SQL atual para `supabase/migrations/….sql` (tabelas + policies).\n2. Confirme que um clone do repo + `.env.example` explica o setup.\n3. Preencha o checklist acima no README (marque o que já está ok).\n4. (Opcional) deploy do front em preview.\n5. Commit: `chore: version Supabase migrations and deploy checklist`.\n\n**Checkpoint:** outro dev sobe o projeto só com README + env.',
        },
        {
          kind: SectionKind.Integration,
          title: 'Integrando o que você já sabe — milestone M10',
          integrates: [
            'React',
            'Services',
            'react-query',
            'Auth',
            'RLS',
            'Realtime',
            'Supabase',
          ],
          content:
            'A Estante full-stack didática:\n\n| Camada | Estado |\n| --- | --- |\n| UI + rotas + Context carrinho | M6–M8 |\n| react-query | M9 |\n| Postgres + client | M10.2–M10.5 |\n| Auth + RLS | M10.6–M10.7 |\n| Realtime + functions | M10.8–M10.9 |\n| Migrations/deploy | M10.10 |\n\n**Tour final:** login → listar livros reais → comprar → ver só seus pedidos → outra aba vê stock mudar.\n\n**Próximo (M11):** empacotar como **portfólio** — spec, construção polida, README de recrutador.\n\n**Checkpoint do milestone:** login + RLS + catálogo real + realtime documentados e demonstráveis.',
        },
      ],
      exercises: [
        {
          id: 'm10-l10-q1',
          type: ExerciseType.Quiz,
          question: 'Qual o benefício principal de versionar migrations SQL no git?',
          options: [
            {
              id: 'a',
              text: 'Reproduzir o schema em outros ambientes e no time com histórico auditável',
              correct: true,
            },
            { id: 'b', text: 'Eliminar a necessidade de RLS', correct: false },
            { id: 'c', text: 'Substituir o React', correct: false },
            { id: 'd', text: 'Desativar o Vite', correct: false },
          ],
          explanation: 'Schema as code = ambiente reproduzível e revisão em PR.',
        },
        {
          id: 'm10-l10-p1',
          type: ExerciseType.Proposed,
          statement:
            'Feche o milestone M10: migrations/policies no repo, checklist de deploy no README, smoke test do fluxo completo. Commit/PR.',
          checklist: [
            'Migrations no git',
            'Checklist README',
            'Smoke: auth+pedido+RLS+realtime',
            'Sem secrets no git',
            'Commit de milestone',
          ],
        },
      ],
      references: [
        {
          label: 'Supabase — CLI & migrations',
          url: 'https://supabase.com/docs/guides/cli',
          source: ReferenceSource.Supabase,
        },
        {
          label: 'Supabase — Managing environments',
          url: 'https://supabase.com/docs/guides/deployment/managing-environments',
          source: ReferenceSource.Supabase,
        },
      ],
    },
  ],
}
