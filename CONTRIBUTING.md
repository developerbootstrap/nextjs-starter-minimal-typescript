# Contributing

Thanks for helping. This starter stays small on purpose, so changes that add features need a clear reason.

## Setup

```bash
git clone https://github.com/<your-username>/nextjs-starter-minimal-typescript.git
cd nextjs-starter-minimal-typescript
npm install
npm run dev
```

You need Node.js 22.22.1 or newer.

## Before you open a pull request

Run all of these. They must pass with no errors:

```bash
npm run lint:check
npm run format:check
npm run typecheck
npm run test:coverage
npm run build
npm audit
```

Coverage must stay at 100%. Add tests for any code you add.

## Code rules

- No `any` types; use `unknown` and type guards.
- No `console.log` and no commented-out code.
- Validate input that comes from outside the app.
- Keep dependencies at the latest stable versions with 0 vulnerabilities.

## Commits and pull requests

- Create a branch from `main`. Do not commit to `main` directly.
- Use conventional commits: `type(scope): description`, for example `fix(utils): handle empty input`.
- Keep a pull request to one change. Explain what changed and why.

## Reporting problems

- Bugs and feature requests: use the issue templates.
- Security problems: see [SECURITY.md](SECURITY.md). Do not open a public issue.
- Other questions: https://developerbootstrap.com/support
