# Security Policy

## Reporting a vulnerability

Email security@developerbootstrap.com with a description, the steps to reproduce and the version affected. Please do not open a public issue for a vulnerability.

## Supported versions

Only the latest release of this starter is supported.

## What this starter does

- Sets security headers in `next.config.ts` (Content Security Policy, HSTS, Permissions-Policy, Referrer-Policy, no `X-Powered-By`).
- Runs `npm audit` in CI and expects 0 vulnerabilities.
- Uses ESLint security rules.

You are responsible for the security of the application you build on it: authentication, input validation, secrets and hosting.
