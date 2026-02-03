FROM node:24.12.0-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY src ./src
COPY public ./public
COPY index.html tsconfig*.json vite.config.js eslint.config.js ./

RUN npm run build && \
    npm prune --omit=dev

FROM node:24.12.0-alpine AS server

WORKDIR /app

RUN npm install -g serve

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./

EXPOSE 3000

CMD ["serve", "-s", "dist", "-l", "3000"]
