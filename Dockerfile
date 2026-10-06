# syntax=docker/dockerfile:1

# ---- Build the static Next.js export (output: "export" -> ./out) ----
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

# Pre-compress assets so Nginx serves them from disk via gzip_static instead
# of recompressing the ~52 MB Unity payload on every request.
RUN find out -type f \
      \( -name '*.html' -o -name '*.css' -o -name '*.js' -o -name '*.json' \
      -o -name '*.svg' -o -name '*.txt' -o -name '*.wasm' -o -name '*.data' \) \
      -size +1024c \
      -exec gzip -9 -k {} +

# ---- Serve the static export with Nginx ----
FROM nginx:alpine AS runner

COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=builder /app/out /usr/share/nginx/html

# Coolify routes traffic to this container port.
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
