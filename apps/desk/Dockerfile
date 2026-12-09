# syntax=docker/dockerfile:1
# The desk (decision 14). Built from the repo root: docker build -f apps/desk/Dockerfile .

# Build: the same Node as CI, pinned by digest, at the repo's depth (known-mistakes 23).
FROM node:26.14.0-bookworm-slim@sha256:c54438ba7af5c051f986abcbd084d07111a0c442343f3c27941806a4dddcb57c AS build
WORKDIR /web/apps/desk
COPY apps/desk/package.json apps/desk/package-lock.json apps/desk/.npmrc ./
RUN npm ci --no-audit --no-fund
COPY apps/desk/ ./
RUN npm run build

# Serve: nginx as a non-root user, with the api behind /api on the compose network.
FROM nginxinc/nginx-unprivileged:1.31-alpine@sha256:b5047b9b76845eac124358373c6852377c52e4b05834a47647e955dd91cb8f1e
# Alpine's security fixes, which the base image doesn't carry yet; then back to the non-root user.
USER root
RUN apk upgrade --no-cache
USER 101
COPY apps/desk/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /web/apps/desk/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s \
    CMD wget -q -O /dev/null http://127.0.0.1:8080/ || exit 1
