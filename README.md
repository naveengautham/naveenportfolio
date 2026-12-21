# Naveen Udayakumar — Portfolio

Personal portfolio built with Vite, React 19, TypeScript and Tailwind CSS v4.

All content (experience, projects, certifications, skills, links) lives in
[`src/data/portfolioData.ts`](src/data/portfolioData.ts). See
[`PORTFOLIO_CONTENT_GUIDE.md`](PORTFOLIO_CONTENT_GUIDE.md) for how to update it.

## Run locally

```bash
npm install
npm run dev
```

## Scripts

| Command | Purpose |
|---|---|
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | TypeScript check |
| `npm test` | Unit and component tests (Vitest) |

## Deploy

Deploys to Vercel as a static Vite site; `api/contact.ts` becomes a serverless function.
Contact form settings are described in `.env.example` and the content guide.
