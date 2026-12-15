# Contributing

## Setup
npm ci
npm run dev

## Workflow
1. Branch from `main` using `feat/<topic>`, `fix/<topic>`, `chore/<topic>`, `docs/<topic>`, `test/<topic>` or `ci/<topic>`.
2. Keep commits small and use [Conventional Commits](https://www.conventionalcommits.org/)
   (`feat:`, `fix:`, `docs:`, `test:`, `chore:`, `ci:`).
3. Run the checks before pushing:
```bash
npm run lint
npm test
npm run build
```
4. Open a pull request into `main` using the template. CI must pass and review comments (including CodeRabbit's) should be addressed before merging.

## Tests
Unit tests use [Vitest](https://vitest.dev). Run `npm test` (or `npm run test:watch` while developing). Tests live next to the code as `*.test.ts`.

## Security
Never commit `.env*` files, credentials or database dumps. Report vulnerabilities privately rather than in a public issue.
