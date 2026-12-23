# Death Arc Studio

Portfolio site for Death Arc Studio — an independent game studio making arcade, strategy and tower-defense games. The site presents the full lineup of 8 games with a detail page and trailer for each.

Live at **[deatharc.com](https://deatharc.com)**.

## Stack

- Next.js 16 (App Router), React 19, Tailwind CSS v4
- Static export (`output: 'export'`) into `out/`
- Cloudflare Workers static assets (`wrangler.jsonc`, assets-only Worker `death-arc`)
- pnpm 10

## Development

```bash
pnpm install
pnpm dev
pnpm build
pnpm typecheck
```

## Project layout

- `app/` — routes, root layout, fonts and the design system (`app/globals.css`)
- `app/game/[id]/` — statically prerendered game detail pages
- `components/` — header, hero slider, lineup, showreel, footer and trailer players
- `config/games.ts` — single source of truth for the game catalog
- `public/` — posters, studio marks and self-hosted fonts

## Deployment

Pushes to `main` are built with `pnpm run build` and deployed as the `death-arc` Cloudflare Worker serving `out/`. `.github/workflows/nextjs.yml` can also publish the static export to GitHub Pages.
