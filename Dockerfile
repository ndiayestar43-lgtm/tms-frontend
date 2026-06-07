# ================================
# TMS CONNECT — DOCKERFILE FRONTEND
# Multi-stage build Next.js 15
# ================================

# ── Stage 1 : Dépendances
FROM node:20-alpine AS deps

RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci --frozen-lockfile

# ── Stage 2 : Build Next.js
FROM node:20-alpine AS builder

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Variables d'env au build
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_APP_URL
ARG NEXT_PUBLIC_APP_NAME="TMS Connect"
ARG NEXT_PUBLIC_ORG_NAME="Touba Mbacké Santé"

ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL
ENV NEXT_PUBLIC_APP_NAME=$NEXT_PUBLIC_APP_NAME
ENV NEXT_PUBLIC_ORG_NAME=$NEXT_PUBLIC_ORG_NAME
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

# ── Stage 3 : Image de production
FROM node:20-alpine AS production

LABEL maintainer="Touba Mbacké Santé <ndiayestar43@gmail.com>"
LABEL description="TMS Connect Frontend Next.js"
LABEL version="1.0.0"

RUN apk add --no-cache dumb-init

RUN addgroup -g 1001 -S tmsgroup && \
    adduser -S tmsuser -u 1001 -G tmsgroup

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Copier les fichiers nécessaires depuis le build
COPY --from=builder /app/public ./public
COPY --from=builder --chown=tmsuser:tmsgroup /app/.next/standalone ./
COPY --from=builder --chown=tmsuser:tmsgroup /app/.next/static ./.next/static

USER tmsuser

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
    CMD node -e "require('http').get('http://localhost:3000', (r) => { if(r.statusCode<400) process.exit(0); else process.exit(1); }).on('error', () => process.exit(1));"

ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "server.js"]
