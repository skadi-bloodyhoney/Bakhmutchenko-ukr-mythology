# Backend API «Українська міфологія»
FROM node:24-alpine

WORKDIR /app
ENV NODE_ENV=production

# Спочатку лише файли залежностей — шар кешується, поки вони не змінюються
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY src ./src
COPY database ./database

# Оновлення системних пакетів і видалення npm: серверу він не потрібен, а містить вразливі бібліотеки
RUN apk upgrade --no-cache \
  && rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx /opt/yarn* /usr/local/bin/yarn*

# Запуск від непривілейованого користувача
USER node
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s \
  CMD wget -qO- http://localhost:${PORT:-3000}/api/health || exit 1

CMD ["node", "src/server.js"]
