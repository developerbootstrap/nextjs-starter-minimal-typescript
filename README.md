# Next.js 16 Minimal Starter (TypeScript)

A small starting point for a Next.js 16 app: App Router, strict TypeScript, Jest and React Testing Library, ESLint, Prettier and security headers. It has two pages and a few components. Replace them with your own.

## Requirements

- Node.js 22.22.1 or newer
- npm 10 or newer

## Quick start

```bash
git clone https://github.com/developerbootstrap/nextjs-starter-minimal-typescript.git my-app
cd my-app
npm install
npm run dev
```

Open http://localhost:3000.

## What is included

- Next.js 16.5 with the App Router and Turbopack
- React 19.3
- TypeScript 6.0, strict, with no `any` types (enforced by ESLint)
- Zustand 5 store example
- Jest 30 with React Testing Library, run in happy-dom, with a 100% coverage threshold
- ESLint 10 (flat config) with Next.js, React Hooks and security rules
- Prettier, Husky and lint-staged (checks run on commit)
- Response headers set in `next.config.ts`: Content Security Policy, HSTS, Permissions-Policy, Referrer-Policy and no `X-Powered-By`
- One GitHub Actions workflow that runs every check on pull requests

## Project structure

```text
app/              pages, layout, global styles, site icon
components/       navigation, cards, code block, icons
stores/           Zustand store example
types/            shared TypeScript types
utils/            helper functions and site links (utils/site.ts)
__tests__/        tests and Jest setup
next.config.ts    security headers
```

## Configuration

No environment variables are required. `.env.example` shows how to add them. Variables that start with `NEXT_PUBLIC_` are included in the browser bundle, so never put secrets in them.

Site name and links are in `utils/site.ts`. Page text is in `app/`.

## Checks

```bash
npm run lint:check      # ESLint
npm run format:check    # Prettier
npm run typecheck       # next typegen and tsc
npm run test:coverage   # Jest, fails below 100% coverage
npm run build           # production build
npm audit               # dependency vulnerabilities
```

Other scripts: `npm run lint` and `npm run format` fix problems, `npm test` runs Jest, `npm run analyze` opens the bundle analyzer.

## Before you deploy

- Replace the starter pages, the site name in `utils/site.ts` and the metadata in `app/layout.tsx`.
- Review the Content Security Policy in `next.config.ts`. In production it allows inline scripts; see [DEPLOYMENT.md](DEPLOYMENT.md) for a stricter option.
- Run `npm audit` and the checks above.
- See [DEPLOYMENT.md](DEPLOYMENT.md) for hosting notes.

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

## Licence

MIT. See [LICENSE](LICENSE).

---

Part of [Developer Bootstrap](https://developerbootstrap.com).
