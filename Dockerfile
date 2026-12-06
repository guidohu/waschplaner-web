# syntax=docker/dockerfile:1

# The build output (HTML, JS, CSS) is the same for every platform, so this stage runs
# once on the build machine's own platform instead of emulated (QEMU) for each target.
FROM --platform=$BUILDPLATFORM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# The links and the operator's details are baked in at build time.
ARG VITE_APP_URL
ARG VITE_REPO_URL
ARG VITE_CONTACT_EMAIL
ARG VITE_OPERATOR_NAME
ARG VITE_OPERATOR_ADDRESS
ARG VITE_OPERATOR_UID
RUN npm run build

# nginx-unprivileged (maintained by NGINX) runs as the "nginx" user (uid 101) instead of
# root, listens on 8080 (ports below 1024 need root) and keeps its pid and temp files in /tmp.
FROM nginxinc/nginx-unprivileged:1.30-alpine
# The config and the site stay owned by root: the nginx user can read them but not change them.
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY security-headers.conf.inc /etc/nginx/security-headers.conf.inc
COPY --from=build /app/dist /usr/share/nginx/html
USER 101
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/ >/dev/null || exit 1
