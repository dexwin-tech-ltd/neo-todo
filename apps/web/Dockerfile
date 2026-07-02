# Build context must be the repo root (pnpm workspace + shared packages/ dir).
FROM node:20-alpine AS base
RUN corepack enable
WORKDIR /app
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml tsconfig.base.json ./
COPY apps/web/package.json ./apps/web/package.json

FROM base AS deps
RUN pnpm install --frozen-lockfile --filter web

FROM deps AS dev
COPY packages ./packages
COPY apps/web ./apps/web
WORKDIR /app/apps/web
EXPOSE 5173
CMD ["pnpm", "run", "dev:docker"]

# Vite inlines VITE_* env vars at build time, so it must be passed as a build arg.
FROM deps AS build
ARG VITE_API_URL=http://localhost:4000
ENV VITE_API_URL=$VITE_API_URL
COPY packages ./packages
COPY apps/web ./apps/web
WORKDIR /app/apps/web
RUN pnpm build

FROM nginx:1.27-alpine AS prod
COPY apps/web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/apps/web/dist /usr/share/nginx/html
EXPOSE 80
