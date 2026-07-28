# DFL Base de Ensino

Aplicação de ensino progressivo (teoria + prática), alinhada ao mercado: **Git/GitHub → HTML/CSS/JS → TypeScript → React → Tailwind/shadcn → react-query → Supabase**.

Os exemplos práticos evoluem a **Estante** — e-commerce de livros fictício — módulo a módulo, até o projeto integrador de portfólio.

Planejamento em [`docs/`](./docs/).

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço indicado no terminal (geralmente `http://localhost:5173`).

## Scripts

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor local |
| `npm run build` | Build de produção |
| `npm run preview` | Preview do build |
| `npm run lint` | Oxlint |

## Arquitetura

Camadas usadas na app (e ensinadas na trilha):

`data/` → `services/` → `hooks/` (react-query) → `pages/` + `components/`

Conteúdo estático tipado em TypeScript. Sem backend/login na app de ensino; Supabase é matéria de estudo.

## Documentação

- [`docs/01-resumo-do-pedido.md`](./docs/01-resumo-do-pedido.md)
- [`docs/02-trilha-de-conteudo.md`](./docs/02-trilha-de-conteudo.md)
- [`docs/03-planejamento-do-projeto.md`](./docs/03-planejamento-do-projeto.md)
