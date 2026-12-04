# ==============================================================================
# ESTÁGIO 1: Dependências de Produção (deps)
# ==============================================================================
FROM node:20-alpine AS deps
WORKDIR /app

RUN apk add --no-cache openssl

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm install prisma@6.19.3 --no-save

# ==============================================================================
# ESTÁGIO 2: Compilação e Geração de Artefatos (builder)
# ==============================================================================
FROM node:20-alpine AS builder
WORKDIR /app

RUN apk add --no-cache openssl

COPY package.json package-lock.json ./
RUN npm ci

COPY tsconfig.json tsconfig.build.json ./
COPY prisma ./prisma
COPY src ./src

RUN npx prisma generate
RUN npm run build
RUN cp src/main/config/swagger-output.json dist/src/main/config/swagger-output.json

# ==============================================================================
# ESTÁGIO 3: Imagem Final de Execução (runner)
# ==============================================================================
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

RUN apk add --no-cache openssl

COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /app/node_modules/@prisma/client ./node_modules/@prisma/client
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
COPY package.json ./

RUN chown -R node:node /app
USER node

EXPOSE 3333

CMD ["sh", "-c", "npx prisma migrate deploy && node dist/src/main/server.js"]
