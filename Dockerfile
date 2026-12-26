# syntax=docker/dockerfile:1

FROM oven/bun:1.4.4-slim AS build
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --ignore-scripts
COPY . .
RUN bun --bun vite build
# A missing traced file only crashes at boot: boot here so it fails the build, not production.
RUN PORT=3999 bun .output/server/index.mjs & \
    for i in $(seq 1 30); do \
        bun -e "const r=await fetch('http://127.0.0.1:3999/');process.exit(r.status===200?0:1)" 2>/dev/null && exit 0; \
        sleep 1; \
    done; \
    echo "smoke test: / did not answer 200" >&2; exit 1

FROM oven/bun:1.4.4-distroless AS runtime
ENV NODE_ENV=production PORT=3000
WORKDIR /app
COPY --from=build --chown=1000:1000 /app/.output ./.output
USER 1000
EXPOSE 3000
HEALTHCHECK --interval=15s --timeout=3s --start-period=15s --retries=3 \
    CMD ["bun", "-e", "const r=await fetch('http://127.0.0.1:'+(process.env.PORT??3000)+'/');process.exit(r.status<500?0:1)"]
CMD [".output/server/index.mjs"]
