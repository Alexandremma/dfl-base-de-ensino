# Padrão de escrita das lições

> Guia interno para produzir conteúdo "diamante": teoria com embasamento + exemplos
> instrutivos da Estante + **pontes de integração** entre conhecimentos.
> Complementa a seção 3.4 de [`03-planejamento-do-projeto.md`](./03-planejamento-do-projeto.md).

## Estrutura mínima de uma lição completa

1. **2–4 seções de teoria** (contexto → conceitos principais → resumo/o que levar).
2. **1+ callouts** quando ajudar (conceito, dica ou atenção / erro comum).
3. **1 bloco de exemplo real — Estante** em formato **passo a passo** (nunca só "imagine que…").
4. **Exercícios** (quiz e/ou código + proposto no repo `estante`).
5. **Referências oficiais** (MDN, git-scm, react.dev, etc.).

Quando houver sinergia real com o que já foi ensinado, incluir também:

6. **1 bloco de integração** (`SectionKind.Integration`) — ver seção abaixo.

## Tom da teoria

- Didático e profissional, sem infantilizar.
- Definir o termo na primeira aparição: *branch (ramo)*; *commit (registro do histórico)*.
- Explicar o **porquê** antes do **como**.
- Cobrir o suficiente para a prática da própria lição — sem desviar para tópicos futuros.

## Tom do exemplo real

Usar sempre esta moldura mental:

1. **Cenário** — o que estamos fazendo na Estante e por quê.
2. **Pré-requisitos** — o que precisa estar aberto/instalado.
3. **Passos numerados** — um comando/ação por passo, com resultado esperado.
4. **Se der errado** — 1–3 erros comuns e como sair deles.
5. **Checkpoint** — como o aluno sabe que concluiu o exemplo.

## Bloco de integração (pontes entre conhecimentos)

Objetivo: o aluno ver **como os assuntos se conversam** na Estante — não caixas isoladas.

**Quando usar (só se houver sinergia real):**

| Momento típico | Integra |
|---|---|
| Após HTML + ao longo/fim do CSS | HTML + CSS (`<link>`, classes, landing com cara) |
| Ao chegar em JS / após DOM | HTML + CSS + JS (`<script>`, filtro ou carrinho) |
| React + UI | React + Tailwind/shadcn |
| Dados | service + react-query; React + Supabase client |

**Quando NÃO usar:** assuntos sem elo natural (ex.: RLS + Flexbox). Menos é mais.

**Como escrever o bloco:**

1. Título claro: “Integrando o que você já sabe”.
2. Campo `integrates`: lista curta de badges (`["HTML", "CSS"]`).
3. Lembre o que veio de cada lição anterior em 1–2 frases.
4. Passo a passo na Estante mostrando as peças **juntas**.
5. Checkpoint: o aluno aponta o que é HTML, o que é CSS, o que é JS (etc.).

No código da app: `kind: SectionKind.Integration` + `integrates?: string[]`.

## Checklist rápido antes de marcar a lição como pronta

- [ ] Um iniciante com lógica de programação entende a teoria sem precisar googlar o básico?
- [ ] O exemplo real dá para seguir no computador sem "adivinhar" o próximo passo?
- [ ] Há pelo menos um trecho da Estante (domínio de livros/carrinho/pedidos)?
- [ ] Se há sinergia com lições anteriores, existe bloco **Integration** explícito?
- [ ] Exercícios cobrem teoria + prática?
- [ ] Links oficiais estão corretos?
