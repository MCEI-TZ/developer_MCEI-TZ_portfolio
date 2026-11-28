# MCEI-TZ — Developer Portfolio

Personal portfolio for a backend engineer. Built with Nuxt 4, Vue 3, TypeScript,
Tailwind CSS 4 and Nuxt UI 4.

> **Status:** Phase 0 — foundation. The interface and professional content are not final.

## Requirements

- Node.js 24 (see `.nvmrc`)
- pnpm 11 (declared in `package.json` via `packageManager`)

```bash
corepack enable
pnpm install
```

## Commands

| Command | Purpose |
|---|---|
| `pnpm dev` | Development server at `http://localhost:3000` |
| `pnpm build` | Production build |
| `pnpm preview` | Preview the production build |
| `pnpm lint` | ESLint |
| `pnpm lint:fix` | ESLint with automatic fixes |
| `pnpm typecheck` | Nuxt + Vue type checking |
| `pnpm clean` | Remove generated Nuxt artifacts |

## Stack

- **Framework:** Nuxt 4 (hybrid rendering, Nitro server)
- **UI:** Vue 3, Nuxt UI 4, Tailwind CSS 4
- **Language:** TypeScript
- **Quality:** ESLint, `vue-tsc`, GitHub Actions
- **Content (Phase 3):** Nuxt Content 3 + Zod
- **Testing (Phase 5):** Vitest, Playwright, axe
- **Deployment (Phase 6):** Vercel

No database, CMS, authentication or AI features are included at this stage.

## Structure

```text
app/                 Nuxt application (pages, layouts, components, styles)
public/              Static assets
docs/PROGRESS.md     Milestones and working memory
nuxt.config.ts       Nuxt configuration
pnpm-workspace.yaml  pnpm build allowlist
```

## Theme

Light and dark themes are both available. The initial preference follows the
operating system, with dark as the fallback. Design tokens live in
`app/assets/css/main.css`; semantic colors are configured in `app/app.config.ts`.

## Workflow

1. Create a branch from `main`.
2. Make the change and run `pnpm lint`, `pnpm typecheck` and `pnpm build`.
3. Open a pull request. CI must pass before merging.

See `docs/PROGRESS.md` for the phase plan and current status.

## License

MIT — see `LICENSE`.
