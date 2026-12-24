# Deployment

This starter is a standard Next.js app. Any host that runs Node.js 22.22.1 or newer works.

## Build and run

```bash
npm ci
npm run build
npm start
```

`npm start` serves the production build on port 3000. Set `PORT` to change it.

Run the checks in the [README](README.md#checks) before you deploy.

## Vercel

1. Import the repository in the Vercel dashboard.
2. Keep the detected settings: framework Next.js, build command `npm run build`.
3. Deploy.

Set the Node.js version in the project settings to 22.x or newer.

## Other hosts

Netlify, AWS Amplify, Render, Railway, Fly.io and similar platforms detect Next.js. Use build command `npm run build` and start command `npm start`, with Node.js 22.22.1 or newer.

This starter does not configure a static export (`output: 'export'`) or a Docker image. If you add either, test it before you rely on it.

## Environment variables

None are required. Add them in your host's settings, never in the repository. Variables that start with `NEXT_PUBLIC_` are included in the browser bundle, so never put secrets in them.

## Content Security Policy

`next.config.ts` sets a Content Security Policy. In production it allows inline scripts (`'unsafe-inline'`) because Next.js adds inline scripts to pages. If you need a stricter policy, use nonces. See the Next.js guide on Content Security Policy: https://nextjs.org/docs/app/guides/content-security-policy

If your app loads images, fonts, scripts or API calls from other origins, add those origins to the policy, or the browser will block them.

## Checklist

- [ ] The checks in the README pass
- [ ] `npm audit` reports 0 vulnerabilities
- [ ] Site name, links and metadata are yours (`utils/site.ts`, `app/layout.tsx`)
- [ ] The Content Security Policy fits your app
- [ ] Secrets are set in the host, not in the repository
