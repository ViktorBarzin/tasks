# tasks (ADR-0001, Image). Build context: the repository root.
#
#   docker build -t tasks:local .
#
# Runs the Nitro server by default. The migrate entrypoint runs from the same
# image as an init container or Job, with args ["entrypoints/migrate.js"].

# --- build: install with the pinned Bun, then vite build + bundled entrypoints
FROM oven/bun:1.4.5@sha256:3aa040e5445efa09d75bb428a64ba50db13e2b3ac9b6b0c7f145615f62b2ee18 AS build
WORKDIR /src
COPY package.json bun.lock bunfig.toml ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build

# --- runtime: distroless Bun, non-root, only the build output
FROM oven/bun:1.4.5-distroless@sha256:3a210956422ad81cf7532e1fc1f2eb9275d6ef4c2337a9d25d530f798e80726a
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
