import {
  CalloutVariant,
  ExerciseType,
  LessonLevel,
  ReferenceSource,
  SectionKind,
} from '@/enums/content'
import type { Module } from '@/types/content'

export const module02HtmlCss: Module = {
  id: 'm2',
  slug: 'html-css',
  order: 2,
  title: 'HTML & CSS',
  description:
    'A base visível da web — landing page semântica e responsiva da Estante, do HTML ao layout profissional.',
  milestone:
    'Landing page responsiva da Estante (HTML + CSS) versionada no GitHub com PR.',
  lessons: [
    {
      id: 'm2-l1',
      slug: 'html-semantico',
      order: 1,
      title: 'HTML semântico',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 25,
      summary:
        'Estrutura do documento e tags semânticas — o esqueleto da landing e da página de produto da Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Por que HTML ainda é o fundamento',
          content:
            '**HTML** (*HyperText Markup Language*) descreve a **estrutura** e o **significado** do conteúdo na página. CSS cuida da aparência; JavaScript, do comportamento. Sem HTML bem pensado, o CSS vira gambiarra e a acessibilidade/SEO sofrem.\n\nNo mercado, “HTML semântico” significa: usar a tag certa para o papel certo. Um botão é `<button>`, não uma `<div>` clicável. Um título de seção é `<h2>`, não um `<span>` grande. Leitores de tela, buscadores e seu eu do futuro agradecem.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Anatomia de um documento HTML',
          content:
            'Todo documento HTML5 começa com `<!DOCTYPE html>` e tem esta espinha dorsal:\n\n1. `<html lang="pt-BR">` — idioma da página (importante para acessibilidade).\n2. `<head>` — metadados: `charset`, `viewport`, `title`, links de CSS. O usuário quase não “vê” o head, mas o navegador precisa dele.\n3. `<body>` — tudo que aparece na tela.\n\nDentro do `body`, as tags semânticas mais usadas em sites reais:\n\n- `<header>` — topo (logo, navegação).\n- `<nav>` — bloco de links de navegação.\n- `<main>` — conteúdo principal **único** da página.\n- `<section>` — seção temática (ex.: “Destaques da semana”).\n- `<article>` — conteúdo autocontido (ex.: um card de livro que faria sentido sozinho).\n- `<aside>` — conteúdo complementar (filtros, promo lateral).\n- `<footer>` — rodapé (contato, links legais).\n\n**Hierarquia de títulos:** um `<h1>` por página (o tema principal). Depois `h2`, `h3`… sem pular níveis por estética.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Leve isto adiante',
          content:
            'Semântica ≠ “fica bonito”. Semântica = significado. Você pode deixar feio de propósito e ainda assim ter HTML excelente. O visual vem no CSS (próximas lições).',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: esqueleto da landing',
          content:
            '**Cenário:** na branch `feature/landing`, vamos criar o HTML da home da Estante — ainda sem CSS caprichado.\n\n**Pré-requisitos:** pasta `estante` no VS Code; Git ok (Módulo 1).\n\n**Passo a passo:**\n\n1. Crie (se ainda não existe) a pasta `estante/web/`.\n2. Crie o arquivo `estante/web/index.html`.\n3. Cole a estrutura do bloco de código abaixo (ou digite — digitar fixa melhor).\n4. Abra o arquivo no navegador (clique direito → Open with Live Server, ou arraste o arquivo para o Chrome).\n5. Inspecione com F12: confira se existe só um `h1` e se `header` / `main` / `footer` aparecem na árvore.\n6. Commit na feature: `git add web/index.html` e `git commit -m "feat: add semantic landing skeleton for Estante"`.\n\n**Resultado esperado:** página simples com logo textual “Estante”, menu, hero, seção de destaques e rodapé — feia ou crua, mas **estruturada**.\n\n**Se der errado:**\n\n- Página em branco → confira se salvou como `.html` e se o `body` tem conteúdo.\n- Acentos quebrados → falta `<meta charset="UTF-8">` no `head`.\n\n**Checkpoint:** no DevTools, a árvore mostra `header > nav`, depois `main`, depois `footer`.',
          code: [
            {
              language: 'html',
              caption: 'web/index.html — esqueleto semântico da landing',
              code: `<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Estante — livros com história</title>
  </head>
  <body>
    <header>
      <p>Estante</p>
      <nav aria-label="Principal">
        <a href="#destaques">Destaques</a>
        <a href="#catalogo">Catálogo</a>
        <a href="#contato">Contato</a>
      </nav>
    </header>

    <main>
      <section aria-labelledby="hero-title">
        <h1 id="hero-title">Livros selecionados para a sua próxima leitura</h1>
        <p>Catálogo curado, filtros simples e checkout sem drama.</p>
        <a href="#catalogo">Ver catálogo</a>
      </section>

      <section id="destaques" aria-labelledby="destaques-title">
        <h2 id="destaques-title">Destaques da semana</h2>
        <article>
          <h3>O Nome do Vento</h3>
          <p>Ficção · Patrick Rothfuss</p>
        </article>
        <article>
          <h3>Clean Code</h3>
          <p>Técnica · Robert C. Martin</p>
        </article>
      </section>
    </main>

    <footer id="contato">
      <p>Estante — e-commerce de livros (projeto de aprendizado).</p>
    </footer>
  </body>
</html>`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm2-l1-q1',
          type: ExerciseType.Quiz,
          question: 'Quantos elementos `<h1>` uma página da Estante deve ter, em geral?',
          options: [
            { id: 'a', text: 'Quantos quiser, um por seção', correct: false },
            { id: 'b', text: 'Um por página, representando o tema principal', correct: true },
            { id: 'c', text: 'Nenhum — h1 é obsoleto', correct: false },
            { id: 'd', text: 'Só dentro do footer', correct: false },
          ],
          explanation:
            'Boas práticas: um h1 por página. Seções usam h2, h3… na hierarquia correta.',
        },
        {
          id: 'm2-l1-q2',
          type: ExerciseType.Quiz,
          question: 'Qual tag é a mais adequada para o conteúdo principal único da landing?',
          options: [
            { id: 'a', text: '<div id="content">', correct: false },
            { id: 'b', text: '<main>', correct: true },
            { id: 'c', text: '<span>', correct: false },
            { id: 'd', text: '<head>', correct: false },
          ],
          explanation:
            '<main> marca o conteúdo principal. Div não carrega significado semântico.',
        },
        {
          id: 'm2-l1-p1',
          type: ExerciseType.Proposed,
          statement:
            'Além da landing, crie `web/produto.html` com HTML semântico de uma página de produto: nome do livro (h1), autor, preço, sinopse (`article` ou `section`) e um link “Voltar ao catálogo”. Commit na `feature/landing`.',
          checklist: [
            'produto.html criado com semântica clara',
            'Um único h1 (nome do livro)',
            'Commit feito na feature',
          ],
        },
      ],
      references: [
        {
          label: 'MDN — HTML: estrutura básica',
          url: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Getting_started/Your_first_website/Creating_the_content',
          source: ReferenceSource.MDN,
        },
        {
          label: 'MDN — HTML elements reference',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/HTML/Reference/Elements',
          source: ReferenceSource.MDN,
        },
      ],
    },
    {
      id: 'm2-l2',
      slug: 'formularios-e-midia',
      order: 2,
      title: 'Formulários e mídia',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 25,
      summary:
        'form, input, label, img — busca/newsletter e capas de livros na Estante.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Formulários: o contrato com o usuário',
          content:
            'Quase todo produto web coleta dados: busca, login, checkout, newsletter. Em HTML, isso passa por `<form>`, controles (`<input>`, `<select>`, `<textarea>`, `<button>`) e **`<label>`** associado.\n\n**Por que label importa:** clicar no texto foca o campo; leitores de tela anunciam o propósito do input. Associe com `for="id-do-input"` igual ao `id` do campo.\n\n**Tipos de input úteis na Estante:**\n\n- `type="search"` ou `text` — busca de livros.\n- `type="email"` — newsletter / cadastro.\n- `type="number"` — quantidade no carrinho.\n- `type="submit"` (ou `<button type="submit">`) — envia o formulário.\n\n**Validação nativa:** atributos como `required`, `minlength`, `type="email"` já bloqueiam envio inválido no browser — ótimo ponto de partida antes de validar com JS/React.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Imagens e mídia acessível',
          content:
            '`<img src="..." alt="...">` exibe a capa do livro.\n\n- **`src`:** caminho ou URL da imagem.\n- **`alt`:** texto alternativo. Descreva a imagem se ela informa algo (“Capa do livro Clean Code”). Se for só decoração, `alt=""` (vazio).\n- **`width` / `height`:** ajudam a reservar espaço e reduzir “pulo” de layout (CLS).\n\nNunca use texto importante só dentro da imagem — buscadores e leitores de tela precisam do HTML.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Dica de mercado',
          content:
            'Botão dentro de form: prefira `<button type="submit">Buscar</button>`. Se o botão só dispara JS sem enviar form, use `type="button"` para não recarregar a página sem querer.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: busca + capa no destaque',
          content:
            '**Cenário:** enriquecer a landing com busca (newsletter/busca de livros) e uma capa ilustrativa no primeiro destaque.\n\n**Pré-requisitos:** `web/index.html` da lição anterior.\n\n**Passo a passo:**\n\n1. Abra `web/index.html`.\n2. Dentro do `header` (ou no hero), adicione um `<form role="search">` com label + input + botão, como no bloco abaixo.\n3. No primeiro `<article>` de destaques, adicione um `<img>` com `alt` descritivo. Pode usar um placeholder (ex.: https://placehold.co/200x280) enquanto não tem capa real.\n4. No final do `main`, adicione um form de newsletter com `input type="email"` e `required`.\n5. Salve e recarregue o navegador.\n6. Teste: deixe o e-mail vazio e clique em assinar — o browser deve barrar o envio.\n7. Commit: `feat: add search and newsletter forms to landing`.\n\n**Resultado esperado:** formulários usáveis; validação nativa do e-mail; imagem com alt.\n\n**Se der errado:**\n\n- Clicar no texto do label não foca o campo → `for` e `id` não batem.\n- Página recarrega e “some” tudo → o form fez GET/POST sem action tratada; por enquanto é normal. Depois o JS/`preventDefault` controla isso (Módulo 4).\n\n**Checkpoint:** inspecione o input de e-mail e confirme os atributos `type="email"` e `required`.',
          code: [
            {
              language: 'html',
              caption: 'Trechos para colar na landing',
              code: `<!-- Busca no header -->
<form role="search" action="#" method="get">
  <label for="busca-livros">Buscar livros</label>
  <input id="busca-livros" name="q" type="search" placeholder="Título, autor..." />
  <button type="submit">Buscar</button>
</form>

<!-- Dentro do article de destaque -->
<img
  src="https://placehold.co/200x280"
  width="200"
  height="280"
  alt="Capa do livro O Nome do Vento"
/>

<!-- Newsletter -->
<form action="#" method="post">
  <label for="email-newsletter">Receba lançamentos da Estante</label>
  <input id="email-newsletter" name="email" type="email" required placeholder="voce@email.com" />
  <button type="submit">Assinar</button>
</form>`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm2-l2-q1',
          type: ExerciseType.Quiz,
          question: 'Por que associar `<label for="...">` ao `id` do input?',
          options: [
            { id: 'a', text: 'Só para mudar a cor do texto', correct: false },
            {
              id: 'b',
              text: 'Para acessibilidade e para focar o campo ao clicar no texto',
              correct: true,
            },
            { id: 'c', text: 'Porque o HTML5 obriga em todo site', correct: false },
            { id: 'd', text: 'Para o Git entender o formulário', correct: false },
          ],
          explanation:
            'Label associado melhora UX e acessibilidade. Não tem relação com Git nem com cor.',
        },
        {
          id: 'm2-l2-c1',
          type: ExerciseType.Code,
          statement:
            'Qual atributo do <img> descreve a imagem para leitores de tela e quando a imagem não carrega?',
          expectedAnswer: 'alt',
          hint: 'Três letras.',
          solution: 'alt\n\nTexto alternativo da imagem.',
        },
        {
          id: 'm2-l2-p1',
          type: ExerciseType.Proposed,
          statement:
            'Em `produto.html`, adicione: imagem da capa com alt, um form “Adicionar ao carrinho” com `input type="number"` (min=1, value=1) e botão submit. Commit.',
          checklist: [
            'Capa com alt descritivo',
            'Form de quantidade no produto',
            'Commit na feature',
          ],
        },
      ],
      references: [
        {
          label: 'MDN — HTML forms',
          url: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Extensions/Forms',
          source: ReferenceSource.MDN,
        },
        {
          label: 'MDN — img',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/HTML/Reference/Elements/img',
          source: ReferenceSource.MDN,
        },
      ],
    },
    {
      id: 'm2-l3',
      slug: 'css-box-model',
      order: 3,
      title: 'CSS: seletores e box model',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 28,
      summary:
        'Seletores, especificidade e box model — espaçamento dos cards de livro alinhado ao layout.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'CSS: separar conteúdo de aparência',
          content:
            '**CSS** (*Cascading Style Sheets*) descreve apresentação: cores, tipografia, espaçamento, layout. A cascata decide qual regra vence quando várias se aplicam (origem, especificidade, ordem).\n\n**Seletores essenciais:**\n\n- `elemento` — `p { ... }` todos os parágrafos.\n- `.classe` — `.book-card { ... }` (reutilizável).\n- `#id` — `#destaques { ... }` (único na página; use com moderação).\n- Combinadores — `header nav a` (links dentro do nav do header).\n\n**Boas práticas iniciais:** prefira classes a ids para estilo; nomes legíveis (`.book-card`, `.site-header`).',
        },
        {
          kind: SectionKind.Theory,
          title: 'Box model: o coração do espaçamento',
          content:
            'Todo elemento é uma caixa com:\n\n1. **content** — o conteúdo (texto, imagem).\n2. **padding** — espaço interno (entre conteúdo e borda).\n3. **border** — borda.\n4. **margin** — espaço externo (entre esta caixa e as vizinhas).\n\nPor padrão, `width` costuma ser a largura do **content**. Com `box-sizing: border-box` (padrão moderno recomendado), `width` inclui padding + border — muito mais previsível ao montar cards.\n\n**Unidades comuns:** `px` (fixo), `rem` (relativo ao root — ótimo para tipografia acessível), `%` (relativo ao pai), `em` (relativo ao elemento).',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Erro clássico',
          content:
            '“O card não cabe na linha” muitas vezes é width 300px + padding 20px + border, somando mais que o esperado. Ative `box-sizing: border-box` no CSS global e meça no DevTools (aba Computed).',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: primeiro CSS dos cards',
          content:
            '**Cenário:** deixar a landing legível — tipografia base, header com respiro e cards de livro com padding/borda.\n\n**Passo a passo:**\n\n1. Crie `estante/web/styles.css`.\n2. No `index.html`, dentro do `<head>`, adicione: `<link rel="stylesheet" href="styles.css" />`.\n3. Cole o CSS do bloco abaixo em `styles.css`.\n4. No HTML, adicione classes: `class="site-header"` no header, `class="book-card"` em cada `article` de destaque, `class="hero"` na seção do h1.\n5. Recarregue o navegador (Ctrl+F5 se cachear).\n6. Abra DevTools → selecione um `.book-card` → veja padding/margin no diagrama do box model.\n7. Commit: `style: add base box model styles for landing cards`.\n\n**Resultado esperado:** página com fonte mais agradável, cards com borda e espaçamento interno.\n\n**Se der errado:**\n\n- CSS não aplica → caminho do `href` errado (arquivo precisa estar ao lado do HTML ou ajuste o path).\n- Só um card estilizado → faltou a classe nos outros articles.\n\n**Checkpoint:** no DevTools, `.book-card` mostra padding 16px e `box-sizing: border-box`.',
          code: [
            {
              language: 'css',
              caption: 'styles.css — base + box model',
              code: `*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  line-height: 1.5;
  color: #1c1917;
  background: #fafaf9;
}

.site-header {
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #e7e5e4;
  background: #fff;
}

.hero {
  padding: 2.5rem 1.5rem;
}

.book-card {
  width: 220px;
  padding: 16px;
  margin: 0.75rem;
  border: 1px solid #d6d3d1;
  border-radius: 8px;
  background: #fff;
}

.book-card img {
  max-width: 100%;
  height: auto;
  display: block;
}`,
            },
          ],
        },
        {
          kind: SectionKind.Integration,
          title: 'Integrando o que você já sabe — HTML encontra o CSS',
          integrates: ['HTML', 'CSS'],
          content:
            'Até a lição de HTML, a Estante tinha **estrutura** (header, main, articles). Agora o CSS dá **aparência** — e as duas peças só funcionam juntas.\n\n**O que veio de cada lado:**\n\n- **HTML:** tags semânticas + `class="book-card"` / `class="site-header"` (ganchos para o CSS).\n- **CSS:** seletores `.book-card`, box model, tipografia — regras que “pescam” essas classes.\n- **A ponte:** `<link rel="stylesheet" href="styles.css" />` no `<head>` do HTML.\n\n**Passo a passo de verificação (faça agora):**\n\n1. Abra `web/index.html` e localize o `<link rel="stylesheet" ...>`.\n2. Confirme que cada card de destaque tem `class="book-card"`.\n3. Abra `web/styles.css` e localize `.book-card { ... }`.\n4. No navegador, remova temporariamente o `<link>` (ou comente), salve e recarregue — a página volta a ficar “crua”.\n5. Recoloque o `<link>`, recarregue — o visual volta. Isso é a integração na prática.\n\n**Checkpoint:** você explica em uma frase: “O HTML marca; o CSS decora via classes e o link conecta os arquivos.”',
          code: [
            {
              language: 'html',
              caption: 'A ponte no head do index.html',
              code: `<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Estante — livros com história</title>
  <link rel="stylesheet" href="styles.css" />
</head>`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm2-l3-q1',
          type: ExerciseType.Quiz,
          question: 'Com `box-sizing: border-box`, a `width` de um card inclui…',
          options: [
            { id: 'a', text: 'Somente o conteúdo, nunca padding', correct: false },
            {
              id: 'b',
              text: 'Conteúdo + padding + border (mais previsível no layout)',
              correct: true,
            },
            { id: 'c', text: 'Somente a margin', correct: false },
            { id: 'd', text: 'Nada — width é ignorado', correct: false },
          ],
          explanation:
            'border-box faz a largura incluir padding e border. Margin continua fora.',
        },
        {
          id: 'm2-l3-c1',
          type: ExerciseType.Code,
          statement:
            'Em CSS, qual símbolo seleciona uma classe chamada book-card? Digite o seletor completo.',
          expectedAnswer: '.book-card',
          hint: 'Classes começam com ponto.',
          solution: '.book-card\n\nO ponto indica seletor de classe.',
        },
        {
          id: 'm2-l3-p1',
          type: ExerciseType.Proposed,
          statement:
            'Estilize `produto.html` com o mesmo `styles.css` (ou `produto.css` importando ideias iguais): preço em destaque, padding generoso, borda no bloco da capa. Commit.',
          checklist: [
            'CSS linkado na página de produto',
            'Box model visível (padding/borda)',
            'Commit feito',
          ],
        },
      ],
      references: [
        {
          label: 'MDN — Cascading and inheritance',
          url: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/Styling_basics/Cascade_and_inheritance',
          source: ReferenceSource.MDN,
        },
        {
          label: 'MDN — Box model',
          url: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/Styling_basics/Box_model',
          source: ReferenceSource.MDN,
        },
      ],
    },
    {
      id: 'm2-l4',
      slug: 'flexbox',
      order: 4,
      title: 'Layout com Flexbox',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 28,
      summary:
        'display:flex, eixos e gap — navbar da Estante e fileira de cards em destaque.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Flexbox: alinhar em uma dimensão',
          content:
            '**Flexbox** é um modelo de layout para distribuir itens em uma **linha** ou **coluna**. Ideal para navbar, alinhamento vertical, fileiras de cards e espaçamento consistente.\n\nConceitos-chave:\n\n- **Container flex:** `display: flex` no pai.\n- **Eixo principal** (*main axis*): direção dos itens (`flex-direction: row` padrão, ou `column`).\n- **Eixo cruzado** (*cross axis*): perpendicular ao principal.\n- **`justify-content`:** distribuição no eixo principal (ex.: `space-between` no header).\n- **`align-items`:** alinhamento no eixo cruzado (ex.: `center` para centralizar verticalmente).\n- **`gap`:** espaço entre itens (melhor que margin improvisada na maioria dos casos).\n- **`flex-wrap: wrap`:** permite quebrar linha quando não cabe.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Concept,
          title: 'Flex vs Grid (prévia)',
          content:
            'Flex brilha em **1 dimensão** (uma linha/coluna de componentes). Grid brilha em **2 dimensões** (linhas e colunas ao mesmo tempo) — próxima lição. Na Estante: header com Flex; grade do catálogo com Grid.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: header e destaques em Flex',
          content:
            '**Cenário:** logo à esquerda, links à direita; cards de destaque em fileira com gap.\n\n**Passo a passo:**\n\n1. No HTML do header, envolva logo + nav em um container se precisar (ou aplique flex direto no `header.site-header`).\n2. No CSS, adicione as regras do bloco abaixo.\n3. Envolva os `article.book-card` em um `<div class="book-row">` dentro da seção destaques.\n4. Recarregue e redimensione a janela: com `flex-wrap`, os cards quebram linha.\n5. No DevTools, altere ao vivo `justify-content` para `center` / `space-between` e observe.\n6. Commit: `style: layout header and highlights with flexbox`.\n\n**Resultado esperado:** header em duas pontas; cards lado a lado com espaçamento uniforme.\n\n**Se der errado:**\n\n- Itens empilhados → `flex-direction` acidentalmente `column`, ou display flex no elemento errado.\n- Nav não vai para a direita → falta `justify-content: space-between` ou o nav não está no mesmo flex container que o logo.\n\n**Checkpoint:** o logo e o `nav` ficam na mesma linha em desktop; há gap visível entre cards.',
          code: [
            {
              language: 'css',
              caption: 'Trechos Flexbox para a Estante',
              code: `.site-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.site-header nav {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.book-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 0 1.5rem 2rem;
}

.book-card {
  margin: 0; /* gap do pai cuida do espaçamento */
}`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm2-l4-q1',
          type: ExerciseType.Quiz,
          question: 'Qual propriedade define o espaçamento entre itens de um flex container de forma limpa?',
          options: [
            { id: 'a', text: 'z-index', correct: false },
            { id: 'b', text: 'gap', correct: true },
            { id: 'c', text: 'float', correct: false },
            { id: 'd', text: 'position: absolute', correct: false },
          ],
          explanation:
            '`gap` controla o espaço entre itens flex/grid sem gambiarra de margin.',
        },
        {
          id: 'm2-l4-c1',
          type: ExerciseType.Code,
          statement:
            'Qual declaração CSS transforma um elemento em flex container? Digite propriedade e valor.',
          expectedAnswer: 'display: flex',
          hint: 'Duas palavras separadas por dois-pontos.',
          solution: 'display: flex\n\nAtiva o contexto flexbox no container.',
        },
        {
          id: 'm2-l4-p1',
          type: ExerciseType.Proposed,
          statement:
            'No `produto.html`, use Flexbox para alinhar capa + infos lado a lado em desktop (`display:flex; gap`). Commit com mensagem `style:`.',
          checklist: [
            'Capa e info lado a lado com flex',
            'gap utilizado',
            'Commit feito',
          ],
        },
      ],
      references: [
        {
          label: 'MDN — Flexbox',
          url: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/CSS_layout/Flexbox',
          source: ReferenceSource.MDN,
        },
        {
          label: 'MDN — CSS flexible box layout',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/CSS_flexible_box_layout',
          source: ReferenceSource.MDN,
        },
      ],
    },
    {
      id: 'm2-l5',
      slug: 'grid',
      order: 5,
      title: 'Layout com Grid',
      level: LessonLevel.Fundamentals,
      estimatedMinutes: 28,
      summary:
        'display:grid, colunas e áreas — catálogo da Estante com filtros + grade de livros.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Grid: duas dimensões com controle',
          content:
            '**CSS Grid** organiza o layout em **linhas e colunas** ao mesmo tempo. Perfeito para a página de catálogo: sidebar de filtros à esquerda, grade de livros à direita; ou um mosaico de cards.\n\nIdeias centrais:\n\n- Container: `display: grid`.\n- `grid-template-columns`: define colunas — ex.: `200px 1fr` (filtros fixos + área fluida) ou `repeat(auto-fill, minmax(200px, 1fr))` (cards responsivos automáticos).\n- `gap`: espaçamento entre células.\n- `grid-template-areas` (opcional): nomeia regiões (`"sidebar content"`) para ler o layout como um mapa.\n\n**`fr` (fraction):** unidade que divide o espaço livre. `1fr 2fr` = segundo track fica com o dobro do espaço restante do primeiro.',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Tip,
          title: 'Quando usar Grid vs Flex',
          content:
            'Pergunte: “preciso controlar linha **e** coluna juntos?” → Grid. “Só uma fileira/coluna de itens?” → Flex. Muitos layouts misturam os dois (página em Grid, navbar interna em Flex).',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: esqueleto do catálogo em Grid',
          content:
            '**Cenário:** criar `web/catalogo.html` com filtros + grade — ainda com conteúdo estático.\n\n**Passo a passo:**\n\n1. Crie `web/catalogo.html` com header simples, `main` e link para o mesmo `styles.css`.\n2. Dentro do `main`, use a estrutura do bloco HTML abaixo (`catalog-layout`, `filters`, `book-grid`).\n3. Adicione as regras CSS de Grid do segundo bloco em `styles.css`.\n4. Coloque 4–6 `article.book-card` dentro de `.book-grid`.\n5. Abra no navegador: filtros à esquerda, cards em grade à direita (em telas largas).\n6. No DevTools, ative a sobreposição de Grid (ícone no inspetor) para ver as linhas.\n7. Commit: `feat: add catalog page layout with css grid`.\n\n**Resultado esperado:** layout de catálogo reconhecível como loja.\n\n**Se der errado:**\n\n- Tudo empilhado → falta `display: grid` no pai, ou colunas não definidas.\n- Cards esticados demais → ajuste `minmax(180px, 1fr)` / largura do card.\n\n**Checkpoint:** com a janela larga, você vê duas colunas principais (filtros | livros) e os livros em múltiplas colunas internas.',
          code: [
            {
              language: 'html',
              caption: 'Estrutura do catálogo',
              code: `<main class="catalog-layout">
  <aside class="filters" aria-label="Filtros">
    <h2>Filtros</h2>
    <p>Categoria</p>
    <ul>
      <li>Ficção</li>
      <li>Técnica</li>
      <li>Infantil</li>
    </ul>
  </aside>

  <section class="book-grid" aria-label="Livros">
    <article class="book-card"><h3>Livro A</h3></article>
    <article class="book-card"><h3>Livro B</h3></article>
    <article class="book-card"><h3>Livro C</h3></article>
    <article class="book-card"><h3>Livro D</h3></article>
  </section>
</main>`,
            },
            {
              language: 'css',
              caption: 'Grid do catálogo',
              code: `.catalog-layout {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 1.5rem;
  padding: 1.5rem;
  align-items: start;
}

.book-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1rem;
}

.filters {
  padding: 1rem;
  border: 1px solid #d6d3d1;
  border-radius: 8px;
  background: #fff;
}`,
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'm2-l5-q1',
          type: ExerciseType.Quiz,
          question: 'O que a unidade `fr` representa no CSS Grid?',
          options: [
            { id: 'a', text: 'Frames por segundo da animação', correct: false },
            {
              id: 'b',
              text: 'Fração do espaço livre disponível no container',
              correct: true,
            },
            { id: 'c', text: 'Tamanho fixo igual a 1rem', correct: false },
            { id: 'd', text: 'Forçar float nos filhos', correct: false },
          ],
          explanation:
            '`fr` divide o espaço livre entre tracks. Não é o mesmo que rem nem FPS.',
        },
        {
          id: 'm2-l5-c1',
          type: ExerciseType.Code,
          statement:
            'Qual declaração ativa o CSS Grid no container? Digite propriedade e valor.',
          expectedAnswer: 'display: grid',
          hint: 'Parecido com flex, mas grid.',
          solution: 'display: grid\n\nCria um grid formatting context.',
        },
        {
          id: 'm2-l5-p1',
          type: ExerciseType.Proposed,
          statement:
            'Preencha o catálogo com pelo menos 6 livros fictícios (título + categoria) alinhados ao `docs/ideias.md`. Abra um PR descrevendo o layout Grid.',
          checklist: [
            '6+ cards no book-grid',
            'Layout filtros + grade funcionando',
            'PR aberto ou atualizado',
          ],
        },
      ],
      references: [
        {
          label: 'MDN — CSS Grid layout',
          url: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/CSS_layout/Grids',
          source: ReferenceSource.MDN,
        },
        {
          label: 'MDN — grid-template-columns',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/Reference/Properties/grid-template-columns',
          source: ReferenceSource.MDN,
        },
      ],
    },
    {
      id: 'm2-l6',
      slug: 'responsividade',
      order: 6,
      title: 'Responsividade',
      level: LessonLevel.Intermediate,
      estimatedMinutes: 28,
      summary:
        'Mobile-first, viewport e media queries — Estante usável no celular e no desktop.',
      sections: [
        {
          kind: SectionKind.Theory,
          title: 'Por que responsivo é requisito, não extra',
          content:
            'Boa parte do tráfego web é mobile. Empresas esperam que a Estante (e qualquer produto) funcione em telas estreitas **sem** esconder conteúdo crítico ou exigir scroll horizontal acidental.\n\nPilares:\n\n1. **Viewport meta tag** — já colocamos: `width=device-width, initial-scale=1`. Sem isso, o mobile “finge” ser desktop e só dá zoom.\n2. **Layouts fluidos** — `%`, `fr`, `minmax`, `max-width: 100%` em imagens.\n3. **Media queries** — regras que só valem a partir de (ou até) uma largura: `@media (min-width: 768px) { ... }`.\n4. **Mobile-first:** escreva o CSS base para telas pequenas; acrescente complexidade com `min-width`. É o padrão de mercado e combina com Tailwind depois.',
        },
        {
          kind: SectionKind.Theory,
          title: 'Breakpoints sem drama',
          content:
            'Não existe número mágico único, mas faixas comuns:\n\n- até ~640px — mobile\n- ~768px — tablet\n- ~1024px+ — desktop\n\nO importante: escolha breakpoints quando o layout **quebra visualmente**, não por dispositivo específico. No catálogo da Estante, o ponto crítico é: filtros em cima (mobile) vs ao lado (desktop).',
        },
        {
          kind: SectionKind.Callout,
          calloutVariant: CalloutVariant.Warning,
          title: 'Atenção',
          content:
            'Testar só redimensionando a janela do desktop ajuda, mas também use o modo responsivo do DevTools (Ctrl+Shift+M) e, se puder, um celular real. Toque e hover são experiências diferentes.',
        },
        {
          kind: SectionKind.RealExample,
          title: 'Exemplo real — Estante: catálogo mobile-first',
          content:
            '**Cenário:** no mobile, filtros empilham acima da grade; no desktop, voltam ao lado.\n\n**Passo a passo:**\n\n1. Abra `styles.css` e **substitua** a regra fixa `.catalog-layout { grid-template-columns: 220px 1fr; }` pela abordagem mobile-first do bloco abaixo.\n2. Garanta que imagens têm `max-width: 100%`.\n3. No header, permita wrap (`flex-wrap`) para links não estourarem a tela.\n4. Abra DevTools → Toggle device toolbar → iPhone/Pixel.\n5. Confira: sem scroll horizontal; filtros legíveis; cards empilhados/grade adaptada.\n6. Volte para largura desktop e confira duas colunas no catálogo.\n7. Commit: `style: make Estante landing and catalog responsive`.\n8. Abra/atualize o PR da landing e descreva os breakpoints testados.\n\n**Resultado esperado:** mesma HTML, layouts diferentes por largura — milestone do Módulo 2.\n\n**Se der errado:**\n\n- Media query “não pega” → sintaxe do `@media`, ou regra mais específica sobrescrevendo depois.\n- Ainda tem scroll horizontal → algum width fixo grande; inspecione o elemento que ultrapassa.\n\n**Checkpoint:** em 375px e em 1200px de largura, a Estante permanece usável sem zoom manual.',
          code: [
            {
              language: 'css',
              caption: 'Catálogo responsivo (mobile-first)',
              code: `.catalog-layout {
  display: grid;
  grid-template-columns: 1fr; /* mobile: tudo empilhado */
  gap: 1.5rem;
  padding: 1.5rem;
}

@media (min-width: 768px) {
  .catalog-layout {
    grid-template-columns: 220px 1fr; /* tablet/desktop */
  }
}

img {
  max-width: 100%;
  height: auto;
}

.site-header {
  flex-wrap: wrap;
}`,
            },
          ],
        },
        {
          kind: SectionKind.Integration,
          title: 'Integrando o que você já sabe — a Estante visual completa',
          integrates: ['HTML', 'CSS', 'Flexbox', 'Grid', 'Responsivo'],
          content:
            'No fim do Módulo 2, a Estante já é um **site estático de verdade**: semântica + formulários + layout + responsividade.\n\n**Mapa do que cada peça faz agora:**\n\n1. **HTML** — `index.html` / `catalogo.html` / `produto.html` com header, main, forms, imgs.\n2. **CSS base** — tipografia, cores, box model nos cards.\n3. **Flexbox** — header e fileiras de destaque.\n4. **Grid** — catálogo (filtros + grade).\n5. **Media queries** — o mesmo HTML se adapta ao celular e ao desktop.\n\n**Passo a passo de “tour da loja”:**\n\n1. Abra `web/index.html` no navegador (desktop).\n2. Clique até o catálogo (`catalogo.html`) e confira filtros + grade.\n3. Abra DevTools (Ctrl+Shift+M) em ~375px — filtros empilham; sem scroll horizontal feio.\n4. Inspecione um elemento e diga em voz alta: “isso é HTML” / “isso é regra CSS”.\n5. Olhe o PR/commits: a evolução deve contar a história HTML → CSS → layout → responsivo.\n\n**O que ainda falta (próximos módulos):** JavaScript para filtrar de verdade, reagir a cliques no carrinho e, depois, React. A ponte HTML+CSS+JS virá com um bloco de integração dedicado quando o JS entrar.\n\n**Checkpoint (milestone M2):** outro aluno clona o repo, abre `web/index.html` e reconhece uma landing de e-commerce de livros responsiva — sem precisar de build.',
        },
      ],
      exercises: [
        {
          id: 'm2-l6-q1',
          type: ExerciseType.Quiz,
          question: 'O que significa abordar CSS “mobile-first”?',
          options: [
            { id: 'a', text: 'Ignorar o desktop completamente', correct: false },
            {
              id: 'b',
              text: 'Estilizar primeiro o layout estreito e enriquecer com min-width',
              correct: true,
            },
            { id: 'c', text: 'Usar apenas pixels fixos', correct: false },
            { id: 'd', text: 'Proibir media queries', correct: false },
          ],
          explanation:
            'Mobile-first = base mobile + incrementos com min-width. Desktop continua essencial.',
        },
        {
          id: 'm2-l6-c1',
          type: ExerciseType.Code,
          statement:
            'Complete a media query para telas a partir de 768px: @media (_____: 768px)',
          expectedAnswer: 'min-width',
          hint: 'Mobile-first usa o mínimo de largura.',
          solution: 'min-width\n\n@media (min-width: 768px) { ... }',
        },
        {
          id: 'm2-l6-p1',
          type: ExerciseType.Proposed,
          statement:
            'Finalize o milestone M2: landing + catálogo responsivos, prints (desktop e mobile) na pasta `docs/screenshots/` ou no README, PR mergeado na main. Atualize o README com “Como abrir: abra web/index.html”.',
          checklist: [
            'Landing e catálogo responsivos',
            'Evidência visual (print ou GIFs)',
            'PR mergeado',
            'README com instrução de abertura',
          ],
        },
      ],
      references: [
        {
          label: 'MDN — Responsive design',
          url: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/CSS_layout/Responsive_Design',
          source: ReferenceSource.MDN,
        },
        {
          label: 'MDN — Using media queries',
          url: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/CSS_media_queries/Using_media_queries',
          source: ReferenceSource.MDN,
        },
      ],
    },
  ],
}
