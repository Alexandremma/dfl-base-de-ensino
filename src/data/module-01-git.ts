import {
  CalloutVariant,
  ExerciseType,
  LessonLevel,
  ReferenceSource,
  SectionKind,
} from '@/enums/content'
import type { Module } from '@/types/content'

export const module01Git: Module = {
  id: 'm1',
  slug: 'git-github',
  order: 1,
  title: 'Git & GitHub',
  description:
    'Versionamento e colaboração: commits, branches, merge, conflitos e Pull Requests — o fluxo do time da Estante.',
  milestone:
    'Repositório `estante` no GitHub com branches e ao menos 1 PR aberto e mergeado.',
  lessons: [
    {
      id: 'm1-l1',
      slug: 'o-que-e-git',
      order: 1,
      title: 'O que é Git e por que existe',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 18,
      summary:
        'Controle de versão, snapshots e histórico — por que a Estante (e qualquer time) não vive sem Git.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'O problema que o Git resolve',
          content:
            'Sem controle de versão, o “histórico” do projeto vira pastas `estante-final`, `estante-final-v2`, `estante-final-MESMO`. Alguém sobrescreve o arquivo certo, some uma feature do carrinho, e ninguém sabe **quando** quebrou nem **como** voltar.\n\n**Controle de versão** (*version control*) é o sistema que registra mudanças no código ao longo do tempo, com autor, data e mensagem. O **Git** é o sistema mais usado no mercado de TI.\n\nCom Git você consegue:\n\n1. Ver o histórico completo do projeto.\n2. Voltar a um estado anterior com segurança.\n3. Trabalhar em paralelo (você na landing, outra pessoa no carrinho) sem se atropelar.\n4. Revisar mudanças antes de entrar na linha principal (`main`).',
        },
        {
          kind: SectionKind.Theory,
          title: 'Ideias centrais: repositório, commit e working tree',
          content:
            '**Repositório (repo):** a pasta do projeto + o histórico Git (a pasta oculta `.git`). Quando você roda `git init`, a pasta `estante` vira um repositório.\n\n**Working tree (árvore de trabalho):** os arquivos como estão agora no disco — o que você edita no VS Code.\n\n**Commit:** um “snapshot” (foto) do projeto em um momento. Cada commit tem um hash (identificador), autor, data e mensagem. Pense em save points de um jogo — só que profissionais e compartilháveis.\n\n**Staging area (área de preparação):** zona intermediária. Você escolhe o que entra no próximo commit com `git add` (talvez só os arquivos da landing, não um experimento pela metade).\n\nFluxo mental: **editar arquivos → add (staging) → commit (histórico)**.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Git ≠ GitHub',
          content:
            '**Git** é a ferramenta local de versionamento. **GitHub** é um serviço na nuvem para hospedar repositórios Git, abrir Pull Requests e colaborar. Você usa Git sem GitHub (só na máquina); no mercado, os dois andam juntos.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: “quebrei a landing, e agora?”',
          content:
            '**Cenário:** você alterou o CSS da landing da Estante. O menu sumiu. Ontem estava bom.\n\n**Pré-requisitos:** pasta `estante` com Git já inicializado e pelo menos um commit anterior “bom” (na próxima lição você cria isso de verdade; aqui entendemos o raciocínio).\n\n**Passo a passo do raciocínio profissional:**\n\n1. Pare de editar no escuro. Abra o terminal na pasta `estante`.\n2. Rode `git status` — veja quais arquivos mudaram.\n3. Rode `git diff` — veja **o que** mudou linha a linha (ex.: uma `display: none` acidental no nav).\n4. Decida: corrigir na mão (se a mudança é pequena) **ou** descartar alterações daquele arquivo com `git restore arquivo.css` (cuidado: isso joga fora mudanças não commitadas daquele arquivo).\n5. Se a bagunça já foi commitada, o histórico ainda tem o commit bom — você poderá voltar depois com ferramentas que veremos (`git log`, restore de versão anterior). O ponto agora: **o histórico é a rede de segurança**.\n\n**Resultado esperado:** você identifica o arquivo culpado pelo `diff` e recupera a landing sem reescrever tudo de memória.\n\n**Erro comum:** continuar salvando por cima sem olhar `status`/`diff`. Git brilha quando você **consulta** o estado antes de agir.\n\n**Checkpoint:** explique em uma frase a diferença entre “arquivo modificado na working tree” e “mudança já commitada”.',
          code: [
            {
              language: 'bash',
              caption: 'Primeiros sensores: status e diff',
              code: `cd estante
git status
git diff`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm1-l1-q1',
          type: ExerciseType.Quiz,
          question: 'Para que serve o Git no projeto Estante?',
          options: [
            { id: 'a', text: 'Hospedar imagens dos livros em CDN', correct: false },
            {
              id: 'b',
              text: 'Registrar o histórico do código e permitir colaboração segura',
              correct: true,
            },
            { id: 'c', text: 'Substituir o banco de dados', correct: false },
            { id: 'd', text: 'Compilar TypeScript automaticamente', correct: false },
          ],
          explanation:
            'Git versiona código. Hospedagem de mídia, banco e compilação são outras ferramentas.',
        },
        {
          id: 'm1-l1-q2',
          type: ExerciseType.Quiz,
          question: 'O que é um commit?',
          options: [
            { id: 'a', text: 'Uma pasta node_modules', correct: false },
            {
              id: 'b',
              text: 'Um snapshot do projeto no histórico, com mensagem e autor',
              correct: true,
            },
            { id: 'c', text: 'Um tipo de banco SQL', correct: false },
            { id: 'd', text: 'O nome do branch principal no GitHub', correct: false },
          ],
          explanation:
            'Commit é o registro (snapshot) no histórico. Branch main/master é outra ideia (próximas lições).',
        },
        {
          id: 'm1-l1-p1',
          type: ExerciseType.Proposed,
          statement:
            'No README da Estante, adicione a seção “Versionamento” explicando em 4–6 linhas, com suas palavras: o que é Git, o que é commit, e por que isso evita o caos de pastas estante-final-v2.',
          checklist: [
            'Seção Versionamento no README',
            'Explicação de Git e commit com suas palavras',
            'Menção ao problema que o Git resolve',
          ],
        },
      ],
      references: [
        {
          label: 'Pro Git — Introdução',
          url: 'https://git-scm.com/book/pt-br/v2/Começando-Sobre-Controle-de-Versão',
          source: ReferenceSource.Git,
        },
        {
          label: 'git-scm — Documentação oficial',
          url: 'https://git-scm.com/doc',
          source: ReferenceSource.Git,
        },
      ],
    },
    {
      id: 'm1-l2',
      slug: 'primeiros-comandos',
      order: 2,
      title: 'Primeiros comandos',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 25,
      summary:
        'init, status, add, commit, log, .gitignore e Conventional Commits — o primeiro histórico da Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'O ciclo diário: status → add → commit',
          content:
            'Depois de instalar o Git (`git --version` deve responder), o ciclo mais comum é:\n\n1. **`git init`** — transforma a pasta em repositório (só uma vez por projeto).\n2. **`git status`** — “o que mudou desde o último commit?”\n3. **`git add`** — coloca arquivos na staging area (ex.: `git add README.md` ou `git add .` para tudo).\n4. **`git commit -m "mensagem"`** — grava o snapshot no histórico.\n5. **`git log`** — lista os commits (quem, quando, mensagem).\n\n**Mensagens de commit:** no mercado é comum o padrão **Conventional Commits**, por exemplo:\n\n- `feat: add landing hero section`\n- `fix: correct nav spacing on mobile`\n- `docs: update README with setup steps`\n\nIsso facilita ler o histórico e gerar changelogs depois.',
        },
        {
          kind: SectionKind.Theory,
          title: '.gitignore — o que NÃO deve ir para o histórico',
          content:
            'Alguns arquivos não devem ser commitados: `node_modules/`, builds (`dist/`), segredos (`.env`), caches do editor.\n\nO arquivo **`.gitignore`** lista padrões que o Git deve ignorar. Exemplo mínimo para a Estante no futuro:\n\n```\nnode_modules/\ndist/\n.env\n.env.local\n```\n\nSe você já deu `git add` em algo sensível, o ignore sozinho não remove do histórico — por isso criamos o `.gitignore` **cedo**.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Configurar nome e e-mail (uma vez na máquina)',
          content:
            'Antes do primeiro commit: `git config --global user.name "Seu Nome"` e `git config --global user.email "seu@email.com"`. O Git usa isso em cada commit. Use o e-mail da sua conta GitHub.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: primeiro commit do repositório',
          content:
            '**Cenário:** a pasta `estante` já existe com `README.md` e `docs/ideias.md`. Vamos criar o histórico.\n\n**Pré-requisitos:** Git instalado; `git config` de nome/e-mail já feito; terminal aberto.\n\n**Passo a passo:**\n\n1. Entre na pasta: `cd caminho/para/estante`\n2. Confirme Git: `git --version`\n3. Inicialize: `git init` — deve aparecer mensagem de repositório vazio criado.\n4. Crie o arquivo `.gitignore` com pelo menos `node_modules/` e `.env` (mesmo que ainda não existam).\n5. Rode `git status` — README, docs e .gitignore devem aparecer como *untracked*.\n6. Adicione tudo relevante: `git add .`\n7. Confira de novo: `git status` — arquivos em *staged* (prontos para commit).\n8. Commit: `git commit -m "docs: initial README and book categories"`\n9. Veja o histórico: `git log --oneline` — um commit deve aparecer.\n\n**Resultado esperado:** `git status` diz *nothing to commit, working tree clean*.\n\n**Se der errado:**\n\n- “Please tell me who you are” → falta `user.name` / `user.email`.\n- Commit vazio → você esqueceu o `git add`.\n- Não acha `git` → Git não está no PATH; reinstale e reabra o terminal.\n\n**Checkpoint:** `git log --oneline` mostra seu primeiro commit da Estante.',
          code: [
            {
              language: 'bash',
              caption: 'Do zero ao primeiro commit',
              code: `cd estante
git init
# crie o .gitignore (node_modules/, .env, dist/)
git status
git add .
git commit -m "docs: initial README and book categories"
git log --oneline`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm1-l2-c1',
          type: ExerciseType.Code,
          statement:
            'Qual comando coloca todos os arquivos modificados/novos na staging area? Digite o comando completo mais comum.',
          expectedAnswer: 'git add .',
          hint: 'O ponto significa “tudo no diretório atual”.',
          solution: 'git add .\n\nAdiciona as mudanças da pasta atual à staging area.',
        },
        {
          id: 'm1-l2-q1',
          type: ExerciseType.Quiz,
          question: 'Por que criamos o .gitignore cedo na Estante?',
          options: [
            { id: 'a', text: 'Para deixar o site mais rápido em produção', correct: false },
            {
              id: 'b',
              text: 'Para não versionar pastas/arquivos sensíveis ou gerados (node_modules, .env)',
              correct: true,
            },
            { id: 'c', text: 'Para substituir o npm install', correct: false },
            { id: 'd', text: 'Para criar branches automaticamente', correct: false },
          ],
          explanation:
            '.gitignore evita que lixo de build, dependências e segredos entrem no histórico.',
        },
        {
          id: 'm1-l2-p1',
          type: ExerciseType.Proposed,
          statement:
            'Na pasta `estante`: `git init`, crie `.gitignore`, faça o primeiro commit com mensagem Conventional Commit (`docs:` ou `chore:`). Cole no README o hash curto do commit (`git log --oneline`).',
          checklist: [
            'git init feito',
            '.gitignore criado',
            'Pelo menos 1 commit',
            'Hash curto anotado no README',
          ],
        },
      ],
      references: [
        {
          label: 'Pro Git — Primeiros passos',
          url: 'https://git-scm.com/book/pt-br/v2/Começando-O-Básico-do-Git',
          source: ReferenceSource.Git,
        },
        {
          label: 'Conventional Commits',
          url: 'https://www.conventionalcommits.org/pt-br/v1.0.0/',
          source: ReferenceSource.Other,
        },
      ],
    },
    {
      id: 'm1-l3',
      slug: 'github-remoto',
      order: 3,
      title: 'GitHub: repositório remoto',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 25,
      summary:
        'remote, push, pull, clone — publicar a Estante e trabalhar com cópia remota.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Local vs remoto',
          content:
            'Até agora o histórico da Estante vive **só na sua máquina** (repositório local). O **remoto** (*remote*) é uma cópia hospedada (quase sempre no **GitHub**), para backup, colaboração e Pull Requests.\n\nTermos-chave:\n\n- **`origin`:** nome convencional do remoto principal.\n- **`git remote add origin URL`:** conecta seu repo local ao endereço do GitHub.\n- **`git push`:** envia commits locais para o remoto.\n- **`git pull`:** traz commits do remoto e integra na sua branch atual.\n- **`git clone URL`:** copia um repositório remoto inteiro para a máquina (primeiro dia de emprego: clonar o repo da empresa).\n\n**HTTPS vs SSH:** duas formas de autenticar. HTTPS usa token/login; SSH usa chave. Ambos funcionam — escolha um e configure direito (GitHub → Settings → SSH keys ou Personal Access Token).',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Atenção com o README no GitHub',
          content:
            'Se ao criar o repositório no site você marcar “Add a README”, o remoto já terá um commit que o local não tem. Aí o primeiro `push` pode ser rejeitado. Para o primeiro projeto, prefira criar o repo **vazio** (sem README/license) e fazer push do que você já commitou localmente.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: do notebook ao GitHub',
          content:
            '**Cenário:** você tem commits locais na Estante e quer publicar no GitHub.\n\n**Pré-requisitos:** conta no GitHub; Git local com pelo menos 1 commit; autenticação HTTPS ou SSH ok.\n\n**Passo a passo:**\n\n1. No GitHub, clique em **New repository**.\n2. Nome: `estante`. Deixe **sem** README, sem .gitignore e sem license (repo vazio).\n3. Crie o repositório e copie a URL (HTTPS ou SSH).\n4. No terminal, dentro da pasta local `estante`, rode:\n   `git remote add origin URL_COPIADA`\n5. Confirme: `git remote -v` — deve listar `origin` com fetch/push.\n6. Veja a branch atual: `git branch` (provavelmente `main` ou `master`).\n7. Envie: `git push -u origin main` (troque por `master` se for o nome da sua branch).\n8. Atualize a página do GitHub — README e arquivos devem aparecer.\n\n**Resultado esperado:** repositório público/privado no GitHub espelhando seu histórico local.\n\n**Se der errado:**\n\n- `remote origin already exists` → você já adicionou; use `git remote -v` ou `git remote set-url origin URL`.\n- auth failed → token/SSH não configurado.\n- rejected (non-fast-forward) → remoto tem commits que você não tem; no primeiro push, evite ter criado README no site.\n\n**Checkpoint:** abra a URL do GitHub e veja o mesmo `README.md` da sua máquina.\n\n**Bônus:** clone em outra pasta com `git clone URL` para sentir o fluxo de “máquina nova”.',
          code: [
            {
              language: 'bash',
              caption: 'Conectar e publicar',
              code: `git remote add origin https://github.com/SEU_USUARIO/estante.git
git remote -v
git push -u origin main`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm1-l3-q1',
          type: ExerciseType.Quiz,
          question: 'O que o comando `git push` faz?',
          options: [
            { id: 'a', text: 'Instala dependências npm', correct: false },
            {
              id: 'b',
              text: 'Envia commits do repositório local para o remoto (ex.: GitHub)',
              correct: true,
            },
            { id: 'c', text: 'Apaga o histórico local', correct: false },
            { id: 'd', text: 'Formata o código com Prettier', correct: false },
          ],
          explanation: 'Push publica seus commits no remoto. Não instala pacotes nem formata código.',
        },
        {
          id: 'm1-l3-c1',
          type: ExerciseType.Code,
          statement:
            'Qual comando copia um repositório remoto do GitHub para a sua máquina? Digite o comando e o placeholder da URL.',
          expectedAnswer: 'git clone URL',
          hint: 'Na prática: git clone https://github.com/usuario/estante.git',
          solution:
            'git clone URL\n\nEx.: git clone https://github.com/usuario/estante.git',
        },
        {
          id: 'm1-l3-p1',
          type: ExerciseType.Proposed,
          statement:
            'Crie o repositório `estante` no GitHub (vazio), conecte o `origin`, faça push da `main` e cole a URL do repo no README local (seção “Repositório”).',
          checklist: [
            'Repo criado no GitHub',
            'origin configurado',
            'push concluído',
            'URL no README',
          ],
        },
      ],
      references: [
        {
          label: 'GitHub Docs — Create a repo',
          url: 'https://docs.github.com/pt/repositories/creating-and-managing-repositories/creating-a-new-repository',
          source: ReferenceSource.GitHub,
        },
        {
          label: 'GitHub Docs — Connecting with HTTPS/SSH',
          url: 'https://docs.github.com/pt/authentication',
          source: ReferenceSource.GitHub,
        },
      ],
    },
    {
      id: 'm1-l4',
      slug: 'branching',
      order: 4,
      title: 'Branching',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 22,
      summary:
        'Branches, feature branch e visão de trunk-based — desenvolver a landing sem travar a main.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'O que é uma branch?',
          content:
            'Uma **branch** (*ramo*) é uma linha de desenvolvimento. A branch principal costuma se chamar **`main`** (antigamente `master`): é a linha “oficial”, estável.\n\nQuando você cria `feature/landing`, está dizendo: “vou trabalhar na landing da Estante sem misturar ainda com o que está pronto na main”.\n\nComandos essenciais:\n\n- `git branch` — lista branches; a atual vem com `*`.\n- `git switch nome` (ou `git checkout nome`) — troca de branch.\n- `git switch -c feature/landing` — cria e já muda para a nova branch.\n\n**Por que isso importa no emprego:** features incompletas não quebram a main; code review acontece na branch da feature; dá para abandonar uma ideia sem contaminar o restante.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Feature branch vs trunk-based (visão de mercado)',
          content:
            '**Feature branch:** uma branch por funcionalidade (`feature/cart`, `feature/filters`), depois merge via Pull Request. Muito comum e ótimo para aprender colaboração.\n\n**Trunk-based development:** o time integra com frequência na main (trunk), com branches muito curtas ou commits diretos protegidos por CI. Empresas maduras usam variações disso.\n\nNesta trilha usamos **feature branches + PRs** — é o fluxo que você mais verá em vagas júnior/pleno e em projetos open source.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: branch da landing',
          content:
            '**Cenário:** a `main` tem só README e docs. Você vai esboçar a landing page sem risco de bagunçar a linha principal.\n\n**Passo a passo:**\n\n1. Garanta que está na main atualizada: `git switch main`\n2. (Se já tem remoto) `git pull` para trazer o que estiver no GitHub.\n3. Crie a branch: `git switch -c feature/landing`\n4. Confirme: `git branch` — `feature/landing` com `*`.\n5. Crie um arquivo `landing-notes.md` (ou uma pasta `html/` vazia) descrevendo as seções da landing: hero, livros em destaque, rodapé.\n6. `git add .` e `git commit -m "docs: outline landing page sections"`\n7. Publique a branch: `git push -u origin feature/landing`\n\n**Resultado esperado:** no GitHub aparecem duas branches: `main` e `feature/landing`.\n\n**Erro comum:** começar a editar ainda na `main` e só depois lembrar da branch. Se acontecer e ainda **não commitou**, você pode criar a branch agora (`git switch -c feature/landing`) — as mudanças não commitadas vão junto. Se já commitou na main sem querer, veremos correção com cuidado nas próximas lições.\n\n**Checkpoint:** `git branch` mostra `* feature/landing` e o commit novo só nessa linha.',
          code: [
            {
              language: 'bash',
              caption: 'Criar e publicar feature/landing',
              code: `git switch main
git switch -c feature/landing
# edite / crie arquivos da landing
git add .
git commit -m "docs: outline landing page sections"
git push -u origin feature/landing`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm1-l4-q1',
          type: ExerciseType.Quiz,
          question: 'Por que criar `feature/landing` em vez de editar direto na main?',
          options: [
            { id: 'a', text: 'Porque Git não permite commits na main', correct: false },
            {
              id: 'b',
              text: 'Para isolar o trabalho em andamento e não quebrar a linha estável',
              correct: true,
            },
            { id: 'c', text: 'Porque o GitHub cobra por commit na main', correct: false },
            { id: 'd', text: 'Para apagar o histórico automaticamente', correct: false },
          ],
          explanation:
            'Branches isolam trabalho em progresso. A main permanece estável até o merge revisado.',
        },
        {
          id: 'm1-l4-c1',
          type: ExerciseType.Code,
          statement:
            'Qual comando cria a branch feature/cart e já muda para ela? (forma moderna com switch)',
          expectedAnswer: 'git switch -c feature/cart',
          hint: '`-c` = create.',
          solution: 'git switch -c feature/cart\n\nCria e já seleciona a nova branch.',
        },
        {
          id: 'm1-l4-p1',
          type: ExerciseType.Proposed,
          statement:
            'Crie `feature/landing`, faça um commit de esboço da landing e dê push da branch para o GitHub.',
          checklist: [
            'Branch feature/landing criada',
            'Commit na feature (não só na main)',
            'Push da branch no remoto',
          ],
        },
      ],
      references: [
        {
          label: 'Pro Git — Branches',
          url: 'https://git-scm.com/book/pt-br/v2/Ramifica%C3%A7%C3%A3o-Branching-no-Git-Branches-em-poucas-palavras',
          source: ReferenceSource.Git,
        },
        {
          label: 'GitHub — About branches',
          url: 'https://docs.github.com/pt/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-branches',
          source: ReferenceSource.GitHub,
        },
      ],
    },
    {
      id: 'm1-l5',
      slug: 'merge-e-conflitos',
      order: 5,
      title: 'Merge e conflitos',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 25,
      summary:
        'Integrar branches, entender conflitos e resolvê-los com calma no código da Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'O que é merge?',
          content:
            '**Merge** (*fundir*) é trazer o histórico de uma branch para outra. Exemplo: integrar `feature/landing` na `main`.\n\nTipos que você vai ouvir:\n\n- **Fast-forward:** a main não andou; o Git só “avança o ponteiro” até o commit da feature. Limpo e linear.\n- **Merge commit:** as duas linhas divergiram; o Git cria um commit especial juntando os históricos.\n\nNa prática, em times com PR no GitHub, o merge costuma acontecer pelo botão **Merge pull request** — mas entender o conceito local evita pânico.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Conflitos: o que são e o que não são',
          content:
            '**Conflito** acontece quando duas branches alteraram a **mesma região do mesmo arquivo** de formas diferentes. O Git não adivinha qual versão manter — **você decide**.\n\nO arquivo fica marcado com marcadores:\n\n```\n<<<<<<< HEAD\nseu conteúdo atual\n=======\nconteúdo da outra branch\n>>>>>>> feature/x\n```\n\nResolução profissional:\n\n1. Abrir o arquivo com calma.\n2. Entender as duas intenções.\n3. Editar para o resultado final desejado (pode misturar os dois).\n4. Remover os marcadores `<<<<<<<`, `=======`, `>>>>>>>`.\n5. `git add` no arquivo resolvido e concluir o merge (`git commit` se necessário).\n\nConflito **não** significa que você estragou o Git. Significa que colaboração real aconteceu.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Erro comum',
          content:
            'Nunca faça commit deixando os marcadores `<<<<<<<` no código. Isso quebra o site e o time. Busque no projeto por `<<<<<<<` antes de concluir.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: duas pessoas editaram o mesmo card',
          content:
            '**Cenário (simulado sozinho):** na `main` o README diz “Livros em destaque”. Na `feature/landing` você mudou para “Destaques da semana”. Outra alteração na main (ou outra branch) mudou a mesma linha para “Seleção do editor”. Ao mergear, conflito.\n\n**Passo a passo para praticar:**\n\n1. Na `main`, edite uma linha conhecida do `README.md`, commit: `docs: tweak homepage blurb on main`.\n2. Volte para `feature/landing` (`git switch feature/landing`).\n3. Edite a **mesma linha** de outro jeito, commit: `docs: tweak homepage blurb on landing`.\n4. Tente integrar a main na feature (ou o contrário): `git switch feature/landing` depois `git merge main`.\n5. Git anuncia conflito. Abra o README, localize os marcadores.\n6. Escolha/redija o texto final (ex.: “Destaques da semana — seleção do editor”).\n7. Apague os marcadores. `git add README.md` e `git commit` (se o Git não finalizar sozinho).\n\n**Resultado esperado:** `git status` limpo; README sem marcadores; histórico contém o merge.\n\n**Checkpoint:** procure `<<<<<<<` no projeto — zero ocorrências.',
          code: [
            {
              language: 'bash',
              caption: 'Fluxo típico após conflito',
              code: `git status
# edite e remova <<<<<<< ======= >>>>>>>
git add README.md
git commit -m "merge: resolve README homepage blurb conflict"`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm1-l5-q1',
          type: ExerciseType.Quiz,
          question: 'Quando o Git marca conflito?',
          options: [
            { id: 'a', text: 'Sempre que você cria uma branch', correct: false },
            {
              id: 'b',
              text: 'Quando duas linhas de histórico alteram a mesma região do arquivo de formas diferentes',
              correct: true,
            },
            { id: 'c', text: 'Quando o npm install falha', correct: false },
            { id: 'd', text: 'Quando o commit não tem mensagem', correct: false },
          ],
          explanation:
            'Conflito é divergência na mesma região. Criar branch sozinha não gera conflito.',
        },
        {
          id: 'm1-l5-p1',
          type: ExerciseType.Proposed,
          statement:
            'Simule um conflito no README da Estante (duas edições na mesma linha em branches diferentes), resolva removendo marcadores e faça o commit de merge. Documente em `docs/aprendizados-git.md` o que você escolheu manter e por quê.',
          checklist: [
            'Conflito reproduzido',
            'Marcadores removidos',
            'Merge concluído',
            'Aprendizado anotado em docs/',
          ],
        },
      ],
      references: [
        {
          label: 'Pro Git — Merging',
          url: 'https://git-scm.com/book/pt-br/v2/Ramifica%C3%A7%C3%A3o-Branching-no-Git-Basic-Branching-and-Merging',
          source: ReferenceSource.Git,
        },
        {
          label: 'GitHub — About merge conflicts',
          url: 'https://docs.github.com/pt/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/about-merge-conflicts',
          source: ReferenceSource.GitHub,
        },
      ],
    },
    {
      id: 'm1-l6',
      slug: 'pull-requests',
      order: 6,
      title: 'Pull Requests e boas práticas',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 22,
      summary:
        'Abrir PR, escrever descrição útil, revisar e mergear — o ciclo diário do time da Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'O que é um Pull Request?',
          content:
            'Um **Pull Request (PR)** (no GitLab: Merge Request) é um pedido para integrar uma branch em outra — quase sempre `feature/...` → `main` — com espaço para **descrição**, **discussão** e **code review**.\n\nPor que empresas amam PRs:\n\n1. Outra pessoa revisa antes de entrar na main.\n2. CI pode rodar testes automaticamente.\n3. O histórico fica documentado (contexto da mudança).\n4. PRs pequenos são mais fáceis de revisar e reverter se precisar.\n\n**Boas práticas (mercado):**\n\n- PR **pequeno** e focado (uma intenção).\n- Título claro (`feat: add landing hero outline`).\n- Descrição: o que mudou, por quê, como testar.\n- Responder comentários sem levar para o pessoal — review é sobre o código.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Template mental de descrição',
          content:
            '**O que:** …\n**Por quê:** …\n**Como testar:** …\n**Screenshots / notas:** … (quando houver UI)',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: PR da feature/landing',
          content:
            '**Cenário:** sua branch `feature/landing` está no GitHub com commits. Você quer integrar na `main` com revisão (mesmo sendo só você: pratique o ritual).\n\n**Passo a passo:**\n\n1. No GitHub, abra o repositório `estante`.\n2. Se aparecer o banner “Compare & pull request” na `feature/landing`, clique. Senão: aba **Pull requests** → **New pull request**.\n3. Base: `main` ← compare: `feature/landing`.\n4. Título: `docs: outline landing page for Estante`.\n5. Descrição exemplo:\n   - O que: esboço das seções da landing.\n   - Por quê: alinhar conteúdo antes do HTML do Módulo 2.\n   - Como testar: ler `landing-notes.md` / arquivos alterados.\n6. Crie o PR.\n7. Revise o diff na aba Files changed — costume de quem faz review.\n8. Mergeie (Create a merge commit ou Squash — no início, merge commit está ok).\n9. Localmente: `git switch main` e `git pull` para atualizar.\n\n**Resultado esperado:** `main` no GitHub contém o trabalho da landing; PR aparece como *Merged*.\n\n**Erro comum:** PR gigante misturando landing + carrinho + README aleatório. Divida intenções.\n\n**Checkpoint:** URL do PR mergeado salva no `docs/aprendizados-git.md`.',
          code: [
            {
              language: 'text',
              caption: 'Exemplo de descrição de PR',
              code: `## O que
Esboço das seções da landing da Estante.

## Por quê
Alinhar o conteúdo antes de implementar HTML/CSS no Módulo 2.

## Como testar
- Abrir os arquivos alterados no PR
- Confirmar que a main não quebrou (só docs)`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm1-l6-q1',
          type: ExerciseType.Quiz,
          question: 'Qual característica mais ajuda um PR a ser bem revisado?',
          options: [
            { id: 'a', text: 'Ser o maior possível, com várias features juntas', correct: false },
            {
              id: 'b',
              text: 'Ser pequeno, focado, com título e descrição claros',
              correct: true,
            },
            { id: 'c', text: 'Não ter descrição, só o título', correct: false },
            { id: 'd', text: 'Nunca permitir comentários', correct: false },
          ],
          explanation:
            'PRs pequenos e bem descritos aceleram review e reduzem bugs na main.',
        },
        {
          id: 'm1-l6-p1',
          type: ExerciseType.Proposed,
          statement:
            'Abra um PR de `feature/landing` (ou outra feature) para `main`, escreva descrição completa, faça merge e atualize a main local com `git pull`. Salve o link do PR nos docs da Estante.',
          checklist: [
            'PR aberto com descrição',
            'PR mergeado',
            'main local atualizada',
            'Link do PR documentado',
          ],
        },
      ],
      references: [
        {
          label: 'GitHub Docs — About pull requests',
          url: 'https://docs.github.com/pt/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests',
          source: ReferenceSource.GitHub,
        },
        {
          label: 'GitHub Docs — Creating a pull request',
          url: 'https://docs.github.com/pt/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request',
          source: ReferenceSource.GitHub,
        },
      ],
    },
    {
      id: 'm1-l7',
      slug: 'comandos-do-dia-a-dia',
      order: 7,
      title: 'Comandos do dia a dia',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 20,
      summary:
        'stash, diff, restore, reset (com cuidado), noção de rebase e tags — kit de sobrevivência na Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Ferramentas que você vai usar semanalmente',
          content:
            '**`git diff`** — ver mudanças ainda não commitadas (ou entre commits). Seu melhor amigo antes de `add`.\n\n**`git restore arquivo`** — descartar mudanças **não commitadas** na working tree daquele arquivo (irreversível para aquele conteúdo não salvo no histórico).\n\n**`git stash`** — “guarda no bolso” mudanças locais para limpar a working tree, trocar de branch e depois recuperar (`git stash pop`). Útil quando chega um bug urgente no meio da feature do carrinho.\n\n**`git reset`** — move o ponteiro da branch. Há modos:\n\n- `--soft`: desfaz commit, mantém mudanças staged.\n- `--mixed` (padrão): desfaz commit, mantém mudanças na working tree.\n- `--hard`: desfaz commit **e** joga fora mudanças locais (perigoso).\n\n**Regra de ouro:** não use `reset --hard` em commits já enviados ao remoto compartilhado sem alinhar com o time. Prefira reverter com um commit novo quando já está público.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Rebase (noção) e tags',
          content:
            '**Rebase** reescreve histórico colocando seus commits “em cima” de outra branch — histórico mais linear. É poderoso e perigoso se feito em branch compartilhada. Por enquanto: saiba que existe; use com orientação no time.\n\n**Tags** marcam pontos importantes (`v0.1.0` — primeira landing publicada). `git tag v0.1.0` e `git push origin v0.1.0`.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Leve isto adiante',
          content:
            'No dia a dia: `status` + `diff` antes de commit; `stash` para troca urgente de contexto; `restore` só quando tem certeza; `reset --hard` quase nunca. Esse cuidado já te coloca acima de muita gente em estágio.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: stash no meio do carrinho',
          content:
            '**Cenário:** você está em `feature/cart` com arquivos pela metade. Surge a necessidade de corrigir um typo urgente no README da `main`.\n\n**Passo a passo:**\n\n1. Em `feature/cart`, rode `git status` e `git diff` para ver o que está pendente.\n2. Guarde: `git stash push -m "wip cart quantity"`\n3. Confirme working tree limpa: `git status`.\n4. `git switch main` → `git pull`.\n5. Corrija o typo no README, commit `docs: fix typo in setup section`, `git push`.\n6. Volte: `git switch feature/cart`.\n7. Recupere o trabalho: `git stash pop`.\n8. Resolva conflito de stash se aparecer (raro se não tocou nos mesmos arquivos).\n\n**Resultado esperado:** typo na main publicado; WIP do carrinho de volta na feature.\n\n**Erro comum:** `stash pop` e achar que “sumiu tudo” — rode `git stash list`; às vezes o pop falhou e o stash ainda está lá.\n\n**Checkpoint:** `git stash list` vazio (ou só stashes antigos que você conhece) e arquivos do carrinho presentes de novo.',
          code: [
            {
              language: 'bash',
              caption: 'Kit rápido do dia a dia',
              code: `git status
git diff
git stash push -m "wip cart quantity"
git switch main
# ... correção urgente ...
git switch feature/cart
git stash pop`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm1-l7-q1',
          type: ExerciseType.Quiz,
          question: 'Quando `git stash` é mais útil?',
          options: [
            {
              id: 'a',
              text: 'Para apagar o repositório remoto',
              correct: false,
            },
            {
              id: 'b',
              text: 'Para guardar mudanças locais temporariamente e trocar de contexto/branch',
              correct: true,
            },
            { id: 'c', text: 'Para instalar pacotes npm', correct: false },
            { id: 'd', text: 'Para criar o package.json', correct: false },
          ],
          explanation:
            'Stash guarda WIP local para você mudar de branch ou puxar atualizações com a árvore limpa.',
        },
        {
          id: 'm1-l7-c1',
          type: ExerciseType.Code,
          statement:
            'Qual comando descarta mudanças NÃO commitadas de um arquivo chamado README.md? (forma moderna)',
          expectedAnswer: 'git restore README.md',
          hint: 'Cuidado: isso joga fora alterações locais daquele arquivo.',
          solution:
            'git restore README.md\n\nDescarta mudanças locais não commitadas desse arquivo.',
        },
        {
          id: 'm1-l7-p1',
          type: ExerciseType.Proposed,
          statement:
            'Pratique o fluxo stash: comece uma edição fictícia na feature, faça stash, troque para main, volte e dê stash pop. Anote no docs o comando que você usou e quando usaria `reset --hard` (e por que quase nunca).',
          checklist: [
            'Fluxo stash praticado',
            'Nota sobre reset --hard escrita',
            'Milestone M1: repo com PR mergeado revisado',
          ],
        },
      ],
      references: [
        {
          label: 'git-scm — git stash',
          url: 'https://git-scm.com/docs/git-stash',
          source: ReferenceSource.Git,
        },
        {
          label: 'git-scm — git restore',
          url: 'https://git-scm.com/docs/git-restore',
          source: ReferenceSource.Git,
        },
        {
          label: 'Pro Git — Rewriting History (noção)',
          url: 'https://git-scm.com/book/pt-br/v2/Ferramentas-do-Git-Reescrevendo-o-Hist%C3%B3rico',
          source: ReferenceSource.Git,
        },
      ],
    },
  ],
}
