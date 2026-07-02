# neo-todo API

This is a minimal Fastify + TypeScript backend scaffold for the `apps/web` frontend. It follows the project's `rules.md` guidance:

- Contracts: Zod schemas are under `src/contracts`.
- Service layer returns Result<T, E> shapes and maps repository errors to service errors.
- Repository is an in-memory implementation at `src/repositories` used for development and tests.
- Routes validate incoming payloads and validate outgoing payloads against contracts before sending.
- Tests: basic Vitest tests for service behavior live in `test/`.

How to run

1. From workspace root, install deps for this package:

```bash
cd apps/api
pnpm install
```

2. Run tests:

```bash
pnpm test
```

3. Run dev server:

```bash
pnpm dev
```

Notes
- This scaffold uses an in-memory repo. For persistence, implement the repository contract and add repository tests per `rules.md`.
- For DB migrations, follow the project's migration tooling and always create backups/point-in-time restores before applying to production.
