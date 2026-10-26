# syntax=docker/dockerfile:1

# ---- Build the Next.js app (output: "standalone") ----
FROM node:24-slim AS builder

ENV NEXT_TELEMETRY_DISABLED=1

WORKDIR /app

# Install dependencies first so this layer is cached between builds.
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# Copy the source (respects .dockerignore).
COPY . .

# Fail fast with a clear message if Coolify cloned Git LFS pointer files
# instead of the real Unity payload. The real WebGL.wasm is ~36 MB.
RUN set -eux; \
    size=$(stat -c%s public/build/Build/WebGL.wasm 2>/dev/null || echo 0); \
    if [ "$size" -lt 1000000 ]; then \
      echo "ERROR: public/build/Build/WebGL.wasm is only ${size} bytes." >&2; \
      echo "It looks like a Git LFS pointer. Enable Git LFS for this app in" >&2; \
      echo "Coolify (and install git-lfs on the host), then redeploy." >&2; \
      exit 1; \
    fi

RUN npm run build

# Pre-compress static assets so nginx serves them from disk via gzip_static
# instead of recompressing the ~52 MB Unity payload on every request.
RUN find .next/static public/build -type f \
      \( -name '*.html' -o -name '*.css' -o -name '*.js' -o -name '*.json' \
      -o -name '*.svg' -o -name '*.txt' -o -name '*.wasm' -o -name '*.data' \) \
      -size +1024c \
      -exec gzip -9 -k {} +

# ---- Run the Node server behind nginx ----
FROM node:24-slim AS runner

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

RUN apt-get update \
    && apt-get install -y --no-install-recommends nginx \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Next.js standalone server + its traced node_modules.
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

# Media upload directory. In production this path is backed by a Coolify volume
# so uploaded photos survive redeploys (see AGENTS.md).
RUN mkdir -p /app/public/uploads

# The standalone bundle inlines postgres/bcryptjs into the server chunks, but
# the migrate/seed scripts import them directly, so include the packages.
COPY --from=builder /app/node_modules/postgres ./node_modules/postgres
COPY --from=builder /app/node_modules/bcryptjs ./node_modules/bcryptjs

# Migration/seed scripts + the shared SQL/defaults they import.
COPY --from=builder /app/db ./db
COPY --from=builder /app/scripts ./scripts

COPY nginx.conf /etc/nginx/nginx.conf

# Coolify routes traffic to this container port.
EXPOSE 80

# Health check. node is present in this image; curl/wget are not, so Coolify's
# generated curl/wget check could never pass. Coolify detects a Dockerfile
# HEALTHCHECK and uses it instead of generating its own.
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:80/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["sh", "scripts/start.sh"]
