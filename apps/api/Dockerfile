# Build context must be the repo root (pnpm workspace + shared packages/ dir).
FROM node:20-alpine AS base
RUN corepack enable
WORKDIR /app
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml tsconfig.base.json ./
COPY apps/api/package.json ./apps/api/package.json

FROM base AS deps-dev
RUN pnpm install --frozen-lockfile --filter neo-todo-api

FROM base AS deps-prod
RUN pnpm install --frozen-lockfile --filter neo-todo-api --prod

# apps/api's `dev` script (ts-node-dev) can't load this ESM package either
# ("Must use import to load ES Module") — use tsx here too, with --watch.
FROM deps-dev AS dev
COPY packages ./packages
COPY apps/api ./apps/api
WORKDIR /app/apps/api
EXPOSE 4000
CMD ["pnpm", "run", "dev:docker"]

# apps/api's `tsc` build emits ESM without extensions and doesn't rewrite the
# "@/" path alias, so `pnpm build && pnpm start` doesn't run under plain node.
# Run the TS source directly with tsx instead, which resolves tsconfig paths.
FROM deps-prod AS prod
ENV NODE_ENV=production
COPY packages ./packages
COPY apps/api ./apps/api
WORKDIR /app/apps/api
EXPOSE 4000
CMD ["pnpm", "run", "start:docker"]
