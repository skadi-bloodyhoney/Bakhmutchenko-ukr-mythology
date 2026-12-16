# syntax=docker/dockerfile:1
# Backend API «Українська міфологія»
FROM node:24-alpine

WORKDIR /app
ENV NODE_ENV=production

# Спочатку лише файли залежностей — шар кешується, поки вони не змінюються
COPY package.json package-lock.json ./
# extra_ca — необов'язковий сертифікат для локальної збірки за антивірусом,
# що перевіряє HTTPS (див. docker-compose.override.example.yml). На хостингу не потрібен.
RUN --mount=type=secret,id=extra_ca,required=false \
    if [ -f /run/secrets/extra_ca ]; then export NODE_EXTRA_CA_CERTS=/run/secrets/extra_ca; fi; \
    npm ci --omit=dev && npm cache clean --force

COPY src ./src
COPY database ./database

# Запуск від непривілейованого користувача
USER node
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s \
  CMD wget -qO- http://localhost:${PORT:-3000}/api/health || exit 1

CMD ["node", "src/server.js"]
