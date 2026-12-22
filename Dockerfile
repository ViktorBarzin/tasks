# tasks (ADR-0001, Image). Build context: the repository root.
#
#   docker build -t tasks:local .
#
# Runs the Nitro server by default. The migrate entrypoint runs from the same
# image as an init container or Job, with args ["entrypoints/migrate.js"].

# --- build: install with the pinned Bun, then vite build + bundled entrypoints
FROM oven/bun:1.5.0@sha256:01967713f1169462f5d7a800801b3371a1061262bb44b9425a9049cee5d8eed8 AS build
WORKDIR /src
COPY package.json bun.lock bunfig.toml ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build

# --- runtime: distroless Bun, non-root, only the build output
FROM oven/bun:1.5.0-distroless@sha256:68cb4fac8a13b70a8f4921ef471fef7978959debf5b7381210665a873b354df2
WORKDIR /app
# SERVICE_VERSION: the commit the image is built from (build.yml passes it);
# logs carry it as service.version and telemetry as the release.
ARG SERVICE_VERSION=dev
# METRICS_PORT: /metrics on its own port, never routed by the ingress.
# NO_COLOR: srvx's shutdown lines without ANSI codes.
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000 \
    METRICS_PORT=9090 \
    NO_COLOR=1 \
    MIGRATIONS_DIR=/app/drizzle \
    SERVICE_VERSION=${SERVICE_VERSION}
COPY --from=build /src/.output/ ./
COPY --from=build /src/drizzle/ ./drizzle/
USER 10001:10001
EXPOSE 3000 9090
CMD ["run", "server/index.mjs"]
